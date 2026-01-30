import { Injectable, signal, computed } from '@angular/core';

export type Language = 'es' | 'en';

// Interface for Type Safety
export interface Translation {
    nav: {
        home: string;
        about: string;
        catalog: string;
        contact: string;
    };
    hero: {
        title: string;
        subtitle: string;
        cta: string;
    };
    about: {
        subtitle: string;
        title: string;
        intro: string;
        mission: { title: string; desc: string };
        vision: { title: string; desc: string };
        values: {
            title: string;
            items: { title: string; description: string }[];
        };
    };
    catalog: {
        title: string;
        subtitle: string;
        card: { specs: string; quote: string };
    };
    contact: {
        subtitle: string;
        title: string;
        desc: string;
        form: {
            title: string;
            name: string;
            namePlaceholder: string;
            nameError: string;
            email: string;
            emailPlaceholder: string;
            emailError: string;
            subject: string;
            subjectPlaceholder: string;
            subjectError: string;
            message: string;
            messagePlaceholder: string;
            messageError: string;
            submit: string;
            sending: string;
            success: string;
        };
        addressTitle: string;
        addressValue: string;
        info: {
            whatsapp: string;
            phone: string;
            email: string;
        };
    };
    footer: {
        tagline: string;
        explore: string;
        contact: string;
        rights: string;
        privacy: string;
        terms: string;
    };
}

@Injectable({
    providedIn: 'root'
})
export class TranslationService {
    currentLang = signal<Language>('es');

    toggleLang() {
        this.currentLang.update(lang => lang === 'es' ? 'en' : 'es');
    }

    // UI Translation Dictionary
    private translations: Record<Language, Translation> = {
        es: {
            nav: {
                home: 'Inicio',
                about: 'Nosotros',
                catalog: 'Soluciones',
                contact: 'Contacto'
            },
            hero: {
                title: 'Soluciones integrales que generan valor y confianza',
                subtitle: 'Alcance nacional e internacional en comercialización textil y servicios especializados.',
                cta: 'Ver Soluciones'
            },
            about: {
                subtitle: 'NUESTRA ESENCIA',
                title: 'NOSOTROS',
                intro: 'Somos MAKE LOVE STYLE S.A. DE C.V., dedicados a brindar soluciones textiles de vanguardia.',
                mission: {
                    title: 'Misión',
                    desc: 'Brindar productos y servicios de calidad, actuando con responsabilidad y profesionalismo en cada fibra de nuestro trabajo.'
                },
                vision: {
                    title: 'Visión',
                    desc: 'Ser una empresa sólida y reconocida por la excelencia e innovación constante en el mercado.'
                },
                values: {
                    title: 'Nuestros Valores',
                    items: [
                        { title: 'Integridad', description: 'Actuamos con honestidad y transparencia en cada decisión, construyendo confianza sólida con nuestros socios y clientes.' },
                        { title: 'Compromiso', description: 'Nuestra dedicación es total; cumplimos nuestras promesas y superamos las expectativas en cada entrega.' },
                        { title: 'Profesionalismo', description: 'Mantenemos los más altos estándares de conducta y excelencia en todas nuestras interacciones comerciales.' },
                        { title: 'Calidad', description: 'No negociamos la excelencia. Cada producto que sale de nuestras manos es un testimonio de nuestra obsesión por el detalle.' },
                        { title: 'Responsabilidad', description: 'Asumimos las consecuencias de nuestras acciones y trabajamos activamente para el bienestar de nuestra comunidad.' },
                        { title: 'Orientación al cliente', description: 'Nuestros clientes son el centro de nuestro universo; sus necesidades dictan nuestra innovación.' },
                        { title: 'Trabajo en equipo', description: 'Creemos que los grandes logros son resultado de la colaboración armoniosa y el respeto mutuo.' }
                    ]
                }
            },
            catalog: {
                title: 'Catálogo de Soluciones',
                subtitle: 'Nuestras categorías de productos y servicios especializados.',
                card: {
                    specs: 'Especificaciones',
                    quote: 'COTIZAR AHORA'
                }
            },
            contact: {
                subtitle: 'ESTAMOS LISTOS',
                title: 'CONTÁCTANOS',
                desc: 'Soluciones textiles de vanguardia a un clic de distancia.',
                form: {
                    title: 'Envíanos un mensaje',
                    name: 'Nombre Completo',
                    namePlaceholder: 'Tu nombre',
                    nameError: 'El nombre es requerido.',
                    email: 'Correo Electrónico',
                    emailPlaceholder: 'ejemplo@correo.com',
                    emailError: 'Ingresa un correo válido.',
                    subject: 'Asunto',
                    subjectPlaceholder: 'Interés en servicios',
                    subjectError: 'El asunto es requerido.',
                    message: 'Mensaje',
                    messagePlaceholder: '¿Cómo podemos ayudarte?',
                    messageError: 'El mensaje es requerido.',
                    submit: 'ENVIAR MENSAJE',
                    sending: 'ENVIANDO...',
                    success: '¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.'
                },
                addressTitle: 'Dirección:',
                addressValue: 'Av. Tamaulipas núm. 150, Col. Condesa, CDMX',
                info: {
                    whatsapp: 'WhatsApp',
                    phone: '55 5293 9395',
                    email: 'Correo'
                }
            },
            footer: {
                tagline: 'Soluciones textiles corporativas que trascienden. Calidad, elegancia y prestigio en cada fibra.',
                explore: 'Explorar',
                contact: 'Contacto',
                rights: 'Todos los derechos reservados.',
                privacy: 'Aviso de Privacidad',
                terms: 'Términos y Condiciones'
            }
        },
        en: {
            nav: {
                home: 'Home',
                about: 'About Us',
                catalog: 'Solutions',
                contact: 'Contact'
            },
            hero: {
                title: 'Integral solutions that generate value and trust',
                subtitle: 'National and international reach in textile commercialization and specialized services.',
                cta: 'View Solutions'
            },
            about: {
                subtitle: 'OUR ESSENCE',
                title: 'ABOUT US',
                intro: 'We are MAKE LOVE STYLE S.A. DE C.V., dedicated to providing cutting-edge textile solutions.',
                mission: {
                    title: 'Mission',
                    desc: 'To provide quality products and services, acting with responsibility and professionalism in every fiber of our work.'
                },
                vision: {
                    title: 'Vision',
                    desc: 'To be a solid company recognized for excellence and constant innovation in the market.'
                },
                values: {
                    title: 'Our Values',
                    items: [
                        { title: 'Integrity', description: 'We act with honesty and transparency in every decision, building solid trust with our partners and clients.' },
                        { title: 'Commitment', description: 'Our dedication is total; we keep our promises and exceed expectations in every delivery.' },
                        { title: 'Professionalism', description: 'We maintain the highest standards of conduct and excellence in all our business interactions.' },
                        { title: 'Quality', description: 'We do not negotiate excellence. Every product that leaves our hands is a testimony of our obsession with detail.' },
                        { title: 'Responsibility', description: 'We assume the consequences of our actions and actively work for the welfare of our community.' },
                        { title: 'Customer Focus', description: 'Our clients are the center of our universe; their needs dictate our innovation.' },
                        { title: 'Teamwork', description: 'We believe that great achievements are the result of harmonious collaboration and mutual respect.' }
                    ]
                }
            },
            catalog: {
                title: 'Solutions Catalog',
                subtitle: 'Our categories of products and specialized services.',
                card: {
                    specs: 'Specifications',
                    quote: 'QUOTE NOW'
                }
            },
            contact: {
                subtitle: 'WE ARE READY',
                title: 'CONTACT US',
                desc: 'Cutting-edge textile solutions just a click away.',
                form: {
                    title: 'Send us a message',
                    name: 'Full Name',
                    namePlaceholder: 'Your name',
                    nameError: 'Name is required.',
                    email: 'Email Address',
                    emailPlaceholder: 'example@email.com',
                    emailError: 'Enter a valid email.',
                    subject: 'Subject',
                    subjectPlaceholder: 'Interest in services',
                    subjectError: 'Subject is required.',
                    message: 'Message',
                    messagePlaceholder: 'How can we help you?',
                    messageError: 'Message is required.',
                    submit: 'SEND MESSAGE',
                    sending: 'SENDING...',
                    success: 'Message sent successfully! We will contact you soon.'
                },
                addressTitle: 'Address:',
                addressValue: 'Av. Tamaulipas No. 150, Col. Condesa, CDMX',
                info: {
                    whatsapp: 'WhatsApp',
                    phone: '55 5293 9395',
                    email: 'Email'
                }
            },
            footer: {
                tagline: 'Corporate textile solutions that transcend. Quality, elegance, and prestige in every fiber.',
                explore: 'Explore',
                contact: 'Contact',
                rights: 'All rights reserved.',
                privacy: 'Privacy Policy',
                terms: 'Terms and Conditions'
            }
        }
    };

    // Expose the current translation dictionary as a computed signal
    txt = computed(() => this.translations[this.currentLang()]);
}
