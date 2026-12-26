/* ==========================================================================
   ARNAU BALASCH — INTERACTION ENGINE
   ========================================================================== */

(function () {
    const DATA = window.PORTFOLIO_DATA;
    if (!DATA) return;

    let currentLang = localStorage.getItem("portfolio_lang") || "en";
    if (!DATA.i18n[currentLang]) currentLang = "en";

    function t(key) {
        return (DATA.i18n[currentLang] && DATA.i18n[currentLang][key]) || DATA.i18n.en[key] || key;
    }

    function loc(val) {
        if (!val) return "";
        if (typeof val === "string") return val;
        return val[currentLang] || val.en || "";
    }

    // --- GRACEFUL IMAGE FALLBACK ---
    window.handlePortfolioImgError = function (img, fallbackSrc, expectedPath) {
        if (fallbackSrc && !img.dataset.triedFallback) {
            img.dataset.triedFallback = "1";
            img.src = fallbackSrc;
            return;
        }
        img.style.display = "none";
        const parent = img.parentElement;
        if (!parent || parent.querySelector(".img-missing-badge")) return;
        const badge = document.createElement("div");
        badge.className = "img-missing-badge";
        badge.innerHTML = `<span>IMATGE PENDENT</span><code>${expectedPath}</code>`;
        parent.appendChild(badge);
    };

    // --- 1. RISING WARM EMBERS (BG3 / TAVERN ATMOSPHERE) ---
    function initEmbers() {
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const canvas = document.getElementById("embersCanvas");
        if (!canvas || prefersReduced) return;

        const ctx = canvas.getContext("2d");
        let w = 0, h = 0, embers = [], rafId = null;

        function resize() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        }

        function create() {
            const count = w < 768 ? 16 : 34;
            embers = Array.from({ length: count }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                r: Math.random() * 1.8 + 0.5,
                vx: (Math.random() - 0.5) * 0.22,
                vy: -(Math.random() * 0.34 + 0.1),
                a: Math.random() * 0.42 + 0.1,
                ph: Math.random() * Math.PI * 2,
                sp: Math.random() * 0.018 + 0.006,
                fiery: Math.random() > 0.65
            }));
        }

        function draw() {
            ctx.clearRect(0, 0, w, h);
            for (const p of embers) {
                p.x += p.vx + Math.sin(p.ph) * 0.12;
                p.y += p.vy;
                p.ph += p.sp;
                if (p.y < -12) { p.y = h + 12; p.x = Math.random() * w; }
                if (p.x < -12) p.x = w + 12;
                if (p.x > w + 12) p.x = -12;
                const alpha = p.a * (0.55 + 0.45 * Math.sin(p.ph));
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = p.fiery
                    ? `rgba(228, 134, 62, ${alpha.toFixed(3)})`
                    : `rgba(226, 186, 116, ${(alpha * 0.78).toFixed(3)})`;
                ctx.fill();
            }
            rafId = requestAnimationFrame(draw);
        }

        resize();
        create();
        draw();

        window.addEventListener("resize", () => { resize(); create(); });
        document.addEventListener("visibilitychange", () => {
            if (document.hidden && rafId) { cancelAnimationFrame(rafId); rafId = null; }
            else if (!document.hidden && !rafId) { draw(); }
        });
    }

    // --- 2. SCROLL REVEAL ---
    function initReveal() {
        const els = document.querySelectorAll(".reveal:not(.is-visible)");
        if (!els.length) return;
        if ("IntersectionObserver" in window) {
            const obs = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
            els.forEach((el) => obs.observe(el));
        } else {
            els.forEach((el) => el.classList.add("is-visible"));
        }
    }

    // --- 3. NAVIGATION + LANGUAGE + MOBILE DRAWER ---
    function initNav() {
        const header = document.getElementById("siteHeader");
        const langDropdown = document.getElementById("langDropdown");
        const langTrigger = document.getElementById("langTrigger");
        const navToggle = document.getElementById("navToggle");
        const mobileDrawer = document.getElementById("mobileDrawer");

        if (header) {
            const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 36);
            window.addEventListener("scroll", onScroll, { passive: true });
            onScroll();
        }

        if (langTrigger && langDropdown) {
            langTrigger.addEventListener("click", (e) => {
                e.stopPropagation();
                const open = langDropdown.classList.toggle("open");
                langTrigger.setAttribute("aria-expanded", String(open));
            });

            document.querySelectorAll(".lang-option").forEach((btn) => {
                btn.addEventListener("click", () => {
                    setLanguage(btn.dataset.lang);
                    langDropdown.classList.remove("open");
                    langTrigger.setAttribute("aria-expanded", "false");
                });
            });

            document.addEventListener("click", (e) => {
                if (!langDropdown.contains(e.target)) {
                    langDropdown.classList.remove("open");
                    langTrigger.setAttribute("aria-expanded", "false");
                }
            });
        }

        if (navToggle && mobileDrawer) {
            navToggle.addEventListener("click", (e) => {
                e.stopPropagation();
                const open = mobileDrawer.classList.toggle("open");
                navToggle.setAttribute("aria-expanded", String(open));
            });
            mobileDrawer.querySelectorAll("a").forEach((a) => {
                a.addEventListener("click", () => {
                    mobileDrawer.classList.remove("open");
                    navToggle.setAttribute("aria-expanded", "false");
                });
            });
            document.addEventListener("click", (e) => {
                if (!mobileDrawer.contains(e.target) && !navToggle.contains(e.target)) {
                    mobileDrawer.classList.remove("open");
                    navToggle.setAttribute("aria-expanded", "false");
                }
            });
        }

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                if (langDropdown) langDropdown.classList.remove("open");
                if (mobileDrawer) mobileDrawer.classList.remove("open");
                closeLightbox();
            }
        });
    }

    // --- 4. LANGUAGE APPLICATION ---
    function setLanguage(lang) {
        currentLang = DATA.i18n[lang] ? lang : "en";
        localStorage.setItem("portfolio_lang", currentLang);
        document.documentElement.lang = currentLang;

        const langCurrent = document.getElementById("langCurrent");
        if (langCurrent) langCurrent.textContent = currentLang.toUpperCase();

        document.querySelectorAll(".lang-option").forEach((opt) => {
            opt.classList.toggle("hidden", opt.dataset.lang === currentLang);
        });

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (DATA.i18n[currentLang][key] !== undefined) {
                el.textContent = DATA.i18n[currentLang][key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
            const key = el.getAttribute("data-i18n-placeholder");
            if (DATA.i18n[currentLang][key] !== undefined) {
                el.setAttribute("placeholder", DATA.i18n[currentLang][key]);
            }
        });

        document.querySelectorAll(".form-status[data-default-note]").forEach((el) => {
            el.textContent = DATA.formspreeEndpoint ? "" : t("form_note_mailto");
        });

        renderDisciplineLists();
        renderTrophyGrids();
        updatePropStageUI();
        render2DGallery();
        renderProjectDetail();
        initReveal();
    }

    // --- 5. TWO DISCIPLINES LISTS ON PARCHMENT ---
    function renderDisciplineLists() {
        const list3d = document.getElementById("specList3d");
        const listDg = document.getElementById("specListDg");
        if (list3d) {
            const items3d = DATA.projects.filter((p) => !p.hidden && p.discipline === "3d");
            list3d.innerHTML = items3d.map((p) => `<li><a href="project.html?id=${encodeURIComponent(p.id)}">${p.title}</a></li>`).join("");
        }
        if (listDg) {
            const itemsDg = DATA.projects.filter((p) => !p.hidden && p.discipline === "dg");
            listDg.innerHTML = itemsDg.map((p) => `<li><a href="project.html?id=${encodeURIComponent(p.id)}">${p.title}</a></li>`).join("");
        }
    }

    // --- 6. TROPHY HALL PROJECT CARDS (PRISTINE ART FRONT + OPTIONAL FLIP SPECS BACK) ---
    function renderTrophyGrids() {
        document.querySelectorAll("[data-projects-grid]").forEach((grid) => {
            const discipline = grid.getAttribute("data-projects-grid");
            const activeFilter = grid.dataset.activeFilter || "all";
            const items = DATA.projects.filter((p) => !p.hidden && (discipline === "all" || p.discipline === discipline));

            grid.innerHTML = items.map((p) => {
                const hideClass = (activeFilter !== "all" && p.filterKey !== activeFilter) ? " hidden-by-filter" : "";
                const fallback = p.fallbackCover || "";
                const href = `project.html?id=${encodeURIComponent(p.id)}`;

                return `
                    <article class="trophy-card-wrap ${p.spanClass || ""}${hideClass}" data-filter="${p.filterKey}">
                        <div class="trophy-card-inner">
                            <!-- FRONT FACE: CLEAN FRAMED ARTWORK -->
                            <div class="trophy-face trophy-front">
                                <a class="trophy-link-cover" href="${href}" aria-label="${p.title}"></a>
                                <div class="trophy-media">
                                    <img src="${p.cover}"
                                         alt="${p.title}"
                                         loading="lazy"
                                         onerror="handlePortfolioImgError(this, '${fallback}', '${p.cover}')" />
                                </div>
                                <button type="button" class="card-flip-btn" data-flip-toggle title="${t("card_flip_tip")}" aria-label="${t("card_flip_tip")}">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="23 4 23 10 17 10"></polyline>
                                        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
                                    </svg>
                                </button>
                                <div class="trophy-front-bar">
                                    <div>
                                        <span class="trophy-cat">${loc(p.type)}</span>
                                        <h3 class="trophy-title">${p.title}</h3>
                                    </div>
                                    <span class="trophy-year">${p.year}</span>
                                </div>
                            </div>

                            <!-- BACK FACE: RECRUITER SPECS -->
                            <div class="trophy-face trophy-back">
                                <button type="button" class="card-flip-btn" data-flip-toggle title="Flip back" aria-label="Flip back">×</button>
                                <div class="trophy-back-head">
                                    <span class="trophy-cat">${loc(p.type)}</span>
                                    <h3 class="trophy-title">${p.title}</h3>
                                </div>
                                <ul class="trophy-back-specs">
                                    <li><span>${t("spec_year")}</span><span>${p.year}</span></li>
                                    <li><span>${t("spec_duration")}</span><span>${loc(p.duration)}</span></li>
                                    <li><span>${t("spec_tools")}</span><span>${p.software.join(" · ")}</span></li>
                                    <li><span>${t("spec_team")}</span><span>${loc(p.team)}</span></li>
                                </ul>
                                <div class="trophy-back-actions">
                                    <a class="btn-crimson" href="${href}">${t("card_open")}</a>
                                    ${p.artstation ? `<a class="link-gold" href="${p.artstation}" target="_blank" rel="noopener noreferrer">ArtStation ↗</a>` : ""}
                                </div>
                            </div>
                        </div>
                    </article>
                `;
            }).join("");

            grid.querySelectorAll("[data-flip-toggle]").forEach((btn) => {
                btn.addEventListener("click", (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const card = btn.closest(".trophy-card-wrap");
                    if (card) card.classList.toggle("is-flipped");
                });
            });
        });
    }

    function initFilters() {
        document.querySelectorAll("[data-filter-bar]").forEach((bar) => {
            const targetId = bar.getAttribute("data-filter-bar");
            const grid = document.getElementById(targetId);
            if (!grid) return;

            bar.querySelectorAll(".filter-btn").forEach((btn) => {
                btn.addEventListener("click", () => {
                    const f = btn.dataset.filter;
                    grid.dataset.activeFilter = f;
                    bar.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
                    grid.querySelectorAll(".trophy-card-wrap").forEach((item) => {
                        const match = f === "all" || item.dataset.filter === f;
                        item.classList.toggle("hidden-by-filter", !match);
                    });
                });
            });
        });
    }

    // --- 7. PROPS INSPECTION HALL ---
    let currentPropIndex = 0;

    function toRoman(num) {
        return ["I", "II", "III", "IV", "V", "VI"][num - 1] || String(num);
    }

    function updatePropStageUI() {
        const bgWord = document.getElementById("propBgWord");
        const counter = document.getElementById("propCounter");
        const nameEl = document.getElementById("propActiveName");
        const metaEl = document.getElementById("propActiveMeta");
        const linkEl = document.getElementById("propActiveLink");
        const prevBtn = document.getElementById("prevProp");
        const nextBtn = document.getElementById("nextProp");

        const total = DATA.props.length;
        const prop = DATA.props[currentPropIndex];
        if (!prop || !total) return;

        const prevProp = DATA.props[(currentPropIndex - 1 + total) % total];
        const nextProp = DATA.props[(currentPropIndex + 1) % total];

        if (bgWord) bgWord.textContent = prop.bgWord;
        if (counter) counter.textContent = `${toRoman(currentPropIndex + 1)} / ${toRoman(total)}`;
        if (nameEl) nameEl.textContent = loc(prop.name);
        if (metaEl) metaEl.textContent = loc(prop.meta);

        if (linkEl) {
            if (prop.projectId) {
                linkEl.href = `project.html?id=${encodeURIComponent(prop.projectId)}`;
                linkEl.style.display = "inline-flex";
            } else {
                linkEl.style.display = "none";
            }
        }

        if (prevBtn && prevProp) {
            prevBtn.innerHTML = `
                ${prevProp.previewImg ? `<img class="prop-peek-img" src="${prevProp.previewImg}" alt="" />` : ""}
                <span class="prop-peek-dir">← ${t("prop_prev")}</span>
                <span class="prop-peek-name">${loc(prevProp.name)}</span>
            `;
        }

        if (nextBtn && nextProp) {
            nextBtn.innerHTML = `
                ${nextProp.previewImg ? `<img class="prop-peek-img" src="${nextProp.previewImg}" alt="" />` : ""}
                <span class="prop-peek-dir">${t("prop_next")} →</span>
                <span class="prop-peek-name">${loc(nextProp.name)}</span>
            `;
        }
    }

    function initPropStage() {
        const viewer = document.getElementById("portfolioViewer");
        const stepsContainer = document.getElementById("propSteps");
        const prevBtn = document.getElementById("prevProp");
        const nextBtn = document.getElementById("nextProp");
        if (!viewer || !DATA.props.length) return;

        const autoChangeMs = 7500;
        let isHolding = false;
        let isPointerInside = false;
        let isManipulating = false;
        let isVisible = false;
        let timerId = null;
        let started = false;
        let preloaded = false;

        function updateAutoRotate() {
            const shouldRotate = isVisible && !isHolding && !isManipulating;
            viewer.autoRotate = shouldRotate;
            if (shouldRotate) viewer.setAttribute("auto-rotate", "");
            else viewer.removeAttribute("auto-rotate");
        }

        function stopWhileManipulating() {
            isManipulating = true;
            clearTimeout(timerId);
            updateAutoRotate();
        }

        function restartTimer() {
            clearTimeout(timerId);
            if (DATA.props.length <= 1 || isHolding || isManipulating || !isVisible) return;
            timerId = setTimeout(() => {
                if (!isHolding && !isManipulating && isVisible) showModel(currentPropIndex + 1);
            }, autoChangeMs);
        }

        function showModel(index) {
            currentPropIndex = (index + DATA.props.length) % DATA.props.length;
            const targetSrc = DATA.props[currentPropIndex].src;
            clearTimeout(timerId);

            if (viewer.getAttribute("src") !== targetSrc) {
                viewer.setAttribute("src", targetSrc);
            } else {
                updateAutoRotate();
                restartTimer();
            }

            updatePropStageUI();

            if (stepsContainer) {
                stepsContainer.querySelectorAll(".prop-step-btn").forEach((b, i) => {
                    b.classList.toggle("active", i === currentPropIndex);
                });
            }
        }

        if (stepsContainer) {
            stepsContainer.innerHTML = "";
            DATA.props.forEach((_, idx) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "prop-step-btn" + (idx === 0 ? " active" : "");
                btn.setAttribute("aria-label", `Inspect prop ${idx + 1}`);
                btn.addEventListener("click", () => {
                    started = true;
                    isManipulating = false;
                    showModel(idx);
                    updateAutoRotate();
                });
                stepsContainer.appendChild(btn);
            });
        }

        viewer.addEventListener("load", () => {
            updateAutoRotate();
            restartTimer();
            if (!preloaded && DATA.props.length > 1) {
                preloaded = true;
                DATA.props.slice(1).forEach((p) => fetch(p.src).catch(() => {}));
            }
        });

        viewer.addEventListener("error", () => restartTimer());

        if (prevBtn) prevBtn.addEventListener("click", () => { started = true; isManipulating = false; showModel(currentPropIndex - 1); updateAutoRotate(); });
        if (nextBtn) nextBtn.addEventListener("click", () => { started = true; isManipulating = false; showModel(currentPropIndex + 1); updateAutoRotate(); });

        viewer.addEventListener("pointerenter", () => { isPointerInside = true; });
        viewer.addEventListener("pointerdown", (e) => {
            if (e.pointerType !== "touch") isPointerInside = true;
            isHolding = true;
            stopWhileManipulating();
        });
        viewer.addEventListener("wheel", () => { isPointerInside = true; stopWhileManipulating(); }, { passive: true });
        viewer.addEventListener("camera-change", (ev) => {
            if (ev.detail && ev.detail.source === "user-interaction") stopWhileManipulating();
        });

        const release = (e) => {
            if (!isHolding) return;
            isHolding = false;
            if ((e && e.pointerType === "touch") || !isPointerInside) {
                isManipulating = false;
                updateAutoRotate();
                restartTimer();
            }
        };
        window.addEventListener("pointerup", release);
        window.addEventListener("pointercancel", release);

        viewer.addEventListener("pointerleave", () => {
            isPointerInside = false;
            if (!isHolding && isManipulating) {
                isManipulating = false;
                updateAutoRotate();
                restartTimer();
            }
        });

        function start() {
            if (started) return;
            started = true;
            showModel(0);
        }

        if ("IntersectionObserver" in window) {
            const obs = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    isVisible = entry.isIntersecting;
                    if (isVisible) { start(); updateAutoRotate(); restartTimer(); }
                    else { isManipulating = false; isPointerInside = false; clearTimeout(timerId); updateAutoRotate(); }
                });
            }, { threshold: 0.08 });
            obs.observe(viewer);
        } else {
            isVisible = true;
            start();
        }

        updatePropStageUI();
    }

    // --- 8. TOOLS RENDERER (CLEAN MANUSCRIPT STYLE) ---
    function renderTools() {
        const prim = document.getElementById("primaryTools");
        const sec = document.getElementById("secondaryTools");
        if (prim) prim.innerHTML = DATA.tools.primary.map((tool) => `<span>${tool}</span>`).join("");
        if (sec) sec.innerHTML = DATA.tools.secondary.map((tool) => `<span>${tool}</span>`).join("");
    }

    // --- 9. 2D GALLERY ---
    function render2DGallery() {
        const grid = document.getElementById("art2dGrid");
        if (!grid) return;

        grid.innerHTML = DATA.art2d.map((item) => {
            const title = loc(item.title);
            const cat = loc(item.category);
            const fallback = item.fallback || "";
            return `
                <article class="art2d-item" data-lightbox-src="${item.img}" data-lightbox-fallback="${fallback}" data-lightbox-caption="${title} — ${cat}">
                    <div class="art2d-media">
                        <img src="${item.img}" alt="${title}" loading="lazy" onerror="handlePortfolioImgError(this, '${fallback}', '${item.img}')" />
                    </div>
                    <div class="art2d-meta">
                        <h3>${title}</h3>
                        <p>${cat}</p>
                    </div>
                </article>
            `;
        }).join("");

        bindLightboxTriggers();
    }

    // --- 10. PROJECT DETAIL CASE STUDY ---
    function renderProjectDetail() {
        const root = document.getElementById("projectDetailRoot");
        if (!root) return;

        const params = new URLSearchParams(window.location.search);
        const id = params.get("id");
        const visibleProjects = DATA.projects.filter((p) => !p.hidden);
        const project = DATA.projects.find((p) => p.id === id) || visibleProjects[0];
        if (!project) return;

        document.title = `${project.title} — Arnau Balasch`;

        const sameDisc = visibleProjects.filter((p) => p.discipline === project.discipline);
        const curIdx = sameDisc.findIndex((p) => p.id === project.id);
        const prevProj = sameDisc.length > 1 ? sameDisc[(curIdx - 1 + sameDisc.length) % sameDisc.length] : null;
        const nextProj = sameDisc.length > 1 ? sameDisc[(curIdx + 1) % sameDisc.length] : null;
        const backHref = project.discipline === "dg" ? "dg.html" : "3d.html";
        const discLabel = project.discipline === "dg" ? t("nav_dg") : "3D";
        const counterText = curIdx >= 0
            ? `${discLabel} · ${toRoman(curIdx + 1)} / ${toRoman(sameDisc.length)}`
            : discLabel;

        const heroMediaHtml = project.heroVideo
            ? `<video autoplay muted loop playsinline controls poster="${project.cover}"><source src="${project.heroVideo}" type="video/mp4" /></video>`
            : `<img src="${project.cover}" alt="${project.title}" onerror="handlePortfolioImgError(this, '${project.fallbackCover || ""}', '${project.cover}')" />`;

        const artstationBtn = project.artstation
            ? `<div class="ledger-block"><a class="btn-crimson" style="width:100%;" href="${project.artstation}" target="_blank" rel="noopener noreferrer">${t("btn_artstation")} ↗</a></div>`
            : "";

        const modelViewerBlock = project.model
            ? `
                <section>
                    <h2 class="block-heading">${t("proj_viewer")}</h2>
                    <div style="height:460px; background:var(--dark-surface); border:1px solid var(--dark-line-strong);">
                        <model-viewer src="${project.model}" alt="${project.title}" auto-rotate camera-controls bounds="tight" shadow-intensity="1" interaction-prompt="none"></model-viewer>
                    </div>
                </section>
            `
            : "";

        const stepsBlock = (project.steps && project.steps.length)
            ? `
                <section>
                    <h2 class="block-heading">${t("proj_process")}</h2>
                    <div class="steps-grid">
                        ${project.steps.map((s) => `
                            <article class="step-card" data-lightbox-src="${s.img}" data-lightbox-fallback="" data-lightbox-caption="${loc(s.title)} — ${loc(s.desc)}">
                                <div class="step-media">
                                    <img src="${s.img}" alt="${loc(s.title)}" loading="lazy" onerror="handlePortfolioImgError(this, '', '${s.img}')" />
                                </div>
                                <div class="step-caption">
                                    <strong>${loc(s.title)}</strong>
                                    <span>${loc(s.desc)}</span>
                                </div>
                            </article>
                        `).join("")}
                    </div>
                </section>
            `
            : "";

        const galleryBlock = (project.gallery && project.gallery.length)
            ? `
                <section>
                    <h2 class="block-heading">${t("proj_gallery")}</h2>
                    <div class="gallery-grid">
                        ${project.gallery.map((g) => `
                            <figure class="gallery-item ${g.wide ? "wide" : ""}" data-lightbox-src="${g.img}" data-lightbox-fallback="${g.fallback || ""}" data-lightbox-caption="${loc(g.caption)}">
                                <img src="${g.img}" alt="${loc(g.caption)}" loading="lazy" onerror="handlePortfolioImgError(this, '${g.fallback || ""}', '${g.img}')" />
                            </figure>
                        `).join("")}
                    </div>
                </section>
            `
            : "";

        const pagerHtml = (prevProj || nextProj)
            ? `
                <nav class="project-pager" aria-label="Project navigation">
                    ${prevProj ? `<a class="pager-link prev" href="project.html?id=${encodeURIComponent(prevProj.id)}"><span class="pager-label">← ${t("pager_prev")}</span><span class="pager-title">${prevProj.title}</span></a>` : `<div></div>`}
                    ${nextProj ? `<a class="pager-link next" href="project.html?id=${encodeURIComponent(nextProj.id)}"><span class="pager-label">${t("pager_next")} →</span><span class="pager-title">${nextProj.title}</span></a>` : `<div></div>`}
                </nav>
            `
            : "";

        root.innerHTML = `
            <div class="project-topbar">
                <a class="link-gold" href="${backHref}">← ${t("proj_back")}</a>
                <span class="props-counter">${counterText}</span>
            </div>

            <div class="project-hero-frame">${heroMediaHtml}</div>

            <div class="project-headline">
                <div>
                    <span class="trophy-cat">${loc(project.type)} · ${project.year}</span>
                    <h1>${project.title}</h1>
                </div>
                <div class="project-tools-inline">
                    ${project.software.map((s) => `<span>${s}</span>`).join("")}
                </div>
            </div>

            <div class="project-split">
                <aside class="project-ledger">
                    <div class="ledger-block">
                        <h3>${t("proj_overview")}</h3>
                        <p>${loc(project.description)}</p>
                    </div>
                    <div class="ledger-block">
                        <h3>${t("proj_role")}</h3>
                        <p>${loc(project.role)}</p>
                    </div>
                    <div class="ledger-block">
                        <h3>${t("proj_specs")}</h3>
                        <ul class="specs-table">
                            <li><span>${t("spec_year")}</span><span>${project.year}</span></li>
                            <li><span>${t("spec_duration")}</span><span>${loc(project.duration)}</span></li>
                            <li><span>${t("spec_type")}</span><span>${loc(project.type)}</span></li>
                            <li><span>${t("spec_team")}</span><span>${loc(project.team)}</span></li>
                        </ul>
                    </div>
                    ${artstationBtn}
                </aside>

                <div class="project-body-col">
                    ${modelViewerBlock}
                    ${stepsBlock}
                    ${galleryBlock}
                </div>
            </div>

            ${pagerHtml}
        `;

        bindLightboxTriggers();
    }

    // --- 11. LIGHTBOX ---
    function openLightbox(src, fallback, caption) {
        const lb = document.getElementById("lightbox");
        const img = document.getElementById("lightboxImg");
        const cap = document.getElementById("lightboxCaption");
        if (!lb || !img) return;

        img.onerror = () => {
            if (fallback && img.src.indexOf(fallback) === -1) img.src = fallback;
        };
        img.src = src;
        img.alt = caption || "";
        if (cap) cap.textContent = caption || "";
        lb.classList.add("open");
    }

    function closeLightbox() {
        const lb = document.getElementById("lightbox");
        if (lb) lb.classList.remove("open");
    }

    function bindLightboxTriggers() {
        document.querySelectorAll("[data-lightbox-src]").forEach((el) => {
            if (el.dataset.lbBound) return;
            el.dataset.lbBound = "1";
            el.addEventListener("click", () => {
                const imgEl = el.querySelector("img");
                if (imgEl && imgEl.style.display === "none") return;
                const activeSrc = (imgEl && imgEl.currentSrc) ? imgEl.currentSrc : el.dataset.lightboxSrc;
                openLightbox(activeSrc, el.dataset.lightboxFallback, el.dataset.lightboxCaption);
            });
        });
    }

    function initLightbox() {
        const lb = document.getElementById("lightbox");
        const closeBtn = document.getElementById("lightboxClose");
        if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
        if (lb) lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
    }

    // --- 12. COPY EMAIL & SEALED LETTER FORM (FORMSPREE AJAX OR MAILTO) ---
    function initContact() {
        document.querySelectorAll("[data-copy-email]").forEach((btn) => {
            btn.addEventListener("click", () => {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(DATA.email).then(() => {
                        btn.textContent = t("btn_copied");
                        setTimeout(() => { btn.textContent = t("btn_copy"); }, 2200);
                    }).catch(() => {});
                }
            });
        });

        document.querySelectorAll(".letter-form").forEach((form) => {
            form.addEventListener("submit", async (e) => {
                e.preventDefault();
                const statusEl = form.querySelector(".form-status");
                const name = (form.querySelector("[name='name']")?.value || "").trim();
                const email = (form.querySelector("[name='email']")?.value || "").trim();
                const message = (form.querySelector("[name='message']")?.value || "").trim();

                if (DATA.formspreeEndpoint) {
                    if (statusEl) {
                        statusEl.classList.remove("success");
                        statusEl.textContent = t("form_sending");
                    }
                    try {
                        const res = await fetch(DATA.formspreeEndpoint, {
                            method: "POST",
                            headers: { "Accept": "application/json", "Content-Type": "application/json" },
                            body: JSON.stringify({ name, email, message })
                        });
                        if (res.ok) {
                            form.reset();
                            if (statusEl) {
                                statusEl.classList.add("success");
                                statusEl.textContent = t("form_sent");
                            }
                        } else {
                            if (statusEl) statusEl.textContent = t("form_error");
                        }
                    } catch {
                        if (statusEl) statusEl.textContent = t("form_error");
                    }
                } else {
                    const subject = encodeURIComponent(`Portfolio — ${name || "Message"}`);
                    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
                    window.location.href = `mailto:${DATA.email}?subject=${subject}&body=${body}`;
                }
            });
        });
    }

    // --- BOOTSTRAP ---
    document.addEventListener("DOMContentLoaded", () => {
        initEmbers();
        initNav();
        renderTools();
        initFilters();
        initPropStage();
        initLightbox();
        initContact();
        setLanguage(currentLang);
        initReveal();

        const bgVideo = document.getElementById("bgVideo");
        if (bgVideo) bgVideo.play().catch(() => {});
    });
})();
