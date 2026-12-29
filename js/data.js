/* ==========================================================================
   ARNAU BALASCH — PORTFOLIO DATA & TRANSLATIONS (EN / CA / ES)
   ========================================================================== */

window.PORTFOLIO_DATA = {
    email: "arnaubalasch0506@gmail.com",
    formspreeEndpoint: "",

    socials: {
        linkedin: "https://www.linkedin.com/in/arnaubalasch/",
        artstation: "https://www.artstation.com/balar05",
        cv: "https://drive.google.com/file/d/12GIczOy5hbxwDlpmNjX-xhOu3C3jWNVB/view?usp=sharing"
    },

    /* Iconos d'eines en moviment (posa els teus PNG a img/icons/*.png) */
    toolsTopRow: [
        { name: "Maya", code: "My", icon: "img/icons/maya.png" },
        { name: "ZBrush", code: "Zb", icon: "img/icons/zbrush.png" },
        { name: "Substance", code: "Sp", icon: "img/icons/substance.png" },
        { name: "Unity", code: "Un", icon: "img/icons/unity.png" },
        { name: "Photoshop", code: "Ps", icon: "img/icons/photoshop.png" }
    ],
    toolsBottomRow: [
        { name: "DaVinci", code: "Dr", icon: "img/icons/davinci.png" },
        { name: "Unreal", code: "Ue", icon: "img/icons/unreal.png" },
        { name: "Figma", code: "Fg", icon: "img/icons/figma.png" },
        { name: "Canva", code: "Cv", icon: "img/icons/canva.png" },
        { name: "Maya", code: "My", icon: "img/icons/maya.png" }
    ],

    /* Props del visor 3D */
    props: [
        { src: "models/model.glb", bgWord: "AXE", poster: "img/props/model.webp" },
        { src: "models/model2.glb", bgWord: "PROP II", poster: "img/props/model2.webp" },
        { src: "models/model3.glb", bgWord: "PROP III" }
    ],

    /* Projectes (img/3d/ · img/dg/)

       OPCIONS DE CADA PROJECTE
       showDuration: false  → amaga la durada
       showTeam: false      → amaga l'equip
       videos: ["https://youtu.be/XXXXXXXXXXX"]   (també { url: "...", caption: { en, ca, es } })
       columns: 3           → columnes del mosaic (opcional)
       A la galeria, wide: true fa que una imatge ocupi 2 columnes. La resta és automàtic. */
    projects: [
        {
            id: "son-of-ithaca",
            discipline: "3d",
            hidden: false,
            spanClass: "span-7",
            columns: 2,
            title: "Son of Ithaca",
            year: "2026",
            duration: { en: "4 months", ca: "4 mesos", es: "4 meses" },
            type: { en: "Videogame · Props & Environment", ca: "Videojoc · Props i Entorn", es: "Videojuego · Props y Entorno" },
            software: ["Maya", "ZBrush", "Substance 3D Painter", "Wave Engine"],
            artstation: "https://www.artstation.com/artwork/Wdl30G",
            cover: "img/3d/ithaca/son_of_ithaca_cover.jpg",
            heroVideo: "",
            model: "",
            showDuration: true,
            showTeam: true,
            videos: ["https://youtu.be/PYzuc0fsHpM"],
            description: {
                en: "Action-adventure game inspired by The Odyssey, where you play as Telemachus searching for his lost father, Odysseus, across a mysterious island to unlock the portal to the Underworld.",
                ca: "Videojoc d'acció i aventura inspirat en L'Odissea, on encarnes Telèmac buscant el seu pare Odisseu en una illa misteriosa fins obrir el portal a l'Inframon.",
                es: "Videojuego de acción y aventura inspirado en La Odisea, donde encarnas a Telémaco en busca de su padre Odiseo hasta abrir el portal al Inframundo."
            },
            role: {
                en: "Modeled stylized props and architecture (Final Boss archway, cauldrons, vases, modular walls and railings). Textured two enemies and team props with custom moss tools in Substance 3D Painter, and integrated the assets in Wave Engine.",
                ca: "Modelat de props i arquitectura (arc del cap final, calders, gerros, murs i baranes modulars). Texturitzat de dos enemics i props amb eines pròpies de molsa a Substance 3D Painter, i integració a Wave Engine.",
                es: "Modelado de props y arquitectura (arco del jefe final, calderos, vasijas, muros y barandillas modulares). Texturizado de dos enemigos y props con herramientas propias de musgo en Substance 3D Painter, e integración en Wave Engine."
            },
            team: { en: "CITM (UPC) Team", ca: "Equip CITM (UPC)", es: "Equipo CITM (UPC)" },
            steps: [
                {
                    img: "img/3d/ithaca/son_of_ithaca_step1.jpg",
                    title: { en: "I · Modular Assets & Props", ca: "I · Assets Modulars i Props", es: "I · Assets Modulares y Props" },
                    desc: { en: "Final Boss archway, railings, walls & vases.", ca: "Arc del cap final, baranes, murs i gerros.", es: "Arco del jefe final, barandillas y muros." }
                },
                {
                    img: "img/3d/ithaca/son_of_ithaca_step2.jpg",
                    title: { en: "II · Substance Moss Tool", ca: "II · Eina de Molsa", es: "II · Herramienta de Musgo" },
                    desc: { en: "Custom procedural moss setup in Substance 3D.", ca: "Generador propi de molsa a Substance 3D.", es: "Generador propio de musgo en Substance 3D." }
                },
                {
                    img: "img/3d/ithaca/son_of_ithaca_step3.jpg",
                    title: { en: "III · Wave Engine", ca: "III · Wave Engine", es: "III · Wave Engine" },
                    desc: { en: "Level dressing inside our custom engine.", ca: "Integració dins el nostre motor propi.", es: "Integración en nuestro motor propio." }
                }
            ],
            gallery: [
                { img: "img/3d/ithaca/son_of_ithaca_detail1.jpg", caption: { en: "Wave Engine Environment", ca: "Entorn a Wave Engine", es: "Entorno en Wave Engine" }, wide: true },
                { img: "img/3d/ithaca/son_of_ithaca_detail2.jpg", caption: { en: "Final Boss Archway & Props", ca: "Arc del Cap Final i Props", es: "Arco del Jefe Final y Props" } },
                { img: "img/3d/ithaca/son_of_ithaca_detail3.jpg", caption: { en: "Enemy Texturing & Moss", ca: "Texturitzat i Molsa", es: "Texturizado y Musgo" } },
                { img: "img/3d/ithaca/son_of_ithaca_detail4.jpg", caption: { en: "Enemy Texturing & Moss", ca: "Texturitzat i Molsa", es: "Texturizado y Musgo" }, wide:true },
                { img: "img/3d/ithaca/son_of_ithaca_detail5.jpg", caption: { en: "Enemy Texturing & Moss", ca: "Texturitzat i Molsa", es: "Texturizado y Musgo" } },
                { img: "img/3d/ithaca/son_of_ithaca_detail6.jpg", caption: { en: "Enemy Texturing & Moss", ca: "Texturitzat i Molsa", es: "Texturizado y Musgo" } },
                { img: "img/3d/ithaca/Son of Ithaca - Small Props.jpg", caption: { en: "Enemy Texturing & Moss", ca: "Texturitzat i Molsa", es: "Texturizado y Musgo" }, wide: true },
                { img: "img/3d/ithaca/Son of Ithaca - Architectural Props.jpg", caption: { en: "Enemy Texturing & Moss", ca: "Texturitzat i Molsa", es: "Texturizado y Musgo" }, wide:true },
                { img: "img/3d/ithaca/Son of Ithaca - Modular Props.jpg", caption: { en: "Enemy Texturing & Moss", ca: "Texturitzat i Molsa", es: "Texturizado y Musgo" } },
                { img: "img/3d/ithaca/Son of Ithaca - Textured Props.jpg", caption: { en: "Enemy Texturing & Moss", ca: "Texturitzat i Molsa", es: "Texturizado y Musgo" } }
            ]
        },
        {
            id: "medieval-tavern",
            discipline: "3d",
            hidden: false,
            spanClass: "span-5",
            title: "Medieval Tavern",
            year: "2025",
            duration: { en: "3 weeks", ca: "3 setmanes", es: "3 semanas" },
            type: { en: "3D Environment", ca: "Entorn 3D", es: "Entorno 3D" },
            software: ["Unity", "Maya", "ZBrush", "Substance 3D Painter"],
            artstation: "https://www.artstation.com/artwork/WdlrLQ",
            cover: "img/3d/tavern/tavern_cover.jpg",
            fallbackCover: "img/portada_3d.jpg",
            heroVideo: "",
            model: "",
            showDuration: true,
            showTeam: true,
            videos: ["https://youtu.be/f40LHoDt3lk"],
            description: {
                en: "Final project for the 3D Environments course, created with three classmates (Martí Mira, Marc Blánquez, and Manel Montes). An atmospheric medieval interior built in Unity.",
                ca: "Projecte final de l'assignatura d'Entorns 3D, creat amb Martí Mira, Marc Blánquez i Manel Montes. Un interior medieval atmosfèric muntat a Unity.",
                es: "Proyecto final de la asignatura de Entornos 3D, creado junto a Martí Mira, Marc Blánquez y Manel Montes. Interior medieval atmosférico en Unity."
            },
            role: {
                en: "2D environment layout, low/high-poly modeling and texturing of props, tileable floor and wall textures, particle systems, and scene Unity lighting and lightmaps.",
                ca: "Plànol 2D inicial, modelat low/high poly i texturitzat de props, textures tilejables, sistema de partícules i la il·luminació i lightmaps de l'escena a Unity.",
                es: "Plano 2D inicial, modelado low/high poly y texturizado de props, texturas tileables, partículas e iluminación y lightmaps de la escena en Unity."
            },
            team: { en: "With Martí Mira, Marc Blánquez & Manel Montes", ca: "Amb Martí Mira, Marc Blánquez i Manel Montes", es: "Con Martí Mira, Marc Blánquez y Manel Montes" },
            steps: [
                {
                    img: "img/3d/tavern/tavern_step1.jpg",
                    title: { en: "2D Layout & Blockout", ca: "Plànol 2D i Blockout", es: "Plano 2D y Blockout" },
                    desc: { en: "Environment floorplan and scale blockout.", ca: "Plànol de l'entorn i blockout.", es: "Plano del entorno y blockout." },
                    wide: true
                },
                {
                    img: "img/3d/tavern/fusta.jpg",
                    title: { en: "Wood tilable texture", ca: "Textura tilejable de fusta", es: "Textura tileable de madera" },
                    desc: { en: "Made with ZBrush, Photoshop and Substance 3D Painter.", ca: "Feta amb ZBrush, Photoshop i Substance 3D Painter.", es: "Creada con ZBrush, Photoshop i Substance 3D Painter." }
                },
                {
                    img: "img/3d/tavern/wall.jpg",
                    title: { en: "Wall tilable texture", ca: "Textura tilejable de paret", es: "Textura tileable de pared" },
                    desc: { en: "Made with Photohsop and Substance 3D Painter.", ca: "Feta amb Photoshop i Substance 3D Painter.", es: "Creada con Photoshop i Substance 3D Painter." }
                },
            ],
            columns: 2,
            gallery: [
                { img: "img/3d/tavern/tavern_detail1.jpg", caption: { en: "Tavern Interior & Lighting", ca: "Interior i Il·luminació", es: "Interior e Iluminación" }, wide: true },
                { img: "img/3d/tavern/tavern_detail2.jpg", caption: { en: "Props render", ca: "Render dels props", es: "Render de los props" }, wide: true },
                { img: "img/3d/tavern/tavern_detail3.jpg", caption: { en: "Main door and tables", ca: "Porta principal i taules", es: "Puerta principal y mesas" }, wide: false },
                { img: "img/3d/tavern/tavern_detail4.jpg", caption: { en: "Balcony view", ca: "Vista des del balcó", es: "Vista desde el balcón" }, wide: false },
                { img: "img/3d/tavern/tavern_detail5.jpg", caption: { en: "Counter", ca: "Barra", es: "Barra" }, wide: true },
            ]
        },
        {
            id: "dry-bowser",
            discipline: "3d",
            hidden: false,
            spanClass: "span-12",
            columns: 1,
            title: "Dry Bowser",
            year: "2024",
            duration: { en: "1 month", ca: "1 mes", es: "1 mes" },
            type: { en: "Character Sculpt", ca: "Esculpit de Personatge", es: "Esculpido de Personaje" },
            software: ["ZBrush"],
            artstation: "",
            cover: "img/3d/bowser/BowserCover.jpg",
            heroVideo: "",
            model: "",
            showDuration: true,
            showTeam: false,
            videos: [],
            description: {
                en: "3D Modeling course project. Dry Bowser sculpted and polypainted entirely in ZBrush from reference.",
                ca: "Projecte de l'assignatura de Modelat 3D. Dry Bowser esculpit i pintat completament a ZBrush a partir de referències.",
                es: "Proyecto de la asignatura de Modelado 3D. Dry Bowser esculpido y pintado íntegramente en ZBrush desde referencias."
            },
            role: {
                en: "Solo character sculpt, detailing, and polypainting in ZBrush.",
                ca: "Esculpit complet, detallat i pintat en solitari a ZBrush.",
                es: "Esculpido completo, detallado y pintado en solitario en ZBrush."
            },
            team: { en: "Solo Project", ca: "Individual", es: "Individual" },
            steps: [],
            gallery: [
                { img: "img/3d/bowser/Bowser_Turnaround.jpg", caption: { en: "Turnaround", ca: "Turnaround", es: "Turnaround" } },
                { img: "img/3d/bowser/Bowser1.jpg", caption: { en: "Front view", ca: "Vista frontal", es: "Vista frontal" } },
                { img: "img/3d/bowser/Bowser2.jpg", caption: { en: "Back view", ca: "Vista de radere", es: "Vista de atrás" } },
                { img: "img/3d/bowser/Bowser3.jpg", caption: { en: "Details", ca: "Detalls", es: "Detalles" } }
            ]
        },
        {
            id: "medieval-alley",
            discipline: "3d",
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
            showDuration: true,
            showTeam: false,
            videos: [],
            description: { en: "Work in progress.", ca: "En procés.", es: "En proceso." },
            role: { en: "Solo Project", ca: "Individual", es: "Individual" },
            team: { en: "Solo Project", ca: "Individual", es: "Individual" },
            steps: [],
            gallery: []
        },

        /* ===================== GRAPHIC DESIGN PROJECTS ===================== */
        {
            id: "farigola-brandbook",
            discipline: "dg",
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
            showDuration: false,
            showTeam: false,
            videos: [],
            description: {
                en: "Visual identity manual and brandbook for Farigola: logo system, typography, color palette, patterns, and stationery applications.",
                ca: "Manual d'identitat visual i brandbook per a Farigola: sistema de marca, tipografia, paleta cromàtica, patrons i papereria.",
                es: "Manual de identidad visual y brandbook para Farigola: sistema de marca, tipografía, paleta cromática, patrones y papelería."
            },
            role: {
                en: "Brand identity, editorial brandbook layout, and visual applications.",
                ca: "Identitat visual, maquetació editorial del brandbook i aplicacions.",
                es: "Identidad visual, maquetación editorial del brandbook y aplicaciones."
            },
            team: { en: "Solo Project", ca: "Individual", es: "Individual" },
            steps: [
                {
                    img: "img/dg/farigola_step1.jpg",
                    title: { en: "I · Logo & Palette", ca: "I · Logotip i Paleta", es: "I · Logotipo y Paleta" },
                    desc: { en: "Logo construction and color rules.", ca: "Construcció de marca i color.", es: "Construcción de marca y color." }
                },
                {
                    img: "img/dg/farigola_step2.jpg",
                    title: { en: "II · Brandbook Layout", ca: "II · Brandbook", es: "II · Brandbook" },
                    desc: { en: "Editorial spreads and typography.", ca: "Maquetació i tipografia.", es: "Maquetación y tipografía." }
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
            hidden: false,
            spanClass: "span-5",
            title: "La Seu FC",
            year: "2025",
            duration: { en: "1 month", ca: "1 mes", es: "1 mes" },
            type: { en: "Sports Graphic Design", ca: "Disseny Gràfic Esportiu", es: "Diseño Gráfico Deportivo" },
            software: ["Photoshop", "Figma", "Canva"],
            artstation: "",
            cover: "img/dg/seu/laseufc_cover.jpg",
            heroVideo: "",
            model: "",
            showDuration: false,
            showTeam: false,
            videos: [],
            description: {
                en: "Graphic design and visual communication created for La Seu FC: matchday posts, social media templates, and club visuals.",
                ca: "Disseny gràfic i comunicació visual per a La Seu FC: publicacions de partit, plantilles de xarxes i imatge del club.",
                es: "Diseño gráfico y comunicación visual para La Seu FC: publicaciones de partido, plantillas de redes e imagen del club."
            },
            role: {
                en: "Social media templates, matchday posters, and club visual assets.",
                ca: "Plantilles de xarxes, cartelleria de partit i peces visuals del club.",
                es: "Plantillas de redes, cartelería de partido y piezas visuales del club."
            },
            team: { en: "La Seu FC", ca: "La Seu FC", es: "La Seu FC" },
            steps: [
                {
                    img: "img/dg/seu/laseufc_step1.jpg",
                    title: { en: "Shirt raw picture", ca: "Fotografia de la samarreta", es: "Fotografía de la camiseta" },
                    //desc: { en: "Weekly matchday social templates.", ca: "Plantilles setmanals de xarxes.", es: "Plantillas semanales de redes." }
                },
                {
                    img: "img/dg/seu/laseufc_step2.jpg",
                    title: { en: "II · Matchday & Posters", ca: "II · Cartelleria", es: "II · Cartelería" },
                    desc: { en: "Match announcements and results.", ca: "Anuncis de partit i resultats.", es: "Anuncios de partido y resultados." }
                }
            ],
            gallery: [
                { img: "img/dg/seu/laseufc_detail1.jpg", caption: { en: "Important match call-up", ca: "Convocatòria per partit important", es: "Convocatória para un partido importante" }, wide: false },
                { img: "img/dg/seu/laseufc_detail2.jpg", caption: { en: "Matchday result", ca: "Resultat del partit", es: "Resultado del partido" }, wide: false},
                { img: "img/dg/seu/laseufc_detail3.jpg", caption: { en: "Holliday post", ca: "Publicació per la diada", es: "Publicación para festivo" }, wide: false},
                { img: "img/dg/seu/laseufc_detail4.jpg", caption: { en: "Starting eleven", ca: "Onze inicial", es: "Once inicial" } },
                { img: "img/dg/seu/laseufc_detail5.JPG", caption: { en: "Presentation cover", ca: "Portada de la presentació", es: "Portada de la presentación" } },
                { img: "img/dg/seu/laseufc_detail6.JPG", caption: { en: "Formation", ca: "Sistema", es: "Sistema" } },
                { img: "img/dg/seu/laseufc_detail7.jpg", caption: { en: "Players' call-up", ca: "Convocatòria pels jugadors", es: "Convocatória para los jugadores" } },
            ]
        },
        {
            id: "tfg-design",
            discipline: "dg",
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
            showDuration: false,
            showTeam: true,
            videos: [],
            description: { en: "Coming soon.", ca: "Pròximament.", es: "Próximamente." },
            role: { en: "Solo Project", ca: "Individual", es: "Individual" },
            team: { en: "CITM – UPC", ca: "CITM – UPC", es: "CITM – UPC" },
            steps: [],
            gallery: []
        }
    ],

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
       UI TRANSLATIONS (EN / CA / ES)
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
            hero_continue: "Explore",

            book_3d_spine: "3D",
            book_dg_spine: "Design",
            book_2d_spine: "2D",
            book_3d_title: "3D",
            book_dg_title: "Graphic Design",
            book_2d_title: "2D",
            book_open: "Open",

            sec_projects_title: "Projects",
            btn_all_projects: "All Projects",

            sec_props_title: "Props",

            about_hi: "Hi,",
            about_im: "I'm Arnau",
            artist_bio_p1: "I am a 3D artist and graphic designer finishing a Bachelor's Degree in Video Game Design and Development at CITM (UPC). On the 3D side, I specialize in creating stylized environments and props that bring game worlds to life.",
            artist_bio_p2: "On the graphic design side, I enjoy crafting clear, engaging visuals that communicate ideas effectively.",
            artist_bio_p3: "Outside of work, I love playing football, listening to music, playing video games, and spending time outside—all of which inspire my projects, as I want to bring the freedom and beauty found in my hobbies to them.",
            btn_more_about: "More About Me",

            letter_heading: "Write to Me",
            letter_salutation: "Dear Arnau,",
            letter_p1_a: "My name is",
            letter_p1_b: "and you can reach me at",
            letter_p2: "I am writing to you about:",
            letter_name_ph: "your name",
            letter_email_ph: "your@email.com",
            letter_msg_ph: "your project, studio, or internship opportunity...",
            letter_send: "Seal & Send",
            btn_copy: "Copy",
            btn_copied: "Copied",
            form_note_mailto: "Opens your email client.",
            form_sending: "Sending...",
            form_sent: "Message sent. Thank you!",
            form_error: "Could not send. Please use the email above.",

            page_3d_title: "3D Environments &",
            page_3d_accent: "Props",
            page_dg_title: "Graphic",
            page_dg_accent: "Design",
            dg_cta: "View Projects",
            dg_see_3d: "Also see 3D Portfolio",
            dg_see_2d: "2D Art Gallery",
            page_2d_title: "2D",
            page_2d_accent: "Art",
            about_page_title: "About",
            about_page_accent: "Me",
            edu_label: "Education",
            edu_title: "Bachelor's Degree in Video Game Design and Development",
            edu_place: "CITM — Universitat Politècnica de Catalunya (UPC)",

            proj_back: "Back",
            proj_overview: "Overview",
            proj_role: "My Role",
            spec_year: "Year",
            spec_duration: "Duration",
            spec_type: "Type",
            spec_team: "Team",
            spec_tools: "Software",
            btn_artstation: "ArtStation",
            proj_process: "Process",
            proj_viewer: "3D Preview",
            pager_next: "Next Project"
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
            hero_continue: "Explorar",

            book_3d_spine: "3D",
            book_dg_spine: "Disseny",
            book_2d_spine: "2D",
            book_3d_title: "3D",
            book_dg_title: "Disseny Gràfic",
            book_2d_title: "2D",
            book_open: "Obrir",

            sec_projects_title: "Projectes",
            btn_all_projects: "Tots els projectes",

            sec_props_title: "Props",

            about_hi: "Hola,",
            about_im: "Sóc l'Arnau",
            artist_bio_p1: "Sóc artista 3D i dissenyador gràfic acabant el Grau en Disseny i Desenvolupament de Videojocs al CITM (UPC). En l'àmbit del 3D m'especialitzo en entorns i props estilitzats perquè els mons de joc cobrin vida.",
            artist_bio_p2: "En disseny gràfic gaudeixo creant visuals clars i atractius que comuniquin bé la idea.",
            artist_bio_p3: "Fora de la feina, m’encanta jugar a futbol, escoltar música, jugar a videojocs i passar temps a l’aire lliure—tot això inspira els meus projectes, ja que vull aportar-los la llibertat i bellesa de les meves aficions.", 
            btn_more_about: "Més sobre mi",

            letter_heading: "Escriu-me",
            letter_salutation: "Benvolgut Arnau,",
            letter_p1_a: "Em dic",
            letter_p1_b: "i em pots respondre a",
            letter_p2: "T'escric per parlar-te de:",
            letter_name_ph: "el teu nom",
            letter_email_ph: "el-teu@correu.com",
            letter_msg_ph: "el teu projecte, estudi o oferta de pràctiques...",
            letter_send: "Segellar i Enviar",
            btn_copy: "Copiar",
            btn_copied: "Copiat",
            form_note_mailto: "Obre el teu gestor de correu.",
            form_sending: "Enviant...",
            form_sent: "Carta enviada. Moltes gràcies!",
            form_error: "No s'ha pogut enviar. Escriu-me directament al correu.",

            page_3d_title: "Entorns 3D i",
            page_3d_accent: "Props",
            page_dg_title: "Disseny",
            page_dg_accent: "Gràfic",
            dg_cta: "Veure Projectes",
            dg_see_3d: "Veure també Portfoli 3D",
            dg_see_2d: "Galeria d'Art 2D",
            page_2d_title: "Art",
            page_2d_accent: "2D",
            about_page_title: "Sobre",
            about_page_accent: "mi",
            edu_label: "Formació",
            edu_title: "Grau en Disseny i Desenvolupament de Videojocs",
            edu_place: "CITM — Universitat Politècnica de Catalunya (UPC)",

            proj_back: "Tornar",
            proj_overview: "Descripció",
            proj_role: "El meu rol",
            spec_year: "Any",
            spec_duration: "Durada",
            spec_type: "Tipus",
            spec_team: "Equip",
            spec_tools: "Software",
            btn_artstation: "ArtStation",
            proj_process: "Procés",
            proj_viewer: "Vista 3D",
            pager_next: "Projecte Següent"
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
            hero_continue: "Explorar",

            book_3d_spine: "3D",
            book_dg_spine: "Diseño",
            book_2d_spine: "2D",
            book_3d_title: "3D",
            book_dg_title: "Diseño Gráfico",
            book_2d_title: "2D",
            book_open: "Abrir",

            sec_projects_title: "Proyectos",
            btn_all_projects: "Todos los proyectos",

            sec_props_title: "Props",

            about_hi: "Hola,",
            about_im: "Soy Arnau",
            artist_bio_p1: "Soy artista 3D y diseñador gráfico terminando el Grado en Diseño y Desarrollo de Videojuegos en el CITM (UPC). En 3D me especializo en entornos y props estilizados que dan vida a mundos de juego.",
            artist_bio_p2: "En diseño gráfico disfruto creando visuales claros y atractivos que comuniquen la idea con eficacia.",
            artist_bio_p3: "Fuera del trabajo me encanta jugar al fútbol, escuchar música, jugar a videojuegos y pasar tiempo en el exterior—todo esto inspira mis proyectos, ya que quiero que tengan la libertad y belleza de mis aficiones.",
            btn_more_about: "Más sobre mí",

            letter_heading: "Escríbeme",
            letter_salutation: "Estimado Arnau,",
            letter_p1_a: "Me llamo",
            letter_p1_b: "y puedes responderme a",
            letter_p2: "Te escribo para contarte sobre:",
            letter_name_ph: "tu nombre",
            letter_email_ph: "tu@correo.com",
            letter_msg_ph: "tu proyecto, estudio u oportunidad de prácticas...",
            letter_send: "Sellar y Enviar",
            btn_copy: "Copiar",
            btn_copied: "Copiado",
            form_note_mailto: "Abre tu cliente de correo.",
            form_sending: "Enviando...",
            form_sent: "¡Carta enviada! Muchas gracias.",
            form_error: "No se pudo enviar. Usa el correo de arriba.",

            page_3d_title: "Entornos 3D y",
            page_3d_accent: "Props",
            page_dg_title: "Diseño",
            page_dg_accent: "Gráfico",
            dg_cta: "Ver Proyectos",
            dg_see_3d: "Ver también Portafolio 3D",
            dg_see_2d: "Galería de Arte 2D",
            page_2d_title: "Arte",
            page_2d_accent: "2D",
            about_page_title: "Sobre",
            about_page_accent: "Mí",
            edu_label: "Formación",
            edu_title: "Grado en Diseño y Desarrollo de Videojuegos",
            edu_place: "CITM — Universitat Politècnica de Catalunya (UPC)",

            proj_back: "Volver",
            proj_overview: "Descripción",
            proj_role: "Mi rol",
            spec_year: "Año",
            spec_duration: "Duración",
            spec_type: "Tipo",
            spec_team: "Equipo",
            spec_tools: "Software",
            btn_artstation: "ArtStation",
            proj_process: "Proceso",
            proj_viewer: "Vista 3D",
            pager_next: "Siguiente Proyecto"
        }
    }
};
