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
                <div className ={`collapse navbar-collapse ${isOpen ? "show" : ""}`} id="navbarNav">
                    <ul className = "navbar-nav ms-auto mb-2 mb-lg-0">
                        <li className = "nav-item">
                            <a className = "nav-link acive" aria-current="page" href="#">Home</a>
                        </li>
                        <li className = "nav-item">
                            <a className ="nav-link" href = "#carousel">
                                Carousel
                            </a>
                        </li>
                        <li className = "nav-item">
                            <a className = "nav-link" href="#accordion">
                                Accordion
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;