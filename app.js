const SUPABASE_URL = "https://rsvqlbvhtkfhfvtrnyil.supabase.co";
const SUPABASE_KEY = "sb_publishable_e4CJihF5P26fa8haE8mIfA_tlkp8A0I";

let session = JSON.parse(localStorage.getItem("gamestats_session") || "null");
let records = [];
let activeRecords = [];
let chart = null;
let loginSlide = 0;
let dataScope = localStorage.getItem("gamestats_data_scope") || "mine";
let sharePreference = false;

const sectionTitles = {
  home: "Inicio",
  explore: "Exploración",
  analytics: "Análisis",
  charts: "Visualizaciones",
  records: "Registros",
  reports: "Reportes"
};

const $ = (id) => document.getElementById(id);

const loginImages = [
  "assets/kratos.png",
  "assets/ellie.png",
  "assets/link.png",
  "assets/lara.png",
  "assets/athur.png",
  "assets/leonkennedy.png"
];

const fields = [
  { key: "edad_actual", label: "Edad actual", type: "number", group: "Edad" },
  { key: "edad_inicio", label: "Edad en que empezó", type: "number", group: "Edad" },
  { key: "genero", label: "Género del usuario", type: "category", group: "Perfil" },
  { key: "pais", label: "País", type: "category", group: "Perfil" },
  { key: "provincia", label: "Provincia o estado", type: "category", group: "Perfil" },
  { key: "ciudad", label: "Ciudad", type: "category", group: "Perfil" },
  { key: "ocupacion", label: "Ocupación", type: "category", group: "Perfil" },
  { key: "nivel_estudios", label: "Nivel de estudios", type: "category", group: "Perfil" },
  { key: "primer_videojuego", label: "Primer videojuego", type: "category", group: "Juegos" },
  { key: "videojuego_favorito", label: "Videojuego favorito", type: "category", group: "Juegos" },
  { key: "videojuego_recomendado", label: "Juego recomendado", type: "category", group: "Juegos" },
  { key: "videojuego_no_recomendado", label: "Juego no recomendado", type: "category", group: "Juegos" },
  { key: "saga_favorita", label: "Saga favorita", type: "category", group: "Juegos" },
  { key: "personaje_favorito", label: "Personaje favorito", type: "category", group: "Juegos" },
  { key: "empresa_desarrolladora_favorita", label: "Desarrolladora favorita", type: "category", group: "Juegos" },
  { key: "tipo_jugador", label: "Tipo de jugador", type: "category", group: "Hábitos" },
  { key: "nivel_experiencia", label: "Nivel de experiencia", type: "category", group: "Hábitos" },
  { key: "frecuencia_juego", label: "Frecuencia de juego", type: "category", group: "Hábitos" },
  { key: "horas_juego_semana", label: "Horas de juego por semana", type: "ordinal", group: "Hábitos" },
  { key: "horario_preferido", label: "Horario preferido", type: "category", group: "Hábitos" },
  { key: "lugar_donde_juega", label: "Lugar donde juega", type: "category", group: "Hábitos" },
  { key: "juega_online", label: "Juega online", type: "category", group: "Modalidad" },
  { key: "juega_con_amigos", label: "Juega con amigos", type: "category", group: "Modalidad" },
  { key: "juega_competitivo", label: "Juego competitivo", type: "category", group: "Modalidad" },
  { key: "solo_o_multijugador", label: "Solo o multijugador", type: "category", group: "Modalidad" },
  { key: "plataforma_principal", label: "Plataforma principal", type: "category", group: "Plataformas" },
  { key: "plataforma_secundaria", label: "Plataforma secundaria", type: "category", group: "Plataformas" },
  { key: "dispositivo", label: "Dispositivo", type: "category", group: "Plataformas" },
  { key: "sistema_operativo", label: "Sistema operativo", type: "category", group: "Plataformas" },
  { key: "tipo_control", label: "Tipo de control", type: "category", group: "Plataformas" },
  { key: "consola_favorita", label: "Consola favorita", type: "category", group: "Plataformas" },
  { key: "genero_favorito", label: "Género favorito", type: "category", group: "Preferencias" },
  { key: "genero_menos_favorito", label: "Género menos favorito", type: "category", group: "Preferencias" },
  { key: "subgenero_favorito", label: "Subgénero favorito", type: "category", group: "Preferencias" },
  { key: "tipo_historia", label: "Tipo de historia", type: "category", group: "Preferencias" },
  { key: "tipo_mundo", label: "Tipo de mundo", type: "category", group: "Preferencias" },
  { key: "estilo_visual", label: "Estilo visual", type: "category", group: "Preferencias" },
  { key: "mejor_epoca", label: "Mejor época", type: "category", group: "Opinión" },
  { key: "aspecto_mas_importante", label: "Aspecto más importante", type: "category", group: "Opinión" },
  { key: "dificultad_preferida", label: "Dificultad preferida", type: "category", group: "Opinión" },
  { key: "duracion_preferida", label: "Duración preferida", type: "category", group: "Opinión" },
  { key: "gasto_mensual", label: "Gasto mensual", type: "ordinal", group: "Consumo" },
  { key: "formato_preferido", label: "Formato preferido", type: "category", group: "Consumo" },
  { key: "usa_game_pass", label: "Usa Game Pass o similar", type: "category", group: "Consumo" },
  { key: "servicio_suscripcion", label: "Servicio de suscripción", type: "category", group: "Consumo" },
  { key: "red_social_gamer", label: "Red social gamer", type: "category", group: "Comunidad" },
  { key: "plataforma_contenido", label: "Plataforma de contenido", type: "category", group: "Comunidad" },
  { key: "habilidad_desarrollada", label: "Habilidad desarrollada", type: "category", group: "Impacto" },
  { key: "efecto_en_estudios", label: "Efecto en estudios/trabajo", type: "category", group: "Impacto" },
  { key: "videojuegos_arte", label: "Videojuegos como arte", type: "category", group: "Opinión" },
  { key: "videojuegos_educacion", label: "Videojuegos en educación", type: "category", group: "Opinión" },
  { key: "futuro_videojuegos", label: "Futuro de videojuegos", type: "category", group: "Opinión" },
  { key: "interes_profesional", label: "Interés profesional", type: "category", group: "Opinión" }
];

const fieldLabels = Object.fromEntries(fields.map((field) => [field.key, field.label]));
const fieldMap = Object.fromEntries(fields.map((field) => [field.key, field]));
const numericLikeTypes = ["number", "ordinal"];
const globalFilters = [
  { id: "filterPais", field: "pais", emptyLabel: "Todos" },
  { id: "filterPlataforma", field: "plataforma_principal", emptyLabel: "Todas" },
  { id: "filterTipoJugador", field: "tipo_jugador", emptyLabel: "Todos" },
  { id: "filterGasto", field: "gasto_mensual", emptyLabel: "Todos" }
];

document.addEventListener("DOMContentLoaded", () => {
  initCursorGlow();
  populateFieldSelectors();
  bindEvents();
  startCarousel();
  if (session?.access_token) showApp();
});

function initCursorGlow() {
  const glow = $("cursorGlow");
  if (!glow) return;

  window.addEventListener("pointermove", (event) => {
    glow.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
  });

  window.addEventListener("pointerleave", () => {
    glow.style.opacity = "0";
  });

  window.addEventListener("pointerenter", () => {
    glow.style.opacity = ".34";
  });
}

function bindEvents() {
  $("loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    login();
  });

  $("loginPrev").addEventListener("click", () => moveLoginCarousel(-1));
  $("loginNext").addEventListener("click", () => moveLoginCarousel(1));
  $("logoutButton").addEventListener("click", logout);
  $("refreshButton").addEventListener("click", loadRecords);
  $("scopeMineButton").addEventListener("click", () => setDataScope("mine"));
  $("scopeSharedButton").addEventListener("click", () => setDataScope("shared"));
  $("shareDataToggle").addEventListener("change", toggleShareData);
  $("analysisPrimary").addEventListener("change", handleAnalysisChange);
  $("analysisCompare").addEventListener("change", renderAnalytics);
  $("sendToChartButton").addEventListener("click", sendAnalysisToChart);
  $("chartField").addEventListener("change", handleChartFieldChange);
  $("chartCompare").addEventListener("change", handleChartCompareChange);
  $("chartType").addEventListener("change", renderChart);
  $("recordSearch").addEventListener("input", renderRecords);
  $("reportField").addEventListener("change", handleReportFieldChange);
  $("reportValue").addEventListener("change", renderReport);
  $("reportSearch").addEventListener("input", renderReport);
  $("reportMinValue").addEventListener("input", renderReport);
  $("reportMaxValue").addEventListener("input", renderReport);
  $("reportSort").addEventListener("change", renderReport);
  $("printReportButton").addEventListener("click", printOnlyReport);
  globalFilters.forEach(({ id }) => $(id)?.addEventListener("change", renderAll));
  $("filterEdadMin")?.addEventListener("input", renderAll);
  $("filterEdadMax")?.addEventListener("input", renderAll);
  $("clearFiltersButton")?.addEventListener("click", clearGlobalFilters);
  document.querySelectorAll(".preset-btn").forEach((button) => {
    button.addEventListener("click", () => applyPreset(button.dataset.preset));
  });

  document.querySelectorAll(".nav-btn").forEach((button) => {
    button.addEventListener("click", () => switchSection(button.dataset.section));
  });

  document.querySelectorAll("[data-go]").forEach((button) => {
    button.addEventListener("click", () => switchSection(button.dataset.go));
  });
}

function populateFieldSelectors() {
  fillSelect($("analysisPrimary"), fields);
  fillSelect($("analysisCompare"), fields, "Sin comparación");
  fillSelect($("chartField"), fields);
  fillSelect($("chartCompare"), fields, "Conteo de registros");
  fillSelect($("reportField"), fields, "Todos los campos");

  $("analysisPrimary").value = "edad_actual";
  $("analysisCompare").value = "";
  $("chartField").value = "edad_actual";
  $("chartCompare").value = "";
  $("chartType").value = suggestFor($("chartField").value, "").type;
  $("reportField").value = "";
  populateReportValues();
}

function fillSelect(select, options, emptyLabel = "") {
  select.innerHTML = emptyLabel ? `<option value="">${emptyLabel}</option>` : "";
  const groups = [...new Set(options.map((field) => field.group))];
  groups.forEach((group) => {
    const optgroup = document.createElement("optgroup");
    optgroup.label = group;
    options.filter((field) => field.group === group).forEach((field) => {
      const option = document.createElement("option");
      option.value = field.key;
      option.textContent = field.label;
      optgroup.appendChild(option);
    });
    select.appendChild(optgroup);
  });
}

function startCarousel() {
  setInterval(() => moveLoginCarousel(1), 4200);
}

function moveLoginCarousel(direction) {
  loginSlide = (loginSlide + direction + loginImages.length) % loginImages.length;
  const image = $("loginCharacter");
  image.style.animation = "none";
  image.src = loginImages[loginSlide];
  requestAnimationFrame(() => {
    image.style.animation = "";
  });
}

async function login() {
  const email = $("emailInput").value.trim();
  const password = $("passwordInput").value.trim();
  $("loginMessage").textContent = "";

  if (!email || !password) {
    $("loginMessage").textContent = "Ingresa usuario y contraseña.";
    return;
  }

  $("loginButton").disabled = true;
  $("loginButton").textContent = "Entrando...";

  try {
    const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error_description || data.msg || "No se pudo iniciar sesión.");

    session = data;
    localStorage.setItem("gamestats_session", JSON.stringify(session));
    showApp();
  } catch (error) {
    $("loginMessage").textContent = error.message;
  } finally {
    $("loginButton").disabled = false;
    $("loginButton").textContent = "Entrar al panel";
  }
}

function logout() {
  localStorage.removeItem("gamestats_session");
  session = null;
  records = [];
  $("appView").classList.add("hidden");
  $("loginView").classList.remove("hidden");
}

function showApp() {
  $("loginView").classList.add("hidden");
  $("appView").classList.remove("hidden");
  updateScopeUI();
  updateSessionLabel();
  loadProfilePreference().finally(loadRecords);
}

async function loadRecords() {
  if (!session?.user?.id) return;

  $("refreshButton").textContent = "Cargando...";
  try {
    const endpoint = dataScope === "shared"
      ? `${SUPABASE_URL}/rest/v1/registros_videojuegos?select=*&order=fecha_registro.desc`
      : `${SUPABASE_URL}/rest/v1/registros_videojuegos?select=*&user_id=eq.${session.user.id}&order=fecha_registro.desc`;

    const response = await fetch(
      endpoint,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${session.access_token}`
        }
      }
    );

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "No se pudieron cargar los registros.");

    records = Array.isArray(data) ? data : [];
    renderAll();
    updateScopeUI();
    updateSessionLabel();
  } catch (error) {
    records = [];
    renderAll();
    $("userSummary").textContent = `Sesión activa: ${session.user?.email || "usuario conectado"}. No se cargaron datos: ${error.message}`;
  } finally {
    $("refreshButton").textContent = "Actualizar datos";
  }
}

async function loadProfilePreference() {
  if (!session?.user?.id) return;

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/perfiles?select=comparte_datos&id=eq.${session.user.id}&limit=1`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${session.access_token}`
        }
      }
    );

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "No se pudo revisar el permiso.");

    sharePreference = Boolean(data?.[0]?.comparte_datos);
  } catch (error) {
    sharePreference = false;
    $("shareStatus").textContent = "Ejecuta el SQL de consentimiento para activar esta opción.";
  }

  updateScopeUI();
}

async function toggleShareData(event) {
  if (!session?.user?.id) return;

  const checked = event.target.checked;
  $("shareStatus").textContent = "Guardando preferencia...";
  $("shareDataToggle").disabled = true;

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/perfiles?id=eq.${session.user.id}&select=id,comparte_datos`,
      {
        method: "PATCH",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json",
          Prefer: "return=representation"
        },
        body: JSON.stringify({ comparte_datos: checked })
      }
    );

    const data = await response.json().catch(() => []);

    if (!response.ok) {
      throw new Error(data.message || "No se pudo guardar el permiso.");
    }

    if (!Array.isArray(data) || data.length === 0) {
      sharePreference = await crearPerfilParaCompartir(checked);
    } else {
      sharePreference = Boolean(data[0].comparte_datos);
    }
  } catch (error) {
    sharePreference = !checked;
    $("shareDataToggle").checked = sharePreference;
    $("shareStatus").textContent = error.message;
    return;
  } finally {
    $("shareDataToggle").disabled = false;
  }

  if (sharePreference) {
    dataScope = "shared";
    localStorage.setItem("gamestats_data_scope", dataScope);
  }

  updateScopeUI();
  loadRecords();
}

async function crearPerfilParaCompartir(checked) {
  const email = session.user.email || "";
  const nombreUsuario = email.split("@")[0] || "usuario";

  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/perfiles?on_conflict=id&select=id,comparte_datos`,
    {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${session.access_token}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=representation"
      },
      body: JSON.stringify({
        id: session.user.id,
        nombres: nombreUsuario,
        apellidos: "web",
        numero_identidad: `web-${session.user.id}`,
        usuario_generado: email,
        comparte_datos: checked
      })
    }
  );

  const data = await response.json().catch(() => []);
  if (!response.ok) {
    throw new Error(data.message || "No se pudo crear el perfil para compartir datos.");
  }

  return Boolean(data?.[0]?.comparte_datos);
}

function setDataScope(scope) {
  dataScope = scope;
  localStorage.setItem("gamestats_data_scope", dataScope);
  updateScopeUI();
  loadRecords();
}

function updateScopeUI() {
  const sharedMode = dataScope === "shared";
  $("scopeMineButton").classList.toggle("active", !sharedMode);
  $("scopeSharedButton").classList.toggle("active", sharedMode);
  $("shareDataToggle").checked = sharePreference;

  $("datasetSummary").textContent = sharedMode
    ? `Vista grupal: se analizan ${records.length} registros visibles. Incluye tus registros y los de usuarios que aceptaron compartir.`
    : `Vista privada: se analizan solo tus ${records.length} registros.`;

  $("shareStatus").textContent = sharePreference
    ? "Tus registros pueden aparecer en el análisis grupal."
    : "Tus registros siguen privados para otros usuarios.";
}

function updateSessionLabel() {
  const scopeText = dataScope === "shared" ? "registros compartidos" : "mis registros";
  $("userSummary").textContent = `Sesión activa: ${session.user?.email || "usuario conectado"}. Vista actual: ${scopeText}.`;
}

function syncGlobalFilters() {
  globalFilters.forEach(({ id, field, emptyLabel }) => {
    const select = $(id);
    if (!select) return;

    const currentValue = select.value;
    const values = uniqueValues(records, field);
    select.innerHTML = `<option value="">${emptyLabel}</option>`;
    values.forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.appendChild(option);
    });
    select.value = values.includes(currentValue) ? currentValue : "";
  });
}

function applyGlobalFilters(source) {
  const minAge = $("filterEdadMin")?.value === "" ? null : Number($("filterEdadMin")?.value);
  const maxAge = $("filterEdadMax")?.value === "" ? null : Number($("filterEdadMax")?.value);

  return source.filter((record) => {
    const matchSelects = globalFilters.every(({ id, field }) => {
      const selected = $(id)?.value || "";
      return !selected || String(record[field] || "") === selected;
    });

    const age = Number(record.edad_actual);
    const matchMin = minAge === null || (Number.isFinite(age) && age >= minAge);
    const matchMax = maxAge === null || (Number.isFinite(age) && age <= maxAge);

    return matchSelects && matchMin && matchMax;
  });
}

function updateGlobalFilterSummary() {
  const activeCount = globalFilters.filter(({ id }) => $(id)?.value).length
    + ($("filterEdadMin")?.value ? 1 : 0)
    + ($("filterEdadMax")?.value ? 1 : 0);

  if ($("activeFilterCount")) {
    $("activeFilterCount").textContent = `${activeCount} filtro${activeCount === 1 ? "" : "s"} activo${activeCount === 1 ? "" : "s"} · ${activeRecords.length} registro${activeRecords.length === 1 ? "" : "s"} visibles`;
  }
}

function clearGlobalFilters(shouldRender = true) {
  globalFilters.forEach(({ id }) => {
    const select = $(id);
    if (select) select.value = "";
  });
  if ($("filterEdadMin")) $("filterEdadMin").value = "";
  if ($("filterEdadMax")) $("filterEdadMax").value = "";
  if (shouldRender) renderAll();
}

function uniqueValues(source, field) {
  return [...new Set(source.map((record) => record[field]).filter(Boolean))]
    .map(String)
    .sort((a, b) => a.localeCompare(b, "es"));
}

function renderAll() {
  syncGlobalFilters();
  activeRecords = applyGlobalFilters(records);
  updateGlobalFilterSummary();
  renderHome();
  renderExplore();
  renderAnalytics();
  renderChart();
  renderRecords();
  populateReportValues();
  renderReport();
}

function switchSection(sectionId) {
  document.querySelectorAll(".page-section").forEach((section) => section.classList.remove("active-section"));
  document.querySelectorAll(".nav-btn").forEach((button) => button.classList.remove("active"));
  $(sectionId).classList.add("active-section");

  const navButton = document.querySelector(`[data-section="${sectionId}"]`);
  if (navButton) {
    navButton.classList.add("active");
    $("sectionTitle").textContent = sectionTitles[sectionId] || navButton.textContent;
  }
}

function renderHome() {
  const data = activeRecords;
  const favoriteGame = mode(data.map((r) => r.videojuego_favorito).filter(Boolean)) || "-";
  const platform = mode(data.map((r) => r.plataforma_principal).filter(Boolean)) || "-";
  const genre = mode(data.map((r) => r.genero_favorito).filter(Boolean)) || "-";
  const spend = mode(data.map((r) => r.gasto_mensual).filter(Boolean)) || "-";
  const online = mode(data.map((r) => r.juega_online).filter(Boolean)) || "-";
  const playerType = mode(data.map((r) => r.tipo_jugador).filter(Boolean)) || "-";

  $("statTotal").textContent = data.length;
  $("statEdad").textContent = round(avg(numbers("edad_actual")));
  $("statInicio").textContent = round(avg(numbers("edad_inicio")));
  $("statPlataforma").textContent = platform;
  $("statGenero").textContent = genre;
  $("statGasto").textContent = spend;
  $("statOnline").textContent = online;
  $("statTipoJugador").textContent = playerType;

  $("executiveSummary").textContent = data.length
    ? `La muestra actual tiene ${data.length} registro(s). La plataforma que más se repite es ${platform}, el género favorito dominante es ${genre}, el juego más mencionado es ${favoriteGame} y el gasto mensual más frecuente es ${spend}.`
    : "No hay datos con los filtros actuales. Cambia los filtros o actualiza los registros para obtener una lectura automática.";

  renderRanking("topGamesList", "videojuego_favorito");
  renderRanking("platformRankingList", "plataforma_principal");
  $("quickSpend").textContent = highestAverageGroup("plataforma_principal", "gasto_mensual");
  $("quickExperience").textContent = highestAverageGroup("tipo_jugador", "horas_juego_semana");
  $("quickChartIdea").textContent = data.length ? `${fieldLabels.genero_favorito} + ${fieldLabels.plataforma_principal}` : "-";
}

function renderExplore() {
  if (!$("exploreSummary")) return;

  const total = records.length || 0;
  const visible = activeRecords.length;
  const coverage = total ? Math.round((visible / total) * 100) : 0;
  const dominantPlatform = topValue("plataforma_principal");
  const dominantType = topValue("tipo_jugador");
  const avgAge = avg(numbers("edad_actual"));

  $("exploreSummary").textContent = visible
    ? `${visible} registro${visible === 1 ? "" : "s"} visibles · plataforma dominante: ${dominantPlatform}.`
    : "No hay registros que coincidan con los filtros actuales.";
  $("exploreCoverage").textContent = `${coverage}% de la muestra visible`;
  $("exploreNextStep").textContent = visible
    ? `Prueba comparar ${fieldLabels.plataforma_principal} con ${avgAge ? fieldLabels.edad_actual : fieldLabels.tipo_jugador}. Tipo frecuente: ${dominantType}.`
    : "Limpia filtros o cambia el modo de datos para ampliar la muestra.";
}

function applyPreset(preset) {
  clearGlobalFilters(false);

  if (preset === "young") {
    $("filterEdadMax").value = "18";
  } else if (preset === "adult") {
    $("filterEdadMin").value = "25";
  } else if (preset === "highSpend") {
    setSelectValue("filterGasto", "Más de $60");
    if (!$("filterGasto").value) setSelectValue("filterGasto", "mas de $60");
  } else if (preset === "pcConsole") {
    const values = Array.from($("filterPlataforma").options).map((option) => option.value);
    const preferred = values.find((value) => /pc|playstation|xbox|nintendo|consola/i.test(value));
    if (preferred) $("filterPlataforma").value = preferred;
  }

  renderAll();
}

function setSelectValue(id, value) {
  const select = $(id);
  if (!select) return;
  const option = Array.from(select.options).find((item) => item.value.toLowerCase() === value.toLowerCase());
  if (option) select.value = option.value;
}

function topValue(field) {
  const entries = Object.entries(countBy(field)).sort((a, b) => b[1] - a[1]);
  return entries[0]?.[0] || "-";
}

function renderRanking(containerId, field) {
  const container = $(containerId);
  if (!container) return;

  const entries = Object.entries(countBy(field))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  container.innerHTML = entries.length
    ? entries.map(([label, value], index) => `
      <div class="ranking-item">
        <span>${index + 1}</span>
        <strong>${safe(label)}</strong>
        <em>${value} registro${value === 1 ? "" : "s"}</em>
      </div>
    `).join("")
    : `<p class="empty-note">Sin datos suficientes.</p>`;
}

function highestAverageGroup(groupField, valueField) {
  const top = groupedAverages(groupField, valueField)[0];
  return top ? `${top[0]} · ${top[1]} prom.` : "-";
}

function renderAnalytics() {
  const data = activeRecords;
  const primary = $("analysisPrimary").value;
  const compare = $("analysisCompare").value;
  const primaryMeta = fieldMap[primary];
  const compareMeta = fieldMap[compare];
  const suggestion = suggestFor(primary, compare);

  $("analysisSuggestedField").textContent = compareMeta?.label || suggestion.fieldLabel;
  $("analysisSuggestedChart").textContent = suggestion.label;

  if (isNumericLike(primary)) {
    const values = valuesFor(primary);
    setMetricLabels("Promedio", "Mediana", "Moda", "Desv. estándar", "Mínimo", "Máximo");
    $("avgValue").textContent = round(avg(values));
    $("medianValue").textContent = round(median(values));
    $("modeValue").textContent = mode(values) || "0";
    $("stdValue").textContent = round(std(values));
    $("minValue").textContent = values.length ? Math.min(...values) : 0;
    $("maxValue").textContent = values.length ? Math.max(...values) : 0;
  } else {
    const rawValues = data.map((r) => r[primary]).filter(Boolean);
    const counts = countBy(primary);
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    setMetricLabels("Respuestas", "Categorías", "Moda", "Frecuencia moda", "Menos frecuente", "Cobertura");
    $("avgValue").textContent = rawValues.length;
    $("medianValue").textContent = Object.keys(counts).length;
    $("modeValue").textContent = top ? top[0] : "-";
    $("stdValue").textContent = top ? top[1] : 0;
    $("minValue").textContent = leastFrequent(counts);
    $("maxValue").textContent = data.length ? `${round((rawValues.length / data.length) * 100)}%` : "0%";
  }

  renderComparison(primary, compare);

  const platform = mode(data.map((r) => r.plataforma_principal).filter(Boolean)) || "sin plataforma dominante";
  const genre = mode(data.map((r) => r.genero_favorito).filter(Boolean)) || "sin género dominante";
  $("insightText").textContent = data.length
    ? `Estás analizando ${primaryMeta.label}${compareMeta ? ` comparado con ${compareMeta.label}` : ""}. La plataforma más repetida es ${platform}, el género dominante es ${genre}, y la gráfica recomendada para esta combinación es ${suggestion.label}.`
    : "Aún no existen registros para analizar. Guarda datos desde la app móvil y vuelve a actualizar.";
}

function renderChart() {
  const field = $("chartField").value;
  const compare = $("chartCompare").value;
  const type = $("chartType").value;
  const suggestion = suggestFor(field, compare);
  $("chartSuggestedField").textContent = suggestion.fieldLabel;
  $("chartSuggestedType").textContent = suggestion.label;
  $("chartReason").textContent = suggestion.reason;

  if (chart) chart.destroy();

  const chartConfig = buildChartConfig(field, compare, type);
  chart = new Chart($("mainChart"), {
    type,
    data: chartConfig.data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "bottom" },
        title: { display: true, text: chartConfig.title }
      },
      scales: type === "pie" || type === "doughnut"
        ? {}
        : {
            x: type === "scatter" ? { title: { display: true, text: fieldLabels[field] || field } } : {},
            y: { beginAtZero: true, ticks: { precision: 0 }, title: { display: true, text: compare ? fieldLabels[compare] || compare : "Registros" } }
          }
    }
  });
}

function handleAnalysisChange() {
  $("analysisCompare").value = "";
  renderAnalytics();
}

function handleChartFieldChange() {
  const field = $("chartField").value;
  const suggestion = suggestFor(field, "");

  $("chartCompare").value = "";
  $("chartType").value = suggestion.type;
  renderChart();
}

function handleChartCompareChange() {
  const field = $("chartField").value;
  const compare = $("chartCompare").value;
  const suggestion = suggestFor(field, compare);

  $("chartType").value = suggestion.type;
  renderChart();
}

function sendAnalysisToChart() {
  const primary = $("analysisPrimary").value;
  const compare = $("analysisCompare").value;
  const suggestion = suggestFor(primary, compare);

  $("chartField").value = primary;
  $("chartCompare").value = compare || suggestion.field;
  $("chartType").value = suggestion.type;
  switchSection("charts");
  renderChart();
}

function printOnlyReport() {
  if (!$("reportPreview").innerHTML.trim()) {
    renderReport();
  }

  document.body.classList.add("printing-report");
  window.print();
}

window.addEventListener("afterprint", () => {
  document.body.classList.remove("printing-report");
});

function isNumericLike(fieldKey) {
  return numericLikeTypes.includes(fieldMap[fieldKey]?.type);
}

function valueFromRecord(record, fieldKey) {
  if (!fieldKey) return NaN;
  const meta = fieldMap[fieldKey];
  if (!meta) return NaN;
  if (meta.type === "ordinal") return ordinalToNumber(record[fieldKey]);
  if (meta.type === "number") return Number(record[fieldKey]);
  return NaN;
}

function valuesFor(fieldKey) {
  return activeRecords
    .map((record) => valueFromRecord(record, fieldKey))
    .filter(Number.isFinite);
}

function ordinalToNumber(value) {
  if (!value) return NaN;
  const text = String(value).toLowerCase();
  const known = {
    "nada": 0,
    "$1 a $10": 5,
    "$11 a $30": 20,
    "$31 a $60": 45,
    "mas de $60": 70,
    "más de $60": 70,
    "1 a 3 horas": 2,
    "4 a 7 horas": 5.5,
    "8 a 14 horas": 11,
    "15 a 25 horas": 20,
    "mas de 25 horas": 30,
    "más de 25 horas": 30
  };

  const direct = known[text];
  if (direct !== undefined) return direct;

  const match = text.match(/\d+/);
  return match ? Number(match[0]) : NaN;
}

function suggestFor(primary, compare) {
  const recommendedPairs = {
    edad_actual: "gasto_mensual",
    edad_inicio: "mejor_epoca",
    genero: "genero_favorito",
    pais: "plataforma_principal",
    provincia: "ciudad",
    ciudad: "plataforma_principal",
    ocupacion: "gasto_mensual",
    nivel_estudios: "interes_profesional",
    primer_videojuego: "edad_inicio",
    videojuego_favorito: "genero_favorito",
    videojuego_recomendado: "tipo_jugador",
    videojuego_no_recomendado: "dificultad_preferida",
    saga_favorita: "personaje_favorito",
    personaje_favorito: "genero_favorito",
    empresa_desarrolladora_favorita: "saga_favorita",
    tipo_jugador: "frecuencia_juego",
    nivel_experiencia: "dificultad_preferida",
    frecuencia_juego: "horas_juego_semana",
    horas_juego_semana: "gasto_mensual",
    horario_preferido: "frecuencia_juego",
    lugar_donde_juega: "plataforma_principal",
    juega_online: "juega_con_amigos",
    juega_con_amigos: "solo_o_multijugador",
    juega_competitivo: "tipo_jugador",
    solo_o_multijugador: "genero_favorito",
    plataforma_principal: "genero_favorito",
    plataforma_secundaria: "plataforma_principal",
    dispositivo: "plataforma_principal",
    sistema_operativo: "dispositivo",
    tipo_control: "plataforma_principal",
    consola_favorita: "plataforma_principal",
    genero_favorito: "plataforma_principal",
    genero_menos_favorito: "genero_favorito",
    subgenero_favorito: "genero_favorito",
    tipo_historia: "videojuego_favorito",
    tipo_mundo: "genero_favorito",
    estilo_visual: "genero_favorito",
    mejor_epoca: "edad_inicio",
    aspecto_mas_importante: "videojuego_recomendado",
    dificultad_preferida: "nivel_experiencia",
    duracion_preferida: "horas_juego_semana",
    gasto_mensual: "plataforma_principal",
    formato_preferido: "gasto_mensual",
    usa_game_pass: "servicio_suscripcion",
    servicio_suscripcion: "gasto_mensual",
    red_social_gamer: "plataforma_contenido",
    plataforma_contenido: "red_social_gamer",
    habilidad_desarrollada: "efecto_en_estudios",
    efecto_en_estudios: "horas_juego_semana",
    videojuegos_arte: "estilo_visual",
    videojuegos_educacion: "nivel_estudios",
    futuro_videojuegos: "interes_profesional",
    interes_profesional: "nivel_estudios"
  };

  const groupFallbacks = {
    Edad: ["gasto_mensual", "mejor_epoca", "frecuencia_juego"],
    Perfil: ["plataforma_principal", "genero_favorito", "gasto_mensual"],
    Juegos: ["genero_favorito", "plataforma_principal", "tipo_jugador"],
    Hábitos: ["gasto_mensual", "plataforma_principal", "tipo_jugador"],
    Modalidad: ["tipo_jugador", "genero_favorito", "frecuencia_juego"],
    Plataformas: ["genero_favorito", "gasto_mensual", "tipo_control"],
    Preferencias: ["plataforma_principal", "videojuego_favorito", "mejor_epoca"],
    Opinión: ["edad_inicio", "genero_favorito", "nivel_experiencia"],
    Consumo: ["plataforma_principal", "frecuencia_juego", "formato_preferido"],
    Comunidad: ["genero_favorito", "plataforma_principal", "frecuencia_juego"],
    Impacto: ["horas_juego_semana", "nivel_estudios", "interes_profesional"]
  };

  const primaryMeta = fieldMap[primary] || fields[0];
  const suggestedField = pickSuggestedField(primary, recommendedPairs, groupFallbacks, primaryMeta);
  const field = compare && compare !== primary ? compare : suggestedField;
  const compareMeta = fieldMap[field] || fields[0];
  const hasUserCompare = Boolean(compare);
  const recommendation = chooseChartRecommendation(primary, field, hasUserCompare);
  const type = recommendation.type;
  const reason = recommendation.reason;

  const chartNames = {
    bar: "Barras",
    pie: "Pastel",
    doughnut: "Dona",
    line: "Línea",
    scatter: "Dispersión"
  };

  return {
    field,
    fieldLabel: compareMeta.label,
    type,
    label: chartNames[type],
    reason: hasUserCompare
      ? `${primaryMeta.label} con ${compareMeta.label}: ${reason}`
      : `${primaryMeta.label}: ${reason} Campo sugerido para comparar: ${compareMeta.label}.`
  };
}

function chooseChartRecommendation(primary, suggestedField, hasUserCompare) {
  const primaryNumeric = isNumericLike(primary);
  const compareNumeric = isNumericLike(suggestedField);

  if (hasUserCompare) {
    if (primaryNumeric && compareNumeric) {
      return {
        type: "scatter",
        reason: "Dispersión ayuda a ver si dos valores numéricos se relacionan entre sí."
      };
    }

    if (primaryNumeric || compareNumeric) {
      return {
        type: "bar",
        reason: "Barras funciona mejor para comparar promedios numéricos por grupos."
      };
    }

    return {
      type: "doughnut",
      reason: "Dona resume de forma clara la distribución entre dos categorías."
    };
  }

  const lineFields = new Set([
    "edad_actual",
    "edad_inicio",
    "horas_juego_semana",
    "gasto_mensual",
    "mejor_epoca",
    "frecuencia_juego",
    "duracion_preferida"
  ]);

  const doughnutFields = new Set([
    "genero",
    "juega_online",
    "juega_con_amigos",
    "juega_competitivo",
    "solo_o_multijugador",
    "usa_game_pass",
    "videojuegos_arte",
    "videojuegos_educacion",
    "interes_profesional"
  ]);

  const pieFields = new Set([
    "tipo_jugador",
    "nivel_experiencia",
    "dificultad_preferida",
    "formato_preferido",
    "horario_preferido",
    "tipo_historia",
    "tipo_mundo",
    "estilo_visual"
  ]);

  if (primaryNumeric && compareNumeric) {
    return {
      type: "scatter",
      reason: "Dispersión es ideal para revisar relación entre dos variables numéricas."
    };
  }

  if (lineFields.has(primary)) {
    return {
      type: "line",
      reason: "Línea ayuda a leer cambios, rangos o progresión en variables ordenadas."
    };
  }

  if (doughnutFields.has(primary)) {
    return {
      type: "doughnut",
      reason: "Dona muestra rápido proporciones entre pocas opciones."
    };
  }

  if (pieFields.has(primary)) {
    return {
      type: "pie",
      reason: "Pastel sirve para presentar participación porcentual entre respuestas."
    };
  }

  return {
    type: "bar",
    reason: "Barras queda mejor cuando hay varias categorías o nombres para comparar."
  };
}

function pickSuggestedField(primary, recommendedPairs, groupFallbacks, primaryMeta) {
  const direct = recommendedPairs[primary];
  if (direct && direct !== primary && fieldMap[direct]) return direct;

  const groupOptions = groupFallbacks[primaryMeta.group] || [];
  const byGroup = groupOptions.find((field) => field !== primary && fieldMap[field]);
  if (byGroup) return byGroup;

  const differentGroup = fields.find((field) => field.key !== primary && field.group !== primaryMeta.group);
  return differentGroup ? differentGroup.key : "gasto_mensual";
}

function buildChartConfig(field, compare, type) {
  const fieldName = fieldLabels[field] || field;
  const compareName = fieldLabels[compare] || compare;

  if (!activeRecords.length) {
    return {
      title: "Sin datos disponibles",
      data: {
        labels: ["Sin registros"],
        datasets: [{ label: "Registros", data: [0], backgroundColor: palette(1) }]
      }
    };
  }

  if (type === "scatter" && compare && isNumericLike(field) && isNumericLike(compare)) {
    const points = activeRecords
      .map((record) => ({
        x: valueFromRecord(record, field),
        y: valueFromRecord(record, compare)
      }))
      .filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y));

    return {
      title: `${fieldName} vs ${compareName}`,
      data: {
        datasets: [{
          label: `${fieldName} / ${compareName}`,
          data: points,
          backgroundColor: "#7c3aed",
          borderColor: "#7c3aed"
        }]
      }
    };
  }

  if (compare) {
    if (!isNumericLike(field) && isNumericLike(compare)) {
      return groupedAverageChart(field, compare, `${compareName} promedio por ${fieldName}`);
    }

    if (isNumericLike(field) && !isNumericLike(compare)) {
      return groupedAverageChart(compare, field, `${fieldName} promedio por ${compareName}`);
    }

    const pairs = activeRecords.reduce((acc, record) => {
      const key = `${safe(record[field])} / ${safe(record[compare])}`;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});
    const entries = Object.entries(pairs).sort((a, b) => b[1] - a[1]).slice(0, 10);
    return chartFromEntries(entries, `${fieldName} comparado con ${compareName}`, "Registros");
  }

  const counts = Object.entries(countBy(field)).sort((a, b) => b[1] - a[1]).slice(0, 12);
  return chartFromEntries(counts, `Distribución por ${fieldName}`, "Registros");
}

function groupedAverageChart(groupField, valueField, title) {
  const groups = activeRecords.reduce((acc, record) => {
    const key = record[groupField] || "Sin dato";
    const value = valueFromRecord(record, valueField);
    if (!Number.isFinite(value)) return acc;
    if (!acc[key]) acc[key] = [];
    acc[key].push(value);
    return acc;
  }, {});

  const entries = Object.entries(groups)
    .map(([key, values]) => [key, round(avg(values))])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  return chartFromEntries(entries, title, "Promedio");
}

function chartFromEntries(entries, title, label) {
  const labels = entries.map(([key]) => key);
  const data = entries.map(([, value]) => value);
  return {
    title,
    data: {
      labels,
      datasets: [{
        label,
        data,
        backgroundColor: palette(data.length),
        borderColor: palette(data.length),
        borderWidth: 2,
        tension: .35
      }]
    }
  };
}

function renderComparison(primary, compare) {
  const container = $("compareSummary");
  if (!container) return;

  if (!activeRecords.length) {
    container.innerHTML = `<div class="compare-item"><span>Estado</span><strong>Sin registros aún</strong></div>`;
    return;
  }

  let entries = [];
  if (compare && !isNumericLike(primary) && isNumericLike(compare)) {
    entries = groupedAverages(primary, compare).slice(0, 6);
    container.innerHTML = entries.map(([label, value]) => compareItem(label, `${value} prom.`)).join("");
    return;
  }

  if (compare && isNumericLike(primary) && !isNumericLike(compare)) {
    entries = groupedAverages(compare, primary).slice(0, 6);
    container.innerHTML = entries.map(([label, value]) => compareItem(label, `${value} prom.`)).join("");
    return;
  }

  if (compare && isNumericLike(primary) && isNumericLike(compare)) {
    const xValues = valuesFor(primary);
    const yValues = valuesFor(compare);
    container.innerHTML = [
      compareItem(fieldLabels[primary], `Prom. ${round(avg(xValues))}`),
      compareItem(fieldLabels[compare], `Prom. ${round(avg(yValues))}`),
      compareItem("Lectura", "Usa dispersión para ver relación")
    ].join("");
    return;
  }

  if (compare) {
    const pairs = activeRecords.reduce((acc, record) => {
      const key = `${safe(record[primary])} / ${safe(record[compare])}`;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});
    entries = Object.entries(pairs).sort((a, b) => b[1] - a[1]).slice(0, 6);
    container.innerHTML = entries.map(([label, value]) => compareItem(label, `${value} registros`)).join("");
    return;
  }

  const counts = Object.entries(countBy(primary)).sort((a, b) => b[1] - a[1]).slice(0, 6);
  container.innerHTML = counts.map(([label, value]) => compareItem(label, `${value} registros`)).join("");
}

function groupedAverages(groupField, valueField) {
  const groups = activeRecords.reduce((acc, record) => {
    const key = record[groupField] || "Sin dato";
    const value = valueFromRecord(record, valueField);
    if (!Number.isFinite(value)) return acc;
    if (!acc[key]) acc[key] = [];
    acc[key].push(value);
    return acc;
  }, {});

  return Object.entries(groups)
    .map(([key, values]) => [key, round(avg(values))])
    .sort((a, b) => b[1] - a[1]);
}

function compareItem(label, value) {
  return `<div class="compare-item"><span>${safe(label)}</span><strong>${safe(value)}</strong></div>`;
}

function setMetricLabels(avgLabel, medianLabel, modeLabel, stdLabel, minLabel, maxLabel) {
  $("avgLabel").textContent = avgLabel;
  $("medianLabel").textContent = medianLabel;
  $("modeLabel").textContent = modeLabel;
  $("stdLabel").textContent = stdLabel;
  $("minLabel").textContent = minLabel;
  $("maxLabel").textContent = maxLabel;
}

function leastFrequent(counts) {
  const entry = Object.entries(counts).sort((a, b) => a[1] - b[1])[0];
  return entry ? entry[0] : "-";
}

function palette(length) {
  const colors = ["#7c3aed", "#ff8b3d", "#3454d1", "#11998e", "#f43f5e", "#f59e0b", "#10b981", "#6366f1", "#ec4899", "#14b8a6"];
  return Array.from({ length: Math.max(length, 1) }, (_, index) => colors[index % colors.length]);
}

function renderRecords() {
  const query = $("recordSearch").value.toLowerCase();
  const filtered = activeRecords.filter((record) => JSON.stringify(record).toLowerCase().includes(query));

  $("recordsBody").innerHTML = filtered.map((record) => `
    <tr>
      <td>${safe(record.nombre_completo)}</td>
      <td>${safe(record.edad_actual)}</td>
      <td>${safe(record.edad_inicio)}</td>
      <td>${safe(record.videojuego_favorito)}</td>
      <td>${safe(record.plataforma_principal)}</td>
      <td>${safe(record.gasto_mensual)}</td>
      <td>${formatDate(record.fecha_registro || record.created_at)}</td>
    </tr>
  `).join("") || `<tr><td colspan="7">No hay registros para mostrar.</td></tr>`;
}

function handleReportFieldChange() {
  populateReportValues();
  renderReport();
}

function populateReportValues() {
  const field = $("reportField").value;
  const select = $("reportValue");
  select.innerHTML = `<option value="">Todos</option>`;

  if (!field) return;

  const values = [...new Set(activeRecords.map((record) => record[field]).filter((value) => value !== null && value !== undefined && value !== ""))]
    .sort((a, b) => String(a).localeCompare(String(b), "es"));

  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = String(value);
    option.textContent = String(value);
    select.appendChild(option);
  });
}

function renderReport() {
  const filtered = getReportRecords();
  const reportField = $("reportField").value;
  const selectedFieldLabel = reportField ? fieldLabels[reportField] : "Todos los campos";
  const avgAge = round(avg(filtered.map((r) => Number(r.edad_actual)).filter(Number.isFinite)));
  const avgStart = round(avg(filtered.map((r) => Number(r.edad_inicio)).filter(Number.isFinite)));
  const money = mode(filtered.map((r) => r.gasto_mensual).filter(Boolean)) || "-";
  const platform = mode(filtered.map((r) => r.plataforma_principal).filter(Boolean)) || "-";
  const genre = mode(filtered.map((r) => r.genero_favorito).filter(Boolean)) || "-";

  $("reportPreview").innerHTML = `
    <div class="print-cover">
      <div>
        <p class="micro">GameStats Analytics</p>
        <h3>Reporte de jugadores</h3>
        <p>Filtro aplicado: <strong>${selectedFieldLabel}</strong></p>
      </div>
      <div class="print-badge">GG</div>
    </div>

    <div class="report-kpis">
      <article><span>Total encontrado</span><strong>${filtered.length}</strong></article>
      <article><span>Edad promedio</span><strong>${avgAge}</strong></article>
      <article><span>Inicio promedio</span><strong>${avgStart}</strong></article>
      <article><span>Gasto frecuente</span><strong>${money}</strong></article>
      <article><span>Plataforma dominante</span><strong>${platform}</strong></article>
      <article><span>Género dominante</span><strong>${genre}</strong></article>
    </div>

    <div class="report-table-wrap">
      <table class="report-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Edad</th>
            <th>Favorito</th>
            <th>Plataforma</th>
            <th>Género</th>
            <th>Gasto</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.slice(0, 30).map((record) => `
            <tr>
              <td>${safe(record.nombre_completo)}</td>
              <td>${safe(record.edad_actual)}</td>
              <td>${safe(record.videojuego_favorito)}</td>
              <td>${safe(record.plataforma_principal)}</td>
              <td>${safe(record.genero_favorito)}</td>
              <td>${safe(record.gasto_mensual)}</td>
            </tr>
          `).join("") || `<tr><td colspan="6">No hay registros con ese filtro.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

function getReportRecords() {
  const field = $("reportField").value;
  const value = $("reportValue").value;
  const search = $("reportSearch").value.trim().toLowerCase();
  const min = $("reportMinValue").value === "" ? null : Number($("reportMinValue").value);
  const max = $("reportMaxValue").value === "" ? null : Number($("reportMaxValue").value);
  const sortField = $("reportSort").value;

  return activeRecords
    .filter((record) => {
      const fieldValue = field ? record[field] : "";
      const matchValue = !field || !value || String(fieldValue) === value;
      const matchSearch = !search || JSON.stringify(record).toLowerCase().includes(search);

      let matchRange = true;
      if (field && isNumericLike(field) && (min !== null || max !== null)) {
        const numericValue = valueFromRecord(record, field);
        matchRange = Number.isFinite(numericValue)
          && (min === null || numericValue >= min)
          && (max === null || numericValue <= max);
      }

      return matchValue && matchSearch && matchRange;
    })
    .sort((a, b) => {
      if (isNumericLike(sortField)) {
        return valueFromRecord(b, sortField) - valueFromRecord(a, sortField);
      }
      return String(b[sortField] || "").localeCompare(String(a[sortField] || ""), "es");
    });
}

function countBy(field) {
  return activeRecords.reduce((acc, record) => {
    const key = record[field] || "Sin dato";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
}

function numbers(field) {
  return activeRecords.map((r) => Number(r[field])).filter(Number.isFinite);
}

function avg(values) {
  return values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;
}

function median(values) {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function mode(values) {
  if (!values.length) return "";
  const counts = values.reduce((acc, value) => {
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}

function std(values) {
  if (!values.length) return 0;
  const average = avg(values);
  const variance = avg(values.map((value) => Math.pow(value - average, 2)));
  return Math.sqrt(variance);
}

function round(value) {
  return Math.round((value || 0) * 100) / 100;
}

function safe(value) {
  return value === null || value === undefined || value === "" ? "-" : String(value);
}

function formatDate(value) {
  if (!value) return "-";
  return new Date(value).toLocaleDateString("es-EC");
}
