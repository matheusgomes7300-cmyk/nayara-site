let filtro = "Todas", pedido = [];
const fmt = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function montarFiltros() {
  const marcas = ["Todas", ...new Set(PRODUTOS.map(p => p.marca))];
  filtros.innerHTML = marcas.map(m =>
    `<button class="${m === filtro ? "ativo" : ""}" onclick="filtro='${m}';montarFiltros();mostrar()">${m}</button>`
  ).join("");
}

function mostrar() {
  const t = busca.value.toLowerCase();
  lista.innerHTML = PRODUTOS
    .filter(p => (filtro === "Todas" || p.marca === filtro) && p.nome.toLowerCase().includes(t))
    .map(p => `
      <div class="card">
        <img src="img/${p.id}.png" alt="${p.nome}" onerror="this.onerror=null;this.src='logo.png'">
        <h3>${p.nome}</h3>
        <div class="preco">${fmt(p.preco)}</div>
        <button class="info" onclick="abrirInfo('${p.id}')">ℹ️ Detalhes</button>
        <button class="add" onclick="adicionar('${p.id}')">➕ Adicionar</button>
      </div>`).join("");
}

function abrirInfo(id) {
  const p = PRODUTOS.find(x => x.id === id);
  modalTexto.textContent = `${p.nome}\n\n${p.info}`;
  modal.style.display = "flex";
}
function fecharModal() { modal.style.display = "none"; }

function adicionar(id) {
  pedido.push(PRODUTOS.find(x => x.id === id));
  carrinho.textContent = `🛒 Pedido (${pedido.length})`;
}

carrinho.onclick = () => {
  if (!pedido.length) return alert("Adicione produtos primeiro.");
  const total = pedido.reduce((s, p) => s + p.preco, 0);
  const msg = "Olá! Quero fazer um pedido:\n" +
    pedido.map(p => `• ${p.nome} - ${fmt(p.preco)}`).join("\n") +
    `\n\nTotal: ${fmt(total)}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`);
};

busca.oninput = mostrar;
montarFiltros();
mostrar();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
