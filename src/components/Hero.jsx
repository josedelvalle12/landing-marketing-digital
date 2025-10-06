import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.3, delayChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { y: 50, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.8, ease: "easeOut" },
        },
    };

    return (
        <section
            id="hero"
            className="relative h-screen flex items-center justify-center text-center px-6 bg-gradient-to-br from-blue-700 via-blue-900 to-violet-900 overflow-hidden"
        >
            <motion.div
                className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1470&q=80')] bg-cover bg-center opacity-30"
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 10, ease: "easeInOut", repeat: Infinity }}
            />
            <motion.div
                className="relative max-w-3xl text-white space-y-6 z-10"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.h1
                    className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent"
                    variants={itemVariants}
                >
                    Potencia tu negocio con marketing digital de vanguardia
                </motion.h1>
                <motion.p
                    className="text-lg md:text-xl max-w-xl mx-auto drop-shadow-md"
                    variants={itemVariants}
                >
                    Estrategias personalizadas que conectan con tu audiencia y multiplican tus resultados.
                </motion.p>
                <motion.button
                    onClick={() => {
                        const el = document.getElementById("services");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-4 px-8 py-3 bg-blue-700 hover:bg-violet-600 transition-all duration-300 rounded-full font-semibold text-white shadow-lg relative overflow-hidden focus:outline-none focus:ring-4 focus:ring-violet-300"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Descubre nuestros servicios"
                >
                    <span className="relative z-10">Descubre nuestros servicios</span>
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "100%" }}
                        transition={{ duration: 0.6 }}
                    />
                </motion.button>
            </motion.div>
        </section>
    );
};

export default Hero;