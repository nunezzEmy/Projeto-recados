document.addEventListener("DOMContentLoaded", () => {
    const muralLista = document.getElementById("mural-lista");
    const ordenarBtn = document.getElementById("ordenar-btn");
    const form = document.getElementById("novo-recado-form");
    const autorInput = document.getElementById("autor-input");
    const mensagemInput = document.getElementById("mensagem-input");

    const API_URL = "https://api-mural.onrender.com/recados";

    let recados = [];

    function renderMural(lista) {
        muralLista.innerHTML = "";
        lista.forEach(recado => {
            const li = document.createElement("li");
            li.classList.add("mural-card");

            const autor = document.createElement("div");
            autor.classList.add("autor");
            autor.textContent = recado.autor;

            const mensagem = document.createElement("div");
            mensagem.classList.add("mensagem");
            mensagem.textContent = recado.mensagem;

            const data = document.createElement("div");
            data.classList.add("data");
            const dataFormatada = new Date(recado.data_criacao)
                .toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
            data.textContent = dataFormatada;

            li.appendChild(autor);
            li.appendChild(mensagem);
            li.appendChild(data);
            muralLista.appendChild(li);
        });
    }

    fetch(API_URL)
        .then(response => {
            if (!response.ok) throw new Error("Erro ao buscar recados");
            return response.json();
        })
        .then(data => {
            recados = data;
            renderMural(recados);
        })
        .catch(error => {
            muralLista.innerHTML = `<li>Erro: ${error.message}</li>`;
        });

    ordenarBtn.addEventListener("click", () => {
        const recadosOrdenados = [...recados].sort((a, b) =>
            a.autor.localeCompare(b.autor, "pt-BR", { sensitivity: "base" })
        );
        renderMural(recadosOrdenados);
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const novoRecado = {
            autor: autorInput.value.trim(),
            mensagem: mensagemInput.value.trim(),
            data_criacao: new Date().toISOString()
        };

        fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novoRecado)
        })
        .then(response => {
            if (!response.ok) throw new Error(`Erro ao adicionar recado (status ${response.status})`);
            return response.json();
        })
        .then(recadoSalvo => {
            recados.push(recadoSalvo);
            renderMural(recados);
            autorInput.value = "";
            mensagemInput.value = "";
            alert("Recado adicionado com sucesso!");
        })
        .catch(error => {
            alert(`Ops... não foi possível adicionar o recado: ${error.message}`);
        });
    });
});
