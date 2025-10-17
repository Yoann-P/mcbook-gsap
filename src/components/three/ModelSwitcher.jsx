import { useRef } from "react";
import { PresentationControls } from "@react-three/drei";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import MacbookModel16 from "../models/Macbook-16.jsx";
import MacbookModel14 from "../models/Macbook-14.jsx";

const ANIMATION_DURATION = 1;
const OFFSET_DISTANCE = 5;

//
// 🔹 Fonction utilitaire pour animer la transparence des meshes
//
const fadeMeshes = (group, opacity) => {
    if (!group) return;

    group.traverse((child) => {
        if (child.isMesh) {
            // Gestion des matériaux multiples
            const materials = Array.isArray(child.material)
                ? child.material
                : [child.material];

            materials.forEach((m) => {
                if (!m) return;
                m.transparent = true;
                gsap.to(m, { opacity, duration: ANIMATION_DURATION, overwrite: "auto" });
            });
        }
    });
};

//
// 🔹 Fonction utilitaire pour déplacer un groupe
//
const moveGroup = (group, x) => {
    if (!group) return;
    gsap.to(group.position, { x, duration: ANIMATION_DURATION, overwrite: "auto" });
};

//
// 🔹 Composant principal
//
const ModelSwitcher = ({ scale, isMobile }) => {
    // Valeurs cohérentes et centralisées
    const SCALE_LARGE_DESKTOP = 0.08;
    const SCALE_LARGE_MOBILE = 0.05;

    const smallMacbookRef = useRef();
    const largeMacbookRef = useRef();

    // 🔹 Comparaison plus souple pour éviter les erreurs de flottants
    const showLargeMacbook = Math.abs(scale - SCALE_LARGE_DESKTOP) < 0.001 || Math.abs(scale - SCALE_LARGE_MOBILE) < 0.001;

    //
    // 🔹 GSAP Animation logic
    //
    useGSAP(
        () => {
            const small = smallMacbookRef.current;
            const large = largeMacbookRef.current;

            if (!small || !large) return; // sécurité

            if (showLargeMacbook) {
                moveGroup(small, -OFFSET_DISTANCE);
                moveGroup(large, 0);
                fadeMeshes(small, 0);
                fadeMeshes(large, 1);
            } else {
                moveGroup(small, 0);
                moveGroup(large, OFFSET_DISTANCE);
                fadeMeshes(small, 1);
                fadeMeshes(large, 0);
            }
        },
        { dependencies: [scale] } // ✅ bonne syntaxe pour useGSAP
    );

    //
    // 🔹 Configuration unique des contrôles
    //
    const controlsConfig = {
        snap: true,
        speed: 1,
        zoom: 1,
        azimuth: [-Infinity, Infinity],
        config: { mass: 1, tension: 0, friction: 26 },
    };

    //
    // 🔹 Un seul PresentationControls pour éviter les conflits caméra
    //
    return (
        <PresentationControls {...controlsConfig}>
            {/* Grand MacBook */}
            <group ref={largeMacbookRef}>
                <MacbookModel16 scale={isMobile ? SCALE_LARGE_MOBILE : SCALE_LARGE_DESKTOP} />
            </group>

            {/* Petit MacBook */}
            <group ref={smallMacbookRef}>
                <MacbookModel14 scale={isMobile ? 0.03 : 0.06} />
            </group>
        </PresentationControls>
    );
};

export default ModelSwitcher;
