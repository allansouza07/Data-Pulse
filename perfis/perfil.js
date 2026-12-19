
document.addEventListener("DOMContentLoaded", () => {

    const main = document.querySelector(".profile-main");

    if (!main) return;

    const pessoa = main.dataset.person;
    const visualizacao = main.dataset.view;

    const dados = window.PERFIS[pessoa];

    if (!dados) {
        main.innerHTML = "<h2>Perfil não encontrado.</h2>";
        return;
    }

    // Identidade visual individual.
    main.classList.add(`perfil-${dados.cor}`);

    // Redes sociais.
    const redesSociais = [
        {
            nome: "GitHub",
            link: dados.github,
            icone: "fa-brands fa-github"
        },
        {
            nome: "LinkedIn",
            link: dados.linkedin,
            icone: "fa-brands fa-linkedin-in"
        }
    ];

    const socialsHTML = redesSociais
        .filter(rede => rede.link && rede.link.trim() !== "")
        .map(rede => `
            <a
                href="${rede.link}"
                target="_blank"
                rel="noopener noreferrer"
                class="social-link"
                title="${rede.nome}"
                aria-label="${rede.nome}"
            >
                <i class="${rede.icone}" aria-hidden="true"></i>
            </a>
        `).join("");

    // Cabeçalho de identificação.
    const cabecalho = `
        <div class="profile-breadcrumb">
            <a href="../index.html#equipe">← Voltar para a equipe</a>
            <span>/</span>
            <span>${dados.nome}</span>
        </div>

        <section class="profile-hero">

            <img
                class="profile-photo"
                src="../img/${dados.foto}"
                alt="Foto de ${dados.nome}"
            >

            <div class="profile-intro">

                <span class="profile-kicker">
                    ${dados.cargo}
                </span>

                <h1>${dados.nome}</h1>

                <span class="profile-role"></span>

                <div class="profile-socials">
                    ${socialsHTML}
                </div>

            </div>

            <div class="profile-facts">

                <p>
                    <strong>Curso</strong>
                    <span>${dados.curso}</span>
                </p>

                <p>
                    <strong>Instituição</strong>
                    <span>${dados.instituicao}</span>
                </p>

                <p>
                    <strong>Idade</strong>
                    <span>${dados.idade}</span>
                </p>

            </div>

        </section>

        <nav class="profile-tabs">

            <a href="modelo_${pessoa}.html"
               class="${visualizacao === "about" ? "active" : ""}">
                SOBRE
            </a>

            <a href="modelo_${pessoa}_stack.html"
               class="${visualizacao === "stack" ? "active" : ""}">
                STACK
            </a>

        </nav>
    `;

    // Conteúdo da aba SOBRE.
    function criarSobre() {

        const biografia = dados.bio.map(paragrafo => `
            <p>${paragrafo}</p>
        `).join("");

        const paixoes = dados.paixoes.map(item => `
            <article class="passion-card">

                <span class="passion-icon">
                    ${item.icone}
                </span>

                <strong>${item.nome}</strong>

            </article>
        `).join("");

        return `
            <section class="profile-panel">

                <div class="panel-heading">

                    <span class="panel-icon">◎</span>

                    <div>
                        <h2>Biografia</h2>
                        <p>Conheça um pouco de sua história.</p>
                    </div>

                </div>

                <div class="bio-copy">
                    ${biografia}
                </div>

                <div class="passion-heading">

                    <span class="panel-icon">♡</span>

                    <h2>Paixões</h2>

                </div>

                <div class="passion-grid">
                    ${paixoes}
                </div>

            </section>
        `;
    }

    // Conteúdo da aba STACK.
    function criarStack() {

        const categorias = Object.entries(dados.stack);

        return `
            <section class="profile-panel">

                <div class="panel-heading">

                    <span class="panel-icon">▱</span>

                    <div>
                        <h2>Stack</h2>
                        <p>
                            Tecnologias, ferramentas e conhecimentos
                            que fazem parte de sua formação.
                        </p>
                    </div>

                </div>

                <div class="stack-grid">

                    ${categorias.map(([categoria, tecnologias]) => `

                        <article class="stack-category">

                            <h3>${categoria}</h3>

                            <div class="stack-items">

                                ${tecnologias.map(tecnologia => `
                                    <span class="stack-item">
                                        ${tecnologia}
                                    </span>
                                `).join("")}

                            </div>

                        </article>

                    `).join("")}

                </div>

            </section>
        `;
    }

    // Renderização.
    main.innerHTML = `
        ${cabecalho}
        ${visualizacao === "stack" ? criarStack() : criarSobre()}
    `;

});
