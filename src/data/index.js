export const getData = (page) => {
    let contextData = {
        siteTitle: "Asociación Red Madres Solidarias",
        logo: "img/logo.jpg",
        navLinks: [
            { url: "index.html", label: "Conocenos" },
            { url: "acercade.html", label: "Acerca de Nosotros" },
            { url: "eventos.html", label: "Eventos" },
            { url: "programas.html", label: "Programas" },
            { url: "proyectos.html", label: "Proyectos" },
            { url: "emprendimiento.html", label: "Emprendimiento" },
            { url: "galeria.html", label: "Galería" },
            { url: "voluntariado.html", label: "Voluntariado" },
            { url: "noticias.html", label: "Noticias" },
            { url: "contactos.html", label: "Contacto" }
        ],
        footerText: "© 2026 Asociación Red Madres Solidarias. Portal Web - Proyecto Colaborativo."
    };

    switch (page) {
        case '/':
        case '/index.html':
            contextData = {
                ...contextData,
                pageTitle: "Asociación Red Madres Solidarias - Inicio",
                hero: {
                    title: "Asociación Red Madres Solidarias",
                    slogan: "¡Nuestro Padre, Esposo y Amigo... Dios!",
                    btnUrl: "voluntariado.html",
                    btnText: "Únete o Apoya"
                },
                cards: [
                    {
                        title: "¿Quiénes Somos?",
                        text: "Somos una organización dedicada al apoyo integral de madres de personas con discapacidad, madres solteras y mujeres emprendedoras en Honduras. Fomentamos la inclusión social, el desarrollo económico sostenible y la solidaridad comunitaria para transformar vidas y fortalecer familias."
                    },
                    {
                        title: "Nuestra Misión",
                        highlight: true,
                        text: "Brindar acompañamiento, herramientas de formación, oportunidades de emprendimiento y defensa de derechos a las madres y sus hijos en situación de vulnerabilidad o discapacidad, promoviendo su autonomía, bienestar emocional y pleno desarrollo dentro de la sociedad."
                    }
                ]
            };
            break;
        case '/acercade.html':
            contextData = {
                ...contextData,
                pageTitle: "Acerca de Nosotros - Red Madres Solidarias",
                sectionTitle: "Acerca de Nosotros",
                content: "Conoce más sobre nuestra historia, valores, visión y el equipo humano que hace posible nuestra labor en beneficio de las madres y familias en Honduras."
            };
            break;
        case '/contactos.html':
        case '/contacto.html':
            contextData = {
                ...contextData,
                pageTitle: "Contacto - Red Madres Solidarias",
                sectionTitle: "Contáctanos",
                content: "Ponte en contacto con nosotros para más información, donaciones o voluntariado."
            };
            break;
        case '/proyectos.html':
            contextData = {
                ...contextData,
                pageTitle: "Proyectos - Red Madres Solidarias",
                sectionTitle: "Nuestros Proyectos",
                content: "Conoce las iniciativas y proyectos en desarrollo para apoyar a nuestras comunidades."
            };
            break;
        case '/programas.html':
            contextData = {
                ...contextData,
                pageTitle: "Programas - Red Madres Solidarias",
                sectionTitle: "Programas de Apoyo",
                content: "Programas de formación, salud, apoyo psicológico y emprendimiento."
            };
            break;
        case '/eventos.html':
            contextData = {
                ...contextData,
                pageTitle: "Eventos - Red Madres Solidarias",
                sectionTitle: "Próximos Eventos",
                content: "Participa en nuestras actividades benéficas, talleres y eventos especiales."
            };
            break;
        case '/emprendimiento.html':
            contextData = {
                ...contextData,
                pageTitle: "Emprendimiento - Red Madres Solidarias",
                sectionTitle: "Emprendimientos",
                content: "Impulsando los negocios y la independencia económica de las madres emprendedoras."
            };
            break;
        case '/galeria.html':
            contextData = {
                ...contextData,
                pageTitle: "Galería - Red Madres Solidarias",
                sectionTitle: "Galería de Fotos",
                content: "Momentos destacados de nuestras actividades, entregas y talleres."
            };
            break;
        case '/voluntariado.html':
            contextData = {
                ...contextData,
                pageTitle: "Voluntariado - Red Madres Solidarias",
                sectionTitle: "Hazte Voluntario",
                content: "Suma tus manos y tu corazón a nuestra causa. ¡Tu apoyo transforma realidades!"
            };
            break;
        case '/noticias.html':
            contextData = {
                ...contextData,
                pageTitle: "Noticias - Red Madres Solidarias",
                sectionTitle: "Últimas Noticias",
                content: "Entérate de las actividades recientes, logros y avisos importantes de la asociación."
            };
            break;
        default:
            contextData = {
                ...contextData,
                pageTitle: "Asociación Red Madres Solidarias",
                sectionTitle: "Red Madres Solidarias",
                content: "Bienvenidos a nuestro portal web."
            };
    }
    return contextData;
};
