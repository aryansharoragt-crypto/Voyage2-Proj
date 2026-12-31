import { useState } from 'react';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <nav className = "navbar navbar-expand-lg bg-body-tertiary border-bottom">
            <div className = "container">
                <a className = "navbar-brand fw-bold" href="#">
                    MyApp
                </a>
                <button
                    className = "navbar-toggler"
                    type="button"
                    onClick = {() => setIsOpen(!isOpen)}
                    aria-controls = "navbarNav"
                    aria-label = "toggle-nav"
                ><span className = "navbar-toggler-item"></span></button>
            </div>
        </nav>
    )
}

export default Navbar;