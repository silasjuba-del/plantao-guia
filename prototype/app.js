const app = document.getElementById("app");

const state = {
  catalog: null,
  q: "",
  especialidade: "",
  aberta: null,
  erro: null,
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function rotulo(id) {
  return state.catalog.especialidades.find((e) => e.id === id)?.label ?? id;
}

function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const ficha = raw.match(/^\/ficha\/([a-z0-9_-]+)$/i);
  if (ficha) return { view: "ficha", id: ficha[1] };
  if (raw === "/vazio") return { view: "vazio" };
  return { view: "lista" };
}

function setHash(path) {
  if (location.hash !== "#" + path) location.hash = path;
  else render();
}

function listaFiltrada() {
  const termo = state.q.trim().toLowerCase();
  return state.catalog.fichas.filter((f) => {
    if (state.especialidade && f.especialidade !== state.especialidade) return false;
    if (!termo) return true;
    const blob = [f.nome, f.cid, f.foco, f.diagnostico, ...f.sinonimos, ...f.sintomas, ...f.alarmes]
      .join(" ")
      .toLowerCase();
    return blob.includes(termo);
  });
}

function renderLista(lista) {
  if (lista.length === 0) {
    return `
      <div class="empty" data-empty="true">
        <h2>Nenhuma ficha neste filtro</h2>
        <p>O catálogo do plantão não tem resultado para essa busca. Nada foi acrescentado.</p>
        <button type="button" class="solid" data-clear>Limpar busca</button>
      </div>
    `;
  }

  return `
    <ul class="list">
      ${lista
        .map(
          (f) => `
        <li>
          <button type="button" class="card" data-open="${escapeHtml(f.id)}" aria-current="${
            state.aberta === f.id ? "true" : "false"
          }">
            <span class="tag">${escapeHtml(rotulo(f.especialidade))} · ${escapeHtml(f.cid)}</span>
            <strong>${escapeHtml(f.nome)}</strong>
            <span class="foco">${escapeHtml(f.foco)}</span>
          </button>
        </li>`,
        )
        .join("")}
    </ul>
  `;
}

function renderFicha(ficha) {
  const quadro = (ficha.sintomas || []).filter(
    (item) => !/não descreve|nao descreve|capítulo não|capitulo não/i.test(item),
  );

  return `
    <div class="detail-inner">
      <div class="toolbar">
        <button type="button" class="ghost back" data-back>Lista</button>
      </div>
      <p class="kicker">${escapeHtml(rotulo(ficha.especialidade))} · ${escapeHtml(ficha.cid)}</p>
      <h1>${escapeHtml(ficha.nome)}</h1>
      <p>${escapeHtml(ficha.diagnostico)}</p>
      ${
        quadro.length
          ? `<section class="section"><h2>Quadro</h2><ul>${quadro
              .map((s) => `<li>${escapeHtml(s)}</li>`)
              .join("")}</ul></section>`
          : ""
      }
      <section class="section alert">
        <h2>Atenção</h2>
        <ul>${(ficha.alarmes || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
      </section>
      <section class="section">
        <h2>Não fazer</h2>
        <ul>${(ficha.nao_fazer || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
      </section>
      ${(ficha.receitas || [])
        .map(
          (r) => `
        <article class="receita">
          <p class="porta">${escapeHtml(r.porta)}</p>
          <h3>${escapeHtml(r.cenario)}</h3>
          <ol>${(r.linhas || []).map((linha) => `<li>${escapeHtml(linha)}</li>`).join("")}</ol>
          <dl>
            <div><dt>Tempo</dt><dd>${escapeHtml(r.duracao)}</dd></div>
            <div><dt>Quantidade</dt><dd>${escapeHtml(r.quantidade)}</dd></div>
            <div><dt>Ajuste</dt><dd>${escapeHtml(r.ajustes)}</dd></div>
            <div><dt>Se não der</dt><dd>${escapeHtml(r.alternativa)}</dd></div>
          </dl>
        </article>`,
        )
        .join("")}
      <section class="section">
        <h2>Fontes</h2>
        ${(ficha.fontes || []).map((f) => `<p>${escapeHtml(f)}</p>`).join("")}
      </section>
      <p class="sign">Texto lido do catálogo existente. Sem prescrição automática. O médico assina.</p>
    </div>
  `;
}

function render() {
  if (state.erro) {
    app.innerHTML = `<p class="error">${escapeHtml(state.erro)}</p>`;
    return;
  }
  if (!state.catalog) {
    app.innerHTML = `<p class="boot">Carregando fichas do catálogo…</p>`;
    return;
  }

  const route = parseHash();
  if (route.view === "vazio") {
    state.q = "zzzz-sem-ficha-no-catalogo";
    state.aberta = null;
  } else if (route.view === "ficha") {
    state.aberta = route.id;
  } else if (route.view === "lista" && window.matchMedia("(max-width: 899px)").matches) {
    state.aberta = null;
  }

  const lista = listaFiltrada();
  if (state.aberta && lista.length === 0) {
    state.aberta = null;
    if (route.view === "ficha") history.replaceState(null, "", "#/");
  }
  const ficha = state.catalog.fichas.find((f) => f.id === state.aberta) ?? null;
  const missing = Boolean(state.aberta) && !ficha;
  const chips = [
    { id: "", label: "Todas" },
    ...state.catalog.especialidades.filter((e) =>
      state.catalog.fichas.some((f) => f.especialidade === e.id),
    ),
  ];

  app.innerHTML = `
    <div class="shell ${ficha || missing ? "has-ficha" : ""}">
      <section class="pane-list">
        <p class="kicker">Plantão · ${state.catalog.total} fichas · ${escapeHtml(state.catalog.lote)}</p>
        <h1>Buscar ficha</h1>
        <p class="lead">Só o catálogo do plantão. Clínica, cardio e nefro ficam de fora. As fichas antigas sepse e celulite continuam na lista.</p>
        <label class="search">
          <span class="sr-only" hidden>Buscar doença</span>
          <input id="busca" value="${escapeHtml(state.q)}" placeholder="Buscar doença, CID ou sintoma" autocomplete="off" />
        </label>
        <div class="filters" role="toolbar" aria-label="Especialidade">
          ${chips
            .map(
              (e) =>
                `<button type="button" class="chip" data-esp="${escapeHtml(e.id)}" aria-pressed="${
                  state.especialidade === e.id ? "true" : "false"
                }">${escapeHtml(e.label)}</button>`,
            )
            .join("")}
        </div>
        <p class="meta">${lista.length} na lista</p>
        ${renderLista(lista)}
      </section>
      <section class="pane-detail">
        ${
          missing
            ? `<div class="detail-inner"><div class="empty" data-empty="true"><h2>Ficha fora do catálogo</h2><p>Esse identificador não existe no plantão. Nenhuma ficha nova foi criada.</p><button type="button" class="solid" data-back>Voltar à lista</button></div></div>`
            : ficha
              ? renderFicha(ficha)
              : `<div class="placeholder"><h2>Abra uma ficha</h2><p>A lista à esquerda usa as fichas já publicadas. Escolha sepse ou celulite para ver as fichas antigas.</p></div>`
        }
      </section>
    </div>
  `;

  const busca = document.getElementById("busca");
  busca?.addEventListener("input", (event) => {
    state.q = event.target.value;
    if (parseHash().view === "vazio") history.replaceState(null, "", "#/");
    render();
    const again = document.getElementById("busca");
    if (again) {
      again.focus();
      const pos = state.q.length;
      again.setSelectionRange(pos, pos);
    }
  });

  app.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => setHash("/ficha/" + btn.getAttribute("data-open")));
  });
  app.querySelectorAll("[data-esp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.especialidade = btn.getAttribute("data-esp") || "";
      render();
    });
  });
  app.querySelectorAll("[data-clear]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.q = "";
      state.especialidade = "";
      setHash("/");
    });
  });
  app.querySelectorAll("[data-back]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.aberta = null;
      setHash("/");
    });
  });
}

async function boot() {
  try {
    const res = await fetch("./catalog.json");
    if (!res.ok) throw new Error("Catálogo indisponível");
    state.catalog = await res.json();
    render();
  } catch (err) {
    state.erro = "Não foi possível ler o catálogo existente.";
    render();
  }
}

window.addEventListener("hashchange", render);
window.addEventListener("resize", render);
boot();
