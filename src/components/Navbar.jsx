import React from 'react'
import {navLinks} from "../../constants/index.jsx";

export const Navbar = () => {
    return (
        <header>
            <nav>
                <img src="/logo.svg" alt="logo" />

                <ul>
                    {
                        navLinks.map((navLink)=>(
                            <li key={navLink.label}>
                                <a href={navLink.label}>{navLink.label}</a>
                            </li>
                        ))
                    }
                </ul>

                <div className="flex-center gap-3">
                    <button>
                        <img src="/search.svg" alt="Search"/>
                    </button>
                    <button>
                        <img src="/cart.svg" alt="Cart"/>
                    </button>
                </div>
            </nav>
        </header>
    )
}
