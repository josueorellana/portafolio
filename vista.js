
// Diccionario de traducciones para todo el contenido
const traducciones = {
    es: {
        inicio: {
            h1: "Hola, soy <span>Josué David Morales Orellana.</span>",
            cargo: "<span>Desarrollador Full Stack Junior</span>",
            descripcion: "Soy estudiante de Ingeniería en Sistemas y Redes Informáticas con interés en el desarrollo web y la creación de soluciones tecnológicas eficientes. Me especializo en el desarrollo de aplicaciones utilizando tecnologías como HTML, CSS, JavaScript y PHP."
        },
        sobreMi: {
            titulo: "Sobre mí",
            p1: "Actualmente soy estudiante de Ingeniería en Sistemas y Redes Informáticas, con formación en desarrollo web y bases de datos. He trabajado en proyectos académicos aplicando tecnologías modernas para resolver necesidades reales.",
            p2: "Mi objetivo es seguir creciendo profesionalmente en el área del desarrollo de software y aportar soluciones innovadoras."
        },
        formacion: {
            titulo: "Formación académica",
            card1: {
                titulo: "Mecánica Industrial",
                inst: "Instituto Nacional de Usulután",
                fecha: "2018 - 2020"
            },
            card2: {
                titulo: "Ingeniería en Sistemas y Redes Informáticas",
                inst: "Universidad Gerardo Barrios",
                fecha: "2023 - Presente"
            }
        },
        habilidades: {
            titulo: "Habilidades técnicas",
            lenguajes: "Lenguajes",
            frameworks: "Frameworks",
            bd: "Bases de datos",
            herramientas: "Herramientas"
        },
        proyectos: {
            titulo: "Proyectos",
            sivar: {
                titulo: "Sivar Tours",
                desc: "Explora destinos turísticos de El Salvador con visitas guiadas, promoviendo el turismo sostenible y el valor del patrimonio."
            },
            calculadora: {
                titulo: "Calculadora Salarial",
                desc: "Aplicación web que calcula ISSS, AFP e ISR a partir del salario bruto y muestra el salario neto de forma clara."
            },
            comunicado: {
                titulo: "Comunicado Digital",
                desc: "Aplicación web tipo periódico comunitario que permite publicar y gestionar noticias de forma organizada y accesible."
            },
            irGithub: "ir a github"
        },
        intereses: {
            titulo: "Mis intereses",
            cards: [
                "Desarrollo Full Stack",
                "Bases de datos y gestión de información",
                "APIs y servicios web",
                "Inteligencia Artificial",
                "Optimización y rendimiento web",
                "Aprendizaje continuo"
            ]
        },
        recomendaciones: {
            titulo: "Recomendaciones",
            texto: "\"Fue mi alumno durante su formación profesional en la carrera Ingeniería en Sistemas y Redes Informáticas. Durante el tiempo que tuve la oportunidad de conocerlo, demostró ser un estudiante disciplinado, comprometido con su desarrollo académico y con un interés genuino por el estudio, con un excelente dominio de herramientas tecnológicas. Además, posee una actitud colaborativa, una ética de trabajo destacable y una gran disposición para aprender de manera continua, adaptándose con facilidad a nuevos entornos tecnológicos. Quedo a su disposición para ampliar cualquier información adicional que se requiera.\"",
            autor: "Ozmaro Parada",
            cargo: "Docente Ingeniero en UGB",
            fecha: "18 de junio de 2026"
        },
        menu: ["Inicio", "Sobre mí", "Formación académica", "Habilidades técnicas", "Proyectos", "Reconocimientos", "Mis intereses", "Recomendaciones"],
        cv: "Descargar CV",
        github: "GitHub",
        linkedin: "LinkedIn",
        contacto: "Contacto"
    },
    en: {
        inicio: {
            h1: "Hi, I'm <span>Josué David Morales Orellana.</span>",
            cargo: "<span>Junior Full Stack Developer</span>",
            descripcion: "I am a student of Systems and Computer Networks Engineering with an interest in web development and the creation of efficient technological solutions. I specialize in developing applications using technologies such as HTML, CSS, JavaScript, and PHP."
        },
        sobreMi: {
            titulo: "About me",
            p1: "I am currently a student of Systems and Computer Networks Engineering, with training in web development and databases. I have worked on academic projects applying modern technologies to solve real needs.",
            p2: "My goal is to continue growing professionally in the software development field and contribute innovative solutions."
        },
        formacion: {
            titulo: "Academic background",
            card1: {
                titulo: "Industrial Mechanics",
                inst: "Instituto Nacional de Usulután",
                fecha: "2018 - 2020"
            },
            card2: {
                titulo: "Systems and Computer Networks Engineering",
                inst: "Universidad Gerardo Barrios",
                fecha: "2023 - Present"
            }
        },
        habilidades: {
            titulo: "Technical skills",
            lenguajes: "Languages",
            frameworks: "Frameworks",
            bd: "Databases",
            herramientas: "Tools"
        },
        proyectos: {
            titulo: "Projects",
            sivar: {
                titulo: "Sivar Tours",
                desc: "Explore tourist destinations in El Salvador with guided tours, promoting sustainable tourism and the value of heritage."
            },
            calculadora: {
                titulo: "Salary Calculator",
                desc: "Web application that calculates ISSS, AFP, and ISR from gross salary and clearly shows the net salary."
            },
            comunicado: {
                titulo: "Digital Bulletin",
                desc: "Web application like a community newspaper that allows publishing and managing news in an organized and accessible way."
            },
            irGithub: "go to github"
        },
        intereses: {
            titulo: "My interests",
            cards: [
                "Full Stack Development",
                "Databases and Information Management",
                "APIs and Web Services",
                "Artificial Intelligence",
                "Web Optimization and Performance",
                "Continuous Learning"
            ]
        },
        recomendaciones: {
            titulo: "Recommendations",
            texto: "\"He was my student during his professional training in Systems and Computer Networks Engineering. During the time I had the opportunity to know him, he proved to be a disciplined student, committed to his academic development and with a genuine interest in learning, with an excellent command of technological tools. In addition, he has a collaborative attitude, outstanding work ethics and a great willingness to continuously learn, easily adapting to new technological environments. I am at your disposal to provide any additional information that may be required.\"",
            autor: "Ozmaro Parada",
            cargo: "Professor Engineer at UGB",
            fecha: "June 18, 2026"
        },
        menu: ["Home", "About me", "Academic background", "Technical skills", "Projects", "Recognitions", "My interests", "Recommendations"],
        cv: "Download CV",
        github: "GitHub",
        linkedin: "LinkedIn",
        contacto: "Contact"
    }
};

function cambiarIdioma(idioma) {
    const t = traducciones[idioma];

    // Actualizar href del CV según idioma (al inicio por seguridad)
    const enlaceCV = document.querySelector('.iconosSociales a[title="Descargar CV"]');
    if (enlaceCV) {
        if (idioma === 'en') {
            enlaceCV.setAttribute('href', 'curriculum/Developer - Josue Morales(ingles).pdf');
        } else {
            enlaceCV.setAttribute('href', 'curriculum/Developer - Josue Morales.pdf');
        }
    }

    // Menú principal
    document.querySelectorAll('.menuPrincipal ul li a').forEach((el, i) => {
        el.textContent = t.menu[i];
    });
    // Inicio
    document.querySelector('#inicio h1').innerHTML = t.inicio.h1;
    document.querySelector('.etiqueta-cargo').innerHTML = t.inicio.cargo;
    document.querySelector('.descripcion-intro').textContent = t.inicio.descripcion;
    // Sobre mí
    document.querySelector('#sobre-mi h2').textContent = t.sobreMi.titulo;
    const sobreMiPs = document.querySelectorAll('#sobre-mi p');
    sobreMiPs[0].textContent = t.sobreMi.p1;
    sobreMiPs[1].textContent = t.sobreMi.p2;
    // Formación académica
    document.querySelector('#formacion-academica h2').textContent = t.formacion.titulo;
    const formCards = document.querySelectorAll('#formacion-academica .card-formacion');
    formCards[0].querySelector('h3').textContent = t.formacion.card1.titulo;
    formCards[0].querySelectorAll('p')[0].textContent = t.formacion.card1.inst;
    formCards[0].querySelectorAll('p')[1].textContent = t.formacion.card1.fecha;
    formCards[1].querySelector('h3').textContent = t.formacion.card2.titulo;
    formCards[1].querySelectorAll('p')[0].textContent = t.formacion.card2.inst;
    formCards[1].querySelectorAll('p')[1].textContent = t.formacion.card2.fecha;
    // Habilidades técnicas
    document.querySelector('#habilidades h2').textContent = t.habilidades.titulo;
    const cardsHab = document.querySelectorAll('.card-habilidad');
    cardsHab[0].querySelector('h3').textContent = t.habilidades.lenguajes;
    cardsHab[1].querySelector('h3').textContent = t.habilidades.frameworks;
    cardsHab[2].querySelector('h3').textContent = t.habilidades.bd;
    cardsHab[3].querySelector('h3').textContent = t.habilidades.herramientas;
    // Proyectos
    document.querySelector('#proyectos h2').textContent = t.proyectos.titulo;
    const cardsProy = document.querySelectorAll('.card-proyecto');
    // Sivar Tours
    cardsProy[0].querySelector('h3').textContent = t.proyectos.sivar.titulo;
    cardsProy[0].querySelector('p').textContent = t.proyectos.sivar.desc;
    cardsProy[0].querySelector('.irGithub').textContent = t.proyectos.irGithub;
    // Calculadora Salarial
    cardsProy[1].querySelector('h3').textContent = t.proyectos.calculadora.titulo;
    cardsProy[1].querySelector('p').textContent = t.proyectos.calculadora.desc;
    cardsProy[1].querySelector('.irGithub').textContent = t.proyectos.irGithub;
    // Comunicado Digital
    cardsProy[2].querySelector('h3').textContent = t.proyectos.comunicado.titulo;
    cardsProy[2].querySelector('p').textContent = t.proyectos.comunicado.desc;
    cardsProy[2].querySelector('.irGithub').textContent = t.proyectos.irGithub;
    // Mis intereses
    document.querySelector('#mis-intereses h2').textContent = t.intereses.titulo;
    const cardsInteres = document.querySelectorAll('.card-interes');
    cardsInteres.forEach((el, i) => {
        el.textContent = t.intereses.cards[i];
    });

    // Recomendaciones frontend
    document.querySelector('#recomendaciones h2').textContent = t.recomendaciones.titulo;
    document.querySelector('.recomendacion-texto').textContent = t.recomendaciones.texto;
    document.querySelector('.recomendacion-autor strong').textContent = t.recomendaciones.autor;
    document.querySelector('.recomendacion-autor span').textContent = t.recomendaciones.cargo;
    document.querySelector('.recomendacion-fecha').textContent = t.recomendaciones.fecha;

    // Footer: CV, GitHub, LinkedIn, Contacto
    document.querySelector('.descargaCV').textContent = t.cv;
    document.querySelector('.github').textContent = t.github;
    document.querySelector('.linkedin').textContent = t.linkedin;
    document.querySelector('.contacto').textContent = t.contacto;
}

// Evento para el select de idioma
const selectIdioma = document.getElementById('seleccionIdioma2');
if (selectIdioma) {
    selectIdioma.addEventListener('change', (e) => {
        cambiarIdioma(e.target.value);
    });
    // Inicializar idioma por defecto
    cambiarIdioma(selectIdioma.value);

    // Lógica para cambiar el curriculum según idioma
    const enlaceCV = document.querySelector('.iconosSociales a[title="Descargar CV"]');
    if (enlaceCV) {
        enlaceCV.addEventListener('click', function (e) {
            // Obtener idioma actual
            const idioma = selectIdioma.value;
            // Cambiar href según idioma
            if (idioma === 'en') {
                this.setAttribute('href', 'curriculum/Developer - Josue Morales(ingles).pdf');
            } else {
                this.setAttribute('href', 'curriculum/Developer - Josue Morales.pdf');
            }
        });
    }
}

// Scroll suave y link activo dinámico

const sections = document.querySelectorAll(".contenido .seccion");
const navLinks = document.querySelectorAll(".nav-link");

function actualizarEnlaceActivo() {
    let current = sections.length ? sections[0].id : "";

    sections.forEach(section => {
        if (section.getBoundingClientRect().top <= 80) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", actualizarEnlaceActivo);
actualizarEnlaceActivo();

// Click en enlaces del menú - marcar como activo inmediatamente
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Modo dark y cambio de icono luna/sol
const iconoLuna = document.querySelector('.iconoLuna');
const contenido = document.querySelector('.contenido');

iconoLuna.addEventListener('click', () => {
    contenido.classList.toggle('dark-mode');
    if (iconoLuna.src.includes('luna.png')) {
        iconoLuna.src = 'imagen/sol.png';
    } else {
        iconoLuna.src = 'imagen/luna.png';
    }
});

// Carrusel de proyectos: botones de navegación
const btnIzq = document.querySelector('.carrusel-btn-izq');
const btnDer = document.querySelector('.carrusel-btn-der');
const carruselTrack = document.querySelector('.carrusel-track');

if (btnIzq && btnDer && carruselTrack) {
    const cardProyecto = carruselTrack.querySelector('.card-proyecto');
    const scrollAmount = () => {
        const gap = parseFloat(getComputedStyle(carruselTrack).columnGap) || 0;
        return cardProyecto ? cardProyecto.offsetWidth + gap : 320;
    };

    btnIzq.addEventListener('click', () => {
        carruselTrack.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
    });
    btnDer.addEventListener('click', () => {
        carruselTrack.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
    });

    const actualizarBotonesProyectos = () => {
        const maxScroll = carruselTrack.scrollWidth - carruselTrack.clientWidth;
        btnIzq.disabled = carruselTrack.scrollLeft <= 1;
        btnIzq.hidden = btnIzq.disabled;
        btnDer.disabled = carruselTrack.scrollLeft >= maxScroll - 1;
        btnDer.hidden = btnDer.disabled;
    };

    carruselTrack.addEventListener('scroll', actualizarBotonesProyectos);
    window.addEventListener('resize', actualizarBotonesProyectos);
    actualizarBotonesProyectos();
}

const reconocimientosTrack = document.querySelector('.reconocimientos-track');
const reconocimientosBtnIzq = document.querySelector('.reconocimientos-btn-izq');
const reconocimientosBtnDer = document.querySelector('.reconocimientos-btn-der');

if (reconocimientosTrack && reconocimientosBtnIzq && reconocimientosBtnDer) {
    const actualizarBotonesReconocimientos = () => {
        const maxScroll = reconocimientosTrack.scrollWidth - reconocimientosTrack.clientWidth;
        reconocimientosBtnIzq.disabled = reconocimientosTrack.scrollLeft <= 1;
        reconocimientosBtnIzq.hidden = reconocimientosBtnIzq.disabled;
        reconocimientosBtnDer.disabled = reconocimientosTrack.scrollLeft >= maxScroll - 1;
        reconocimientosBtnDer.hidden = reconocimientosBtnDer.disabled;
    };

    reconocimientosBtnIzq.addEventListener('click', () => {
        reconocimientosTrack.scrollBy({ left: -reconocimientosTrack.clientWidth, behavior: 'smooth' });
    });
    reconocimientosBtnDer.addEventListener('click', () => {
        reconocimientosTrack.scrollBy({ left: reconocimientosTrack.clientWidth, behavior: 'smooth' });
    });
    reconocimientosTrack.addEventListener('scroll', actualizarBotonesReconocimientos);
    window.addEventListener('resize', actualizarBotonesReconocimientos);
    actualizarBotonesReconocimientos();
}