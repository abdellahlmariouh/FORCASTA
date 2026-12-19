/**
 * FORCASTA — Single Page Application Controller (v2.1)
 * Clean Sky Mint & Graphite UI, Vercel-ready, Bilingual FR/EN
 */

const ICONS = {
  grid: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  upload: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
  sliders: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
  trend: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
  cpu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
  spark: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`,
  bulb: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.7.5 1 1.2 1 2v.3h6v-.3c0-.8.3-1.5 1-2A7 7 0 0 0 12 2z"/></svg>`,
  shield: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  folder: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  logout: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  plus: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  arrowLeft: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  trash: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  sun: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
  moon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  user: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  users: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  db: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
  download: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  file: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  award: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
  key: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>`,
  eye: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  alert: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  activity: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  calendar: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  play: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
};

const App = {
  state: {
    user: null,
    projectId: null,
    projectName: "",
    currentView: "auth",
    projectSummary: null,
    projectsCache: [],
    rawData: null,
    cleanData: null,
    featuresData: null,
    historicalData: null,
    modelResults: null,
    forecastData: null,
    health: {
      runtime: "local",
      persistent_storage: true,
      available_models: ["Random Forest", "SARIMAX", "ETS"],
      max_upload_mb: 50,
    },
    theme: localStorage.getItem("forcasta_theme") || "dark",
    lang: localStorage.getItem("forcasta_lang") || "fr",
  },

  // ═════════════════════════════════════════════════════════════════════════
  // BOOTSTRAP, THEME & LANGUAGE
  // ═════════════════════════════════════════════════════════════════════════
  async init() {
    this.hydrateStaticIcons();
    this.applyTheme(this.state.theme);
    setLanguage(this.state.lang);
    this.updateLangButton();

    window.addEventListener("resize", () => this.resizeCharts());

    // Fetch backend runtime info
    try {
      const h = await API.getHealth();
      if (h && h.status === "ok") {
        this.state.health = h;
      }
    } catch (_) {
      // Keep safe defaults
    }

    // Restore session
    const savedUser = localStorage.getItem("forcasta_user");
    if (savedUser) {
      try {
        const u = JSON.parse(savedUser);
        if (u && u.id) this.state.user = u;
        else localStorage.removeItem("forcasta_user");
      } catch (_) {
        localStorage.removeItem("forcasta_user");
      }
    }

    // Restore project
    const savedPid = localStorage.getItem("forcasta_project_id");
    const savedPname = localStorage.getItem("forcasta_project_name");
    if (savedPid && this.state.user) {
      this.state.projectId = parseInt(savedPid, 10);
      this.state.projectName = savedPname || t("active_project");
    }

    this.updateHeaderPills();

    if (!this.state.user) {
      this.navigateTo("auth");
    } else if (this.state.projectId) {
      try {
        await this.loadProjectSummary(this.state.projectId);
        this.navigateTo("workspace");
      } catch (_) {
        this.state.projectId = null;
        localStorage.removeItem("forcasta_project_id");
        this.navigateTo("projects");
      }
    } else {
      this.navigateTo("projects");
    }
  },

  hydrateStaticIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      const name = el.getAttribute("data-icon");
      if (ICONS[name]) el.innerHTML = ICONS[name];
    });
  },

  applyTheme(theme) {
    this.state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("forcasta_theme", theme);
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      const label = theme === "dark" ? t("theme_dark") : t("theme_light");
      const icon = theme === "dark" ? ICONS.moon : ICONS.sun;
      btn.innerHTML = `${icon}<span>${label}</span>`;
    }
  },

  toggleTheme() {
    const next = this.state.theme === "dark" ? "light" : "dark";
    this.applyTheme(next);
    this.showToast(next === "dark" ? t("toast_dark_mode") : t("toast_light_mode"), "info");
    if (this.state.currentView === "m3") this.renderModule3Charts();
    if (this.state.currentView === "m4") this.renderBenchmarkChart();
    if (this.state.currentView === "m5") this.renderForecastChart();
  },

  toggleLang() {
    const next = this.state.lang === "fr" ? "en" : "fr";
    this.state.lang = next;
    setLanguage(next);
    this.updateLangButton();
    this.applyTheme(this.state.theme);
    this.showToast(next === "fr" ? t("toast_lang_fr") : t("toast_lang_en"), "info");
    this.updateHeaderPills();
    this.renderCurrentView();
  },

  updateLangButton() {
    const btn = document.getElementById("lang-toggle-btn");
    if (btn) btn.textContent = this.state.lang === "fr" ? "EN" : "FR";
  },

  resizeCharts() {
    if (!window.Plotly) return;
    ["chart-time-series", "chart-annual", "chart-seasonality", "chart-benchmark", "chart-forecast"].forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.data) {
        try {
          Plotly.Plots.resize(el);
        } catch (_) {}
      }
    });
  },

  // ═════════════════════════════════════════════════════════════════════════
  // UTILITIES, TOASTS & MODALS
  // ═════════════════════════════════════════════════════════════════════════
  escape(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  },

  formatRichText(str) {
    return this.escape(str).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  },

  formatNumber(val, decimals = 0) {
    const n = Number(val);
    if (!Number.isFinite(n)) return "-";
    const locale = this.state.lang === "fr" ? "fr-FR" : "en-US";
    return n.toLocaleString(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  },

  initials(name) {
    const parts = String(name || "P").trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return String(name || "P").slice(0, 2).toUpperCase();
  },

  showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    const icon = type === "success" ? ICONS.check : type === "error" ? ICONS.alert : ICONS.spark;
    toast.innerHTML = `<span style="display:inline-flex;flex-shrink:0;">${icon}</span><span>${this.escape(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      setTimeout(() => toast.remove(), 260);
    }, 3600);
  },

  closeModal() {
    const root = document.getElementById("modal-root");
    if (root) root.innerHTML = "";
  },

  openConfirmModal({ title, message, confirmLabel, danger = false, onConfirm }) {
    const root = document.getElementById("modal-root");
    if (!root) return;
    root.innerHTML = `
      <div class="modal-overlay" id="active-modal">
        <div class="modal-dialog">
          <div class="modal-header">
            <h3 class="modal-title">${this.escape(title || t("confirm_action_title"))}</h3>
            <button class="icon-btn" onclick="App.closeModal()" aria-label="Close">${ICONS.close}</button>
          </div>
          <p style="font-size:0.9rem;color:var(--text-secondary);line-height:1.55;">${this.escape(message)}</p>
          <div class="modal-actions">
            <button type="button" class="btn btn-secondary" onclick="App.closeModal()">${t("btn_cancel")}</button>
            <button type="button" class="btn ${danger ? "btn-danger" : "btn-primary"}" id="modal-confirm-btn">
              ${this.escape(confirmLabel || t("btn_confirm"))}
            </button>
          </div>
        </div>
      </div>
    `;
    document.getElementById("modal-confirm-btn").addEventListener("click", async () => {
      this.closeModal();
      if (onConfirm) await onConfirm();
    });
  },

  openInputModal({ title, label, placeholder = "", type = "text", onSubmit }) {
    const root = document.getElementById("modal-root");
    if (!root) return;
    root.innerHTML = `
      <div class="modal-overlay" id="active-modal">
        <div class="modal-dialog">
          <div class="modal-header">
            <h3 class="modal-title">${this.escape(title)}</h3>
            <button class="icon-btn" onclick="App.closeModal()" aria-label="Close">${ICONS.close}</button>
          </div>
          <form id="modal-input-form">
            <div class="form-group">
              <label class="form-label">${this.escape(label)}</label>
              <input type="${type}" id="modal-input-field" class="form-control" required placeholder="${this.escape(placeholder)}">
            </div>
            <div class="modal-actions">
              <button type="button" class="btn btn-secondary" onclick="App.closeModal()">${t("btn_cancel")}</button>
              <button type="submit" class="btn btn-primary">${t("btn_save")}</button>
            </div>
          </form>
        </div>
      </div>
    `;
    const input = document.getElementById("modal-input-field");
    setTimeout(() => input && input.focus(), 60);
    document.getElementById("modal-input-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const val = input.value;
      this.closeModal();
      if (onSubmit) await onSubmit(val);
    });
  },

  toggleSidebar() {
    const sb = document.getElementById("app-sidebar");
    const bd = document.getElementById("sidebar-backdrop");
    if (!sb) return;
    const isOpen = sb.classList.toggle("open");
    if (bd) bd.classList.toggle("open", isOpen);
  },

  closeSidebar() {
    const sb = document.getElementById("app-sidebar");
    const bd = document.getElementById("sidebar-backdrop");
    if (sb) sb.classList.remove("open");
    if (bd) bd.classList.remove("open");
  },

  runtimeNoticeHtml() {
    if (this.state.health.persistent_storage !== false) return "";
    return `
      <div class="notice-banner">
        ${ICONS.alert}
        <span>${t("runtime_ephemeral_notice")}</span>
      </div>
    `;
  },

  // ═════════════════════════════════════════════════════════════════════════
  // NAVIGATION & CHROME
  // ═════════════════════════════════════════════════════════════════════════
  goHome(e) {
    if (e && e.preventDefault) e.preventDefault();
    this.closeSidebar();
    if (!this.state.user) this.navigateTo("auth");
    else if (this.state.projectId) this.navigateTo("workspace");
    else this.navigateTo("projects");
  },

  navigateTo(viewName) {
    this.state.currentView = viewName;
    this.closeSidebar();
    this.updateHeaderPills();
    this.updateSidebar();
    this.renderCurrentView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  getPipelineStatus() {
    const s = this.state.projectSummary || {};
    const hasClean = Boolean(s.has_clean);
    const hasFeatures = Boolean(s.has_features);
    const hasModels = Boolean(s.champion_model && s.champion_model !== "Non défini");
    const hasForecast = Boolean(s.has_forecast);
    const steps = {
      m1: hasClean,
      m2: hasFeatures,
      m3: hasClean,
      m4: hasModels,
      m5: hasForecast,
      m6: hasForecast,
    };
    const doneCount = Object.values(steps).filter(Boolean).length;
    const nextStep = !hasClean ? "m1" : !hasFeatures ? "m2" : !hasModels ? "m4" : !hasForecast ? "m5" : "m6";
    return { ...steps, doneCount, pct: Math.round((doneCount / 6) * 100), nextStep, champion: hasModels ? s.champion_model : null };
  },

  updateHeaderPills() {
    const userPill = document.getElementById("header-user-pill");
    const adminPill = document.getElementById("header-admin-pill");
    const projPill = document.getElementById("header-project-pill");
    const projName = document.getElementById("header-project-name");
    const homeBtn = document.getElementById("header-home-btn");
    const stepPill = document.getElementById("header-step-pill");
    const breadcrumb = document.getElementById("header-breadcrumb");
    const runtimePill = document.getElementById("header-runtime-pill");

    if (runtimePill) {
      runtimePill.style.display = this.state.health.persistent_storage === false ? "inline-flex" : "none";
    }

    if (this.state.user) {
      if (userPill) {
        userPill.style.display = "inline-flex";
        userPill.innerHTML = `${ICONS.user}<span>${this.escape(this.state.user.username)}</span>`;
      }
      if (adminPill) adminPill.style.display = this.state.user.role === "admin" ? "inline-flex" : "none";
      if (homeBtn) homeBtn.style.display = "inline-flex";
    } else {
      if (userPill) userPill.style.display = "none";
      if (adminPill) adminPill.style.display = "none";
      if (homeBtn) homeBtn.style.display = "none";
    }

    const inProject = Boolean(this.state.projectId && !["projects", "auth"].includes(this.state.currentView));
    if (breadcrumb) breadcrumb.style.display = inProject ? "flex" : "none";
    if (projPill) projPill.style.display = inProject ? "inline-flex" : "none";
    if (projName && inProject) projName.textContent = this.state.projectName;

    if (stepPill) {
      const labels = {
        workspace: t("workspace_pill"),
        m1: "01 · " + t("m1_short"),
        m2: "02 · " + t("m2_short"),
        m3: "03 · " + t("m3_short"),
        m4: "04 · " + t("m4_short"),
        m5: "05 · " + t("m5_short"),
        m6: "06 · " + t("m6_short"),
        admin: t("admin_badge_title"),
      };
      if (inProject && labels[this.state.currentView]) {
        stepPill.style.display = "inline-flex";
        stepPill.textContent = labels[this.state.currentView];
      } else {
        stepPill.style.display = "none";
      }
    }
  },

  updateSidebar() {
    const sb = document.getElementById("app-sidebar");
    const adminSec = document.getElementById("sidebar-admin-section");
    const sbName = document.getElementById("sidebar-project-name");
    const fill = document.getElementById("sidebar-progress-fill");
    const text = document.getElementById("sidebar-progress-text");

    const inWorkspace = Boolean(
      this.state.user &&
      this.state.projectId &&
      !["projects", "auth"].includes(this.state.currentView)
    );

    if (sb) sb.style.display = inWorkspace ? "flex" : "none";
    if (!inWorkspace) return;

    if (adminSec) adminSec.style.display = this.state.user.role === "admin" ? "flex" : "none";
    if (sbName) sbName.textContent = this.state.projectName;

    const status = this.getPipelineStatus();
    if (fill) fill.style.width = `${status.pct}%`;
    if (text) text.textContent = `${status.doneCount}/6`;

    ["m1", "m2", "m3", "m4", "m5", "m6"].forEach((k) => {
      const checkEl = document.getElementById(`check-${k}`);
      if (checkEl) checkEl.innerHTML = status[k] ? ICONS.check : "";
    });

    document.querySelectorAll(".sidebar-nav .nav-link, #nav-admin").forEach((el) => el.classList.remove("active"));
    const active = document.getElementById(`nav-${this.state.currentView}`);
    if (active) active.classList.add("active");
  },

  switchProject() {
    this.state.projectId = null;
    this.state.projectName = "";
    this.state.projectSummary = null;
    localStorage.removeItem("forcasta_project_id");
    localStorage.removeItem("forcasta_project_name");
    this.navigateTo("projects");
  },

  logout() {
    this.state.user = null;
    this.state.projectId = null;
    this.state.projectName = "";
    this.state.projectSummary = null;
    localStorage.removeItem("forcasta_user");
    localStorage.removeItem("forcasta_project_id");
    localStorage.removeItem("forcasta_project_name");
    this.showToast(t("toast_logout_success"), "info");
    this.navigateTo("auth");
  },

  async loadProjectSummary(projectId) {
    const summary = await API.getProjectSummary(projectId);
    this.state.projectSummary = summary;
    if (this.state.projectId === projectId) this.updateSidebar();
    return summary;
  },

  renderCurrentView() {
    const vp = document.getElementById("main-viewport");
    if (!vp) return;
    switch (this.state.currentView) {
      case "auth": return this.renderAuthView(vp);
      case "projects": return this.renderProjectsView(vp);
      case "workspace": return this.renderWorkspaceView(vp);
      case "m1": return this.renderM1View(vp);
      case "m2": return this.renderM2View(vp);
      case "m3": return this.renderM3View(vp);
      case "m4": return this.renderM4View(vp);
      case "m5": return this.renderM5View(vp);
      case "m6": return this.renderM6View(vp);
      case "admin": return this.renderAdminView(vp);
      default: return this.renderProjectsView(vp);
    }
  },

  renderDataTable(columns, rows, numericCols = new Set()) {
    if (!rows || rows.length === 0) return "";
    return `
      <div class="table-responsive">
        <table class="forcasta-table">
          <thead>
            <tr>${columns.map((c) => `<th>${this.escape(c)}</th>`).join("")}</tr>
          </thead>
          <tbody>
            ${rows.map((row) => `
              <tr>
                ${columns.map((c) => {
                  const val = row[c];
                  const isNum = typeof val === "number" || numericCols.has(c);
                  const formatted = typeof val === "number" ? this.formatNumber(val, 2) : this.escape(val ?? "");
                  return `<td class="${isNum ? "num" : ""}">${formatted}</td>`;
                }).join("")}
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  },

  getPlotlyTheme() {
    const isDark = this.state.theme === "dark";
    return {
      isDark,
      paper: "rgba(0,0,0,0)",
      plot: "rgba(0,0,0,0)",
      text: isDark ? "#CBD5E1" : "#334155",
      grid: isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.07)",
      primary: isDark ? "#5EEAD4" : "#0D9488",
      primarySoft: isDark ? "rgba(184, 247, 228, 0.14)" : "rgba(13, 148, 136, 0.12)",
      secondary: isDark ? "#38BDF8" : "#0284C7",
      mutedLine: isDark ? "#94A3B8" : "#64748B",
      amber: "#F59E0B",
      hoverBg: isDark ? "#1A1C20" : "#FFFFFF",
      hoverBorder: isDark ? "#31353D" : "#CBD5E1",
    };
  },

  // ═════════════════════════════════════════════════════════════════════════
  // VIEW 1: AUTHENTICATION
  // ═════════════════════════════════════════════════════════════════════════
  renderAuthView(container) {
    container.innerHTML = `
      <div class="auth-shell">
        <section class="auth-hero">
          <div>
            <img src="/static/images/logo_forcasta_thumb.png" alt="FORCASTA" class="auth-logo-large">
            <h2>${t("auth_hero_title")}</h2>
            <p>${t("auth_subtitle")}</p>
          </div>
          <div class="auth-features">
            <div class="auth-feature-item">
              <span class="auth-feature-icon">${ICONS.upload}</span>
              <span>${t("auth_feat_1")}</span>
            </div>
            <div class="auth-feature-item">
              <span class="auth-feature-icon">${ICONS.cpu}</span>
              <span>${t("auth_feat_2")}</span>
            </div>
            <div class="auth-feature-item">
              <span class="auth-feature-icon">${ICONS.spark}</span>
              <span>${t("auth_feat_3")}</span>
            </div>
          </div>
        </section>

        <section class="auth-card">
          <h3 class="auth-card-title">${t("auth_title")}</h3>
          <p class="auth-card-sub">${t("sidebar_brand_sub")}</p>

          <div class="segmented-control">
            <button type="button" id="tab-login-btn" class="seg-btn active" onclick="App.switchAuthTab('login')">${t("login_tab")}</button>
            <button type="button" id="tab-register-btn" class="seg-btn" onclick="App.switchAuthTab('register')">${t("register_tab")}</button>
          </div>

          <form id="login-form" onsubmit="App.handleLogin(event)">
            <div class="form-group">
              <label class="form-label">${t("username_label")}</label>
              <input type="text" id="login-username" class="form-control" required autocomplete="username" placeholder="${t("username_placeholder")}">
            </div>
            <div class="form-group">
              <label class="form-label">${t("password_label")}</label>
              <div class="password-wrap">
                <input type="password" id="login-password" class="form-control" required autocomplete="current-password" placeholder="••••••••">
                <button type="button" class="password-toggle" onclick="App.togglePassword('login-password')" aria-label="Toggle password">${ICONS.eye}</button>
              </div>
            </div>
            <button type="submit" class="btn btn-primary btn-block" id="login-submit-btn">
              ${ICONS.arrowRight} <span>${t("btn_login")}</span>
            </button>
          </form>

          <form id="register-form" style="display:none;" onsubmit="App.handleRegister(event)">
            <div class="form-group">
              <label class="form-label">${t("username_label")}</label>
              <input type="text" id="reg-username" class="form-control" required autocomplete="username" placeholder="${t("username_placeholder")}">
            </div>
            <div class="form-group">
              <label class="form-label">${t("password_label")}</label>
              <div class="password-wrap">
                <input type="password" id="reg-password" class="form-control" required autocomplete="new-password" placeholder="••••••••">
                <button type="button" class="password-toggle" onclick="App.togglePassword('reg-password')" aria-label="Toggle password">${ICONS.eye}</button>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">${t("confirm_password_label")}</label>
              <input type="password" id="reg-password-confirm" class="form-control" required autocomplete="new-password" placeholder="••••••••">
            </div>
            <button type="submit" class="btn btn-primary btn-block" id="reg-submit-btn">
              ${ICONS.plus} <span>${t("btn_register")}</span>
            </button>
          </form>

          <div class="auth-demo-box">
            <div class="auth-demo-hint">${t("user_quick_demo_hint")}</div>
            <button type="button" class="btn btn-secondary btn-sm btn-block" onclick="App.fillUserDemo()">
              ${ICONS.user} <span>${t("user_quick_demo_btn")}</span>
            </button>
          </div>
        </section>
      </div>
    `;
  },

  togglePassword(id) {
    const input = document.getElementById(id);
    if (!input) return;
    input.type = input.type === "password" ? "text" : "password";
  },

  switchAuthTab(tab) {
    const loginForm = document.getElementById("login-form");
    const regForm = document.getElementById("register-form");
    const loginBtn = document.getElementById("tab-login-btn");
    const regBtn = document.getElementById("tab-register-btn");
    const isLogin = tab === "login";
    if (loginForm) loginForm.style.display = isLogin ? "block" : "none";
    if (regForm) regForm.style.display = isLogin ? "none" : "block";
    if (loginBtn) loginBtn.classList.toggle("active", isLogin);
    if (regBtn) regBtn.classList.toggle("active", !isLogin);
  },

  fillUserDemo() {
    this.switchAuthTab("login");
    const u = document.getElementById("login-username");
    const p = document.getElementById("login-password");
    if (u) u.value = "user";
    if (p) p.value = "user123";
    this.showToast(t("toast_demo_filled"), "info");
  },

  async handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;
    const btn = document.getElementById("login-submit-btn");
    try {
      btn.disabled = true;
      btn.innerHTML = `<span class="loading-spinner"></span><span>...</span>`;
      const res = await API.login(username, password);
      const userObj = res.user || res;
      this.state.user = userObj;
      localStorage.setItem("forcasta_user", JSON.stringify(userObj));
      this.showToast(`${t("toast_welcome")} ${userObj.username}`, "success");
      this.navigateTo("projects");
    } catch (err) {
      this.showToast(err.message || t("toast_login_error"), "error");
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = `${ICONS.arrowRight}<span>${t("btn_login")}</span>`;
      }
    }
  },

  async handleRegister(e) {
    e.preventDefault();
    const username = document.getElementById("reg-username").value.trim();
    const password = document.getElementById("reg-password").value;
    const confirm = document.getElementById("reg-password-confirm").value;
    if (password !== confirm) {
      this.showToast(t("toast_pwd_mismatch"), "error");
      return;
    }
    const btn = document.getElementById("reg-submit-btn");
    try {
      btn.disabled = true;
      btn.innerHTML = `<span class="loading-spinner"></span><span>...</span>`;
      await API.register(username, password);
      this.showToast(t("toast_register_success"), "success");
      this.switchAuthTab("login");
      const u = document.getElementById("login-username");
      const p = document.getElementById("login-password");
      if (u) u.value = username;
      if (p) p.value = password;
    } catch (err) {
      this.showToast(err.message || t("toast_register_error"), "error");
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = `${ICONS.plus}<span>${t("btn_register")}</span>`;
      }
    }
  },

  // ═════════════════════════════════════════════════════════════════════════
  // VIEW 2: PROJECTS
  // ═════════════════════════════════════════════════════════════════════════
  async renderProjectsView(container) {
    container.innerHTML = `
      <div class="page-wrap">
        ${this.runtimeNoticeHtml()}
        <div class="page-header">
          <div>
            <div class="page-header-eyebrow">${ICONS.folder}<span>FORCASTA</span></div>
            <h2 class="page-title">${t("projects_title")}</h2>
            <p class="page-subtitle">${t("projects_subtitle")}</p>
          </div>
          <div class="page-actions">
            ${this.state.user && this.state.user.role === "admin" ? `
              <button class="btn btn-admin" onclick="App.navigateTo('admin')">
                ${ICONS.shield}<span>${t("admin_btn")}</span>
              </button>
            ` : ""}
            <button class="btn btn-primary" onclick="App.showNewProjectModal()">
              ${ICONS.plus}<span>${t("new_project_btn")}</span>
            </button>
            <button class="btn btn-ghost" onclick="App.logout()" title="${t("logout_btn")}">
              ${ICONS.logout}
            </button>
          </div>
        </div>

        <div class="projects-toolbar">
          <div class="search-wrap">
            <span class="search-icon">${ICONS.search}</span>
            <input type="text" id="project-search-input" class="form-control" placeholder="${t("search_projects_placeholder")}" oninput="App.filterProjects(this.value)">
          </div>
          <span class="badge badge-neutral" id="projects-count-badge">0</span>
        </div>

        <div id="projects-list-container">
          <div class="empty-state">
            <div class="loading-spinner loading-spinner-lg" style="margin:0 auto 1rem;"></div>
            <p>${t("loading_projects")}</p>
          </div>
        </div>
      </div>
    `;

    try {
      const res = await API.getProjects(this.state.user.id);
      this.state.projectsCache = Array.isArray(res) ? res : (res.projects || []);
      this.renderProjectCards(this.state.projectsCache);
    } catch (err) {
      this.showToast(`${t("toast_load_projects_err")} ${err.message}`, "error");
    }
  },

  filterProjects(query) {
    const q = (query || "").trim().toLowerCase();
    const list = q
      ? this.state.projectsCache.filter((p) =>
          (p.name || "").toLowerCase().includes(q) || (p.description || "").toLowerCase().includes(q)
        )
      : this.state.projectsCache;
    this.renderProjectCards(list, Boolean(q));
  },

  renderProjectCards(projects, isFiltered = false) {
    const container = document.getElementById("projects-list-container");
    const countBadge = document.getElementById("projects-count-badge");
    if (countBadge) countBadge.textContent = `${projects.length}`;
    if (!container) return;

    if (projects.length === 0) {
      container.innerHTML = `
        <div class="card empty-state">
          <div class="empty-icon">${isFiltered ? ICONS.search : ICONS.folder}</div>
          <h3>${isFiltered ? t("no_matching_projects") : t("no_projects_yet")}</h3>
          <p>${isFiltered ? "" : t("no_projects_desc")}</p>
          ${isFiltered ? "" : `
            <button class="btn btn-primary" onclick="App.showNewProjectModal()">
              ${ICONS.plus}<span>${t("create_first_project_btn")}</span>
            </button>
          `}
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="projects-grid">
        ${projects.map((p) => `
          <div class="project-card">
            <div>
              <div class="project-card-head">
                <div class="project-avatar">${this.escape(this.initials(p.name))}</div>
                <div style="min-width:0;flex:1;">
                  <div class="project-card-title">${this.escape(p.name)}</div>
                  <div class="project-card-meta">#${p.id}${p.created_at ? " · " + this.escape(String(p.created_at).slice(0, 10)) : ""}</div>
                </div>
              </div>
              <p class="project-card-desc">${this.escape(p.description || t("no_description"))}</p>
            </div>
            <div class="project-card-footer">
              <button class="btn btn-primary btn-sm" data-open-id="${p.id}">
                ${ICONS.arrowRight}<span>${t("open_project_btn")}</span>
              </button>
              <button class="btn btn-danger btn-sm" data-del-id="${p.id}" title="${t("btn_cancel")}">
                ${ICONS.trash}
              </button>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    container.querySelectorAll("[data-open-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.getAttribute("data-open-id"), 10);
        const proj = this.state.projectsCache.find((x) => x.id === id);
        if (proj) this.openProject(proj.id, proj.name);
      });
    });

    container.querySelectorAll("[data-del-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.getAttribute("data-del-id"), 10);
        const proj = this.state.projectsCache.find((x) => x.id === id);
        if (!proj) return;
        this.openConfirmModal({
          title: t("confirm_action_title"),
          message: `${t("confirm_delete_project")} "${proj.name}" ?`,
          confirmLabel: t("btn_confirm"),
          danger: true,
          onConfirm: async () => {
            try {
              await API.deleteProject(proj.id);
              this.showToast(t("toast_project_deleted"), "info");
              this.renderProjectsView(document.getElementById("main-viewport"));
            } catch (err) {
              this.showToast(err.message, "error");
            }
          },
        });
      });
    });
  },

  showNewProjectModal() {
    const root = document.getElementById("modal-root");
    if (!root) return;
    root.innerHTML = `
      <div class="modal-overlay">
        <div class="modal-dialog">
          <div class="modal-header">
            <h3 class="modal-title">${t("modal_new_project_title")}</h3>
            <button class="icon-btn" onclick="App.closeModal()" aria-label="Close">${ICONS.close}</button>
          </div>
          <form onsubmit="App.handleCreateProject(event)">
            <div class="form-group">
              <label class="form-label">${t("project_name_label")}</label>
              <input type="text" id="new-proj-name" class="form-control" required placeholder="Ex: Prévisions Ventes 2026">
            </div>
            <div class="form-group">
              <label class="form-label">${t("project_desc_label")}</label>
              <textarea id="new-proj-desc" class="form-control" placeholder="${t("project_desc_placeholder")}"></textarea>
            </div>
            <div class="modal-actions">
              <button type="button" class="btn btn-secondary" onclick="App.closeModal()">${t("btn_cancel")}</button>
              <button type="submit" class="btn btn-primary" id="btn-create-proj">${t("btn_create")}</button>
            </div>
          </form>
        </div>
      </div>
    `;
    setTimeout(() => {
      const inp = document.getElementById("new-proj-name");
      if (inp) inp.focus();
    }, 60);
  },

  async handleCreateProject(e) {
    e.preventDefault();
    const name = document.getElementById("new-proj-name").value.trim();
    const desc = document.getElementById("new-proj-desc").value.trim();
    const btn = document.getElementById("btn-create-proj");
    try {
      btn.disabled = true;
      btn.innerHTML = `<span class="loading-spinner"></span><span>...</span>`;
      const res = await API.createProject(this.state.user.id, name, desc);
      this.showToast(t("toast_project_created"), "success");
      this.closeModal();
      this.openProject(res.id || res.project_id, name);
    } catch (err) {
      this.showToast(err.message || t("toast_project_create_err"), "error");
      if (btn) {
        btn.disabled = false;
        btn.textContent = t("btn_create");
      }
    }
  },

  async openProject(projId, projName) {
    this.state.projectId = parseInt(projId, 10);
    this.state.projectName = projName;
    localStorage.setItem("forcasta_project_id", String(projId));
    localStorage.setItem("forcasta_project_name", projName);
    try {
      await this.loadProjectSummary(this.state.projectId);
    } catch (_) {}
    this.navigateTo("workspace");
  },

  // ═════════════════════════════════════════════════════════════════════════
  // VIEW 3: WORKSPACE OVERVIEW
  // ═════════════════════════════════════════════════════════════════════════
  renderWorkspaceView(container) {
    const st = this.getPipelineStatus();
    const s = this.state.projectSummary || {};
    const stats = s.clean_stats || {};

    const modules = [
      { id: "m1", num: "01", icon: "upload", title: t("m1_short"), desc: t("m1_desc"), ready: st.m1, badge: st.m1 ? t("status_ready") : t("status_pending") },
      { id: "m2", num: "02", icon: "sliders", title: t("m2_short"), desc: t("m2_desc"), ready: st.m2, badge: st.m2 ? t("status_ready") : t("status_pending") },
      { id: "m3", num: "03", icon: "trend", title: t("m3_short"), desc: t("m3_desc"), ready: st.m3, badge: st.m3 ? t("status_available") : t("status_pending") },
      { id: "m4", num: "04", icon: "cpu", title: t("m4_short"), desc: t("m4_desc"), ready: st.m4, badge: st.champion || (st.m4 ? t("status_ready") : t("status_pending")) },
      { id: "m5", num: "05", icon: "spark", title: t("m5_short"), desc: t("m5_desc"), ready: st.m5, badge: st.m5 ? t("status_simulated") : t("status_pending") },
      { id: "m6", num: "06", icon: "bulb", title: t("m6_short"), desc: t("m6_desc"), ready: st.m6, badge: st.m6 ? t("status_ready") : t("status_pending") },
    ];

    container.innerHTML = `
      <div class="page-wrap">
        ${this.runtimeNoticeHtml()}

        <div class="card card-hero">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1.2rem;flex-wrap:wrap;">
            <div>
              <span class="badge badge-mint" style="margin-bottom:0.65rem;">${t("workspace_badge")}</span>
              <h2 class="page-title">${this.escape(this.state.projectName)}</h2>
              <p class="page-subtitle">${t("workspace_hero_desc")}</p>
            </div>
            <div class="page-actions">
              <button class="btn btn-secondary btn-sm" onclick="App.switchProject()">
                ${ICONS.folder}<span>${t("switch_project_btn")}</span>
              </button>
              <button class="btn btn-primary btn-sm" onclick="App.navigateTo('${st.nextStep}')">
                ${ICONS.play}<span>${t("continue_pipeline_btn")}</span>
              </button>
            </div>
          </div>

          <div class="hero-progress-wrap">
            <div class="hero-progress-bar">
              <div class="hero-progress-fill" style="width:${st.pct}%;"></div>
            </div>
            <span class="badge badge-mint num">${st.doneCount}/6 ${t("steps_completed")}</span>
            ${stats.count ? `<span class="badge badge-neutral num">${stats.count} obs · ${this.escape(stats.freq || "M")}</span>` : ""}
            ${st.champion ? `<span class="badge badge-success">${ICONS.award}<span>${this.escape(st.champion)}</span></span>` : ""}
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:0.55rem;margin:1.5rem 0 1rem;">
          <span style="color:var(--accent-text);display:inline-flex;">${ICONS.grid}</span>
          <h3 style="font-size:1.1rem;font-weight:800;color:var(--text-pure);">${t("workflow_pipeline_title")}</h3>
        </div>

        <div class="workflow-grid">
          ${modules.map((m) => `
            <div class="workflow-card ${m.ready ? "ready" : ""}" onclick="App.navigateTo('${m.id}')">
              <div>
                <div class="workflow-card-top">
                  <div class="workflow-step-num">
                    <span class="workflow-icon-box">${ICONS[m.icon]}</span>
                    <span>STEP ${m.num}</span>
                  </div>
                  <span class="badge ${m.ready ? "badge-success" : "badge-warning"}">
                    ${m.ready ? ICONS.check : ""}<span>${this.escape(m.badge)}</span>
                  </span>
                </div>
                <h4 style="margin-top:0.85rem;">${m.title}</h4>
                <p>${m.desc}</p>
              </div>
              <div class="workflow-card-cta">
                <span>${t("btn_open_module")}</span>
                ${ICONS.arrowRight}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  },

  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 1: INGESTION & CLEANING
  // ═════════════════════════════════════════════════════════════════════════
  async renderM1View(container) {
    const maxMb = this.state.health.max_upload_mb || 50;
    container.innerHTML = `
      <div class="page-wrap page-wrap-narrow">
        <div class="page-header">
          <div>
            <div class="page-header-eyebrow">${ICONS.upload}<span>MODULE 01</span></div>
            <h2 class="page-title">${t("m1_heading")}</h2>
            <p class="page-subtitle">${t("m1_subheading")}</p>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="App.navigateTo('workspace')">
            ${ICONS.arrowLeft}<span>${t("back_to_workspace")}</span>
          </button>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="card-title-icon">${ICONS.upload}</span><span>1. ${t("m1_source_title")}</span></div>
            <span class="badge badge-neutral">${t("dropzone_limit_hint")} ${maxMb} MB</span>
          </div>

          <div class="upload-grid">
            <div class="dropzone" id="m1-dropzone" onclick="document.getElementById('m1-file-input').click()">
              <input type="file" id="m1-file-input" accept=".csv,.xlsx" style="display:none;" onchange="App.handleFileUpload(event)">
              <span class="dropzone-icon">${ICONS.upload}</span>
              <div class="dropzone-title">${t("dropzone_title")}</div>
              <div class="dropzone-sub" id="m1-file-label">${t("dropzone_sub")}</div>
            </div>

            <div class="demo-box">
              <div>
                <div class="badge badge-mint" style="margin-bottom:0.55rem;">DEMO · 48M</div>
                <p style="font-size:0.84rem;color:var(--text-secondary);line-height:1.45;">${t("m1_demo_label")}</p>
              </div>
              <button class="btn btn-secondary btn-block" onclick="App.handleLoadDemoData()" id="btn-load-demo">
                ${ICONS.file}<span>${t("m1_load_demo_btn")}</span>
              </button>
            </div>
          </div>

          <div id="m1-raw-preview" style="display:none;margin-top:1.2rem;"></div>
        </div>

        <div class="card" id="m1-config-card" style="display:none;">
          <div class="card-header">
            <div class="card-title"><span class="card-title-icon">${ICONS.sliders}</span><span>2. ${t("m1_config_title")}</span></div>
          </div>
          <form onsubmit="App.handleCleanData(event)">
            <div class="form-grid">
              <div class="form-group">
                <label class="form-label">${t("col_date_label")}</label>
                <select id="m1-date-col" class="form-control" required></select>
              </div>
              <div class="form-group">
                <label class="form-label">${t("col_sales_label")}</label>
                <select id="m1-sales-col" class="form-control" required></select>
              </div>
              <div class="form-group">
                <label class="form-label">${t("frequency_label")}</label>
                <select id="m1-freq" class="form-control">
                  <option value="M">${t("freq_monthly_end")}</option>
                  <option value="MS">${t("freq_monthly_start")}</option>
                  <option value="W">${t("freq_weekly")}</option>
                  <option value="D">${t("freq_daily")}</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">${t("outlier_method_label")}</label>
                <select id="m1-outlier-method" class="form-control">
                  <option value="zscore">Z-Score (3σ)</option>
                  <option value="iqr">IQR (Interquartile)</option>
                  <option value="isolation_forest">Isolation Forest</option>
                  <option value="none">${t("none_option")}</option>
                </select>
              </div>
            </div>
            <div style="display:flex;justify-content:flex-end;">
              <button type="submit" class="btn btn-primary" id="btn-clean-data">
                ${ICONS.check}<span>${t("btn_clean_and_validate")}</span>
              </button>
            </div>
          </form>
        </div>

        <div id="m1-results-container" style="display:none;"></div>
      </div>
    `;

    this.setupDropzone();

    // Restore raw preview & cleaning results if already present
    try {
      const raw = await API.getRawPreview(this.state.projectId);
      if (raw && raw.has_raw) {
        const meta = (this.state.projectSummary && this.state.projectSummary.meta) || {};
        this.renderM1RawPreview(raw);
        this.populateM1Columns(
          raw.columns,
          meta.date_col || raw.columns[0],
          meta.sales_col || raw.columns[1] || raw.columns[0],
          meta.freq,
          meta.outlier_method
        );
      }
    } catch (_) {}

    try {
      const clean = await API.getCleanData(this.state.projectId);
      if (clean && clean.has_clean) this.renderM1Results(clean);
    } catch (_) {}
  },

  setupDropzone() {
    const dz = document.getElementById("m1-dropzone");
    if (!dz) return;
    ["dragenter", "dragover"].forEach((ev) => {
      dz.addEventListener(ev, (e) => {
        e.preventDefault();
        dz.classList.add("dragover");
      });
    });
    ["dragleave", "drop"].forEach((ev) => {
      dz.addEventListener(ev, (e) => {
        e.preventDefault();
        dz.classList.remove("dragover");
      });
    });
    dz.addEventListener("drop", (e) => {
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) this.uploadSelectedFile(file);
    });
  },

  handleFileUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (file) this.uploadSelectedFile(file);
  },

  async uploadSelectedFile(file) {
    const label = document.getElementById("m1-file-label");
    try {
      if (label) label.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
      this.showToast(t("toast_uploading"), "info");
      const res = await API.uploadData(this.state.projectId, file);
      this.showToast(t("toast_upload_success"), "success");
      this.renderM1RawPreview(res);
      this.populateM1Columns(res.columns, res.guess_date, res.guess_sales, res.guess_freq);
    } catch (err) {
      this.showToast(err.message, "error");
    }
  },

  async handleLoadDemoData() {
    const btn = document.getElementById("btn-load-demo");
    try {
      btn.disabled = true;
      btn.innerHTML = `<span class="loading-spinner"></span><span>${t("loading_demo")}</span>`;
      const res = await API.loadDemoData(this.state.projectId);
      this.showToast(t("toast_demo_loaded"), "success");
      this.renderM1RawPreview(res);
      this.populateM1Columns(res.columns, res.guess_date, res.guess_sales, res.guess_freq);
    } catch (err) {
      this.showToast(err.message, "error");
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = `${ICONS.file}<span>${t("m1_load_demo_btn")}</span>`;
      }
    }
  },

  renderM1RawPreview(data) {
    const el = document.getElementById("m1-raw-preview");
    if (!el || !data.preview || !data.columns) return;
    el.style.display = "block";
    el.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.55rem;gap:0.5rem;flex-wrap:wrap;">
        <span style="font-size:0.82rem;font-weight:700;color:var(--text-pure);">${t("raw_preview_title")}</span>
        <span class="badge badge-mint num">${this.escape(data.filename || "")} · ${data.rows || 0} rows</span>
      </div>
      ${this.renderDataTable(data.columns, data.preview.slice(0, 6))}
    `;
  },

  populateM1Columns(columns, suggestedDate, suggestedSales, suggestedFreq, suggestedMethod) {
    const card = document.getElementById("m1-config-card");
    const dateSel = document.getElementById("m1-date-col");
    const salesSel = document.getElementById("m1-sales-col");
    const freqSel = document.getElementById("m1-freq");
    const methodSel = document.getElementById("m1-outlier-method");
    if (!card || !dateSel || !salesSel) return;

    dateSel.innerHTML = columns.map((c) => `<option value="${this.escape(c)}" ${c === suggestedDate ? "selected" : ""}>${this.escape(c)}</option>`).join("");
    salesSel.innerHTML = columns.map((c) => `<option value="${this.escape(c)}" ${c === suggestedSales ? "selected" : ""}>${this.escape(c)}</option>`).join("");
    if (freqSel && suggestedFreq) freqSel.value = suggestedFreq;
    if (methodSel && suggestedMethod) methodSel.value = suggestedMethod;
    card.style.display = "block";
  },

  async handleCleanData(e) {
    e.preventDefault();
    const dateCol = document.getElementById("m1-date-col").value;
    const salesCol = document.getElementById("m1-sales-col").value;
    const freq = document.getElementById("m1-freq").value;
    const outlierMethod = document.getElementById("m1-outlier-method").value;
    const btn = document.getElementById("btn-clean-data");

    try {
      btn.disabled = true;
      btn.innerHTML = `<span class="loading-spinner"></span><span>${t("cleaning_in_progress")}</span>`;
      const res = await API.cleanData(this.state.projectId, {
        date_col: dateCol,
        sales_col: salesCol,
        freq,
        handle_outliers: outlierMethod !== "none",
        outlier_method: outlierMethod,
      });
      this.showToast(t("toast_clean_success"), "success");
      await this.loadProjectSummary(this.state.projectId);
      this.renderM1Results(res);
    } catch (err) {
      this.showToast(err.message, "error");
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = `${ICONS.check}<span>${t("btn_clean_and_validate")}</span>`;
      }
    }
  },

  renderM1Results(data) {
    const container = document.getElementById("m1-results-container");
    if (!container) return;
    const preview = data.preview || [];
    const cols = preview.length > 0 ? Object.keys(preview[0]) : ["Date", "Sales"];
    const missing = data.missing_fixed ?? 0;
    const outliers = data.outliers_fixed ?? 0;

    container.style.display = "block";
    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div class="card-title"><span class="card-title-icon">${ICONS.check}</span><span>3. ${t("m1_results_title")}</span></div>
          <span class="badge badge-success">${t("status_ready")}</span>
        </div>

        <div class="metrics-grid">
          <div class="metric-card">
            <div class="metric-top"><span class="metric-label">${t("metric_total_rows")}</span><span class="metric-icon">${ICONS.activity}</span></div>
            <div class="metric-value">${this.formatNumber(data.obs_count || 0)}</div>
          </div>
          <div class="metric-card">
            <div class="metric-top"><span class="metric-label">${t("metric_date_range")}</span><span class="metric-icon">${ICONS.calendar}</span></div>
            <div class="metric-value sm">${this.escape(data.start_date || "-")}</div>
            <div class="metric-sub">→ ${this.escape(data.end_date || "-")}</div>
          </div>
          <div class="metric-card">
            <div class="metric-top"><span class="metric-label">${t("metric_missing_fixed")}</span></div>
            <div class="metric-value">${missing}</div>
            <div class="metric-sub">${this.escape(data.freq || "M")}</div>
          </div>
          <div class="metric-card">
            <div class="metric-top"><span class="metric-label">${t("metric_outliers_fixed")}</span></div>
            <div class="metric-value">${outliers}</div>
            <div class="metric-sub">${this.escape(data.outlier_method || "zscore")}</div>
          </div>
        </div>

        <h4 style="font-size:0.86rem;font-weight:700;color:var(--text-pure);margin-bottom:0.55rem;">${t("clean_preview_table_title")}</h4>
        ${this.renderDataTable(cols, preview, new Set(["Sales"]))}

        <div class="step-nav-bar">
          <span class="badge badge-neutral">${this.escape(data.freq || "M")}</span>
          <button class="btn btn-primary" onclick="App.navigateTo('m2')">
            <span>${t("btn_next_feature_engineering")}</span>${ICONS.arrowRight}
          </button>
        </div>
      </div>
    `;
  },

  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 2: FEATURE ENGINEERING
  // ═════════════════════════════════════════════════════════════════════════
  async renderM2View(container) {
    const meta = (this.state.projectSummary && this.state.projectSummary.meta) || {};
    const defaultLags = Array.isArray(meta.lags) ? meta.lags.join(", ") : "1, 2, 3";
    const defaultRoll = Array.isArray(meta.rolling_windows) ? meta.rolling_windows.join(", ") : "3, 6";

    container.innerHTML = `
      <div class="page-wrap page-wrap-narrow">
        <div class="page-header">
          <div>
            <div class="page-header-eyebrow">${ICONS.sliders}<span>MODULE 02</span></div>
            <h2 class="page-title">${t("m2_heading")}</h2>
            <p class="page-subtitle">${t("m2_subheading")}</p>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="App.navigateTo('workspace')">
            ${ICONS.arrowLeft}<span>${t("back_to_workspace")}</span>
          </button>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="card-title-icon">${ICONS.sliders}</span><span>${t("m2_config_title")}</span></div>
          </div>

          <div class="chip-row">
            <span style="font-size:0.75rem;color:var(--text-muted);align-self:center;margin-right:0.2rem;">${t("presets_label")}</span>
            <button type="button" class="chip" onclick="App.applyFeaturePreset('1, 2, 3', '3, 6')">Standard (1,2,3 / 3,6)</button>
            <button type="button" class="chip" onclick="App.applyFeaturePreset('1, 2, 3, 12', '3, 6, 12')">Saisonnier (1,2,3,12 / 3,6,12)</button>
            <button type="button" class="chip" onclick="App.applyFeaturePreset('1, 7, 14', '7, 14')">Court terme (1,7,14 / 7,14)</button>
          </div>

          <form onsubmit="App.handleGenerateFeatures(event)">
            <div class="form-grid">
              <div class="form-group">
                <label class="form-label">${t("lags_label")}</label>
                <input type="text" id="m2-lags" class="form-control" value="${this.escape(defaultLags)}" placeholder="1, 2, 3">
                <span class="form-hint">${t("lags_help")}</span>
              </div>
              <div class="form-group">
                <label class="form-label">${t("rolling_windows_label")}</label>
                <input type="text" id="m2-rolling" class="form-control" value="${this.escape(defaultRoll)}" placeholder="3, 6">
                <span class="form-hint">${t("rolling_help")}</span>
              </div>
            </div>
            <div style="display:flex;justify-content:flex-end;">
              <button type="submit" class="btn btn-primary" id="btn-gen-features">
                ${ICONS.spark}<span>${t("btn_generate_features")}</span>
              </button>
            </div>
          </form>
        </div>

        <div id="m2-results-container" style="display:none;"></div>
      </div>
    `;

    try {
      const feat = await API.getFeatures(this.state.projectId);
      if (feat && feat.has_features) this.renderM2Results(feat);
    } catch (_) {}
  },

  applyFeaturePreset(lags, rolling) {
    const l = document.getElementById("m2-lags");
    const r = document.getElementById("m2-rolling");
    if (l) l.value = lags;
    if (r) r.value = rolling;
  },

  async handleGenerateFeatures(e) {
    e.preventDefault();
    const lags = document.getElementById("m2-lags").value.split(",").map((s) => parseInt(s.trim(), 10)).filter((n) => !Number.isNaN(n) && n > 0);
    const rolling = document.getElementById("m2-rolling").value.split(",").map((s) => parseInt(s.trim(), 10)).filter((n) => !Number.isNaN(n) && n > 0);
    const btn = document.getElementById("btn-gen-features");

    try {
      btn.disabled = true;
      btn.innerHTML = `<span class="loading-spinner"></span><span>${t("generating_features_loading")}</span>`;
      const res = await API.generateFeatures(this.state.projectId, {
        lags: lags.length ? lags : [1, 2, 3],
        rolling_windows: rolling.length ? rolling : [3, 6],
      });
      this.showToast(t("toast_features_success"), "success");
      await this.loadProjectSummary(this.state.projectId);
      this.renderM2Results(res);
    } catch (err) {
      this.showToast(err.message, "error");
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = `${ICONS.spark}<span>${t("btn_generate_features")}</span>`;
      }
    }
  },

  renderM2Results(data) {
    const container = document.getElementById("m2-results-container");
    if (!container) return;
    const cols = data.columns || [];
    const lagsCount = cols.filter((f) => /lag_/i.test(f)).length;
    const rollCount = cols.filter((f) => /rolling_/i.test(f)).length;

    container.style.display = "block";
    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div class="card-title"><span class="card-title-icon">${ICONS.check}</span><span>${t("m2_results_title")}</span></div>
          <span class="badge badge-success">${t("status_ready")}</span>
        </div>

        <div class="metrics-grid">
          <div class="metric-card"><div class="metric-label">${t("metric_total_features")}</div><div class="metric-value">${cols.length}</div></div>
          <div class="metric-card"><div class="metric-label">${t("metric_rows_available")}</div><div class="metric-value">${this.formatNumber(data.rows || 0)}</div></div>
          <div class="metric-card"><div class="metric-label">${t("metric_lags_created")}</div><div class="metric-value">${lagsCount}</div></div>
          <div class="metric-card"><div class="metric-label">${t("metric_rolling_created")}</div><div class="metric-value">${rollCount}</div></div>
        </div>

        <div class="feature-pill-list">
          ${cols.map((c) => {
            const cls = /lag_/i.test(c) ? "lag" : (/rolling_/i.test(c) ? "roll" : "");
            return `<span class="feature-pill ${cls}">${this.escape(c)}</span>`;
          }).join("")}
        </div>

        <h4 style="font-size:0.86rem;font-weight:700;color:var(--text-pure);margin-bottom:0.55rem;">${t("features_preview_table_title")}</h4>
        ${this.renderDataTable(cols, data.preview || [])}

        <div class="step-nav-bar">
          <button class="btn btn-secondary" onclick="App.navigateTo('m1')">${ICONS.arrowLeft}<span>${t("back_to_m1")}</span></button>
          <button class="btn btn-primary" onclick="App.navigateTo('m3')"><span>${t("btn_next_historical_analysis")}</span>${ICONS.arrowRight}</button>
        </div>
      </div>
    `;
  },

  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 3: HISTORICAL ANALYSIS
  // ═════════════════════════════════════════════════════════════════════════
  async renderM3View(container) {
    container.innerHTML = `
      <div class="page-wrap">
        <div class="page-header">
          <div>
            <div class="page-header-eyebrow">${ICONS.trend}<span>MODULE 03</span></div>
            <h2 class="page-title">${t("m3_heading")}</h2>
            <p class="page-subtitle">${t("m3_subheading")}</p>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="App.navigateTo('workspace')">
            ${ICONS.arrowLeft}<span>${t("back_to_workspace")}</span>
          </button>
        </div>
        <div id="m3-content">
          <div class="empty-state">
            <div class="loading-spinner loading-spinner-lg" style="margin:0 auto 1rem;"></div>
            <p>${t("loading_analysis")}</p>
          </div>
        </div>
      </div>
    `;

    try {
      const data = await API.getHistoricalAnalysis(this.state.projectId);
      this.state.historicalData = data;
      this.renderM3Dashboard(document.getElementById("m3-content"), data);
    } catch (err) {
      const el = document.getElementById("m3-content");
      if (el) {
        el.innerHTML = `
          <div class="card empty-state">
            <div class="empty-icon">${ICONS.alert}</div>
            <h3>${this.escape(err.message)}</h3>
            <p></p>
            <button class="btn btn-primary" onclick="App.navigateTo('m1')">${ICONS.upload}<span>${t("go_to_m1_first")}</span></button>
          </div>
        `;
      }
    }
  },

  renderM3Dashboard(container, data) {
    if (!container) return;
    const m = data.metrics || {};
    const growth = Number(m.global_growth_pct || 0);
    const growthClass = growth >= 0 ? "badge-success" : "badge-danger";

    container.innerHTML = `
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-top"><span class="metric-label">${t("kpi_total_sales")}</span><span class="metric-icon">${ICONS.activity}</span></div>
          <div class="metric-value">${this.formatNumber(m.total_obs || 0)}</div>
          <div class="metric-sub"><span class="badge ${growthClass}">${growth >= 0 ? "+" : ""}${growth.toFixed(1)}%</span></div>
        </div>
        <div class="metric-card">
          <div class="metric-top"><span class="metric-label">${t("kpi_monthly_avg")}</span><span class="metric-icon">${ICONS.trend}</span></div>
          <div class="metric-value">${this.formatNumber(m.mean || 0, 1)}</div>
        </div>
        <div class="metric-card">
          <div class="metric-top"><span class="metric-label">${t("kpi_min_max")}</span></div>
          <div class="metric-value sm">${this.formatNumber(m.min || 0)} / ${this.formatNumber(m.max || 0)}</div>
        </div>
        <div class="metric-card">
          <div class="metric-top"><span class="metric-label">${t("kpi_volatility")}</span></div>
          <div class="metric-value">±${this.formatNumber(m.std || 0, 1)}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title"><span class="card-title-icon">${ICONS.trend}</span><span>${t("chart_time_series_title")}</span></div>
        </div>
        <div id="chart-time-series" class="chart-box-lg"></div>
      </div>

      <div class="charts-grid-2">
        <div class="card" style="margin-bottom:0;">
          <div class="card-header">
            <div class="card-title">${t("chart_annual_title")}</div>
          </div>
          <div id="chart-annual" class="chart-box"></div>
        </div>
        <div class="card" style="margin-bottom:0;">
          <div class="card-header">
            <div class="card-title">${t("chart_seasonality_title")}</div>
          </div>
          <div id="chart-seasonality" class="chart-box"></div>
        </div>
      </div>

      <div class="step-nav-bar">
        <button class="btn btn-secondary" onclick="App.navigateTo('m2')">${ICONS.arrowLeft}<span>${t("back_to_m2")}</span></button>
        <button class="btn btn-primary" onclick="App.navigateTo('m4')"><span>${t("btn_next_modeling")}</span>${ICONS.arrowRight}</button>
      </div>
    `;

    setTimeout(() => this.renderModule3Charts(), 40);
  },

  renderModule3Charts() {
    if (!this.state.historicalData || !window.Plotly) return;
    const d = this.state.historicalData;
    const th = this.getPlotlyTheme();
    const baseLayout = {
      paper_bgcolor: th.paper,
      plot_bgcolor: th.plot,
      font: { color: th.text, family: "Plus Jakarta Sans, sans-serif", size: 12 },
      hoverlabel: { bgcolor: th.hoverBg, bordercolor: th.hoverBorder, font: { color: th.text } },
      margin: { l: 55, r: 20, t: 18, b: 44 },
    };
    const cfg = { responsive: true, displaylogo: false, modeBarButtonsToRemove: ["lasso2d", "select2d", "autoScale2d"] };

    Plotly.newPlot("chart-time-series", [{
      x: d.dates,
      y: d.sales,
      type: "scatter",
      mode: "lines+markers",
      name: t("chart_sales_legend"),
      fill: "tozeroy",
      fillcolor: th.primarySoft,
      line: { color: th.primary, width: 2.6, shape: "spline", smoothing: 0.5 },
      marker: { color: th.primary, size: 5 },
    }], {
      ...baseLayout,
      hovermode: "x unified",
      xaxis: { gridcolor: th.grid, title: t("chart_axis_date") },
      yaxis: { gridcolor: th.grid, title: t("chart_axis_sales"), rangemode: "tozero" },
      showlegend: false,
    }, cfg);

    Plotly.newPlot("chart-annual", [{
      x: (d.yearly && d.yearly.years) || [],
      y: (d.yearly && d.yearly.totals) || [],
      type: "bar",
      marker: { color: th.primary, opacity: 0.88, line: { color: th.primary, width: 1 } },
    }], {
      ...baseLayout,
      xaxis: { type: "category", gridcolor: th.grid, title: t("chart_axis_year") },
      yaxis: { gridcolor: th.grid, title: t("chart_axis_total") },
    }, cfg);

    const months = (d.monthly_seasonality && d.monthly_seasonality.months) || [];
    const avgs = (d.monthly_seasonality && d.monthly_seasonality.averages) || [];
    Plotly.newPlot("chart-seasonality", [{
      x: months.map((m) => t(`month_${m}`)),
      y: avgs,
      type: "bar",
      marker: { color: th.secondary, opacity: 0.85 },
    }], {
      ...baseLayout,
      margin: { l: 55, r: 20, t: 18, b: 68 },
      xaxis: { gridcolor: th.grid, tickangle: -35 },
      yaxis: { gridcolor: th.grid, title: t("chart_axis_avg") },
    }, cfg);
  },

  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 4: MODELING & CHAMPION BENCHMARK
  // ═════════════════════════════════════════════════════════════════════════
  async renderM4View(container) {
    const engines = this.state.health.available_models || ["Random Forest", "SARIMAX", "ETS"];

    container.innerHTML = `
      <div class="page-wrap page-wrap-narrow">
        <div class="page-header">
          <div>
            <div class="page-header-eyebrow">${ICONS.cpu}<span>MODULE 04</span></div>
            <h2 class="page-title">${t("m4_heading")}</h2>
            <p class="page-subtitle">${t("m4_subheading")}</p>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="App.navigateTo('workspace')">
            ${ICONS.arrowLeft}<span>${t("back_to_workspace")}</span>
          </button>
        </div>

        <div class="card card-hero" style="text-align:center;padding:2.2rem 1.5rem;">
          <div style="width:52px;height:52px;margin:0 auto 1rem;border-radius:15px;background:var(--sky-mint-bg-subtle);border:1px solid var(--sky-mint-border);color:var(--accent-text);display:flex;align-items:center;justify-content:center;">
            ${ICONS.cpu}
          </div>
          <h3 style="font-size:1.25rem;font-weight:800;color:var(--text-pure);margin-bottom:0.45rem;">${t("m4_benchmark_card_title")}</h3>
          <p style="color:var(--text-secondary);max-width:560px;margin:0 auto 1rem;font-size:0.9rem;">${t("m4_benchmark_card_desc")}</p>
          <div style="display:flex;justify-content:center;align-items:center;gap:0.45rem;flex-wrap:wrap;margin-bottom:1.4rem;">
            <span style="font-size:0.74rem;color:var(--text-muted);">${t("active_engines_label")}:</span>
            ${engines.map((m) => `<span class="badge badge-mint">${this.escape(m)}</span>`).join("")}
          </div>
          <button class="btn btn-primary btn-lg" onclick="App.handleTrainModels()" id="btn-train-models">
            ${ICONS.play}<span>${t("btn_launch_benchmark")}</span>
          </button>
        </div>

        <div id="m4-results-container" style="display:none;"></div>
      </div>
    `;

    try {
      const res = await API.getModelResults(this.state.projectId);
      if (res && res.has_models) {
        this.state.modelResults = res;
        this.renderM4Results(res);
      }
    } catch (_) {}
  },

  async handleTrainModels() {
    const btn = document.getElementById("btn-train-models");
    try {
      btn.disabled = true;
      btn.innerHTML = `<span class="loading-spinner"></span><span>${t("training_models_loading")}</span>`;
      this.showToast(t("toast_training_started"), "info");
      const res = await API.trainModels(this.state.projectId);
      this.state.modelResults = res;
      this.showToast(t("toast_training_success"), "success");
      await this.loadProjectSummary(this.state.projectId);
      this.renderM4Results(res);
    } catch (err) {
      this.showToast(err.message, "error");
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = `${ICONS.play}<span>${t("btn_launch_benchmark")}</span>`;
      }
    }
  },

  renderM4Results(data) {
    const container = document.getElementById("m4-results-container");
    if (!container) return;
    this.state.modelResults = data;
    const champ = data.champion || "Random Forest";
    const selected = data.selected || champ;
    const list = Object.entries(data.results || {})
      .map(([name, val]) => ({
        name,
        mape: Number(val.mape),
        status: val.status || (val.mape < 15 ? "Optimum" : "Acceptable"),
      }))
      .sort((a, b) => a.mape - b.mape);
    const bestMape = list.find((x) => x.name === champ)?.mape;

    container.style.display = "block";
    container.innerHTML = `
      <div class="card card-champion">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1.1rem;">
          <div style="display:flex;align-items:center;gap:1rem;">
            <div style="width:52px;height:52px;border-radius:14px;background:var(--sky-mint-bg-subtle);border:1.5px solid var(--sky-mint-deep);color:var(--accent-text);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              ${ICONS.award}
            </div>
            <div>
              <span class="badge badge-mint" style="margin-bottom:0.35rem;">${t("champion_badge_label")}</span>
              <h3 style="font-size:1.45rem;font-weight:800;color:var(--text-pure);">${this.escape(champ)}</h3>
              <p style="font-size:0.86rem;color:var(--text-secondary);margin-top:0.15rem;">${t("champion_explanation")}</p>
            </div>
          </div>
          ${Number.isFinite(bestMape) && bestMape < 900 ? `
            <div style="text-align:right;">
              <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-secondary);font-weight:700;">MAPE</div>
              <div class="num" style="font-size:1.85rem;font-weight:800;color:var(--accent-text);">${bestMape.toFixed(2)}%</div>
            </div>
          ` : ""}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">${t("chart_benchmark_title")}</div>
        </div>
        <div id="chart-benchmark" style="width:100%;height:260px;"></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">${t("benchmark_table_title")}</div>
        </div>
        <div class="table-responsive">
          <table class="forcasta-table">
            <thead>
              <tr>
                <th>${t("table_col_model")}</th>
                <th>${t("table_col_mape")}</th>
                <th>${t("table_col_status")}</th>
                <th>${t("table_col_action")}</th>
              </tr>
            </thead>
            <tbody>
              ${list.map((m) => `
                <tr class="${m.name === selected ? "row-selected" : ""}">
                  <td>
                    <strong style="color:var(--text-pure);">${this.escape(m.name)}</strong>
                    ${m.name === champ ? `<span class="badge badge-mint" style="margin-left:0.45rem;">CHAMPION</span>` : ""}
                  </td>
                  <td class="num"><strong>${m.mape < 900 ? m.mape.toFixed(2) + " %" : "N/A"}</strong></td>
                  <td><span class="badge ${m.status === "Optimum" ? "badge-success" : (m.status === "Acceptable" ? "badge-warning" : "badge-danger")}">${this.escape(m.status)}</span></td>
                  <td>
                    <button class="btn ${m.name === selected ? "btn-primary" : "btn-secondary"} btn-sm" data-select-model="${this.escape(m.name)}">
                      ${m.name === selected ? ICONS.check + "<span>" + t("selected_btn") + "</span>" : t("select_model_btn")}
                    </button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <div class="step-nav-bar">
          <button class="btn btn-secondary" onclick="App.navigateTo('m3')">${ICONS.arrowLeft}<span>${t("back_to_m3")}</span></button>
          <button class="btn btn-primary" onclick="App.navigateTo('m5')"><span>${t("btn_next_simulation")}</span>${ICONS.arrowRight}</button>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-select-model]").forEach((btn) => {
      btn.addEventListener("click", () => this.handleSelectModel(btn.getAttribute("data-select-model")));
    });

    setTimeout(() => this.renderBenchmarkChart(), 40);
  },

  renderBenchmarkChart() {
    if (!this.state.modelResults || !window.Plotly) return;
    const el = document.getElementById("chart-benchmark");
    if (!el) return;
    const th = this.getPlotlyTheme();
    const champ = this.state.modelResults.champion;
    const entries = Object.entries(this.state.modelResults.results || {})
      .map(([name, val]) => ({ name, mape: Number(val.mape) }))
      .filter((x) => Number.isFinite(x.mape) && x.mape < 900)
      .sort((a, b) => b.mape - a.mape);

    Plotly.newPlot(el, [{
      type: "bar",
      orientation: "h",
      y: entries.map((e) => e.name),
      x: entries.map((e) => e.mape),
      text: entries.map((e) => `${e.mape.toFixed(2)}%`),
      textposition: "outside",
      marker: {
        color: entries.map((e) => (e.name === champ ? th.primary : th.mutedLine)),
        opacity: 0.9,
      },
    }], {
      paper_bgcolor: th.paper,
      plot_bgcolor: th.plot,
      font: { color: th.text, family: "Plus Jakarta Sans, sans-serif", size: 12 },
      margin: { l: 120, r: 52, t: 10, b: 36 },
      xaxis: { gridcolor: th.grid, title: "MAPE (%)" },
      yaxis: { gridcolor: "rgba(0,0,0,0)" },
      showlegend: false,
    }, { responsive: true, displayModeBar: false });
  },

  async handleSelectModel(modelName) {
    try {
      await API.selectModel(this.state.projectId, modelName);
      this.showToast(`${t("toast_model_selected")} ${modelName}`, "success");
      await this.loadProjectSummary(this.state.projectId);
      const res = await API.getModelResults(this.state.projectId);
      this.renderM4Results(res);
    } catch (err) {
      this.showToast(err.message, "error");
    }
  },

  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 5: FORECAST SIMULATION & WHAT-IF
  // ═════════════════════════════════════════════════════════════════════════
  async renderM5View(container) {
    const meta = (this.state.projectSummary && this.state.projectSummary.meta) || {};
    const hVal = meta.forecast_horizon || 12;
    const sVal = meta.scenario_pct || 0;

    container.innerHTML = `
      <div class="page-wrap">
        <div class="page-header">
          <div>
            <div class="page-header-eyebrow">${ICONS.spark}<span>MODULE 05</span></div>
            <h2 class="page-title">${t("m5_heading")}</h2>
            <p class="page-subtitle">${t("m5_subheading")}</p>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="App.navigateTo('workspace')">
            ${ICONS.arrowLeft}<span>${t("back_to_workspace")}</span>
          </button>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="card-title-icon">${ICONS.spark}</span><span>${t("simulation_controls_title")}</span></div>
          </div>
          <form onsubmit="App.handleGenerateForecast(event)">
            <div class="form-grid" style="gap:1.5rem;">
              <div class="form-group">
                <label class="form-label">${t("horizon_label")}</label>
                <div style="display:flex;align-items:center;gap:0.7rem;margin-bottom:0.55rem;">
                  <input type="number" id="m5-horizon" class="form-control num" min="1" max="36" value="${hVal}" style="max-width:110px;font-weight:700;">
                  <span style="font-size:0.84rem;color:var(--text-secondary);">${t("months_suffix")}</span>
                </div>
                <div class="chip-row" style="margin-bottom:0;">
                  ${[3, 6, 12, 24].map((h) => `<button type="button" class="chip" onclick="document.getElementById('m5-horizon').value=${h}">${h}M</button>`).join("")}
                </div>
              </div>

              <div class="form-group">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;">
                  <label class="form-label" style="margin:0;">${t("scenario_label")}</label>
                  <span id="m5-scenario-badge" class="badge badge-mint num">${sVal >= 0 ? "+" : ""}${sVal}%</span>
                </div>
                <input type="range" id="m5-scenario" class="range-slider" min="-50" max="50" step="1" value="${sVal}" oninput="App.updateScenarioBadge(this.value)">
                <div style="display:flex;justify-content:space-between;font-size:0.72rem;color:var(--text-muted);margin:0.35rem 0 0.55rem;">
                  <span>-50% (${t("pessimistic")})</span>
                  <span>0% (${t("baseline")})</span>
                  <span>+50% (${t("optimistic")})</span>
                </div>
                <div class="chip-row" style="margin-bottom:0;">
                  <button type="button" class="chip" onclick="App.setScenario(-15)">-15%</button>
                  <button type="button" class="chip" onclick="App.setScenario(0)">0%</button>
                  <button type="button" class="chip" onclick="App.setScenario(15)">+15%</button>
                  <button type="button" class="chip" onclick="App.setScenario(25)">+25%</button>
                </div>
              </div>
            </div>

            <div style="display:flex;justify-content:flex-end;margin-top:0.5rem;">
              <button type="submit" class="btn btn-primary" id="btn-gen-forecast">
                ${ICONS.play}<span>${t("btn_calculate_forecast")}</span>
              </button>
            </div>
          </form>
        </div>

        <div id="m5-results-container" style="display:none;"></div>
      </div>
    `;

    this.updateScenarioBadge(sVal);

    try {
      const f = await API.getForecast(this.state.projectId);
      if (f && f.has_forecast) this.renderM5Results(f);
    } catch (_) {}
  },

  setScenario(val) {
    const sl = document.getElementById("m5-scenario");
    if (sl) {
      sl.value = val;
      this.updateScenarioBadge(val);
    }
  },

  updateScenarioBadge(val) {
    const b = document.getElementById("m5-scenario-badge");
    if (!b) return;
    const n = Number(val);
    b.textContent = `${n >= 0 ? "+" : ""}${n}%`;
    b.className = `badge num ${n > 0 ? "badge-success" : (n < 0 ? "badge-danger" : "badge-mint")}`;
  },

  async handleGenerateForecast(e) {
    e.preventDefault();
    const horizon = parseInt(document.getElementById("m5-horizon").value, 10) || 12;
    const scenario = parseFloat(document.getElementById("m5-scenario").value) || 0;
    const btn = document.getElementById("btn-gen-forecast");
    try {
      btn.disabled = true;
      btn.innerHTML = `<span class="loading-spinner"></span><span>${t("forecasting_loading")}</span>`;
      const res = await API.generateForecast(this.state.projectId, { horizon, scenario_pct: scenario });
      this.showToast(t("toast_forecast_success"), "success");
      await this.loadProjectSummary(this.state.projectId);
      this.renderM5Results(res);
    } catch (err) {
      this.showToast(err.message, "error");
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = `${ICONS.play}<span>${t("btn_calculate_forecast")}</span>`;
      }
    }
  },

  renderM5Results(data) {
    const container = document.getElementById("m5-results-container");
    if (!container) return;
    this.state.forecastData = data;
    const fc = data.forecast || {};
    const dates = fc.dates || [];
    const base = fc.baseline || [];
    const scen = fc.scenario || [];
    const low = fc.lower || [];
    const high = fc.upper || [];
    const total = scen.reduce((a, b) => a + Number(b || 0), 0);
    const avg = scen.length ? total / scen.length : 0;
    const sp = Number(data.scenario_pct || 0);

    const tableRows = dates.map((dt, i) => ({
      [t("col_date")]: dt,
      [t("col_baseline")]: Number(base[i] ?? 0),
      [t("col_scenario")]: Number(scen[i] ?? 0),
      [t("col_lower")]: Number(low[i] ?? 0),
      [t("col_upper")]: Number(high[i] ?? 0),
    }));
    const cols = [t("col_date"), t("col_baseline"), t("col_scenario"), t("col_lower"), t("col_upper")];

    container.style.display = "block";
    container.innerHTML = `
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-label">${t("kpi_projected_total")}</div>
          <div class="metric-value">${this.formatNumber(Math.round(total))}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">${t("kpi_projected_avg")}</div>
          <div class="metric-value">${this.formatNumber(Math.round(avg))}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">${t("kpi_projected_growth")}</div>
          <div class="metric-value" style="color:${sp >= 0 ? "var(--color-success)" : "var(--color-danger)"};">${sp >= 0 ? "+" : ""}${sp.toFixed(1)}%</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">${t("kpi_model_used")}</div>
          <div class="metric-value sm" style="color:var(--accent-text);">${this.escape(data.model_name || "Champion")}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title"><span class="card-title-icon">${ICONS.trend}</span><span>${t("chart_forecast_title")}</span></div>
        </div>
        <div id="chart-forecast" class="chart-box-lg"></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">${t("forecast_table_title")}</div>
          <span class="badge badge-neutral num">${dates.length} périodes</span>
        </div>
        ${this.renderDataTable(cols, tableRows, new Set(cols.slice(1)))}

        <div class="step-nav-bar">
          <button class="btn btn-secondary" onclick="App.navigateTo('m4')">${ICONS.arrowLeft}<span>${t("back_to_m4")}</span></button>
          <button class="btn btn-primary" onclick="App.navigateTo('m6')"><span>${t("btn_next_insights_export")}</span>${ICONS.arrowRight}</button>
        </div>
      </div>
    `;

    setTimeout(() => this.renderForecastChart(), 40);
  },

  renderForecastChart() {
    if (!this.state.forecastData || !window.Plotly) return;
    const el = document.getElementById("chart-forecast");
    if (!el) return;
    const d = this.state.forecastData;
    const th = this.getPlotlyTheme();
    const traces = [];
    const shapes = [];

    if (d.history && d.history.dates && d.history.dates.length) {
      traces.push({
        x: d.history.dates,
        y: d.history.sales,
        type: "scatter",
        mode: "lines",
        name: t("chart_historical_legend"),
        line: { color: th.mutedLine, width: 2.3 },
      });
      const splitDate = d.history.dates[d.history.dates.length - 1];
      shapes.push({
        type: "line",
        x0: splitDate,
        x1: splitDate,
        y0: 0,
        y1: 1,
        yref: "paper",
        line: { color: th.mutedLine, width: 1.2, dash: "dash" },
      });
    }

    const fc = d.forecast || {};
    if (fc.lower && fc.upper && fc.dates) {
      traces.push({
        x: fc.dates,
        y: fc.upper,
        type: "scatter",
        mode: "lines",
        line: { width: 0 },
        showlegend: false,
        hoverinfo: "skip",
      });
      traces.push({
        x: fc.dates,
        y: fc.lower,
        type: "scatter",
        mode: "lines",
        fill: "tonexty",
        fillcolor: th.primarySoft,
        line: { width: 0 },
        name: t("chart_ci_legend"),
      });
    }

    if (fc.baseline && fc.dates) {
      traces.push({
        x: fc.dates,
        y: fc.baseline,
        type: "scatter",
        mode: "lines+markers",
        name: t("chart_baseline_legend"),
        line: { color: th.primary, width: 2.8 },
        marker: { size: 5.5, color: th.primary },
      });
    }

    if (fc.scenario && fc.dates && Number(d.scenario_pct || 0) !== 0) {
      const sp = Number(d.scenario_pct);
      traces.push({
        x: fc.dates,
        y: fc.scenario,
        type: "scatter",
        mode: "lines+markers",
        name: `${t("chart_scenario_legend")} (${sp >= 0 ? "+" : ""}${sp}%)`,
        line: { color: th.amber, width: 2.6, dash: "dot" },
        marker: { size: 5.5, color: th.amber },
      });
    }

    Plotly.newPlot(el, traces, {
      paper_bgcolor: th.paper,
      plot_bgcolor: th.plot,
      font: { color: th.text, family: "Plus Jakarta Sans, sans-serif", size: 12 },
      hoverlabel: { bgcolor: th.hoverBg, bordercolor: th.hoverBorder, font: { color: th.text } },
      hovermode: "x unified",
      margin: { l: 55, r: 20, t: 18, b: 64 },
      xaxis: { gridcolor: th.grid, title: t("chart_axis_date") },
      yaxis: { gridcolor: th.grid, title: t("chart_axis_sales"), rangemode: "tozero" },
      legend: { orientation: "h", y: -0.22 },
      shapes,
    }, { responsive: true, displaylogo: false, modeBarButtonsToRemove: ["lasso2d", "select2d", "autoScale2d"] });
  },

  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 6: INSIGHTS & EXPORTS
  // ═════════════════════════════════════════════════════════════════════════
  async renderM6View(container) {
    container.innerHTML = `
      <div class="page-wrap page-wrap-narrow">
        <div class="page-header">
          <div>
            <div class="page-header-eyebrow">${ICONS.bulb}<span>MODULE 06</span></div>
            <h2 class="page-title">${t("m6_heading")}</h2>
            <p class="page-subtitle">${t("m6_subheading")}</p>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="App.navigateTo('workspace')">
            ${ICONS.arrowLeft}<span>${t("back_to_workspace")}</span>
          </button>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="card-title-icon">${ICONS.bulb}</span><span>${t("ai_insights_title")}</span></div>
          </div>
          <div id="m6-insights-container">
            <div class="empty-state" style="padding:2rem;">
              <div class="loading-spinner loading-spinner-lg" style="margin:0 auto 0.8rem;"></div>
              <p>${t("loading_insights")}</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="card-title-icon">${ICONS.download}</span><span>${t("export_center_title")}</span></div>
          </div>
          <p style="font-size:0.88rem;color:var(--text-secondary);margin-bottom:1.25rem;">${t("export_center_desc")}</p>
          <div class="export-grid">
            <div class="export-card">
              <div>
                <span class="badge badge-neutral" style="margin-bottom:0.65rem;">CSV</span>
                <h4 style="font-size:1rem;font-weight:700;color:var(--text-pure);margin-bottom:0.35rem;">${t("export_csv_title")}</h4>
                <p style="font-size:0.84rem;color:var(--text-secondary);">${t("export_csv_desc")}</p>
              </div>
              <a href="${API.getExportCsvUrl(this.state.projectId)}" download class="btn btn-secondary btn-block">
                ${ICONS.download}<span>${t("btn_download_csv")}</span>
              </a>
            </div>
            <div class="export-card featured">
              <div>
                <span class="badge badge-mint" style="margin-bottom:0.65rem;">EXCEL · MULTI-SHEET</span>
                <h4 style="font-size:1rem;font-weight:700;color:var(--text-pure);margin-bottom:0.35rem;">${t("export_excel_title")}</h4>
                <p style="font-size:0.84rem;color:var(--text-secondary);">${t("export_excel_desc")}</p>
              </div>
              <a href="${API.getExportExcelUrl(this.state.projectId)}" download class="btn btn-primary btn-block">
                ${ICONS.download}<span>${t("btn_download_excel")}</span>
              </a>
            </div>
          </div>

          <div class="step-nav-bar">
            <button class="btn btn-secondary" onclick="App.navigateTo('m5')">${ICONS.arrowLeft}<span>${t("back_to_m5")}</span></button>
            <button class="btn btn-primary" onclick="App.navigateTo('workspace')">${ICONS.grid}<span>${t("back_to_workspace")}</span></button>
          </div>
        </div>
      </div>
    `;

    try {
      const res = await API.getInsights(this.state.projectId);
      const box = document.getElementById("m6-insights-container");
      if (!box) return;
      const items = res.insights || [];
      if (!items.length) {
        box.innerHTML = `<p style="color:var(--text-secondary);text-align:center;padding:1.2rem;">${t("no_insights_available")}</p>`;
        return;
      }
      box.innerHTML = `
        <div class="insights-grid">
          ${items.map((item) => {
            const title = String(item.title || "");
            let tone = "tone-info";
            if (/forte|haussière/i.test(title)) tone = "tone-success";
            else if (/moyenne/i.test(title)) tone = "tone-warning";
            else if (/faible|baisse/i.test(title)) tone = "tone-danger";
            return `
              <div class="insight-card ${tone}">
                <div class="insight-title">${this.escape(title)}</div>
                <div class="insight-body">${this.formatRichText(item.desc || item.content || "")}</div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    } catch (err) {
      const box = document.getElementById("m6-insights-container");
      if (box) box.innerHTML = `<div class="notice-banner">${ICONS.alert}<span>${this.escape(err.message)}</span></div>`;
    }
  },

  // ═════════════════════════════════════════════════════════════════════════
  // ADMIN CONSOLE
  // ═════════════════════════════════════════════════════════════════════════
  async renderAdminView(container) {
    if (!this.state.user || this.state.user.role !== "admin") {
      container.innerHTML = `
        <div class="page-wrap page-wrap-narrow">
          <div class="card empty-state">
            <div class="empty-icon">${ICONS.shield}</div>
            <h3>${t("admin_access_denied")}</h3>
            <p>${t("admin_access_denied_desc")}</p>
            <button class="btn btn-primary" onclick="App.goHome()">${t("back_to_workspace")}</button>
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="page-wrap">
        ${this.runtimeNoticeHtml()}
        <div class="page-header">
          <div>
            <div class="page-header-eyebrow">${ICONS.shield}<span>ADMIN</span></div>
            <h2 class="page-title">${t("admin_heading")}</h2>
            <p class="page-subtitle">${t("admin_subheading")}</p>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="App.goHome()">
            ${ICONS.arrowLeft}<span>${t("back_to_workspace")}</span>
          </button>
        </div>

        <div class="tabs-nav">
          <button id="admin-tab-users" class="tab-btn active" onclick="App.switchAdminTab('users')">${ICONS.users}<span>${t("admin_tab_users")}</span></button>
          <button id="admin-tab-db" class="tab-btn" onclick="App.switchAdminTab('db')">${ICONS.db}<span>${t("admin_tab_db")}</span></button>
          <button id="admin-tab-projects" class="tab-btn" onclick="App.switchAdminTab('projects')">${ICONS.folder}<span>${t("admin_tab_projects")}</span></button>
        </div>

        <div id="admin-tab-content">
          <div class="empty-state"><div class="loading-spinner loading-spinner-lg" style="margin:0 auto;"></div></div>
        </div>
      </div>
    `;

    this.switchAdminTab("users");
  },

  async switchAdminTab(tab) {
    ["users", "db", "projects"].forEach((k) => {
      const btn = document.getElementById(`admin-tab-${k}`);
      if (btn) btn.classList.toggle("active", k === tab);
    });
    const content = document.getElementById("admin-tab-content");
    if (!content) return;
    if (tab === "users") await this.renderAdminUsers(content);
    if (tab === "db") await this.renderAdminDatabase(content);
    if (tab === "projects") await this.renderAdminProjects(content);
  },

  async renderAdminUsers(container) {
    try {
      const res = await API.getAdminUsers(this.state.user.id);
      const users = Array.isArray(res) ? res : (res.users || []);

      container.innerHTML = `
        <div class="card">
          <div class="card-header"><div class="card-title">${t("admin_create_user_title")}</div></div>
          <form onsubmit="App.handleAdminCreateUser(event)" class="form-grid" style="align-items:end;">
            <div class="form-group" style="margin:0;">
              <label class="form-label">${t("username_label")}</label>
              <input type="text" id="adm-new-user" class="form-control" required placeholder="username">
            </div>
            <div class="form-group" style="margin:0;">
              <label class="form-label">${t("password_label")}</label>
              <input type="password" id="adm-new-pwd" class="form-control" required placeholder="••••••••">
            </div>
            <div class="form-group" style="margin:0;">
              <label class="form-label">${t("role_label")}</label>
              <select id="adm-new-role" class="form-control">
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary">${ICONS.plus}<span>${t("btn_create")}</span></button>
          </form>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title">${t("admin_users_list_title")}</div>
            <span class="badge badge-neutral num">${users.length}</span>
          </div>
          <div class="table-responsive">
            <table class="forcasta-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>${t("table_col_username")}</th>
                  <th>${t("table_col_role")}</th>
                  <th>${t("table_col_created")}</th>
                  <th>${t("table_col_actions")}</th>
                </tr>
              </thead>
              <tbody>
                ${users.map((u) => `
                  <tr>
                    <td class="num">#${u.id}</td>
                    <td><strong style="color:var(--text-pure);">${this.escape(u.username)}</strong></td>
                    <td>
                      <select class="form-control" style="padding:0.28rem 0.5rem;font-size:0.78rem;width:auto;" data-role-user="${u.id}">
                        <option value="user" ${u.role === "user" ? "selected" : ""}>User</option>
                        <option value="admin" ${u.role === "admin" ? "selected" : ""}>Admin</option>
                      </select>
                    </td>
                    <td class="num" style="color:var(--text-secondary);">${this.escape(String(u.created_at || "-").slice(0, 16))}</td>
                    <td>
                      <div style="display:flex;gap:0.4rem;">
                        <button class="btn btn-secondary btn-sm" data-reset-user="${u.id}" data-reset-name="${this.escape(u.username)}">${ICONS.key}<span>${t("reset_pwd_btn")}</span></button>
                        ${u.id !== this.state.user.id ? `<button class="btn btn-danger btn-sm" data-del-user="${u.id}" data-del-name="${this.escape(u.username)}">${ICONS.trash}</button>` : ""}
                      </div>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-role-user]").forEach((sel) => {
        sel.addEventListener("change", () => this.handleAdminChangeRole(parseInt(sel.getAttribute("data-role-user"), 10), sel.value));
      });
      container.querySelectorAll("[data-reset-user]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const uid = parseInt(btn.getAttribute("data-reset-user"), 10);
          const uname = btn.getAttribute("data-reset-name");
          this.openInputModal({
            title: t("reset_pwd_btn"),
            label: `${t("prompt_new_password")} "${uname}"`,
            type: "password",
            placeholder: "••••••••",
            onSubmit: async (pwd) => {
              if (!pwd) return;
              try {
                await API.adminUpdatePassword(this.state.user.id, uid, pwd);
                this.showToast(t("toast_pwd_updated"), "success");
              } catch (err) {
                this.showToast(err.message, "error");
              }
            },
          });
        });
      });
      container.querySelectorAll("[data-del-user]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const uid = parseInt(btn.getAttribute("data-del-user"), 10);
          const uname = btn.getAttribute("data-del-name");
          this.openConfirmModal({
            title: t("confirm_action_title"),
            message: `${t("confirm_delete_user")} "${uname}" ?`,
            confirmLabel: t("btn_confirm"),
            danger: true,
            onConfirm: async () => {
              try {
                await API.adminDeleteUser(this.state.user.id, uid);
                this.showToast(t("toast_user_deleted"), "info");
                this.renderAdminUsers(document.getElementById("admin-tab-content"));
              } catch (err) {
                this.showToast(err.message, "error");
              }
            },
          });
        });
      });
    } catch (err) {
      container.innerHTML = `<div class="notice-banner">${ICONS.alert}<span>${this.escape(err.message)}</span></div>`;
    }
  },

  async handleAdminCreateUser(e) {
    e.preventDefault();
    const username = document.getElementById("adm-new-user").value.trim();
    const password = document.getElementById("adm-new-pwd").value;
    const role = document.getElementById("adm-new-role").value;
    try {
      await API.adminCreateUser(this.state.user.id, { username, password, role });
      this.showToast(t("toast_user_created"), "success");
      this.renderAdminUsers(document.getElementById("admin-tab-content"));
    } catch (err) {
      this.showToast(err.message, "error");
    }
  },

  async handleAdminChangeRole(targetId, role) {
    try {
      await API.adminUpdateRole(this.state.user.id, targetId, role);
      this.showToast(t("toast_role_updated"), "success");
    } catch (err) {
      this.showToast(err.message, "error");
    }
  },

  async renderAdminDatabase(container) {
    try {
      const stats = await API.getAdminStats(this.state.user.id);
      const totalUsers = stats.total_users ?? stats.user_count ?? 0;
      const totalProjects = stats.total_projects ?? stats.project_count ?? 0;

      container.innerHTML = `
        <div class="metrics-grid">
          <div class="metric-card"><div class="metric-label">${t("stat_total_users")}</div><div class="metric-value">${totalUsers}</div></div>
          <div class="metric-card"><div class="metric-label">${t("stat_total_projects")}</div><div class="metric-value">${totalProjects}</div></div>
          <div class="metric-card"><div class="metric-label">${t("stat_db_size")}</div><div class="metric-value">${this.escape(stats.db_size_formatted || "N/A")}</div><div class="metric-sub">${this.escape(stats.sqlite_version || "SQLite 3")}</div></div>
          <div class="metric-card"><div class="metric-label">${t("stat_storage_mode")}</div><div class="metric-value sm">${this.escape(stats.storage_mode || "local")}</div><div class="metric-sub">${stats.storage_files ?? 0} ${t("stat_storage_files")} (${this.escape(stats.storage_size_formatted || "0 KB")})</div></div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">${t("db_tools_title")}</div></div>
          <div style="display:flex;gap:0.8rem;flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="App.handleAdminVacuum()" id="btn-adm-vacuum">
              ${ICONS.spark}<span>${t("btn_run_vacuum")}</span>
            </button>
            <a href="${API.getAdminBackupUrl(this.state.user.id)}" class="btn btn-secondary" download>
              ${ICONS.download}<span>${t("btn_download_backup")}</span>
            </a>
          </div>
        </div>
      `;
    } catch (err) {
      container.innerHTML = `<div class="notice-banner">${ICONS.alert}<span>${this.escape(err.message)}</span></div>`;
    }
  },

  async handleAdminVacuum() {
    const btn = document.getElementById("btn-adm-vacuum");
    try {
      btn.disabled = true;
      btn.innerHTML = `<span class="loading-spinner"></span><span>...</span>`;
      await API.adminVacuum(this.state.user.id);
      this.showToast(t("toast_vacuum_success"), "success");
      this.renderAdminDatabase(document.getElementById("admin-tab-content"));
    } catch (err) {
      this.showToast(err.message, "error");
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = `${ICONS.spark}<span>${t("btn_run_vacuum")}</span>`;
      }
    }
  },

  async renderAdminProjects(container) {
    try {
      const res = await API.getAdminProjects(this.state.user.id);
      const projs = Array.isArray(res) ? res : (res.projects || []);
      container.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div class="card-title">${t("admin_all_projects_title")}</div>
            <span class="badge badge-neutral num">${projs.length}</span>
          </div>
          <div class="table-responsive">
            <table class="forcasta-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>${t("table_col_project_name")}</th>
                  <th>${t("table_col_owner")}</th>
                  <th>${t("table_col_created")}</th>
                  <th>${t("table_col_action")}</th>
                </tr>
              </thead>
              <tbody>
                ${projs.map((p) => `
                  <tr>
                    <td class="num">#${p.id}</td>
                    <td><strong style="color:var(--text-pure);">${this.escape(p.name)}</strong></td>
                    <td><span class="badge badge-mint">${this.escape(p.owner_username || "ID " + p.user_id)}</span></td>
                    <td class="num" style="color:var(--text-secondary);">${this.escape(String(p.created_at || "-").slice(0, 16))}</td>
                    <td><button class="btn btn-primary btn-sm" data-adm-open="${p.id}" data-adm-name="${this.escape(p.name)}">${ICONS.arrowRight}<span>${t("open_project_btn")}</span></button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-adm-open]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.openProject(parseInt(btn.getAttribute("data-adm-open"), 10), btn.getAttribute("data-adm-name"));
        });
      });
    } catch (err) {
      container.innerHTML = `<div class="notice-banner">${ICONS.alert}<span>${this.escape(err.message)}</span></div>`;
    }
  },
};

document.addEventListener("DOMContentLoaded", () => App.init());
