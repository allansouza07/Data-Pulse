
document.addEventListener("DOMContentLoaded", () => {

    // Atualiza automaticamente o ano do rodapé.
    const year = document.getElementById("current-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // Animação dos elementos durante a rolagem.
    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, currentObserver) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        currentObserver.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealItems.forEach((item) => {
            observer.observe(item);
        });

    } else {

        // Compatibilidade com navegadores antigos.
        revealItems.forEach((item) => {
            item.classList.add("is-visible");
        });

    }


    // Destaca a seção correspondente no menu lateral.
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    if ("IntersectionObserver" in window && sections.length && navLinks.length) {

        const sectionObserver = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) return;

                    navLinks.forEach((link) => {

                        const active =
                            link.getAttribute("href") === `#${entry.target.id}`;

                        link.classList.toggle("active", active);

                    });

                });

            },
            {
                rootMargin: "-25% 0px -60% 0px",
                threshold: 0
            }
        );

        sections.forEach((section) => {
            sectionObserver.observe(section);
        });

    }

});
