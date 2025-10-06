import React from "react";
import { motion } from "framer-motion";

const services = [
    {
        title: "Estrategia Digital Personalizada",
        description: "Analizamos tu mercado y diseñamos un plan a medida para maximizar tu presencia online y conversiones.",
        icon: (
            <svg className="w-8 h-8 text-blue-600 mb-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        title: "Gestión de Redes Sociales",
        description: "Creamos contenido atractivo y gestionamos tus perfiles para aumentar la interacción y fidelidad de tus clientes.",
        icon: (
            <svg className="w-8 h-8 text-blue-600 mb-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        ),
    },
    {
        title: "Publicidad Online Efectiva",
        description: "Campañas optimizadas en Google Ads y redes sociales para alcanzar a tu público ideal con el mejor ROI.",
        icon: (
            <svg className="w-8 h-8 text-blue-600 mb-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
    },
    {
        title: "Optimización SEO",
        description: "Mejoramos tu posicionamiento en buscadores para que tus clientes te encuentren fácilmente cuando te necesiten.",
        icon: (
            <svg className="w-8 h-8 text-blue-600 mb-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
];

const Services = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.2 },
        },
    };

    const cardVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: "easeOut" },
        },
    };

    return (
        <section id="services" className="py-20 bg-gradient-to-b from-white to-blue-50 px-6 max-w-7xl mx-auto">
            <motion.h2
                className="text-3xl md:text-4xl font-bold text-center text-blue-700 mb-12"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, margin: "-100px" }}
            >
                Nuestros Servicios
            </motion.h2>
            <motion.div
                className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                {services.map(({ title, description, icon }, index) => (
                    <motion.div
                        key={title}
                        className="p-6 border border-gray-200 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 bg-white hover:border-violet-300 relative overflow-hidden"
                        variants={cardVariants}
                        whileHover={{ y: -10, rotateX: 5, scale: 1.02 }}
                        role="article"
                    >
                        {icon}
                        <h3 className="text-xl font-semibold text-violet-700 mb-3 text-center">{title}</h3>
                        <p className="text-gray-700 leading-relaxed text-center">{description}</p>
                        {/* Subtle gradient overlay on hover */}
                        <div className="absolute inset-0 bg-gradient-to-br from-violet-50/0 to-violet-100/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Services;