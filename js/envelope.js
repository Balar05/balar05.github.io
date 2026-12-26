/* Sobre de la sección de contacto: se abre al llegar y después aparece la carta */
(function () {
    const scene = document.getElementById("envelopeScene");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!scene || calm || !("IntersectionObserver" in window)) return;

    const env = scene.querySelector(".env");
    scene.classList.add("env-wait");
    let started = false;

    const finish = () => {
        scene.classList.remove("env-wait", "env-play");
        scene.classList.add("env-done");
    };
    const open = () => {
        if (started) return;
        started = true;
        scene.classList.add("env-play");
        setTimeout(finish, 2600);
    };

    const observer = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
            observer.disconnect();
            open();
        }
    }, { threshold: 0.7 });
    observer.observe(env);
    env.addEventListener("click", open);
    // Quien navega con teclado no tiene que esperar a la animación
    scene.addEventListener("focusin", () => { started = true; finish(); });
})();
