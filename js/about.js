/* Página About: textos (EN / CA / ES), programas y fotos que van cambiando */
(function () {
    const DATA = window.PORTFOLIO_DATA;
    const texts = {
        en: {
            ab_kicker: "About Me",
            ab_title: "From the Catalan Pyrenees, with love",
            ab_intro: "I am a 3D Artist and Graphic Designer specializing in stylized environments and props, as well as organic and engaging visuals. I'm a cooperative person, always trying to make life easier for those around me.",
            ab_bach: "Technological Baccalaureate",
            ab_skills: "Skills",
            ab_team: "I also enjoy teamwork. Everyone has their own point of view, and sharing it while working together leads to better projects. I also love learning new things and passing on what I know.",
            ab_games_title: "My relationship with video games",
            ab_games_1: "I have been playing video games for as long as I can remember. We had a PlayStation 2 and I used to spend weekends playing with my father; I especially remember Crash Bandicoot and Spyro the Dragon.",
            ab_games_2: "Later on, my cousin and I would stay up late playing Black Ops 2 for as long as our grandma let us.",
            ab_games_3: "As I grew up, I started discovering even more amazing games. My favourites are Baldur's Gate 3, The Witcher 3, God of War and both The Last of Us games.",
            ab_games_4: "But what fascinates me most about video games is their visual side. Seeing incredible fantasy worlds full of colour and life is what brought me here, looking for my way into the industry.",
            ab_slot1_tag: "Save 1", ab_slot1: "Weekends with my dad",
            ab_slot2_tag: "Save 2", ab_slot2: "Late nights with my cousin",
            ab_slot3_tag: "Save 3", ab_slot3: "My favourites today",
            ab_town_title: "My hometown",
            ab_town_1: "I'm from La Seu d’Urgell, a town surrounded by mountains, rivers and forests. This landscape inspires all my projects.",
            ab_town_2: "But I'm not alone: I have three partners who help and guide me with my projects!",
            ab_hob_title: "My hobbies",
            ab_hob: "Apart from video games, I love playing football, being outdoors, listening to music and cooking. Sport helps me disconnect and clear my mind, and cooking for others fills my heart. Music brings it all together.",
            ab_end_title: "Shall we create something together?",
            ab_end_text: "You can find me here, or write me a letter.",
            ab_end_btn: "Contact me",
            ab_dish_1: "Braised pork cheek medallion with thyme potato parmentier",
            ab_dish_2: "Salmon tartare with teriyaki and sriracha sauce",
            ab_link_li: "See my professional profile",
            ab_link_as: "See my 3D portfolio",
            ab_link_cv: "View my résumé"
        },
        ca: {
            ab_kicker: "Sobre mi",
            ab_title: "Des del Pirineu català, amb amor",
            ab_intro: "Soc artista 3D i dissenyador gràfic, especialitzat en entorns i props estilitzats, i en visuals orgànics i atractius. Soc una persona cooperativa, que sempre intenta fer la vida més fàcil als qui m'envolten.",
            ab_bach: "Batxillerat Tecnològic",
            ab_skills: "Habilitats",
            ab_team: "També m'agrada treballar en equip. Cadascú té el seu punt de vista, i compartir-lo mentre es treballa conjuntament dona lloc a millors projectes. A més, m'encanta aprendre coses noves i ensenyar el que sé.",
            ab_games_title: "La meva relació amb els videojocs",
            ab_games_1: "Jugo a videojocs des que tinc memòria. Teníem la PlayStation 2 i passàvem els caps de setmana jugant amb el meu pare; recordo especialment el Crash Bandicoot i l'Spyro the Dragon.",
            ab_games_2: "Més endavant, el meu cosí i jo anàvem a dormir tard jugant al Black Ops 2 fins que l'àvia ens deixava.",
            ab_games_3: "Quan vaig créixer, vaig començar a descobrir jocs encara més increïbles. Els meus preferits són Baldur's Gate 3, The Witcher 3, God of War i The Last of Us (tots dos).",
            ab_games_4: "Però el que més em fascina dels videojocs és la part visual. Veure mons fantàstics increïbles, plens de color i de vida, és el que m'ha portat fins aquí, buscant el meu camí cap a la indústria.",
            ab_slot1_tag: "Partida 1", ab_slot1: "Caps de setmana amb el pare",
            ab_slot2_tag: "Partida 2", ab_slot2: "Nits llargues amb el meu cosí",
            ab_slot3_tag: "Partida 3", ab_slot3: "Els meus preferits d'ara",
            ab_town_title: "El meu poble",
            ab_town_1: "Soc de la Seu d’Urgell, un poble envoltat de muntanyes, rius i boscos. Aquest paisatge m'inspira en tots els meus projectes.",
            ab_town_2: "Però no estic sol: tinc tres companys que m'ajuden i em guien en els projectes!",
            ab_hob_title: "Les meves aficions",
            ab_hob: "A part dels videojocs, m'encanta jugar a futbol, estar a l'aire lliure, escoltar música i cuinar. L'esport m'ajuda a desconnectar i aclarir la ment, i cuinar per als altres m'omple el cor. La música ho uneix tot.",
            ab_end_title: "Creem alguna cosa junts?",
            ab_end_text: "Em pots trobar aquí, o escriure'm una carta.",
            ab_end_btn: "Contacta'm",
            ab_dish_1: "Medalló de galta de porc guisada amb parmentier de patata al timó",
            ab_dish_2: "Tàrtar de salmó amb salsa teriyaki i sriracha",
            ab_link_li: "Mira el meu perfil professional",
            ab_link_as: "Mira el meu portfolio 3D",
            ab_link_cv: "Consulta el meu currículum"
        },
        es: {
            ab_kicker: "Sobre mí",
            ab_title: "Desde el Pirineo catalán, con amor",
            ab_intro: "Soy artista 3D y diseñador gráfico, especializado en entornos y props estilizados, y en visuales orgánicos y atractivos. Soy una persona cooperativa, que siempre intenta hacer la vida más fácil a quienes me rodean.",
            ab_bach: "Bachillerato Tecnológico",
            ab_skills: "Habilidades",
            ab_team: "También disfruto del trabajo en equipo. Cada persona tiene su punto de vista, y compartirlo mientras se trabaja en conjunto da lugar a mejores proyectos. Además, me encanta aprender cosas nuevas y enseñar lo que sé.",
            ab_games_title: "Mi relación con los videojuegos",
            ab_games_1: "Juego a videojuegos desde que tengo memoria. Teníamos la PlayStation 2 y pasábamos los fines de semana jugando con mi padre; recuerdo especialmente Crash Bandicoot y Spyro the Dragon.",
            ab_games_2: "Más adelante, mi primo y yo nos íbamos a dormir tarde jugando a Black Ops 2 hasta que la abuela nos dejaba.",
            ab_games_3: "Al crecer, empecé a descubrir juegos todavía más increíbles. Mis favoritos son Baldur's Gate 3, The Witcher 3, God of War y The Last of Us (los dos).",
            ab_games_4: "Pero lo que más me fascina de los videojuegos es la parte visual. Ver mundos fantásticos increíbles, llenos de color y de vida, es lo que me ha traído hasta aquí, buscando mi camino en la industria.",
            ab_slot1_tag: "Partida 1", ab_slot1: "Fines de semana con mi padre",
            ab_slot2_tag: "Partida 2", ab_slot2: "Noches largas con mi primo",
            ab_slot3_tag: "Partida 3", ab_slot3: "Mis favoritos de ahora",
            ab_town_title: "Mi pueblo",
            ab_town_1: "Soy de La Seu d’Urgell, un pueblo rodeado de montañas, ríos y bosques. Este paisaje me inspira en todos mis proyectos.",
            ab_town_2: "Pero no estoy solo: ¡tengo tres compañeros que me ayudan y me guían en mis proyectos!",
            ab_hob_title: "Mis aficiones",
            ab_hob: "Además de los videojuegos, me encanta jugar al fútbol, estar al aire libre, escuchar música y cocinar. El deporte me ayuda a desconectar y despejar la mente, y cocinar para los demás me llena el corazón. La música lo une todo.",
            ab_end_title: "¿Creamos algo juntos?",
            ab_end_text: "Puedes encontrarme aquí, o escribirme una carta.",
            ab_end_btn: "Contáctame",
            ab_dish_1: "Medallón de carrillera de cerdo guisada con parmentier de patata al tomillo",
            ab_dish_2: "Tartar de salmón con salsa teriyaki y sriracha",
            ab_link_li: "Mira mi perfil profesional",
            ab_link_as: "Mira mi portfolio 3D",
            ab_link_cv: "Consulta mi currículum"
        }
    };
    Object.keys(texts).forEach((lang) => Object.assign(DATA.i18n[lang], texts[lang]));

    // Los programas de la página principal, sin repetir y sin movimiento
    const tools = document.getElementById("abTools");
    if (tools) {
        const all = [...DATA.toolsTopRow, ...DATA.toolsBottomRow];
        const unique = all.filter((tool, i) => all.findIndex((x) => x.name === tool.name) === i);
        tools.innerHTML = unique.map((tool) =>
            `<li class="orbit-box"><img src="${tool.icon}" alt="" /><span class="orbit-label">${tool.name}</span></li>`).join("");
    }

    // Marcos de los perros: las fotos cambian solo con el cursor encima
    const canHover = window.matchMedia("(hover: hover)").matches;
    document.querySelectorAll(".ab-arch").forEach((frame) => {
        const photos = [...frame.querySelectorAll("img")];
        let current = 0;
        let timer = null;
        const show = (i) => {
            photos[current].classList.remove("is-on");
            current = i % photos.length;
            photos[current].classList.add("is-on");
        };
        const stop = () => { clearInterval(timer); timer = null; show(0); };
        const start = () => {
            if (timer) return;
            show(current + 1);
            timer = setInterval(() => show(current + 1), 1600);
        };
        if (canHover) {
            frame.addEventListener("mouseenter", start);
            frame.addEventListener("mouseleave", stop);
            // Teclado: Intro o espacio pasan a la foto siguiente
            frame.addEventListener("click", (e) => { if (e.detail === 0) show(current + 1); });
        } else {
            // En el móvil no hay cursor: se cambia tocando
            frame.addEventListener("click", () => show(current + 1));
        }
    });
})();
