import React from "react";

const CallToAction = () => {
    return (
        <section
        id="cta"
        className="py-20 bg-gradient-to-r from-blue-700 to-violet-700 text-white text-center px-6"
        >
        <h2 className="text-4xl font-extrabold mb-6 max-w-3xl mx-auto">
            ¿Listo para transformar tu presencia digital?
        </h2>
        <p className="text-lg max-w-xl mx-auto mb-8">
            Contáctanos hoy y descubre cómo podemos ayudarte a alcanzar tus objetivos de negocio con estrategias innovadoras y resultados medibles.
        </p>
        <a
            href="mailto:contacto@digivioleta.com"
            className="inline-block px-10 py-4 bg-white text-violet-700 font-bold rounded-full shadow-lg hover:bg-violet-100 transition-colors"
        >
            Escríbenos ahora
        </a>
        </section>
    );
};

export default CallToAction;