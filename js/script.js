/* =========================================================
   JavaScript da landing page (tópico 22)
   ========================================================= */

// Aguarda o carregamento completo do DOM
document.addEventListener("DOMContentLoaded", function () {

    // -----------------------------------------------------
    // 1. Rolagem suave para links âncora do menu
    // -----------------------------------------------------
    const linksInternos = document.querySelectorAll('a[href^="#"]');

    linksInternos.forEach(function (link) {
        link.addEventListener("click", function (evento) {
            const href = this.getAttribute("href");

            // Ignora links que são só "#"
            if (href === "#") return;

            const destino = document.querySelector(href);

            if (destino) {
                evento.preventDefault();
                destino.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // -----------------------------------------------------
    // 2. Feedback visual no envio do formulário
    // -----------------------------------------------------
    const formulario = document.querySelector(".formulario");

    if (formulario) {
        formulario.addEventListener("submit", function (evento) {
            evento.preventDefault(); // impede o envio real (ainda não temos backend)

            // Pega os valores principais
            let nome = document.getElementById("nome").value.trim();
            const email = document.getElementById("email").value.trim();
            const servico = document.getElementById("servico").value;

            // Remove números do nome
            nome = nome.replace(/[0-9]/g, "").trim();

            // Validação simples
            if (!nome || !email || !servico) {
                alert("Por favor, preencha os campos obrigatórios: Nome, E-mail e Tipo de serviço.");
                return;
            }

            // Mensagem de sucesso
            alert("Obrigado, " + nome + "! Sua mensagem foi enviada com sucesso.\nEntraremos em contato em breve pelo e-mail: " + email);

            // Limpa o formulário após o envio
            formulario.reset();
        });
    }

    // -----------------------------------------------------
    // 3. Destacar o item do menu quando a seção está visível
    // -----------------------------------------------------
    const secoes = document.querySelectorAll("section[id]");
    const itensMenu = document.querySelectorAll(".menu a");

    function destacarMenu() {
        let posicaoAtual = window.scrollY + 120; // offset do header sticky

        secoes.forEach(function (secao) {
            const topo = secao.offsetTop;
            const altura = secao.offsetHeight;
            const id = secao.getAttribute("id");

            if (posicaoAtual >= topo && posicaoAtual < topo + altura) {
                itensMenu.forEach(function (item) {
                    item.classList.remove("ativo");
                    if (item.getAttribute("href") === "#" + id) {
                        item.classList.add("ativo");
                    }
                });
            }
        });
    }

    window.addEventListener("scroll", destacarMenu);
    destacarMenu(); // executa uma vez ao carregar

});