/* LOKO-MODZ i18n: deteccao ?lang= -> localStorage("lm_lang") -> navigator.language -> pt-br/en.
   ES5 puro para WebKit do PS4. */
(function (w) {
  "use strict";

  var LANGS = {
    "pt-br": {
      name: "Portugues (Brasil)",
      fw: "Firmware", support: "Suporte", status: "Status", cache: "Cache",
      language: "Idioma",
      detecting: "detectando...", detecting_fw: "detectando firmware...",
      not_ps4: "Nao e um PS4",
      supported: "Suportado", not_supported: "Nao suportado",
      cache_cached: "em cache -- pronto offline",
      cache_unavailable: "cache indisponivel -- reconecte e recarregue",
      cache_updated: "atualizacao baixada",
      cache_downloading: "salvando em cache...",
      cache_progress: "salvando {n}%",
      cache_checking: "verificando cache...",
      cache_unsupported: "cache offline nao suportado",
      update_ready: "Atualizacao pronta", cache_updated_title: "Cache atualizado",
      reload_page: "Recarregar pagina",
      unsupported_fw: "Firmware nao suportado",
      unsupported_title: "Nao suportado ({fw})",
      run_anyway: "Executar mesmo assim",
      ready: "Pronto",
      choose_payload: "Escolha o payload (aperte X)",
      goldhen: "GoldHEN", hen: "HEN",
      loading: "Carregando jailbreak...",
      restart_console: "Reinicie seu console",
      jb_success: "Jailbreak bem-sucedido",
      jb_failed: "Jailbreak falhou -- reinicie o console e tente novamente",
      loader_error: "Arquivos indisponiveis. Reconecte o Wi-Fi e recarregue index.html."
    },
    en: {
      name: "English",
      fw: "Firmware", support: "Support", status: "Status", cache: "Cache",
      language: "Language",
      detecting: "detecting...", detecting_fw: "detecting firmware...",
      not_ps4: "Not a PS4",
      supported: "Supported", not_supported: "Not supported",
      cache_cached: "cached -- offline ready",
      cache_unavailable: "cache unavailable -- reconnect and reload",
      cache_updated: "update downloaded",
      cache_downloading: "caching for offline...",
      cache_progress: "caching {n}%",
      cache_checking: "checking cache...",
      cache_unsupported: "offline caching not supported",
      update_ready: "Update Ready", cache_updated_title: "Cache Updated",
      reload_page: "Reload Page",
      unsupported_fw: "Unsupported firmware",
      unsupported_title: "Unsupported ({fw})",
      run_anyway: "Run Anyway",
      ready: "Ready",
      choose_payload: "Choose Payload (Press X)",
      goldhen: "GoldHEN", hen: "HEN",
      loading: "Loading jailbreak...",
      restart_console: "Restart your console",
      jb_success: "Jailbreak Successful",
      jb_failed: "Jailbreak failed -- restart your console and try again",
      loader_error: "Loader files unavailable. Reconnect Wi-Fi and reload index.html."
    },
    es: {
      name: "Espanol",
      fw: "Firmware", support: "Compatibilidad", status: "Estado", cache: "Cache",
      language: "Idioma",
      detecting: "detectando...", detecting_fw: "detectando firmware...",
      not_ps4: "No es una PS4",
      supported: "Compatible", not_supported: "No compatible",
      cache_cached: "en cache -- listo sin conexion",
      cache_unavailable: "cache no disponible -- reconectate y recarga",
      cache_updated: "actualizacion descargada",
      cache_downloading: "guardando en cache...",
      cache_progress: "guardando {n}%",
      cache_checking: "comprobando cache...",
      cache_unsupported: "cache sin conexion no disponible",
      update_ready: "Actualizacion lista", cache_updated_title: "Cache actualizada",
      reload_page: "Recargar pagina",
      unsupported_fw: "Firmware no compatible",
      unsupported_title: "No compatible ({fw})",
      run_anyway: "Ejecutar de todos modos",
      ready: "Listo",
      choose_payload: "Elige payload (pulsa X)",
      goldhen: "GoldHEN", hen: "HEN",
      loading: "Cargando jailbreak...",
      restart_console: "Reinicia tu consola",
      jb_success: "Jailbreak exitoso",
      jb_failed: "Jailbreak fallido -- reinicia la consola e intentalo de nuevo",
      loader_error: "Archivos no disponibles. Reconecta el Wi-Fi y recarga index.html."
    }
  };

  function normalize(code) {
    if (!code) return null;
    code = String(code).toLowerCase().replace("_", "-");
    if (LANGS[code]) return code;
    var base = code.split("-")[0];
    if (base === "pt") return "pt-br";
    if (LANGS[base]) return base;
    return null;
  }

  function detect() {
    try {
      var q = (w.location.search || "").match(/[?&]lang=([a-z-]+)/i);
      if (q && normalize(q[1])) return normalize(q[1]);
    } catch (e1) {}
    try {
      var stored = w.localStorage && w.localStorage.getItem("lm_lang");
      if (stored && LANGS[stored]) return stored;
    } catch (e2) {}
    try {
      var nav = navigator.language || navigator.userLanguage || "";
      if (normalize(nav)) return normalize(nav);
    } catch (e3) {}
    return "pt-br";
  }

  function t(key, vars) {
    var dict = LANGS[w.lmLang] || LANGS.en;
    var s = dict[key] != null ? dict[key] : (LANGS.en[key] != null ? LANGS.en[key] : key);
    if (vars) {
      for (var k in vars) {
        if (Object.prototype.hasOwnProperty.call(vars, k)) {
          s = s.replace("{" + k + "}", vars[k]);
        }
      }
    }
    return s;
  }

  function apply() {
    var dict = LANGS[w.lmLang] || LANGS.en;
    var els = document.querySelectorAll("[data-i18n]");
    var i;
    for (i = 0; i < els.length; i++) {
      var key = els[i].getAttribute("data-i18n");
      if (dict[key] != null) els[i].textContent = dict[key];
    }
    var titleEls = document.querySelectorAll("[data-i18n-title]");
    for (i = 0; i < titleEls.length; i++) {
      var tkey = titleEls[i].getAttribute("data-i18n-title");
      if (dict[tkey] != null) titleEls[i].title = dict[tkey];
    }
    try {
      document.documentElement.lang = w.lmLang;
      document.documentElement.dir = "ltr";
    } catch (e4) {}
    var sel = document.getElementById("lang-sel");
    if (sel) sel.value = w.lmLang;
  }

  function setLang(code) {
    if (!LANGS[code]) return;
    w.lmLang = code;
    try { w.localStorage && w.localStorage.setItem("lm_lang", code); } catch (e5) {}
    apply();
    try { if (typeof w.lmOnLangChange === "function") w.lmOnLangChange(); } catch (e6) {}
  }

  function fillSelect(sel) {
    if (!sel) return;
    sel.innerHTML = "";
    for (var code in LANGS) {
      if (!Object.prototype.hasOwnProperty.call(LANGS, code)) continue;
      var opt = document.createElement("option");
      opt.value = code;
      opt.textContent = LANGS[code].name;
      if (code === w.lmLang) opt.selected = true;
      sel.appendChild(opt);
    }
    sel.onchange = function () { setLang(sel.value); };
  }

  w.lmLangs = LANGS;
  w.lmLang = detect();
  w.lmT = t;
  w.lmApply = apply;
  w.lmSetLang = setLang;
  w.lmFillLangSelect = fillSelect;
})();
