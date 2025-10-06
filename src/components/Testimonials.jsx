import React from "react";
import { motion } from "framer-motion";

const testimonials = [
    {
        name: "María López",
        role: "CEO, Innovatech",
        feedback: "Gracias a DigiVioleta, nuestra visibilidad online creció un 150% en solo 3 meses. Su equipo es profesional y siempre atento a nuestras necesidades.",
        rating: 5, // Opcional: Agregado para visuales (puedes remover)
    },
    {
        name: "Carlos Méndez",
        role: "Fundador, EcoMarket",
        feedback: "La gestión de redes sociales ha sido clave para conectar con nuestros clientes. La creatividad y estrategia de DigiVioleta superaron nuestras expectativas.",
        rating: 5,
    },
    {
        name: "Ana Torres",
        role: "Directora de Marketing, SaludPlus",
        feedback: "Las campañas publicitarias fueron precisas y efectivas. Vimos un aumento significativo en conversiones y ventas gracias a su trabajo.",
        rating: 5,
    },
];

const Testimonials = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.3 },
        },
    };

    const cardVariants = (index) => ({
        hidden: { 
            x: index % 2 === 0 ? -50 : 50, 
            opacity: 0, 
            scale: 0.95 
        },
        visible: {
            x: 0,
            opacity: 1,
            scale: 1,
            transition: { duration: 0.6, ease: "easeOut" },
        },
    });

    const StarIcon = ({ fill = "currentColor" }) => (
        <svg className="w-5 h-5" fill={fill} viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
    );

    return (
        <section
            id="testimonials"
            className="py-20 bg-gradient-to-b from-blue-50 to-white px-6 max-w-7xl mx-auto"
        >
            <motion.h2
                className="text-3xl md:text-4xl font-bold text-center text-blue-700 mb-12"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, margin: "-100px" }}
            >
                Lo que dicen nuestros clientes
            </motion.h2>
            <motion.div
                className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                {testimonials.map(({ name, role, feedback, rating }, index) => (
                    <motion.blockquote
                        key={name}
                        className="bg-white p-6 md:p-8 rounded-xl shadow-md border-l-4 border-violet-600 relative overflow-hidden hover:border-violet-500 transition-all duration-300"
                        variants={cardVariants(index)}
                        whileHover={{ 
                            y: -5, 
                            scale: 1.02,
                            boxShadow: "0 20px 40px rgba(139, 92, 246, 0.2)" // Violet glow
                        }}
                        role="blockquote"
                    >
                        {/* Icono de comillas */}
                        <div className="absolute top-4 left-4 text-3xl text-violet-400 opacity-70">“</div>
                        
                        {/* Calificación con estrellas (opcional) */}
                        <div className="flex justify-center mb-4">
                            {[...Array(5)].map((_, i) => (
                                <StarIcon key={i} fill={i < rating ? "#8B5CF6" : "#D1D5DB"} />
                            ))}
                        </div>
                        
                        <p className="text-gray-800 italic leading-relaxed mb-6 relative z-10 pl-8 text-base md:text-lg">
                            "{feedback}"
                        </p>
                        <cite className="text-right text-blue-900 font-semibold relative z-10 block">
                            — {name}
                            <span className="block font-normal text-gray-600 text-sm mt-1">{role}</span>
                        </cite>
                        
                        {/* Overlay sutil para profundidad */}
                        <div className="absolute inset-0 bg-gradient-to-br from-violet-50/0 to-violet-100/20 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                    </motion.blockquote>
                ))}
            </motion.div>
        </section>
    );
};

export default Testimonials;