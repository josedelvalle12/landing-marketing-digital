import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Navbar = () => {
    const sections = [
        { id: "hero", label: "Inicio" },
        { id: "services", label: "Servicios" },
        { id: "testimonials", label: "Testimonios" },
        { id: "cta", label: "Contacto" },
    ];

    const [activeSection, setActiveSection] = useState("hero");

    const handleScroll = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    // Simple active section detection
    useEffect(() => {
        const handleScrollObserver = () => {
            const scrollPos = window.scrollY + 100;
            const section = sections.find((s) => {
                const el = document.getElementById(s.id);
                if (el) {
                    const offsetTop = el.offsetTop;
                    const offsetBottom = offsetTop + el.offsetHeight;
                    return scrollPos >= offsetTop && scrollPos < offsetBottom;
                }
                return false;
            });
            if (section) setActiveSection(section.id);
        };

        window.addEventListener("scroll", handleScrollObserver);
        return () => window.removeEventListener("scroll", handleScrollObserver);
    }, [sections]);

    return (
        <motion.nav
            className="fixed top-0 w-full bg-white bg-opacity-90 backdrop-blur-md shadow-md z-50"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <motion.div
                    className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent cursor-pointer"
                    onClick={() => handleScroll("hero")}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    DigiVioleta
                </motion.div>
                <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
                    {sections.map(({ id, label }) => (
                        <motion.li
                            key={id}
                            className={`cursor-pointer relative transition-colors ${
                                activeSection === id ? "text-violet-600" : "hover:text-violet-600"
                            }`}
                            onClick={() => handleScroll(id)}
                            whileHover={{ scale: 1.05 }}
                        >
                            {label}
                            {/* Underline animation */}
                            <motion.div
                                className="absolute bottom-0 left-0 w-full h-0.5 bg-violet-600"
                                initial={{ scaleX: 0 }}
                                whileHover={{ scaleX: 1 }}
                                transition={{ duration: 0.3 }}
                                style={{ originX: activeSection === id ? 0 : "center" }}
                            />
                        </motion.li>
                    ))}
                </ul>
                <MobileMenu sections={sections} handleScroll={handleScroll} />
            </div>
        </motion.nav>
    );
};

const MobileMenu = ({ sections, handleScroll }) => {
    const [open, setOpen] = useState(false);

    return (
        <div className="md:hidden relative">
            <motion.button
                aria-label="Toggle menu"
                onClick={() => setOpen(!open)}
                className="focus:outline-none text-blue-600"
                whileTap={{ scale: 0.95 }}
            >
                <svg
                    className="w-7 h-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                >
                    {open ? (
                        <path d="M6 18L18 6M6 6l12 12" />
                    ) : (
                        <path d="M3 12h18M3 6h18M3 18h18" />
                    )}
                </svg>
            </motion.button>
            <motion.ul
                className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 text-gray-700 font-medium space-y-2"
                initial={{ opacity: 0, x: 20, scale: 0.95 }}
                animate={open ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 20, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => setOpen(false)} // Close on outside click
            >
                {sections.map(({ id, label }) => (
                    <motion.li
                        key={id}
                        className="px-4 py-2 hover:bg-violet-50 cursor-pointer"
                        onClick={() => handleScroll(id)}
                        whileHover={{ x: 5 }}
                    >
                        {label}
                    </motion.li>
                ))}
            </motion.ul>
        </div>
    );
};

export default Navbar;