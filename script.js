const listagem = document.getElementById("listagem");
const totalSpan = document.getElementById("total");

function adicionarItem() {
    const input = document.getElementById("itemInput");
    const nomeItem = input.value.trim();

    if (nomeItem === "") return;

    const div = document.createElement("div");
    div.className = "item";

    // Nome editável
    const span = document.createElement("span");
    span.textContent = nomeItem;
    span.contentEditable = true;
    span.style.flex = "1";

    // Campo de valor
    const valorInput = document.createElement("input");
    valorInput.type = "number";
    valorInput.placeholder = "0.00";
    valorInput.step = "0.01";
    valorInput.min = "0";
    valorInput.inputMode = "decimal";
    valorInput.oninput = atualizarTotal;

    // Botão remover
    const btnRemover = document.createElement("button");
    btnRemover.textContent = "🗑";
    btnRemover.onclick = function () {
        div.remove();
        atualizarTotal();
    };

    div.appendChild(span);
    div.appendChild(valorInput);
    div.appendChild(btnRemover);

    listagem.appendChild(div);

    input.value = "";
}

function atualizarTotal() {
    const valores = document.querySelectorAll(".item input");
    let total = 0;

    valores.forEach(input => {
        total += parseFloat(input.value) || 0;
    });

    totalSpan.textContent = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js");
}
