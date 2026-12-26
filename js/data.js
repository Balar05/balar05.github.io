/* ==========================================================================
   ARNAU BALASCH — PORTFOLIO DATA & TRANSLATIONS (EN / CA / ES)
   Edita aquí els projectes, els 3 props del visor 3D i l'enllaç de Formspree.
   ========================================================================== */

window.PORTFOLIO_DATA = {
    email: "arnaubalasch0506@gmail.com",

    /* Quan creïs el formulari gratuït a Formspree (https://formspree.io), enganxa
       aquí l'endpoint (ex: "https://formspree.io/f/xxxxxxxx").
       Mentre estigui buit, el botó obrirà el gestor de correu preomplert. */
    formspreeEndpoint: "",

    socials: {
        linkedin: "https://www.linkedin.com/in/arnaubalasch/",
        artstation: "https://www.artstation.com/balar05",
        cv: "https://drive.google.com/file/d/12GIczOy5hbxwDlpmNjX-xhOu3C3jWNVB/view?usp=sharing"
    },

    tools: {
        primary: ["Maya", "ZBrush", "Substance 3D Painter", "Unity", "Photoshop", "DaVinci Resolve"],
        secondary: ["Unreal Engine", "Figma", "Canva"]
    },

    /* ----------------------------------------------------------------------
       INTERACTIVE 3D PROP INSPECTOR (models/model.glb, model2.glb, model3.glb)
       'previewImg' és opcional: posa-hi un PNG retallat si vols que tregui el cap pels costats.
       ---------------------------------------------------------------------- */
    props: [
        {
            src: "models/model.glb",
            previewImg: "",
            bgWord: "AXE",
            name: { en: "Axe", ca: "Destral", es: "Hacha" },
            meta: "Maya · Substance 3D Painter",
            projectId: "medieval-tavern"
        },
        {
            src: "models/model2.glb",
            previewImg: "",
            bgWord: "PROP II",
            name: { en: "Prop II", ca: "Prop II", es: "Prop II" },
            meta: "Maya · ZBrush · Substance 3D Painter",
            projectId: "son-of-ithaca"
        },
        {
            src: "models/model3.glb",
            previewImg: "",
            bgWord: "PROP III",
            name: { en: "Prop III", ca: "Prop III", es: "Prop III" },
            meta: "Maya · Substance 3D Painter",
            projectId: "medieval-tavern"
        }
    ],

    /* ----------------------------------------------------------------------
       PROJECTS DATABASE (img/3d/ · img/dg/)
       Quan acabis 'Medieval Alley' o el 'TFG', canvia hidden: true -> false.
       ---------------------------------------------------------------------- */
    projects: [
        /* ===================== 3D PROJECTS ===================== */
        {
            id: "son-of-ithaca",
            discipline: "3d",
            filterKey: "environment",
            hidden: false,
            spanClass: "span-7",
            title: "Son of Ithaca",
            year: "2026",
            duration: { en: "4 months", ca: "4 mesos", es: "4 meses" },
            type: { en: "Videogame · Props & Environment", ca: "Videojoc · Props i Entorn", es: "Videojuego · Props y Entorno" },
            software: ["Maya", "ZBrush", "Substance 3D Painter", "Wave Engine"],
            artstation: "https://www.artstation.com/artwork/Wdl30G",
            cover: "img/3d/son_of_ithaca_cover.jpg",
            heroVideo: "", // Opcional: "img/3d/son_of_ithaca_loop.mp4"
            model: "",     // Opcional: "models/model2.glb"
            description: {
                en: "Son of Ithaca is an action-adventure game inspired by The Odyssey, where you play as Telemachus searching for his lost father, Odysseus. Guided by Athena, goddess of wisdom, players explore a mysterious island to earn divine powers through equippable masks, unlock the portal to the Underworld, and face the final trials.",
                ca: "Son of Ithaca és un videojoc d'acció i aventura inspirat en L'Odissea, on encarnes Telèmac a la recerca del seu pare desaparegut, Odisseu. Amb l'ajuda d'Atena, explores una illa misteriosa per aconseguir poders divins mitjançant màscares equipables, obrir el portal a l'Inframon i afrontar els reptes finals.",
                es: "Son of Ithaca es un videojuego de acción y aventura inspirado en La Odisea, donde encarnas a Telémaco en busca de su padre desaparecido, Odiseo. Con la ayuda de Atenea, exploras una isla misteriosa para obtener poderes divinos mediante máscaras equipables, abrir el portal al Inframundo y superar los retos finales."
            },
            role: {
                en: "Modeled stylized props and architectural assets including the Final Boss archway, cauldrons, flowers, vases, and modular railings and walls. Textured two enemies alongside teammates' props, creating custom moss tools in Substance 3D Painter. Placed and integrated the environment assets inside Wave Engine, our custom game engine.",
                ca: "Modelat de props estilitzats i peces arquitectòniques com l'arc del cap final, calders, flors, gerros, baranes i murs modulars. Texturitzat de dos enemics i props de companys creant eines pròpies de molsa a Substance 3D Painter. Col·locació i integració de l'escenari dins Wave Engine, el nostre motor propi.",
                es: "Modelado de props estilizados y piezas arquitectónicas como el arco del jefe final, calderos, flores, vasijas, barandillas y muros modulares. Texturizado de dos enemigos y props del equipo creando herramientas propias de musgo en Substance 3D Painter. Integración y montaje del nivel en Wave Engine, nuestro motor propio."
            },
            team: { en: "University Team · CITM (UPC)", ca: "Equip universitari · CITM (UPC)", es: "Equipo universitario · CITM (UPC)" },
            steps: [
                {
                    img: "img/3d/son_of_ithaca_step1.jpg",
                    title: { en: "I · Modular Assets & Props", ca: "I · Assets Modulars i Props", es: "I · Assets Modulares y Props" },
                    desc: { en: "Final Boss archway, railings, walls, vases & hero props.", ca: "Arc del cap final, baranes, murs, gerros i props.", es: "Arco del jefe final, barandillas, muros y vasijas." }
                },
                {
                    img: "img/3d/son_of_ithaca_step2.jpg",
                    title: { en: "II · Substance Moss Tool", ca: "II · Eina de Molsa a Substance", es: "II · Herramienta de Musgo" },
                    desc: { en: "Enemy & prop texturing with custom moss generator.", ca: "Texturitzat d'enemics i props amb generador de molsa.", es: "Texturizado de enemigos y props con generador de musgo." }
                },
                {
                    img: "img/3d/son_of_ithaca_step3.jpg",
                    title: { en: "III · Wave Engine Integration", ca: "III · Integració a Wave Engine", es: "III · Integración en Wave Engine" },
                    desc: { en: "Level dressing inside our custom game engine.", ca: "Muntatge del nivell dins el nostre motor propi.", es: "Montaje del nivel en nuestro motor propio." }
                }
            ],
            gallery: [
                { img: "img/3d/son_of_ithaca_detail1.jpg", caption: { en: "Wave Engine Environment", ca: "Entorn dins Wave Engine", es: "Entorno en Wave Engine" }, wide: true },
                { img: "img/3d/son_of_ithaca_detail2.jpg", caption: { en: "Final Boss Archway & Props", ca: "Arc del Cap Final i Props", es: "Arco del Jefe Final y Props" } },
                { img: "img/3d/son_of_ithaca_detail3.jpg", caption: { en: "Texturing & Custom Moss", ca: "Texturitzat i Molsa", es: "Texturizado y Musgo" } }
            ]
        },
        {
            id: "medieval-tavern",
            discipline: "3d",
            filterKey: "environment",
            hidden: false,
            spanClass: "span-5",
            title: "Medieval Tavern",
            year: "2025",
            duration: { en: "3 weeks", ca: "3 setmanes", es: "3 semanas" },
            type: { en: "3D Environment", ca: "Entorn 3D", es: "Entorno 3D" },
            software: ["Unity", "Maya", "ZBrush", "Substance 3D Painter"],
            artstation: "https://www.artstation.com/artwork/WdlrLQ",
            cover: "img/3d/tavern_cover.jpg",
            fallbackCover: "img/portada_3d.jpg",
            heroVideo: "", // Opcional: "img/3d/tavern_loop.mp4"
            model: "",     // Opcional: "models/model.glb"
            description: {
                en: "Final project for the 3D Environments course, created collaboratively with three classmates (Martí Mira, Marc Blánquez, and Manel Montes). Built as an atmospheric, game-ready medieval interior in Unity.",
                ca: "Projecte final de l'assignatura d'Entorns 3D, fet amb tres companys (Martí Mira, Marc Blánquez i Manel Montes). Un interior medieval atmosfèric preparat per a motor dins Unity.",
                es: "Proyecto final de la asignatura de Entornos 3D, creado junto a tres compañeros (Martí Mira, Marc Blánquez y Manel Montes). Un interior medieval atmosférico listo para motor en Unity."
            },
            role: {
                en: "Designed the initial 2D environment layout. Modeled (low and high poly) and textured key props and architecture including the main stone door and ceiling chandeliers. Created tileable floor and wall textures, configured particle systems, and handled the entire Unity lighting and lightmap baking.",
                ca: "Disseny del plànol 2D inicial de l'entorn. Modelat (low i high poly) i texturitzat de props i arquitectura com la porta principal de pedra i les aranyes del sostre. Creació de textures tileables per a terres i parets, sistema de partícules i tota la il·luminació i lightmaps a Unity.",
                es: "Diseño del plano 2D inicial del entorno. Modelado (low y high poly) y texturizado de props y arquitectura como la puerta principal de piedra y las lámparas de araña. Texturas tileables de suelo y paredes, sistema de partículas e iluminación completa con lightmaps en Unity."
            },
            team: { en: "With Martí Mira, Marc Blánquez & Manel Montes", ca: "Amb Martí Mira, Marc Blánquez i Manel Montes", es: "Con Martí Mira, Marc Blánquez y Manel Montes" },
            steps: [
                {
                    img: "img/3d/tavern_step1.jpg",
                    title: { en: "I · 2D Layout & Blockout", ca: "I · Plànol 2D i Blockout", es: "I · Plano 2D y Blockout" },
                    desc: { en: "Initial environment layout and scale validation.", ca: "Plànol inicial i validació d'escales.", es: "Plano inicial y validación de escalas." }
                },
                {
                    img: "img/3d/tavern_step2.jpg",
                    title: { en: "II · Props & Tileables", ca: "II · Props i Tileables", es: "II · Props y Tileables" },
                    desc: { en: "Main door, chandeliers, and tileable surfaces.", ca: "Porta principal, aranyes i textures tileables.", es: "Puerta principal, lámparas y texturas tileables." }
                },
                {
                    img: "img/3d/tavern_step3.jpg",
                    title: { en: "III · Lighting & Particles", ca: "III · Il·luminació i Partícules", es: "III · Iluminación y Partículas" },
                    desc: { en: "Baked lightmaps and warm candle VFX in Unity.", ca: "Lightmaps i partícules d'espelmes a Unity.", es: "Lightmaps y partículas de velas en Unity." }
                }
            ],
            gallery: [
                { img: "img/3d/tavern_detail1.jpg", fallback: "img/portada_3d.jpg", caption: { en: "Tavern Interior & Lighting", ca: "Interior i Il·luminació", es: "Interior e Iluminación" }, wide: true },
                { img: "img/3d/tavern_detail2.jpg", caption: { en: "Main Stone Door", ca: "Porta Principal de Pedra", es: "Puerta Principal de Piedra" } },
                { img: "img/3d/tavern_detail3.jpg", caption: { en: "Tileable Materials & Props", ca: "Materials Tileables i Props", es: "Materiales Tileables y Props" } }
            ]
        },
        {
            id: "dry-bowser",
            discipline: "3d",
            filterKey: "character",
            hidden: false,
            spanClass: "span-12",
            title: "Dry Bowser",
            year: "2024",
            duration: { en: "1 month", ca: "1 mes", es: "1 mes" },
            type: { en: "Character Sculpt", ca: "Esculpit de Personatge", es: "Esculpido de Personaje" },
            software: ["ZBrush"],
            artstation: "",
            cover: "img/3d/dry_bowser_cover.jpg",
            heroVideo: "",
            model: "",
            description: {
                en: "Created for the 3D Modeling course during the degree. Dry Bowser was sculpted and polypainted entirely in ZBrush using character references.",
                ca: "Creat per a l'assignatura de Modelat 3D del grau. Dry Bowser va ser esculpit i pintat completament a ZBrush a partir de referències.",
                es: "Creado para la asignatura de Modelado 3D del grado. Dry Bowser fue esculpido y pintado íntegramente en ZBrush a partir de referencias."
            },
            role: {
                en: "Solo character sculpt, detailing, and polypainting in ZBrush.",
                ca: "Esculpit complet, detallat i pintat en solitari a ZBrush.",
                es: "Esculpido completo, detallado y pintado en solitario en ZBrush."
            },
            team: { en: "Solo Project", ca: "Projecte individual", es: "Proyecto individual" },
            steps: [],
            gallery: [
                { img: "img/3d/dry_bowser_detail1.jpg", caption: { en: "Front Sculpt Render", ca: "Vista Frontal", es: "Vista Frontal" } },
                { img: "img/3d/dry_bowser_detail2.jpg", caption: { en: "Shell & Details", ca: "Closca i Detalls", es: "Caparazón y Detalles" } }
            ]
        },
        {
            /* OCULT FINS QUE L'ACABIS — Canvia hidden: false (i canvia Dry Bowser a span-5) */
            id: "medieval-alley",
            discipline: "3d",
            filterKey: "environment",
            hidden: true,
            spanClass: "span-7",
            title: "Medieval Alley",
            year: "2026",
            duration: { en: "In progress", ca: "En procés", es: "En proceso" },
            type: { en: "Unity Vignette", ca: "Escena Unity", es: "Escena Unity" },
            software: ["Unity", "Maya", "Substance 3D Painter"],
            artstation: "",
            cover: "img/3d/medieval_alley_cover.jpg",
            heroVideo: "",
            model: "",
            description: { en: "Work in progress.", ca: "En procés.", es: "En proceso." },
            role: { en: "Solo Project", ca: "Projecte individual", es: "Proyecto individual" },
            team: { en: "Solo Project", ca: "Projecte individual", es: "Proyecto individual" },
            steps: [],
            gallery: []
        },

        /* ===================== GRAPHIC DESIGN PROJECTS ===================== */
        {
            id: "farigola-brandbook",
            discipline: "dg",
            filterKey: "branding",
            hidden: false,
            spanClass: "span-7",
            title: "Farigola — Brandbook",
            year: "2025",
            duration: { en: "Brand Identity", ca: "Identitat de Marca", es: "Identidad de Marca" },
            type: { en: "Brandbook & Identity", ca: "Brandbook i Identitat", es: "Brandbook e Identidad" },
            software: ["Photoshop", "Figma", "Illustrator"],
            artstation: "",
            cover: "img/dg/farigola_cover.jpg",
            fallbackCover: "img/portada_dg.jpg",
            heroVideo: "",
            model: "",
            description: {
                en: "Visual identity manual and brandbook for Farigola: logo system, typography, color palette, botanical patterns, and stationery applications.",
                ca: "Manual d'identitat visual i brandbook per a Farigola: sistema de marca, tipografia, paleta cromàtica, patrons i papereria.",
                es: "Manual de identidad visual y brandbook para Farigola: sistema de marca, tipografía, paleta cromática, patrones y papelería."
            },
            role: {
                en: "Brand identity, editorial brandbook layout, and visual applications.",
                ca: "Identitat visual, maquetació editorial del brandbook i aplicacions.",
                es: "Identidad visual, maquetación editorial del brandbook y aplicaciones."
            },
            team: { en: "Solo Project", ca: "Projecte individual", es: "Proyecto individual" },
            steps: [
                {
                    img: "img/dg/farigola_step1.jpg",
                    title: { en: "I · Logo & Palette", ca: "I · Logotip i Paleta", es: "I · Logotipo y Paleta" },
                    desc: { en: "Logo construction and color guidelines.", ca: "Construcció de marca i color.", es: "Construcción de marca y color." }
                },
                {
                    img: "img/dg/farigola_step2.jpg",
                    title: { en: "II · Brandbook Layout", ca: "II · Brandbook", es: "II · Brandbook" },
                    desc: { en: "Editorial spreads and typography system.", ca: "Maquetació i sistema tipogràfic.", es: "Maquetación y sistema tipográfico." }
                },
                {
                    img: "img/dg/farigola_step3.jpg",
                    title: { en: "III · Applications", ca: "III · Aplicacions", es: "III · Aplicaciones" },
                    desc: { en: "Stationery and real-world mockups.", ca: "Papereria i aplicacions.", es: "Papelería y aplicaciones." }
                }
            ],
            gallery: [
                { img: "img/dg/farigola_detail1.jpg", fallback: "img/portada_dg.jpg", caption: { en: "Stationery & Pattern", ca: "Papereria i Patró", es: "Papelería y Patrón" }, wide: true },
                { img: "img/dg/farigola_detail2.jpg", caption: { en: "Brandbook Spreads", ca: "Pàgines del Brandbook", es: "Páginas del Brandbook" } },
                { img: "img/dg/farigola_detail3.jpg", caption: { en: "Typography & Color", ca: "Tipografia i Color", es: "Tipografía y Color" } }
            ]
        },
        {
            id: "la-seu-fc",
            discipline: "dg",
            filterKey: "sports",
            hidden: false,
            spanClass: "span-5",
            title: "La Seu FC",
            year: "2025",
            duration: { en: "Club Visual Design", ca: "Disseny del Club", es: "Diseño del Club" },
            type: { en: "Sports Graphic Design", ca: "Disseny Gràfic Esportiu", es: "Diseño Gráfico Deportivo" },
            software: ["Photoshop", "Figma", "Canva"],
            artstation: "",
            cover: "img/dg/laseufc_cover.jpg",
            heroVideo: "",
            model: "",
            description: {
                en: "Graphic design and visual communication created for football club La Seu FC: matchday graphics, posters, social media templates, and club visuals.",
                ca: "Disseny gràfic i comunicació visual per al club de futbol La Seu FC: cartells de partit, plantilles de xarxes i imatge del club.",
                es: "Diseño gráfico y comunicación visual para el club de fútbol La Seu FC: carteles de partido, plantillas de redes e imagen del club."
            },
            role: {
                en: "Social media templates, matchday posters, and visual communication assets.",
                ca: "Plantilles de xarxes, cartelleria de partit i peces visuals del club.",
                es: "Plantillas de redes, cartelería de partido y piezas visuales del club."
            },
            team: { en: "La Seu FC", ca: "La Seu FC", es: "La Seu FC" },
            steps: [
                {
                    img: "img/dg/laseufc_step1.jpg",
                    title: { en: "I · Templates", ca: "I · Plantilles", es: "I · Plantillas" },
                    desc: { en: "Consistent weekly matchday system.", ca: "Sistema setmanal per a xarxes.", es: "Sistema semanal para redes." }
                },
                {
                    img: "img/dg/laseufc_step2.jpg",
                    title: { en: "II · Matchday & Posters", ca: "II · Cartelleria", es: "II · Cartelería" },
                    desc: { en: "Match announcements and results.", ca: "Anuncis de partit i resultats.", es: "Anuncios de partido y resultados." }
                }
            ],
            gallery: [
                { img: "img/dg/laseufc_detail1.jpg", caption: { en: "Social Media Graphics", ca: "Gràfics per a Xarxes", es: "Gráficos para Redes" }, wide: true },
                { img: "img/dg/laseufc_detail2.jpg", caption: { en: "Matchday Posters", ca: "Cartells de Partit", es: "Carteles de Partido" } },
                { img: "img/dg/laseufc_detail3.jpg", caption: { en: "Club Visuals", ca: "Peces del Club", es: "Piezas del Club" } }
            ]
        },
        {
            /* OCULT FINS QUE ACABIS EL TFG */
            id: "tfg-design",
            discipline: "dg",
            filterKey: "branding",
            hidden: true,
            spanClass: "span-12",
            title: "TFG — Final Degree Project",
            year: "2026",
            duration: { en: "Final Degree Project", ca: "Treball de Fi de Grau", es: "Trabajo de Fin de Grado" },
            type: { en: "Graphic Design", ca: "Disseny Gràfic", es: "Diseño Gráfico" },
            software: ["Photoshop", "Figma"],
            artstation: "",
            cover: "img/dg/tfg_cover.jpg",
            heroVideo: "",
            model: "",
            description: { en: "Coming soon.", ca: "Pròximament.", es: "Próximamente." },
            role: { en: "Solo Project", ca: "Projecte individual", es: "Proyecto individual" },
            team: { en: "CITM – UPC", ca: "CITM – UPC", es: "CITM – UPC" },
            steps: [],
            gallery: []
        }
    ],

    /* ----------------------------------------------------------------------
       2D ART GALLERY (2d.html)
       ---------------------------------------------------------------------- */
    art2d: [
        {
            img: "img/2d/2d_01.jpg",
            fallback: "img/portada_2d.jpg",
            title: { en: "2D Game Art", ca: "Art 2D de Videojoc", es: "Arte 2D de Videojuego" },
            category: "2025 · 2D Art"
        },
        {
            img: "img/2d/2d_02.jpg",
            title: { en: "2D Piece II", ca: "Peça 2D II", es: "Pieza 2D II" },
            category: "2025 · 2D Art"
        },
        {
            img: "img/2d/2d_03.jpg",
            title: { en: "2D Piece III", ca: "Peça 2D III", es: "Pieza 2D III" },
            category: "2024 · 2D Art"
        }
    ],

    /* ----------------------------------------------------------------------
       SPARSE, DIRECT UI TRANSLATIONS (ZERO AI FILLER)
       ---------------------------------------------------------------------- */
    i18n: {
        en: {
            nav_home: "Home",
            nav_3d: "3D",
            nav_2d: "2D",
            nav_dg: "Graphic Design",
            nav_about: "About",
            nav_contact: "Contact",

            hero_role: "3D Prop & Environment Artist",
            hero_cta: "View Projects",
            hero_contact: "Write to Me",
            hero_continue: "Continue",

            sec_spec_title: "Two Disciplines",
            spec_3d_title: "3D Art",
            spec_3d_btn: "See 3D Work",
            spec_dg_title: "Graphic Design",
            spec_dg_btn: "See Graphic Design",
            spec_2d_prefix: "Also:",
            spec_2d_link: "2D Art Gallery",

            sec_projects_title: "Featured Projects",
            filter_all: "All",
            filter_env: "Environments",
            filter_char: "Character",
            btn_all_projects: "See All 3D Projects",
            card_open: "Open Project",
            card_flip_tip: "Specs",

            sec_props_title: "Props",
            prop_prev: "Previous",
            prop_next: "Next",
            btn_view_project: "View Project",

            about_hi: "Hi, I'm",
            artist_bio_p1: "I am a 3D artist and graphic designer finishing a Bachelor's Degree in Video Game Design and Development at CITM (UPC). On the 3D side, I specialize in creating stylized environments and props that bring game worlds to life.",
            artist_bio_p2: "On the graphic design side, I enjoy crafting clear, engaging visuals that communicate ideas effectively. Outside of work, I love playing football, listening to music, and playing video games—all of which inspire my projects as I aim to immerse the audience.",
            tools_main: "Main Tools",
            tools_secondary: "Secondary",
            btn_more_about: "More About Me",

            contact_title: "Write to Me",
            btn_copy: "Copy",
            btn_copied: "Copied",
            form_name: "Name",
            form_email: "Email",
            form_msg: "Message",
            form_name_ph: "Your name",
            form_email_ph: "your@email.com",
            form_msg_ph: "Tell me about your project or team...",
            form_submit: "Send Letter",
            form_note_mailto: "Opens your email client.",
            form_sending: "Sending...",
            form_sent: "Sent. Thank you!",
            form_error: "Could not send. Use the email address above.",

            page_3d_title: "3D Environments &",
            page_3d_accent: "Props",
            page_dg_title: "Graphic",
            page_dg_accent: "Design",
            dg_cta: "Projects",
            dg_see_3d: "Also see 3D Portfolio",
            page_2d_title: "2D",
            page_2d_accent: "Art",
            about_page_title: "About",
            about_page_accent: "Arnau",
            edu_label: "Education",
            edu_title: "Bachelor's Degree in Video Game Design and Development",
            edu_place: "CITM — Universitat Politècnica de Catalunya (UPC)",

            proj_back: "Back",
            proj_overview: "Overview",
            proj_role: "My Role",
            proj_specs: "Details",
            spec_year: "Year",
            spec_duration: "Duration",
            spec_type: "Type",
            spec_team: "Team",
            spec_tools: "Software",
            btn_artstation: "View on ArtStation",
            proj_process: "Process",
            proj_gallery: "Gallery",
            proj_viewer: "3D Preview",
            pager_prev: "Previous",
            pager_next: "Next"
        },
        ca: {
            nav_home: "Inici",
            nav_3d: "3D",
            nav_2d: "2D",
            nav_dg: "Disseny Gràfic",
            nav_about: "Sobre mi",
            nav_contact: "Contacte",

            hero_role: "Artista 3D de Props i Entorns",
            hero_cta: "Veure Projectes",
            hero_contact: "Escriu-me",
            hero_continue: "Continuar",

            sec_spec_title: "Dues Disciplines",
            spec_3d_title: "Art 3D",
            spec_3d_btn: "Veure Treballs 3D",
            spec_dg_title: "Disseny Gràfic",
            spec_dg_btn: "Veure Disseny Gràfic",
            spec_2d_prefix: "També:",
            spec_2d_link: "Galeria d'Art 2D",

            sec_projects_title: "Projectes Destacats",
            filter_all: "Tots",
            filter_env: "Entorns",
            filter_char: "Personatges",
            btn_all_projects: "Tots els projectes 3D",
            card_open: "Veure Projecte",
            card_flip_tip: "Fitxa",

            sec_props_title: "Props",
            prop_prev: "Anterior",
            prop_next: "Següent",
            btn_view_project: "Veure Projecte",

            about_hi: "Hola, sóc l'",
            artist_bio_p1: "Sóc artista 3D i dissenyador gràfic acabant el Grau en Disseny i Desenvolupament de Videojocs al CITM (UPC). En l'àmbit del 3D m'especialitzo en entorns i props estilitzats perquè els mons de joc cobrin vida.",
            artist_bio_p2: "En disseny gràfic gaudeixo creant visuals clars i atractius que comuniquin bé la idea. Fora de la pantalla m'apassiona jugar a futbol, escoltar música i jugar a videojocs—tot això inspira els meus projectes buscant submergir qui els mira.",
            tools_main: "Eines Principals",
            tools_secondary: "Secundàries",
            btn_more_about: "Més sobre mi",

            contact_title: "Escriu-me",
            btn_copy: "Copiar",
            btn_copied: "Copiat",
            form_name: "Nom",
            form_email: "Correu",
            form_msg: "Missatge",
            form_name_ph: "El teu nom",
            form_email_ph: "el-teu@correu.com",
            form_msg_ph: "Explica'm sobre el teu projecte o equip...",
            form_submit: "Enviar Carta",
            form_note_mailto: "Obre el teu gestor de correu.",
            form_sending: "Enviant...",
            form_sent: "Enviat. Moltes gràcies!",
            form_error: "No s'ha pogut enviar. Escriu-me directament al correu.",

            page_3d_title: "Entorns 3D i",
            page_3d_accent: "Props",
            page_dg_title: "Disseny",
            page_dg_accent: "Gràfic",
            dg_cta: "Projectes",
            dg_see_3d: "Veure també Portfoli 3D",
            page_2d_title: "Art",
            page_2d_accent: "2D",
            about_page_title: "Sobre",
            about_page_accent: "Arnau",
            edu_label: "Formació",
            edu_title: "Grau en Disseny i Desenvolupament de Videojocs",
            edu_place: "CITM — Universitat Politècnica de Catalunya (UPC)",

            proj_back: "Tornar",
            proj_overview: "Descripció",
            proj_role: "El meu rol",
            proj_specs: "Fitxa",
            spec_year: "Any",
            spec_duration: "Durada",
            spec_type: "Tipus",
            spec_team: "Equip",
            spec_tools: "Software",
            btn_artstation: "Veure a ArtStation",
            proj_process: "Procés",
            proj_gallery: "Galeria",
            proj_viewer: "Vista 3D",
            pager_prev: "Anterior",
            pager_next: "Següent"
        },
        es: {
            nav_home: "Inicio",
            nav_3d: "3D",
            nav_2d: "2D",
            nav_dg: "Diseño Gráfico",
            nav_about: "Sobre mí",
            nav_contact: "Contacto",

            hero_role: "Artista 3D de Props y Entornos",
            hero_cta: "Ver Proyectos",
            hero_contact: "Escríbeme",
            hero_continue: "Continuar",

            sec_spec_title: "Dos Disciplinas",
            spec_3d_title: "Arte 3D",
            spec_3d_btn: "Ver Trabajos 3D",
            spec_dg_title: "Diseño Gráfico",
            spec_dg_btn: "Ver Diseño Gráfico",
            spec_2d_prefix: "También:",
            spec_2d_link: "Galería de Arte 2D",

            sec_projects_title: "Proyectos Destacados",
            filter_all: "Todos",
            filter_env: "Entornos",
            filter_char: "Personajes",
            btn_all_projects: "Todos los proyectos 3D",
            card_open: "Ver Proyecto",
            card_flip_tip: "Ficha",

            sec_props_title: "Props",
            prop_prev: "Anterior",
            prop_next: "Siguiente",
            btn_view_project: "Ver Proyecto",

            about_hi: "Hola, soy",
            artist_bio_p1: "Soy artista 3D y diseñador gráfico terminando el Grado en Diseño y Desarrollo de Videojuegos en el CITM (UPC). En 3D me especializo en entornos y props estilizados que dan vida a mundos de juego.",
            artist_bio_p2: "En diseño gráfico disfruto creando visuales claros y atractivos que comuniquen la idea con eficacia. Fuera del trabajo me encanta jugar al fútbol, escuchar música y jugar a videojuegos—todo ello inspira mis proyectos buscando sumergir al espectador.",
            tools_main: "Herramientas",
            tools_secondary: "Secundarias",
            btn_more_about: "Más sobre mí",

            contact_title: "Escríbeme",
            btn_copy: "Copiar",
            btn_copied: "Copiado",
            form_name: "Nombre",
            form_email: "Correo",
            form_msg: "Mensaje",
            form_name_ph: "Tu nombre",
            form_email_ph: "tu@correo.com",
            form_msg_ph: "Cuéntame sobre tu proyecto o equipo...",
            form_submit: "Enviar Carta",
            form_note_mailto: "Abre tu cliente de correo.",
            form_sending: "Enviando...",
            form_sent: "Enviado. ¡Muchas gracias!",
            form_error: "No se pudo enviar. Escríbeme al correo de arriba.",

            page_3d_title: "Entornos 3D y",
            page_3d_accent: "Props",
            page_dg_title: "Diseño",
            page_dg_accent: "Gráfico",
            dg_cta: "Proyectos",
            dg_see_3d: "Ver también Portafolio 3D",
            page_2d_title: "Arte",
            page_2d_accent: "2D",
            about_page_title: "Sobre",
            about_page_accent: "Arnau",
            edu_label: "Formación",
            edu_title: "Grado en Diseño y Desarrollo de Videojuegos",
            edu_place: "CITM — Universitat Politècnica de Catalunya (UPC)",

            proj_back: "Volver",
            proj_overview: "Descripción",
            proj_role: "Mi rol",
            proj_specs: "Ficha",
            spec_year: "Año",
            spec_duration: "Duración",
            spec_type: "Tipo",
            spec_team: "Equipo",
            spec_tools: "Software",
            btn_artstation: "Ver en ArtStation",
            proj_process: "Proceso",
            proj_gallery: "Galería",
            proj_viewer: "Vista 3D",
            pager_prev: "Anterior",
            pager_next: "Siguiente"
        }
    }
};
