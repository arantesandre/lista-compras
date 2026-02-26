// const listagem = document.getElementById("listagem");
// const totalSpan = document.getElementById("total");

// let itens = JSON.parse(localStorage.getItem("listaCompras")) || [];

// // =========================
// // SALVAR NO LOCALSTORAGE
// // =========================
// function salvarLista() {
//     localStorage.setItem("listaCompras", JSON.stringify(itens));
// }

// // =========================
// // RENDERIZAR LISTA
// // =========================
// function renderizarLista() {
//     listagem.innerHTML = "";

//     itens.forEach((item, index) => {
//         const div = document.createElement("div");
//         div.className = "item";

//         // Nome editável
//         const span = document.createElement("span");
//         span.textContent = item.nome;
//         span.contentEditable = true;
//         span.style.flex = "1";

//         span.onblur = () => {
//             itens[index].nome = span.textContent;
//             salvarLista();
//         };

//         // Campo valor
//         const valorInput = document.createElement("input");
//         valorInput.type = "number";
//         valorInput.step = "0.01";
//         valorInput.min = "0";
//         valorInput.inputMode = "decimal";
//         valorInput.value = item.valor || "";
//         valorInput.oninput = () => {
//             itens[index].valor = parseFloat(valorInput.value) || 0;
//             atualizarTotal();
//             salvarLista();
//         };

//         // Botão remover
//         const btnRemover = document.createElement("button");
//         btnRemover.textContent = "🗑";
//         btnRemover.onclick = () => {
//             itens.splice(index, 1);
//             salvarLista();
//             renderizarLista();
//         };

//         div.appendChild(span);
//         div.appendChild(valorInput);
//         div.appendChild(btnRemover);

//         listagem.appendChild(div);
//     });

//     atualizarTotal();
// }

// // =========================
// // ADICIONAR ITEM
// // =========================
// function adicionarItem() {
//     const input = document.getElementById("itemInput");
//     const nomeItem = input.value.trim();

//     if (nomeItem === "") return;

//     itens.push({
//         nome: nomeItem,
//         valor: 0
//     });

//     salvarLista();
//     renderizarLista();
//     input.value = "";
// }

// // =========================
// // ATUALIZAR TOTAL
// // =========================
// function atualizarTotal() {
//     let total = 0;

//     itens.forEach(item => {
//         total += item.valor || 0;
//     });

//     totalSpan.textContent = total.toLocaleString("pt-BR", {
//         style: "currency",
//         currency: "BRL"
//     });
// }

// // =========================
// // LIMPAR APENAS VALORES
// // =========================
// function limparValores() {
//     itens.forEach(item => {
//         item.valor = 0;
//     });

//     salvarLista();
//     renderizarLista();
// }

// // =========================
// // INICIALIZAÇÃO
// // =========================
// renderizarLista();

// if ("serviceWorker" in navigator) {
//     navigator.serviceWorker.register("service-worker.js");
// }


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

        // Se não tiver quantidade ainda
        if (!item.quantidade) item.quantidade = 1;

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


        // Campo valor (unitário)
        const valorInput = document.createElement("input");
        valorInput.type = "text";          // 🔹 MUDOU
        valorInput.inputMode = "decimal";  // 🔹 MANTIDO
        valorInput.value = item.valor ? item.valor.toFixed(2) : "";

        // Enquanto digita
        valorInput.oninput = () => {
            // substitui vírgula por ponto
            const valorDigitado = valorInput.value.replace(",", ".");
            itens[index].valor = parseFloat(valorDigitado) || 0;
            atualizarTotal();
            salvarLista();
        };

        // Ao sair do campo, força duas casas decimais
        valorInput.onblur = () => {
            valorInput.value = (itens[index].valor || 0).toFixed(2);
            atualizarTotal();
            salvarLista();
        };

        // =========================
        // BOTÃO MENOS
        // =========================
        const btnMenos = document.createElement("button");
        btnMenos.textContent = "−";
        btnMenos.onclick = () => {
            if (itens[index].quantidade > 1) {
                itens[index].quantidade--;
                atualizarTotal();
                salvarLista();
                renderizarLista();
            }
        };

        // Quantidade
        const qtdSpan = document.createElement("span");
        qtdSpan.textContent = item.quantidade;
        qtdSpan.style.minWidth = "20px";
        qtdSpan.style.textAlign = "center";

        // =========================
        // BOTÃO MAIS
        // =========================
        const btnMais = document.createElement("button");
        btnMais.textContent = "+";
        btnMais.onclick = () => {
            itens[index].quantidade++;
            atualizarTotal();
            salvarLista();
            renderizarLista();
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
        div.appendChild(btnMenos);
        div.appendChild(qtdSpan);
        div.appendChild(btnMais);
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
        valor: 0,
        quantidade: 1
    });

    salvarLista();
    renderizarLista();
    input.value = "";
}

// =========================
// ATUALIZAR TOTAL (AGORA MULTIPLICA)
// =========================
function atualizarTotal() {
    let total = 0;

    itens.forEach(item => {
        total += (item.valor || 0) * (item.quantidade || 1);
    });

    totalSpan.textContent = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// =========================
// LIMPAR VALORES
// =========================
function limparValores() {
    itens.forEach(item => {
        item.valor = 0;
        item.quantidade = 1;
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