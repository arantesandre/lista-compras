const listagem = document.getElementById("listagem");
const totalSpan = document.getElementById("total");

let itens = JSON.parse(localStorage.getItem("listaCompras")) || [];

// =========================
// SALVAR NO LOCALSTORAGE
// =========================
function salvarLista() {
    localStorage.setItem("listaCompras", JSON.stringify(itens));
}

// =========================
// RENDERIZAR LISTA
// =========================
function renderizarLista() {
    listagem.innerHTML = "";

    itens.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "item";

        // Nome editável
        const span = document.createElement("span");
        span.textContent = item.nome;
        span.contentEditable = true;
        span.style.flex = "1";

        span.onblur = () => {
            itens[index].nome = span.textContent;
            salvarLista();
        };

        // Campo valor
        const valorInput = document.createElement("input");
        valorInput.type = "number";
        valorInput.step = "0.01";
        valorInput.min = "0";
        valorInput.inputMode = "decimal";
        valorInput.value = item.valor || "";
        valorInput.oninput = () => {
            itens[index].valor = parseFloat(valorInput.value) || 0;
            atualizarTotal();
            salvarLista();
        };

        // Botão remover
        const btnRemover = document.createElement("button");
        btnRemover.textContent = "🗑";
        btnRemover.onclick = () => {
            itens.splice(index, 1);
            salvarLista();
            renderizarLista();
        };

        div.appendChild(span);
        div.appendChild(valorInput);
        div.appendChild(btnRemover);

        listagem.appendChild(div);
    });

    atualizarTotal();
}

// =========================
// ADICIONAR ITEM
// =========================
function adicionarItem() {
    const input = document.getElementById("itemInput");
    const nomeItem = input.value.trim();

    if (nomeItem === "") return;

    itens.push({
        nome: nomeItem,
        valor: 0
    });

    salvarLista();
    renderizarLista();
    input.value = "";
}

// =========================
// ATUALIZAR TOTAL
// =========================
function atualizarTotal() {
    let total = 0;

    itens.forEach(item => {
        total += item.valor || 0;
    });

    totalSpan.textContent = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// =========================
// LIMPAR APENAS VALORES
// =========================
function limparValores() {
    itens.forEach(item => {
        item.valor = 0;
    });

    salvarLista();
    renderizarLista();
}

// =========================
// INICIALIZAÇÃO
// =========================
renderizarLista();

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js");
}
