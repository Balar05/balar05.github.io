/* ==========================================================================
   ARNAU BALASCH — PORTFOLIO DATA & TRANSLATIONS (EN / CA / ES)
   Edita aquí els projectes, els 3 props del visor 3D i els textos.
   ========================================================================== */

window.PORTFOLIO_DATA = {
    email: "arnaubalasch0506@gmail.com",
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
       Canvia el 'name', 'meta' i 'projectId' amb els noms reals dels teus 3 props.
       ---------------------------------------------------------------------- */
    props: [
        {
            src: "models/model.glb",
            bgWord: "PROP 01",
            name: { en: "Stylized Prop 01", ca: "Prop Estilitzat 01", es: "Prop Estilizado 01" },
            meta: { en: "Game-Ready Asset · Maya & Substance 3D Painter", ca: "Asset Game-Ready · Maya i Substance 3D Painter", es: "Asset Game-Ready · Maya y Substance 3D Painter" },
            projectId: "medieval-tavern"
        },
        {
            src: "models/model2.glb",
            bgWord: "PROP 02",
            name: { en: "Stylized Prop 02", ca: "Prop Estilitzat 02", es: "Prop Estilizado 02" },
            meta: { en: "Game-Ready Asset · PBR Textures", ca: "Asset Game-Ready · Textures PBR", es: "Asset Game-Ready · Texturas PBR" },
            projectId: "son-of-ithaca"
        },
        {
            src: "models/model3.glb",
            bgWord: "PROP 03",
            name: { en: "Stylized Prop 03", ca: "Prop Estilitzat 03", es: "Prop Estilizado 03" },
            meta: { en: "Game-Ready Asset · Stylized Sculpt & Bake", ca: "Asset Game-Ready · Esculpit i Bake", es: "Asset Game-Ready · Esculpido y Bake" },
            projectId: "medieval-tavern"
        }
    ],

    /* ----------------------------------------------------------------------
       PROJECTS DATABASE (3D + GRAPHIC DESIGN)
       Quan acabis 'Medieval Alley' o el 'TFG', canvia hidden: true -> false.
       ---------------------------------------------------------------------- */
    projects: [
        /* ===================== 3D PROJECTS ===================== */
        {
            id: "son-of-ithaca",
            discipline: "3d",
            filterKey: "environment",
            hidden: false,
            priority: "high",
            spanClass: "span-7",
            title: "Son of Ithaca",
            year: "2026",
            duration: { en: "4 months", ca: "4 mesos", es: "4 meses" },
            type: { en: "Videogame · Props & Environment", ca: "Videojoc · Props i Entorn", es: "Videojuego · Props y Entorno" },
            software: ["Maya", "ZBrush", "Substance 3D Painter", "Wave Engine"],
            artstation: "https://www.artstation.com/artwork/Wdl30G",
            cover: "img/3d/son_of_ithaca_cover.jpg",
            heroVideo: "", // Opcional: posa "img/3d/son_of_ithaca_loop.mp4" si tens vídeo
            model: "",     // Opcional: posa "models/model2.glb" si vols un visor dins la fitxa
            excerpt: {
                en: "Action-adventure game based on The Odyssey. Stylized props, modular architecture, custom moss tools in Substance, and level dressing in our custom Wave Engine.",
                ca: "Videojoc d'acció i aventura basat en L'Odissea. Props estilitzats, arquitectura modular, eines pròpies de molsa a Substance i integració al motor propi Wave Engine.",
                es: "Videojuego de acción y aventura basado en La Odisea. Props estilizados, arquitectura modular, herramientas propias de musgo en Substance e integración en Wave Engine."
            },
            description: {
                en: "Son of Ithaca is an action-adventure game inspired by The Odyssey, where you play as Telemachus searching for his lost father, Odysseus. Guided by Athena, goddess of wisdom, players explore a mysterious island to earn divine powers through equippable masks, unlock the portal to the Underworld, and face the final trials.",
                ca: "Son of Ithaca és un videojoc d'acció i aventura inspirat en L'Odissea, on encarnes Telèmac a la recerca del seu pare desaparegut, Odisseu. Amb l'ajuda d'Atena, explores una illa misteriosa per aconseguir poders divins mitjançant màscares equipables, obrir el portal a l'Inframon i afrontar els reptes finals.",
                es: "Son of Ithaca es un videojuego de acción y aventura inspirado en La Odisea, donde encarnas a Telémaco en busca de su padre desaparecido, Odiseo. Con la ayuda de Atenea, exploras una isla misteriosa para obtener poderes divinos mediante máscaras equipables, abrir el portal al Inframundo y superar los retos finales."
            },
            role: {
                en: "Modeled stylized props and architectural assets including the Final Boss archway, cauldrons, flowers, vases, and modular railings and walls. Textured two enemies alongside teammates' props, building custom moss generators in Substance 3D Painter. Placed and integrated the environment assets inside Wave Engine, our custom C++ game engine.",
                ca: "Modelat de props estilitzats i peces arquitectòniques com l'arc del cap final, calders, flors, gerros, baranes i murs modulars. Texturitzat de dos enemics i props de companys creant eines personalitzades de molsa a Substance 3D Painter. Col·locació i integració final de l'escenari dins Wave Engine, el nostre motor propi.",
                es: "Modelado de props estilizados y piezas arquitectónicas como el arco del jefe final, calderos, flores, vasijas, barandillas y muros modulares. Texturizado de dos enemigos y props del equipo creando herramientas propias de musgo en Substance 3D Painter. Integración y montaje del nivel en Wave Engine, nuestro motor propio."
            },
            team: { en: "University Team Project (CITM – UPC)", ca: "Projecte en equip universitari (CITM – UPC)", es: "Proyecto en equipo universitario (CITM – UPC)" },
            steps: [
                {
                    img: "img/3d/son_of_ithaca_step1.jpg",
                    title: { en: "01 · Modular Assets & Props", ca: "01 · Assets Modulars i Props", es: "01 · Assets Modulares y Props" },
                    desc: { en: "Final Boss archway, railings, walls, vases, and hero props modeled in Maya & ZBrush.", ca: "Arc del cap final, baranes, murs, gerros i props principals modelats a Maya i ZBrush.", es: "Arco del jefe final, barandillas, muros, vasijas y props principales en Maya y ZBrush." }
                },
                {
                    img: "img/3d/son_of_ithaca_step2.jpg",
                    title: { en: "02 · Custom Substance Moss Tool", ca: "02 · Eina de Molsa a Substance", es: "02 · Herramienta de Musgo en Substance" },
                    desc: { en: "Stylized PBR texturing and custom procedural moss setup for visual consistency.", ca: "Texturitzat PBR estilitzat i generador propi de molsa per donar cohesió visual.", es: "Texturizado PBR estilizado y generador propio de musgo para cohesión visual." }
                },
                {
                    img: "img/3d/son_of_ithaca_step3.jpg",
                    title: { en: "03 · Wave Engine Level Dressing", ca: "03 · Integració a Wave Engine", es: "03 · Integración en Wave Engine" },
                    desc: { en: "Asset placement, composition, and real-time integration inside our custom engine.", ca: "Col·locació d'assets, composició i integració en temps real dins el motor propi.", es: "Colocación de assets, composición e integración en tiempo real en el motor propio." }
                }
            ],
            gallery: [
                { img: "img/3d/son_of_ithaca_detail1.jpg", caption: { en: "Environment shot in Wave Engine", ca: "Captura d'entorn dins Wave Engine", es: "Captura de entorno en Wave Engine" }, wide: true },
                { img: "img/3d/son_of_ithaca_detail2.jpg", caption: { en: "Final Boss Archway & Modular Props", ca: "Arc del Cap Final i Props Modulars", es: "Arco del Jefe Final y Props Modulares" } },
                { img: "img/3d/son_of_ithaca_detail3.jpg", caption: { en: "Enemy Texturing & Custom Moss Detail", ca: "Texturitzat d'enemics i detall de molsa", es: "Texturizado de enemigos y detalle de musgo" } }
            ]
        },
        {
            id: "medieval-tavern",
            discipline: "3d",
            filterKey: "environment",
            hidden: false,
            priority: "high",
            spanClass: "span-5",
            title: "Medieval Tavern",
            year: "2025",
            duration: { en: "3 weeks", ca: "3 setmanes", es: "3 semanas" },
            type: { en: "Environment", ca: "Entorn 3D", es: "Entorno 3D" },
            software: ["Unity", "Maya", "ZBrush", "Substance 3D Painter"],
            artstation: "https://www.artstation.com/artwork/WdlrLQ",
            cover: "img/3d/tavern_cover.jpg",
            fallbackCover: "img/portada_3d.jpg",
            heroVideo: "", // Opcional: "img/3d/tavern_loop.mp4"
            model: "",     // Opcional: "models/model.glb"
            excerpt: {
                en: "Warm stylized tavern built in Unity. Low/high-poly props, tileable textures, 2D floorplan design, particle systems, and full baked lightmaps.",
                ca: "Taverna medieval estilitzada muntada a Unity. Props low/high poly, textures tileables, plànol 2D, sistema de partícules i il·luminació amb lightmaps.",
                es: "Taberna medieval estilizada montada en Unity. Props low/high poly, texturas tileables, plano 2D, sistema de partículas e iluminación con lightmaps."
            },
            description: {
                en: "Created as the final assignment for the 3D Environments course in the degree, developed collaboratively with three classmates (Martí Mira, Marc Blánquez, and Manel Montes). The goal was to build an atmospheric, game-ready medieval interior with warm candlelit mood and cohesive stylized texturing.",
                ca: "Creat com a projecte final de l'assignatura d'Entorns 3D del grau, juntament amb tres companys (Martí Mira, Marc Blánquez i Manel Montes). L'objectiu era construir un interior medieval preparat per a motor, amb atmosfera càlida d'espelmes i texturitzat estilitzat coherent.",
                es: "Creado como proyecto final de la asignatura de Entornos 3D del grado junto a tres compañeros (Martí Mira, Marc Blánquez y Manel Montes). El objetivo era construir un interior medieval listo para motor con atmósfera cálida de velas y texturizado estilizado coherente."
            },
            role: {
                en: "Designed the initial 2D environment layout. Modeled (low and high poly) and textured key props and architectural assets including the main stone door and ceiling chandeliers. Created tileable floor and wall textures, configured the particle systems (candle flames and ambient dust), and set up the entire Unity lighting and lightmap baking.",
                ca: "Disseny del plànol 2D inicial de l'entorn. Modelat (low i high poly) i texturitzat de props i peces arquitectòniques com la porta principal de pedra i les aranyes del sostre. Creació de textures tileables per a terres i parets, configuració del sistema de partícules i tota la il·luminació i baking de lightmaps a Unity.",
                es: "Diseño del plano 2D inicial del entorno. Modelado (low y high poly) y texturizado de props y arquitectura como la puerta principal de piedra y las lámparas de araña. Creación de texturas tileables de suelo y paredes, configuración de partículas e iluminación completa con baking de lightmaps en Unity."
            },
            team: { en: "With Martí Mira, Marc Blánquez & Manel Montes", ca: "Amb Martí Mira, Marc Blánquez i Manel Montes", es: "Con Martí Mira, Marc Blánquez y Manel Montes" },
            steps: [
                {
                    img: "img/3d/tavern_step1.jpg",
                    title: { en: "01 · 2D Layout & Blockout", ca: "01 · Plànol 2D i Blockout", es: "01 · Plano 2D y Blockout" },
                    desc: { en: "Spatial flow planning, scale validation, and camera composition.", ca: "Planificació espacial, validació d'escales i composició de càmeres.", es: "Planificación espacial, validación de escalas y composición de cámaras." }
                },
                {
                    img: "img/3d/tavern_step2.jpg",
                    title: { en: "02 · Hero Props & Tileables", ca: "02 · Props i Textures Tileables", es: "02 · Props y Texturas Tileables" },
                    desc: { en: "Stone entrance door, iron chandeliers, wood ceiling, and modular bar assets.", ca: "Porta de pedra, aranyes de ferro, sostre de fusta i textures repetibles.", es: "Puerta de piedra, lámparas de araña, techo de madera y texturas repetibles." }
                },
                {
                    img: "img/3d/tavern_step3.jpg",
                    title: { en: "03 · Lighting, Lightmaps & VFX", ca: "03 · Il·luminació, Lightmaps i VFX", es: "03 · Iluminación, Lightmaps y VFX" },
                    desc: { en: "Warm candle lighting, baked lightmaps, and Unity particle systems.", ca: "Il·luminació càlida, lightmaps cuinats i partícules a Unity.", es: "Iluminación cálida, lightmaps horneados y partículas en Unity." }
                }
            ],
            gallery: [
                { img: "img/3d/tavern_detail1.jpg", fallback: "img/portada_3d.jpg", caption: { en: "Main bar & chandelier lighting", ca: "Barra principal i il·luminació de l'aranya", es: "Barra principal e iluminación de la araña" }, wide: true },
                { img: "img/3d/tavern_detail2.jpg", caption: { en: "Stone entrance door close-up", ca: "Detall de la porta principal de pedra", es: "Detalle de la puerta principal de piedra" } },
                { img: "img/3d/tavern_detail3.jpg", caption: { en: "Tileable materials & props breakdown", ca: "Materials tileables i desglossament de props", es: "Materiales tileables y desglose de props" } }
            ]
        },
        {
            id: "dry-bowser",
            discipline: "3d",
            filterKey: "character",
            hidden: false,
            priority: "low",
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
            excerpt: {
                en: "High-detail character sculpt and polypaint created entirely in ZBrush from reference, focusing on skeletal forms, shell silhouettes, and stylized proportions.",
                ca: "Esculpit de personatge i pintat creats íntegrament a ZBrush a partir de referències, enfocat en anatomia òssia, silueta i proporcions estilitzades.",
                es: "Esculpido de personaje y pintado creados íntegramente en ZBrush a partir de referencias, centrado en anatomía ósea, silueta y proporciones estilizadas."
            },
            description: {
                en: "Created as an assignment for the 3D Modeling course during the degree. Dry Bowser was sculpted and painted entirely in ZBrush using turnaround and character references, serving as an exercise in organic hard-surface forms, bony anatomy, and bold silhouette readability.",
                ca: "Creat com a pràctica de l'assignatura de Modelat 3D del grau. Dry Bowser va ser esculpit i pintat completament a ZBrush a partir de referències visuals, treballant formes òssies, closca, proporcions i força de silueta.",
                es: "Creado como práctica de la asignatura de Modelado 3D del grado. Dry Bowser fue esculpido y pintado íntegramente en ZBrush a partir de referencias visuales, trabajando formas óseas, caparazón, proporciones y silueta."
            },
            role: {
                en: "Full solo character sculpt, secondary detailing, polypainting, and presentation renders inside ZBrush.",
                ca: "Esculpit complet en solitari, detallat secundari, pintat i renders de presentació dins ZBrush.",
                es: "Esculpido completo en solitario, detallado secundario, pintado y renders de presentación en ZBrush."
            },
            team: { en: "Solo Project", ca: "Projecte individual", es: "Proyecto individual" },
            steps: [],
            gallery: [
                { img: "img/3d/dry_bowser_detail1.jpg", caption: { en: "Front & silhouette render", ca: "Vista frontal i silueta", es: "Vista frontal y silueta" } },
                { img: "img/3d/dry_bowser_detail2.jpg", caption: { en: "Back shell & close-up sculpt", ca: "Closca posterior i detall d'esculpit", es: "Caparazón posterior y detalle de esculpido" } }
            ]
        },
        {
            /* OCULT FINS QUE L'ACABIS — Canvia hidden: false i ajusta spanClass de Dry Bowser a span-5 i aquest a span-7 */
            id: "medieval-alley",
            discipline: "3d",
            filterKey: "prop",
            hidden: true,
            priority: "medium",
            spanClass: "span-7",
            title: "Medieval Alley",
            year: "2026",
            duration: { en: "In progress", ca: "En procés", es: "En proceso" },
            type: { en: "Unity Vignette · Props", ca: "Escena Unity · Props", es: "Escena Unity · Props" },
            software: ["Unity", "Maya", "Substance 3D Painter"],
            artstation: "",
            cover: "img/3d/medieval_alley_cover.jpg",
            heroVideo: "",
            model: "",
            excerpt: {
                en: "Stylized medieval vignette assembled in Unity showcasing hero props, atmospheric lighting, and composition.",
                ca: "Petita escena medieval muntada a Unity amb props protagonistes, il·luminació atmosfèrica i composició.",
                es: "Escena medieval montada en Unity con props protagonistas, iluminación atmosférica y composición."
            },
            description: { en: "Details coming soon.", ca: "Detalls pròximament.", es: "Detalles próximamente." },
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
            priority: "high",
            spanClass: "span-7",
            title: "Farigola — Brandbook",
            year: "2025",
            duration: { en: "Brand Identity", ca: "Identitat de Marca", es: "Identidad de Marca" },
            type: { en: "Branding & Brandbook", ca: "Branding i Brandbook", es: "Branding y Brandbook" },
            software: ["Photoshop", "Figma", "Illustrator"],
            artstation: "",
            cover: "img/dg/farigola_cover.jpg",
            fallbackCover: "img/portada_dg.jpg",
            heroVideo: "",
            model: "",
            excerpt: {
                en: "Complete visual identity manual and brandbook system: logo construction, botanical pattern language, typography hierarchy, color palette, and stationery applications.",
                ca: "Manual complet d'identitat visual i brandbook: construcció de marca, patró botànic, jerarquia tipogràfica, paleta cromàtica i aplicacions de papereria.",
                es: "Manual completo de identidad visual y brandbook: construcción de marca, patrón botánico, jerarquía tipográfica, paleta cromática y aplicaciones de papelería."
            },
            description: {
                en: "A comprehensive brand identity project built around organic simplicity and Mediterranean warmth. The brandbook defines logo usage rules, grid systems, color combinations, custom repeating patterns, and real-world stationery mockups designed for clear, timeless communication.",
                ca: "Projecte integral d'identitat de marca basat en la senzillesa orgànica i l'essència mediterrània. El brandbook estableix les normes d'ús del logotip, retícules, paleta de colors, patrons gràfics propis i aplicacions reals de papereria.",
                es: "Proyecto integral de identidad de marca basado en la sencillez orgánica y la esencia mediterránea. El brandbook define las normas de uso del logotipo, retículas, paleta cromática, patrones propios y aplicaciones reales de papelería."
            },
            role: {
                en: "Brand strategy translation, visual identity design, pattern creation, editorial layout of the brandbook, and mockup presentation. (Edita aquest text a js/data.js amb els detalls exactes).",
                ca: "Disseny d'identitat visual, creació del patró gràfic, maquetació editorial del brandbook i presentació en mockups. (Edita aquest text a js/data.js amb els detalls exactes).",
                es: "Diseño de identidad visual, creación de patrones, maquetación editorial del brandbook y presentación en mockups. (Edita este texto en js/data.js con los detalles exactos)."
            },
            team: { en: "Solo Project", ca: "Projecte individual", es: "Proyecto individual" },
            steps: [
                {
                    img: "img/dg/farigola_step1.jpg",
                    title: { en: "01 · Logo & Color System", ca: "01 · Logotip i Paleta", es: "01 · Logotipo y Paleta" },
                    desc: { en: "Wordmark geometry, clear space rules, and natural color palette.", ca: "Construcció tipogràfica, àrea de respecte i paleta cromàtica.", es: "Construcción tipográfica, área de respeto y paleta cromática." }
                },
                {
                    img: "img/dg/farigola_step2.jpg",
                    title: { en: "02 · Brandbook Editorial", ca: "02 · Maquetació del Brandbook", es: "02 · Maquetación del Brandbook" },
                    desc: { en: "Grid systems, typography pairings, and brand guidelines.", ca: "Retícules, combinacions tipogràfiques i guia d'estil.", es: "Retículas, combinaciones tipográficas y guía de estilo." }
                },
                {
                    img: "img/dg/farigola_step3.jpg",
                    title: { en: "03 · Stationery & Applications", ca: "03 · Papereria i Aplicacions", es: "03 · Papelería y Aplicaciones" },
                    desc: { en: "Business cards, letterheads, packaging, and tactile mockups.", ca: "Targetes, papereria corporativa i aplicacions reals.", es: "Tarjetas, papelería corporativa y aplicaciones reales." }
                }
            ],
            gallery: [
                { img: "img/dg/farigola_detail1.jpg", fallback: "img/portada_dg.jpg", caption: { en: "Stationery & botanical pattern system", ca: "Sistema de papereria i patró botànic", es: "Sistema de papelería y patrón botánico" }, wide: true },
                { img: "img/dg/farigola_detail2.jpg", caption: { en: "Brandbook spreads", ca: "Pàgines del brandbook", es: "Páginas del brandbook" } },
                { img: "img/dg/farigola_detail3.jpg", caption: { en: "Typography & color guidelines", ca: "Guia de tipografia i color", es: "Guía de tipografía y color" } }
            ]
        },
        {
            id: "la-seu-fc",
            discipline: "dg",
            filterKey: "sports",
            hidden: false,
            priority: "high",
            spanClass: "span-5",
            title: "La Seu FC",
            year: "2025",
            duration: { en: "Club Visual Design", ca: "Disseny Visual del Club", es: "Diseño Visual del Club" },
            type: { en: "Sports Branding & Social Media", ca: "Disseny Esportiu i Xarxes", es: "Diseño Deportivo y Redes" },
            software: ["Photoshop", "Figma", "Canva"],
            artstation: "",
            cover: "img/dg/laseufc_cover.jpg",
            heroVideo: "",
            model: "",
            excerpt: {
                en: "Complete visual communication and graphic design package created for La Seu FC: matchday graphics, social media templates, posters, and cohesive club identity.",
                ca: "Sistema complet de comunicació visual i disseny gràfic per a La Seu FC: cartells de partit, plantilles de xarxes socials i identitat coherent del club.",
                es: "Sistema completo de comunicación visual y diseño gráfico para La Seu FC: carteles de partido, plantillas de redes sociales e identidad coherente del club."
            },
            description: {
                en: "Real-world graphic design work developed for football club La Seu FC. Focused on creating a bold, recognizable visual system capable of scaling smoothly across weekly matchday announcements, results, lineups, posters, and club communications.",
                ca: "Treball real de disseny gràfic desenvolupat per al club de futbol La Seu FC. Enfocat a crear un sistema visual reconeixible i dinàmic per a anuncis de partit, resultats, convocatòries, cartelleria i comunicació del club.",
                es: "Trabajo real de diseño gráfico desarrollado para el club de fútbol La Seu FC. Enfocado en crear un sistema visual reconocible y dinámico para anuncios de partido, resultados, convocatorias, cartelería y comunicación del club."
            },
            role: {
                en: "Art direction, social media template architecture, matchday posters, typography hierarchy, and ongoing visual assets for the club. (Edita aquest text a js/data.js amb els detalls exactes).",
                ca: "Direcció d'art, sistema de plantilles per a xarxes socials, cartells de partit, jerarquia tipogràfica i peces visuals del club. (Edita aquest text a js/data.js amb els detalls exactes).",
                es: "Dirección de arte, sistema de plantillas para redes sociales, carteles de partido, jerarquía tipográfica y piezas visuales del club. (Edita este texto en js/data.js con los detalles exactos)."
            },
            team: { en: "Client Project · La Seu FC", ca: "Projecte real · La Seu FC", es: "Proyecto real · La Seu FC" },
            steps: [
                {
                    img: "img/dg/laseufc_step1.jpg",
                    title: { en: "01 · Visual System & Templates", ca: "01 · Sistema Visual i Plantilles", es: "01 · Sistema Visual y Plantillas" },
                    desc: { en: "Modular layouts for fast, consistent weekly club communication.", ca: "Formats modulars per a una comunicació setmanal àgil i coherent.", es: "Formatos modulares para una comunicación semanal ágil y coherente." }
                },
                {
                    img: "img/dg/laseufc_step2.jpg",
                    title: { en: "02 · Matchday & Results", ca: "02 · Cartells de Partit i Resultats", es: "02 · Carteles de Partido y Resultados" },
                    desc: { en: "High-contrast compositions designed to stand out on mobile feeds.", ca: "Composicions d'alt contrast pensades per destacar a les xarxes.", es: "Composiciones de alto contraste pensadas para destacar en redes." }
                }
            ],
            gallery: [
                { img: "img/dg/laseufc_detail1.jpg", caption: { en: "Matchday graphics & social media feed", ca: "Gràfics de jornada i xarxes socials", es: "Gráficos de jornada y redes sociales" }, wide: true },
                { img: "img/dg/laseufc_detail2.jpg", caption: { en: "Posters & club visual pieces", ca: "Cartelleria i peces visuals del club", es: "Cartelería y piezas visuales del club" } },
                { img: "img/dg/laseufc_detail3.jpg", caption: { en: "Brand applications", ca: "Aplicacions de marca", es: "Aplicaciones de marca" } }
            ]
        },
        {
            /* OCULT FINS QUE ACABIS EL TFG — Canvia hidden: false quan el tinguis llest */
            id: "tfg-design",
            discipline: "dg",
            filterKey: "branding",
            hidden: true,
            priority: "high",
            spanClass: "span-12",
            title: "TFG — Final Degree Project",
            year: "2026",
            duration: { en: "Final Degree Project", ca: "Treball de Fi de Grau", es: "Trabajo de Fin de Grado" },
            type: { en: "Graphic Design & Visual Identity", ca: "Disseny Gràfic i Identitat", es: "Diseño Gráfico e Identidad" },
            software: ["Photoshop", "Figma"],
            artstation: "",
            cover: "img/dg/tfg_cover.jpg",
            heroVideo: "",
            model: "",
            excerpt: { en: "Major graphic design project coming soon.", ca: "Gran projecte de disseny gràfic pròximament.", es: "Gran proyecto de diseño gráfico próximamente." },
            description: { en: "Coming soon.", ca: "Pròximament.", es: "Próximamente." },
            role: { en: "Solo Project", ca: "Projecte individual", es: "Proyecto individual" },
            team: { en: "CITM – UPC", ca: "CITM – UPC", es: "CITM – UPC" },
            steps: [],
            gallery: []
        }
    ],

    /* ----------------------------------------------------------------------
       2D ART GALLERY ITEMS (2d.html)
       Substitueix títols i afegeix les imatges a img/2d/
       ---------------------------------------------------------------------- */
    art2d: [
        {
            img: "img/2d/2d_01.jpg",
            fallback: "img/portada_2d.jpg",
            title: { en: "2D Game Art & Environment", ca: "Art 2D i Escenari de Videojoc", es: "Arte 2D y Escenario de Videojuego" },
            category: { en: "2025 · Game Art & Characters", ca: "2025 · Art de Videojoc i Personatges", es: "2025 · Arte de Videojuego y Personajes" }
        },
        {
            img: "img/2d/2d_02.jpg",
            title: { en: "Concept & Layout Study", ca: "Estudi de Concept i Layout", es: "Estudio de Concept y Layout" },
            category: { en: "2025 · Concept Art", ca: "2025 · Concept Art", es: "2025 · Concept Art" }
        },
        {
            img: "img/2d/2d_03.jpg",
            title: { en: "Illustration Piece", ca: "Peça d'Il·lustració", es: "Pieza de Ilustración" },
            category: { en: "2024 · Digital Illustration", ca: "2024 · Il·lustració Digital", es: "2024 · Ilustración Digital" }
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

            hero_cta: "View Projects",

            sec_selected_eyebrow: "Selected Work",
            sec_selected_title: "Featured 3D Projects",
            sec_selected_sub: "Game-ready environments, stylized props, and character work crafted for real-time engines.",
            filter_all: "All",
            filter_env: "Environments",
            filter_props: "Props",
            filter_char: "Character",
            btn_all_3d: "All 3D Work",

            sec_props_eyebrow: "Interactive Showcase",
            sec_props_title: "3D Prop Inspector",
            sec_props_sub: "Drag to inspect real-time models, silhouette, and stylized PBR materials up close.",
            viewer_hint: "Drag to rotate · Scroll to zoom",
            btn_view_project: "View Project",

            sec_disc_eyebrow: "Beyond 3D",
            sec_disc_title: "Other Disciplines",
            disc_2d_title: "2D Art",
            disc_2d_desc: "Illustrations, game art assets, and visual exploration.",
            disc_dg_title: "Graphic Design",
            disc_dg_desc: "Brandbooks, sports identity, posters, and clear visual communication.",
            btn_explore: "Explore",

            sec_artist_eyebrow: "Meet the Artist",
            sec_artist_title: "Arnau Balasch",
            artist_bio: "I am a 3D artist and graphic designer finishing a Bachelor's Degree in Video Game Design and Development at CITM (UPC). On the 3D side, I specialize in creating stylized environments and props that bring game worlds to life. On the graphic design side, I enjoy crafting clear, engaging visuals that communicate ideas effectively. Outside of work, I love playing football, listening to music, and playing video games—all of which inspire my projects as I aim to immerse the audience.",
            tools_primary_label: "Main Tools",
            tools_secondary_label: "Secondary Tools",
            btn_more_about: "More about me",

            contact_eyebrow: "Get in Touch",
            contact_title: "Let's work together",
            contact_desc: "Currently open to internship opportunities in 3D Environment/Prop Art and Graphic Design. Feel free to reach out directly by email or through the form.",
            btn_copy: "Copy",
            btn_copied: "Copied!",
            form_name: "Name",
            form_email: "Email",
            form_msg: "Message",
            form_name_ph: "Your name",
            form_email_ph: "you@studio.com",
            form_msg_ph: "Tell me about your team, project, or internship opportunity...",
            form_submit: "Send Message",
            form_note: "Opens your default email client pre-filled with your message.",

            page_3d_eyebrow: "3D Portfolio",
            page_3d_title: "3D Environments &",
            page_3d_title_accent: "Props",
            page_3d_lead: "Stylized game-ready environments, modular architecture, props, and character sculpts developed in Maya, ZBrush, Substance 3D Painter, Unity, and custom engines.",

            page_dg_eyebrow: "Graphic Design Portfolio",
            page_dg_title: "Graphic Designer &",
            page_dg_title_accent: "Visual Artist",
            page_dg_lead: "Clear, structured visual communication across brandbooks, visual identity systems, and sports club design—enhanced by 3D production skills.",
            dg_cta_work: "View Design Projects",
            dg_bonus_eyebrow: "Additional Skillset",
            dg_bonus_title: "Need 3D visuals, mockups, or stylized assets too?",
            dg_bonus_desc: "Alongside graphic design and branding, I create stylized 3D environments and props—ideal for bespoke product visuals and cross-disciplinary teams.",
            dg_bonus_btn: "Explore 3D Portfolio",

            page_2d_eyebrow: "2D Art Gallery",
            page_2d_title: "2D Art &",
            page_2d_title_accent: "Visuals",
            page_2d_lead: "2D game art, character sprites, layouts, and illustration pieces. Click any piece to view full screen.",

            about_eyebrow: "About Me",
            about_title: "Bridging 3D Worlds &",
            about_title_accent: "Graphic Design",
            about_edu_eyebrow: "Education",
            about_edu_title: "Bachelor's Degree in Video Game Design & Development",
            about_edu_place: "CITM — Universitat Politècnica de Catalunya (UPC)",
            about_edu_desc: "Focused on 3D environments, prop pipelines, real-time lighting, stylized texturing, visual communication, and multidisciplinary team production.",
            about_love_eyebrow: "Outside the Screen",
            about_love_title: "What Inspires Me",
            love_1_title: "Football",
            love_1_desc: "Teamwork, discipline, and creative energy—also directly connected to my visual design work for La Seu FC.",
            love_2_title: "Music",
            love_2_desc: "Rhythm, mood, and atmosphere that constantly guide the pacing and lighting of my scenes.",
            love_3_title: "Video Games",
            love_3_desc: "Exploring stylized worlds, art direction, and environmental storytelling that spark immersion.",

            proj_back: "Back to Portfolio",
            proj_overview: "Overview",
            proj_role: "My Role",
            proj_specs: "Project Details",
            spec_year: "Year",
            spec_duration: "Duration",
            spec_type: "Category",
            spec_team: "Team",
            btn_artstation: "View on ArtStation",
            proj_process_title: "Process & Breakdown",
            proj_gallery_title: "Gallery & Details",
            proj_viewer_title: "Interactive 3D Preview",
            pager_prev: "Previous Project",
            pager_next: "Next Project"
        },
        ca: {
            nav_home: "Inici",
            nav_3d: "3D",
            nav_2d: "2D",
            nav_dg: "Disseny Gràfic",
            nav_about: "Sobre mi",
            nav_contact: "Contacte",

            hero_cta: "Veure Projectes",

            sec_selected_eyebrow: "Treballs Seleccionats",
            sec_selected_title: "Projectes 3D Destacats",
            sec_selected_sub: "Entorns preparats per a motor, props estilitzats i modelat de personatges creats per a temps real.",
            filter_all: "Tots",
            filter_env: "Entorns",
            filter_props: "Props",
            filter_char: "Personatges",
            btn_all_3d: "Tots els projectes 3D",

            sec_props_eyebrow: "Visor Interactiu",
            sec_props_title: "Inspector de Props 3D",
            sec_props_sub: "Arrossega per inspeccionar els models en temps real, la silueta i els materials PBR estilitzats de prop.",
            viewer_hint: "Arrossega per girar · Roda per zoom",
            btn_view_project: "Veure Projecte",

            sec_disc_eyebrow: "Més enllà del 3D",
            sec_disc_title: "Altres Disciplines",
            disc_2d_title: "Art 2D",
            disc_2d_desc: "Il·lustracions, art per a videojocs 2D i exploració visual.",
            disc_dg_title: "Disseny Gràfic",
            disc_dg_desc: "Brandbooks, identitat esportiva, cartelleria i comunicació visual clara.",
            btn_explore: "Explorar",

            sec_artist_eyebrow: "Sobre l'Artista",
            sec_artist_title: "Arnau Balasch",
            artist_bio: "Sóc artista 3D i dissenyador gràfic acabant el Grau en Disseny i Desenvolupament de Videojocs al CITM (UPC). En l'àmbit del 3D m'especialitzo en entorns i props estilitzats perquè els mons cobrin vida. En disseny gràfic gaudeixo creant visuals atractius i clars que comuniquin bé la idea. Fora de la pantalla m'apassiona jugar a futbol, escoltar música i jugar a videojocs—tot això nodreix els meus projectes per inspirar i submergir qui els mira.",
            tools_primary_label: "Eines Principals",
            tools_secondary_label: "Eines Secundàries",
            btn_more_about: "Més sobre mi",

            contact_eyebrow: "Contacte",
            contact_title: "Parlem-ne",
            contact_desc: "Actualment obert a oportunitats de pràctiques tant en Art 3D (Entorns i Props) com en Disseny Gràfic. Escriu-me directament per correu o mitjançant el formulari.",
            btn_copy: "Copiar",
            btn_copied: "Copiat!",
            form_name: "Nom",
            form_email: "Correu electrònic",
            form_msg: "Missatge",
            form_name_ph: "El teu nom",
            form_email_ph: "tu@estudi.com",
            form_msg_ph: "Explica'm sobre el teu equip, projecte o oferta de pràctiques...",
            form_submit: "Enviar Missatge",
            form_note: "Obre el teu gestor de correu amb el missatge ja preparat.",

            page_3d_eyebrow: "Portfoli 3D",
            page_3d_title: "Entorns 3D i",
            page_3d_title_accent: "Props",
            page_3d_lead: "Entorns estilitzats preparats per a motor, arquitectura modular, props i esculpit de personatges fets amb Maya, ZBrush, Substance 3D Painter, Unity i motors propis.",

            page_dg_eyebrow: "Portfoli de Disseny Gràfic",
            page_dg_title: "Dissenyador Gràfic i",
            page_dg_title_accent: "Artista Visual",
            page_dg_lead: "Comunicació visual clara i estructurada en brandbooks, identitats visuals i disseny per a clubs esportius—potenciada amb coneixements de producció 3D.",
            dg_cta_work: "Veure Projectes de Disseny",
            dg_bonus_eyebrow: "Valor Afegit",
            dg_bonus_title: "També necessiteu visuals 3D, mockups o peces estilitzades?",
            dg_bonus_desc: "A més del disseny gràfic i el branding, creo entorns i props en 3D—un plus ideal per a visuals a mida i equips multidisciplinaris.",
            dg_bonus_btn: "Explorar Portfoli 3D",

            page_2d_eyebrow: "Galeria d'Art 2D",
            page_2d_title: "Art 2D i",
            page_2d_title_accent: "Visuals",
            page_2d_lead: "Art 2D per a videojocs, personatges, layouts i il·lustració. Clica qualsevol peça per veure-la en gran.",

            about_eyebrow: "Sobre mi",
            about_title: "Unint Mons 3D i",
            about_title_accent: "Disseny Gràfic",
            about_edu_eyebrow: "Formació",
            about_edu_title: "Grau en Disseny i Desenvolupament de Videojocs",
            about_edu_place: "CITM — Universitat Politècnica de Catalunya (UPC)",
            about_edu_desc: "Enfocat en entorns 3D, fluxos de treball de props, il·luminació en temps real, texturitzat estilitzat, comunicació visual i producció en equips multidisciplinaris.",
            about_love_eyebrow: "Fora de la Pantalla",
            about_love_title: "Què m'Inspira",
            love_1_title: "Futbol",
            love_1_desc: "Treball en equip, constància i energia creativa—connectat també amb la meva feina de disseny per a La Seu FC.",
            love_2_title: "Música",
            love_2_desc: "Ritme, to i atmosfera que m'ajuden a marcar el clima i la il·luminació de cada escena.",
            love_3_title: "Videojocs",
            love_3_desc: "Explorar mons estilitzats, direcció d'art i narrativa ambiental que atrapin el jugador.",

            proj_back: "Tornar al Portfoli",
            proj_overview: "Descripció",
            proj_role: "El meu rol",
            proj_specs: "Fitxa del projecte",
            spec_year: "Any",
            spec_duration: "Durada",
            spec_type: "Categoria",
            spec_team: "Equip",
            btn_artstation: "Veure a ArtStation",
            proj_process_title: "Procés i Desglossament",
            proj_gallery_title: "Galeria i Detalls",
            proj_viewer_title: "Previsualització 3D Interactiva",
            pager_prev: "Projecte Anterior",
            pager_next: "Projecte Següent"
        },
        es: {
            nav_home: "Inicio",
            nav_3d: "3D",
            nav_2d: "2D",
            nav_dg: "Diseño Gráfico",
            nav_about: "Sobre mí",
            nav_contact: "Contacto",

            hero_cta: "Ver Proyectos",

            sec_selected_eyebrow: "Trabajos Seleccionados",
            sec_selected_title: "Proyectos 3D Destacados",
            sec_selected_sub: "Entornos listos para motor, props estilizados y esculpido de personajes creados para tiempo real.",
            filter_all: "Todos",
            filter_env: "Entornos",
            filter_props: "Props",
            filter_char: "Personajes",
            btn_all_3d: "Todos los proyectos 3D",

            sec_props_eyebrow: "Visor Interactivo",
            sec_props_title: "Inspector de Props 3D",
            sec_props_sub: "Arrastra para inspeccionar los modelos en tiempo real, su silueta y materiales PBR estilizados de cerca.",
            viewer_hint: "Arrastra para girar · Rueda para zoom",
            btn_view_project: "Ver Proyecto",

            sec_disc_eyebrow: "Más allá del 3D",
            sec_disc_title: "Otras Disciplinas",
            disc_2d_title: "Arte 2D",
            disc_2d_desc: "Ilustraciones, arte para videojuegos 2D y exploración visual.",
            disc_dg_title: "Diseño Gráfico",
            disc_dg_desc: "Brandbooks, identidad deportiva, cartelería y comunicación visual clara.",
            btn_explore: "Explorar",

            sec_artist_eyebrow: "Sobre el Artista",
            sec_artist_title: "Arnau Balasch",
            artist_bio: "Soy artista 3D y diseñador gráfico terminando el Grado en Diseño y Desarrollo de Videojuegos en el CITM (UPC). En 3D me especializo en entornos y props estilizados para dar vida a mundos de juego. En diseño gráfico disfruto creando visuales atractivos y claros que comuniquen la idea con eficacia. Fuera del trabajo me encanta jugar al fútbol, escuchar música y jugar a videojuegos—todo ello alimenta mis proyectos buscando inspirar y sumergir al espectador.",
            tools_primary_label: "Herramientas Principales",
            tools_secondary_label: "Herramientas Secundarias",
            btn_more_about: "Más sobre mí",

            contact_eyebrow: "Contacto",
            contact_title: "Hablemos",
            contact_desc: "Actualmente abierto a oportunidades de prácticas en Arte 3D (Entornos y Props) y Diseño Gráfico. Escríbeme directamente por correo o mediante el formulario.",
            btn_copy: "Copiar",
            btn_copied: "¡Copiado!",
            form_name: "Nombre",
            form_email: "Correo electrónico",
            form_msg: "Mensaje",
            form_name_ph: "Tu nombre",
            form_email_ph: "tu@estudio.com",
            form_msg_ph: "Cuéntame sobre tu equipo, proyecto o prácticas...",
            form_submit: "Enviar Mensaje",
            form_note: "Abre tu cliente de correo con el mensaje ya preparado.",

            page_3d_eyebrow: "Portafolio 3D",
            page_3d_title: "Entornos 3D y",
            page_3d_title_accent: "Props",
            page_3d_lead: "Entornos estilizados listos para motor, arquitectura modular, props y esculpido de personajes en Maya, ZBrush, Substance 3D Painter, Unity y motores propios.",

            page_dg_eyebrow: "Portafolio de Diseño Gráfico",
            page_dg_title: "Diseñador Gráfico y",
            page_dg_title_accent: "Artista Visual",
            page_dg_lead: "Comunicación visual clara y estructurada en brandbooks, identidad visual y diseño para clubes deportivos—potenciada con producción 3D.",
            dg_cta_work: "Ver Proyectos de Diseño",
            dg_bonus_eyebrow: "Valor Añadido",
            dg_bonus_title: "¿También necesitáis visuales 3D, mockups o assets estilizados?",
            dg_bonus_desc: "Además de diseño gráfico y branding, creo entornos y props 3D—ideal para visuales de producto a medida y equipos multidisciplinares.",
            dg_bonus_btn: "Explorar Portafolio 3D",

            page_2d_eyebrow: "Galería de Arte 2D",
            page_2d_title: "Arte 2D y",
            page_2d_title_accent: "Visuales",
            page_2d_lead: "Arte 2D para videojuegos, sprites, layouts e ilustración. Haz clic en cualquier pieza para verla en pantalla completa.",

            about_eyebrow: "Sobre mí",
            about_title: "Uniendo Mundos 3D y",
            about_title_accent: "Diseño Gráfico",
            about_edu_eyebrow: "Formación",
            about_edu_title: "Grado en Diseño y Desarrollo de Videojuegos",
            about_edu_place: "CITM — Universitat Politècnica de Catalunya (UPC)",
            about_edu_desc: "Enfocado en entornos 3D, pipelines de props, iluminación en tiempo real, texturizado estilizado, comunicación visual y producción en equipos multidisciplinares.",
            about_love_eyebrow: "Fuera de la Pantalla",
            about_love_title: "Qué me Inspira",
            love_1_title: "Fútbol",
            love_1_desc: "Trabajo en equipo, constancia y energía creativa—conectado además con mi trabajo visual para La Seu FC.",
            love_2_title: "Música",
            love_2_desc: "Ritmo, tono y atmósfera que guían constantemente el clima y la iluminación de mis escenas.",
            love_3_title: "Videojuegos",
            love_3_desc: "Explorar mundos estilizados, dirección de arte y narrativa ambiental que generen inmersión.",

            proj_back: "Volver al Portafolio",
            proj_overview: "Descripción",
            proj_role: "Mi rol",
            proj_specs: "Ficha del proyecto",
            spec_year: "Año",
            spec_duration: "Duración",
            spec_type: "Categoría",
            spec_team: "Equipo",
            btn_artstation: "Ver en ArtStation",
            proj_process_title: "Proceso y Desglose",
            proj_gallery_title: "Galería y Detalles",
            proj_viewer_title: "Vista Previa 3D Interactiva",
            pager_prev: "Proyecto Anterior",
            pager_next: "Siguiente Proyecto"
        }
    }
};
