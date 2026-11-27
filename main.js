(() => {
  "use strict";

  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = () => matchMedia("(max-width: 760px)").matches;

  const termBody = $("#term-body");
  const out = $("#term-out");
  const form = $("#term-form");
  const input = $("#term-in");
  const promptEl = $("#prompt");
  const nav = $("#nav");
  const scanOut = $("#scan-out");

  const state = {
    lang: initialLang(),
    cwd: null,        // current folder object, or null for ~
    hist: [],
    hIdx: -1,
    booting: true,
    skip: false,
  };

  function initialLang() {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "es") return saved;
    } catch (e) { /* storage unavailable */ }
    return (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
  }

  const ui = () => S.ui[state.lang];
  const nm = (o) => o.name[state.lang];

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // ---------- paths ----------

  const findDir = (k) => {
    k = k.toLowerCase().replace(/\/+$/, "");
    return S.dirs.find((d) => d.id === k || d.name.en === k || d.name.es === k) || null;
  };
  const findFile = (list, k) => {
    k = k.toLowerCase();
    return list.find((f) => f.name.en === k || f.name.es === k) || null;
  };

  // Returns {root:true} | {dir} | {dir, file} | {dir:null, file} (file in ~) | null
  function resolve(tok) {
    if (tok == null || tok === "") return state.cwd ? { dir: state.cwd } : { root: true };
    let t = tok.trim();
    let abs = false;
    if (t.startsWith("~")) { abs = true; t = t.slice(1); }
    if (t.startsWith("/")) abs = true;
    const parts = t.split("/").filter((p) => p && p !== ".");
    let dir = abs ? null : state.cwd;
    let file = null;
    for (const p of parts) {
      if (file) return null;
      if (p === "..") { dir = null; continue; }
      if (!dir) {
        const d = findDir(p);
        if (d) { dir = d; continue; }
        const f = findFile(S.rootFiles, p);
        if (f) { file = f; continue; }
        return null;
      }
      const f = findFile(dir.files, p);
      if (f) { file = f; continue; }
      return null;
    }
    if (file) return { dir, file };
    return dir ? { dir } : { root: true };
  }

  function pathOf(r) {
    if (!r || r.root) return "~";
    let s = "~";
    if (r.dir) s += "/" + nm(r.dir);
    if (r.file) s += "/" + nm(r.file);
    return s;
  }

  const cwdPath = () => pathOf(state.cwd ? { dir: state.cwd } : { root: true });

  // ---------- terminal output ----------

  const scrollEnd = () => { termBody.scrollTop = termBody.scrollHeight; };

  function line(content, cls) {
    const n = el("div", "line" + (cls ? " " + cls : ""));
    if (content instanceof Node) n.append(content);
    else n.textContent = content ?? "";
    out.append(n);
    scrollEnd();
    return n;
  }

  function promptNodes() {
    const f = document.createDocumentFragment();
    f.append(el("span", "p-user", `${ui().user}@alejandro`), ":", el("span", "p-path", cwdPath()), "$ ");
    return f;
  }

  function echo(cmd) {
    const n = line("");
    n.append(promptNodes(), cmd);
  }

  function refreshPrompt() {
    promptEl.replaceChildren(promptNodes());
    $("#term-title").textContent = `zsh: ${ui().user}@alejandro ${cwdPath()}`;
    $("#status-path").textContent = cwdPath();
    nav.querySelectorAll("button[data-dir]").forEach((b) => {
      b.setAttribute("aria-current", String(!!state.cwd && b.dataset.dir === state.cwd.id));
    });
  }

  function lsButton(text, cls, cmd) {
    const b = el("button", "ls-item " + cls, text);
    b.type = "button";
    b.addEventListener("click", () => run(cmd));
    return b;
  }

  function lsRoot() {
    const g = el("div", "ls-grid");
    for (const d of S.dirs) g.append(lsButton(nm(d) + "/", "ls-dir", `open ~/${nm(d)}`));
    for (const f of S.rootFiles) g.append(lsButton(nm(f), "ls-file", `open ~/${nm(f)}`));
    line(g);
  }

  function lsDir(d) {
    const g = el("div", "ls-grid");
    for (const f of d.files) g.append(lsButton(nm(f), "ls-file", `cat ~/${nm(d)}/${nm(f)}`));
    line(g);
  }

  // A folder (or one file of it) rendered as rich output inside the terminal.
  function showSection(dir, onlyFile) {
    const box = el("section", "out-doc");
    box.append(el("h3", "out-doc__title", dir.title[state.lang]));
    for (const f of onlyFile ? [onlyFile] : dir.files) {
      const a = el("article", "out-doc__file");
      a.append(el("p", "fname", nm(f)));
      a.insertAdjacentHTML("beforeend", f.body[state.lang]);
      box.append(a);
    }
    const n = line(box);
    // Long sections: keep their start in view instead of jumping to the bottom.
    termBody.scrollTop = Math.max(0, n.offsetTop - 60);
  }

  function download(f) {
    const a = document.createElement("a");
    a.href = f.href;
    a.download = f.download || "";
    document.body.append(a);
    a.click();
    a.remove();
  }

  // ---------- commands ----------

  const C = {
    help() {
      for (const [c, d] of ui().help) {
        const r = el("div", "help-row");
        r.append(el("span", "cmd", c), el("span", "desc", d));
        line(r);
      }
    },
    ls(args) {
      const a = args.find((x) => !x.startsWith("-"));
      const r = resolve(a);
      if (!r) return line(ui().noSuch(a), "err");
      if (r.file) return line(nm(r.file));
      if (r.root) lsRoot(); else lsDir(r.dir);
    },
    cd(args) {
      const a = args[0] ?? "~";
      const r = resolve(a);
      if (!r) return line(ui().noSuch(a), "err");
      if (r.file) return line(ui().notDir(a), "err");
      state.cwd = r.root ? null : r.dir;
    },
    pwd() {
      line(`/home/${ui().user}` + (state.cwd ? "/" + nm(state.cwd) : ""));
    },
    cat(args) {
      const a = args[0];
      if (!a) return line(ui().catUsage, "err");
      if (a === "*" && state.cwd) return showSection(state.cwd);
      const r = resolve(a);
      if (!r) return line(ui().noSuch(a), "err");
      if (!r.file) return line(ui().isDir(a), "err");
      if (r.file.href) return line(ui().binary(a), "err");
      showSection(r.dir, r.file);
    },
    open(args) {
      const a = args[0];
      const r = resolve(a);
      if (!r) return line(ui().noSuch(a), "err");
      if (r.root) { line(ui().pickFolder); return lsRoot(); }
      if (r.file && r.file.href) { download(r.file); return line(ui().downloading(nm(r.file)), "ok"); }
      state.cwd = r.dir;
      showSection(r.dir, r.file);
    },
    nmap() {
      const h = HOSTS[Math.floor(Math.random() * HOSTS.length)];
      line("Starting Nmap 7.95 ( https://nmap.org )", "dim");
      line(`Nmap scan report for ${h.name} (${h.ip})`);
      line(portHead());
      for (const p of h.ports) line(portRow(p));
    },
    whoami() { ui().whoami.forEach((l) => line(l)); },
    lang(args) {
      const l = (args[0] || "").toLowerCase();
      if (!l) return line(ui().langNow);
      if (l !== "en" && l !== "es") return line(ui().langBad, "err");
      setLang(l);
      line(ui().langSet, "ok");
    },
    clear() { out.replaceChildren(); },
    sudo() { line(ui().sudo, "err"); },
    exit() { line(ui().exit); }
  };
  C.dir = C.ls;
  C.type = C.cat;
  C.su = C.sudo;

  function run(raw) {
    const cmd = raw.trim();
    echo(cmd);
    state.hIdx = -1;
    if (cmd) {
      if (state.hist[state.hist.length - 1] !== cmd) state.hist.push(cmd);
      const [name, ...args] = cmd.split(/\s+/);
      const key = name.toLowerCase();
      if (Object.prototype.hasOwnProperty.call(C, key)) {
        C[key](args);
      } else {
        // Typing a folder or file name on its own opens it.
        const r = resolve(name);
        if (r && (r.dir || r.file)) C.open([name]);
        else line(ui().notFound(name), "err");
      }
    }
    refreshPrompt();
    syncHash();
  }

  // ---------- URL hash: each folder has a shareable link (#about, #contact...) ----------

  const hashDir = () => (location.hash ? findDir(decodeURIComponent(location.hash.slice(1))) : null);

  function syncHash() {
    const want = state.cwd ? "#" + state.cwd.id : "";
    if (location.hash === want) return;
    const url = location.pathname + location.search + want;
    // During the intro, replace instead of push so Back leaves the site as expected.
    if (state.booting) history.replaceState(null, "", url);
    else history.pushState(null, "", url);
  }

  addEventListener("popstate", () => {
    if (state.booting) return;
    const d = hashDir();
    if (d) { if (d !== state.cwd) run(`open ~/${nm(d)}`); }
    else if (state.cwd) { run("cd ~"); run("ls"); }
  });

  // ---------- input: submit, history, completion ----------

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (state.booting) return;
    const v = input.value;
    input.value = "";
    run(v);
  });

  function commonPrefix(list) {
    let p = list[0];
    for (const s of list) while (!s.startsWith(p)) p = p.slice(0, -1);
    return p;
  }

  function complete() {
    const v = input.value;
    const m = v.match(/^(.*?)(\S*)$/);
    const before = m[1], last = m[2];
    let cands;
    if (before.trim() === "") {
      cands = Object.keys(C).concat(S.dirs.map((d) => nm(d) + "/"));
    } else if (last.includes("/")) {
      const head = last.slice(0, last.lastIndexOf("/"));
      const r = resolve(head || "~");
      if (r && r.root) cands = S.dirs.map((d) => `${head}/${nm(d)}/`).concat(S.rootFiles.map((f) => `${head}/${nm(f)}`));
      else if (r && r.dir && !r.file) cands = r.dir.files.map((f) => `${head}/${nm(f)}`);
      else cands = [];
    } else {
      cands = state.cwd
        ? state.cwd.files.map(nm)
        : S.dirs.map((d) => nm(d) + "/").concat(S.rootFiles.map(nm));
    }
    const hits = cands.filter((c) => c.startsWith(last));
    if (hits.length === 1) {
      input.value = before + hits[0] + (hits[0].endsWith("/") ? "" : " ");
    } else if (hits.length > 1) {
      const pre = commonPrefix(hits);
      if (pre.length > last.length) input.value = before + pre;
      else { echo(v); line(hits.join("   "), "dim"); }
    }
  }

  input.addEventListener("keydown", (e) => {
    if (state.booting) return;
    if (e.key === "Tab" && input.value.trim() !== "" && !e.shiftKey) {
      // Only complete when something is typed, so Tab still moves focus otherwise.
      e.preventDefault();
      complete();
    } else if (e.key === "ArrowUp") {
      if (!state.hist.length) return;
      e.preventDefault();
      state.hIdx = state.hIdx < 0 ? state.hist.length - 1 : Math.max(0, state.hIdx - 1);
      input.value = state.hist[state.hIdx];
    } else if (e.key === "ArrowDown") {
      if (state.hIdx < 0) return;
      e.preventDefault();
      state.hIdx++;
      if (state.hIdx >= state.hist.length) { state.hIdx = -1; input.value = ""; }
      else input.value = state.hist[state.hIdx];
    } else if (e.key.toLowerCase() === "l" && e.ctrlKey) {
      e.preventDefault();
      C.clear();
    }
  });

  $("#skip").addEventListener("click", (e) => {
    e.preventDefault();
    input.focus();
  });

  termBody.addEventListener("click", (e) => {
    if (e.target.closest("button, a")) return;
    if (String(getSelection())) return;
    input.focus({ preventScroll: true });
  });

  // ---------- side list ----------

  function buildNav() {
    nav.replaceChildren();
    for (const d of S.dirs) {
      const b = el("button", null, nm(d) + "/");
      b.type = "button";
      b.dataset.dir = d.id;
      b.addEventListener("click", () => { if (!state.booting) run(`open ~/${nm(d)}`); });
      nav.append(b);
    }
    $("#nav-title").textContent = "~/";
    nav.setAttribute("aria-label", ui().folders);
  }

  // ---------- live scan: decorative sweep of a fake lab network ----------

  const HOSTS = [
    { name: "dc01.corp.local", ip: "10.10.11.10", ports: [
      ["53/tcp", "domain", "Simple DNS Plus"],
      ["88/tcp", "kerberos", "MS Kerberos"],
      ["389/tcp", "ldap", "Windows AD LDAP"],
      ["445/tcp", "smb", "Windows 2019"],
      ["5985/tcp", "winrm", "MS HTTPAPI 2.0"]
    ] },
    { name: "web01.corp.local", ip: "10.10.11.23", ports: [
      ["22/tcp", "ssh", "OpenSSH 8.9p1"],
      ["80/tcp", "http", "nginx 1.18.0"],
      ["3306/tcp", "mysql", "MySQL 8.0.36"]
    ] },
    { name: "files01.corp.local", ip: "10.10.11.31", ports: [
      ["21/tcp", "ftp", "vsftpd 3.0.5"],
      ["139/tcp", "netbios", "Samba smbd 4"],
      ["445/tcp", "smb", "Samba smbd 4"]
    ] },
    { name: "sensor-gw.iot.local", ip: "10.10.11.47", ports: [
      ["1883/tcp", "mqtt", "Mosquitto 2.0"],
      ["8086/tcp", "http", "InfluxDB 2.7"],
      ["8080/tcp", "http", "Jetty 9.4"]
    ] },
    { name: "dev01.corp.local", ip: "10.10.11.58", ports: [
      ["22/tcp", "ssh", "OpenSSH 9.2p1"],
      ["3000/tcp", "http", "Gitea 1.21"],
      ["5432/tcp", "postgres", "PostgreSQL 15"]
    ] }
  ];

  function portRow([port, svc, ver]) {
    const r = el("div", "port");
    r.append(
      el("span", "port__num", port),
      el("span", "port__state", "open"),
      el("span", "port__svc", svc),
      el("span", "port__ver", ver)
    );
    return r;
  }

  function portHead() {
    const h = el("div", "port port-head");
    h.append(el("span", null, "PORT"), el("span", null, "STATE"), el("span", null, "SERVICE"), el("span", null, "VERSION"));
    return h;
  }

  const scanBody = $(".scan__body");

  // Append to the scan panel and keep the newest line in view.
  function scanAdd(n) {
    scanOut.append(n);
    scanBody.scrollTop = scanBody.scrollHeight;
    return n;
  }

  const scanLine = (text, cls) => scanAdd(el("div", "line" + (cls ? " " + cls : ""), text));

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // Plays once on load: nmap finds a web server, gobuster finds an exposed .git folder,
  // and git-dumper downloads it.
  // With reduced motion everything appears at once.
  const GOBUSTER = [
    ["/.git/HEAD", "200", ""],
    ["/admin", "302", "--> /login"],
    ["/backup", "403", ""],
    ["/login", "200", ""],
    ["/uploads", "301", "--> /uploads/"]
  ];

  async function runScan() {
    const h = HOSTS.find((x) => x.name.startsWith("web01"));
    const pause = (ms) => (reduce ? Promise.resolve() : sleep(ms));
    const progress = async (render) => {
      if (reduce) return;
      const bar = scanLine("", "scan__bar");
      for (let s = 1; s <= 10; s++) {
        bar.textContent = render(s);
        await sleep(160 + Math.random() * 200);
      }
      bar.remove();
    };
    scanOut.replaceChildren();

    scanLine(`$ nmap -sV ${h.ip}`, "scan__cmd");
    scanLine("Starting Nmap 7.95", "dim");
    scanLine(`Nmap scan report for ${h.name} (${h.ip})`);
    scanLine("Host is up (0.042s latency).", "ok");
    await progress((s) => `[${"#".repeat(s)}${".".repeat(10 - s)}] ${s * 10}%`);
    scanAdd(portHead());
    for (const p of h.ports) scanAdd(portRow(p));
    scanLine("Nmap done: 1 IP address (1 host up) scanned in 7.84 seconds", "dim");

    await pause(1200);
    scanLine("", null);
    scanLine(`$ gobuster dir -u http://${h.ip}`, "scan__cmd");
    await pause(500);
    scanLine("Gobuster v3.6", "dim");
    await progress((s) => `Progress: ${Math.round(4614 * s / 10)} / 4614 (${s * 10}%)`);
    for (const [path, code, extra] of GOBUSTER) {
      const r = el("div", "gb");
      r.append(el("span", "gb__path", path), el("span", "gb__code gb__code--" + code[0], code), el("span", "gb__extra", extra));
      scanAdd(r);
      await pause(250);
    }
    scanLine("Finished", "dim");

    await pause(1200);
    scanLine("", null);
    scanLine(`$ git-dumper http://${h.ip}/.git`, "scan__cmd");
    await pause(500);
    for (const f of ["HEAD", "config", "index", "logs/HEAD", "packed-refs"]) {
      scanLine(`[-] Fetching .git/${f} [200]`, "dim");
      await pause(220 + Math.random() * 200);
    }
    scanLine("[-] Running git checkout .", "dim");
    await pause(600);
    scanLine("Updated 42 paths from the index", "ok");
  }

  // ---------- copy email ----------

  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    const status = b.parentElement.querySelector(".copy-status");
    try {
      await navigator.clipboard.writeText(S.email);
      status.textContent = ui().copied;
    } catch (err) {
      const target = b.closest("[data-copy-scope], dd").querySelector(".email");
      const range = document.createRange();
      range.selectNodeContents(target);
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      status.textContent = ui().copyFail;
    }
    clearTimeout(b._t);
    b._t = setTimeout(() => { status.textContent = ""; }, 3000);
  });

  // ---------- language and clock ----------

  const langBtns = document.querySelectorAll(".lang button");

  function setLang(l) {
    state.lang = l;
    try { localStorage.setItem("lang", l); } catch (e) { /* storage unavailable */ }
    document.documentElement.lang = l;
    langBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    $(".lang").setAttribute("aria-label", ui().language);
    input.setAttribute("aria-label", ui().terminal);
    $("#scan-title").textContent = ui().scan;
    $("#link-writeups").textContent = ui().writeups + " ↗";
    $("#skip").textContent = ui().skip;
    renderSide();
    buildNav();
    refreshPrompt();
    tick();
  }

  // Right panel: quick actions and the status block.
  function renderSide() {
    $("#quick-title").textContent = ui().quick;
    $("#quick-email").textContent = S.email;
    $("#quick-copy").textContent = ui().copyEmail;
    $("#quick-cv").textContent = ui().cv;
    $("#now-title").textContent = ui().nowTitle;
    const list = $("#now-list");
    list.replaceChildren();
    for (const [k, v] of ui().now) {
      const row = el("div");
      const dd = el("dd");
      if (typeof v === "string") dd.textContent = v;
      else {
        const a = el("a", null, v.text);
        a.href = v.href;
        a.target = "_blank";
        a.rel = "noopener";
        dd.append(a);
      }
      row.append(el("dt", null, k), dd);
      list.append(row);
    }
  }

  langBtns.forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.lang === state.lang) return;
    setLang(b.dataset.lang);
    if (!state.booting) line(ui().langSet, "ok");
  }));

  const clock = $("#clock");
  function tick() {
    clock.textContent = "Cartagena " + new Intl.DateTimeFormat(state.lang, {
      hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Europe/Madrid"
    }).format(new Date());
  }
  setInterval(tick, 15000);

  // ---------- boot screen and intro ----------

  const wait = (ms) => new Promise((r) => setTimeout(r, state.skip ? 0 : ms));

  async function bootScreen() {
    let seen = false;
    try { seen = sessionStorage.getItem("booted") === "1"; } catch (e) { /* ignore */ }
    if (seen) return;

    const boot = $("#boot");
    const text = $("#boot-text");
    $("#boot-skip").textContent = ui().bootSkip;
    boot.hidden = false;

    const skip = () => { state.skip = true; };
    addEventListener("keydown", skip, { once: true });
    boot.addEventListener("pointerdown", skip, { once: true });

    const width = 34;
    // Each check prints its label first and its result a moment later, like a slow BIOS.
    for (const [label, value] of ui().boot) {
      const row = el("span");
      text.append(row);
      if (value) {
        row.append(label + " ");
        await wait(reduce ? 60 : 250 + Math.random() * 250);
        row.append("".padEnd(Math.max(1, width - label.length - 1), ".") + " ", el("span", "ok", value));
      } else {
        row.append(label);
      }
      row.append("\n");
      await wait(reduce ? 90 : 300 + Math.random() * 250);
    }
    await wait(reduce ? 400 : 1200);

    removeEventListener("keydown", skip);
    boot.hidden = true;
    try { sessionStorage.setItem("booted", "1"); } catch (e) { /* ignore */ }
  }

  function typeOut(cmd) {
    return new Promise((done) => {
      if (reduce || state.skip) { done(); return; }
      let i = 0;
      const next = () => {
        if (state.skip) { input.value = ""; done(); return; }
        input.value = cmd.slice(0, ++i);
        if (i < cmd.length) setTimeout(next, 60 + Math.random() * 50);
        else setTimeout(() => { input.value = ""; done(); }, 260);
      };
      setTimeout(next, 320);
    });
  }

  async function intro() {
    state.skip = false;
    const skip = () => { state.skip = true; };
    addEventListener("keydown", skip, { once: true });
    $(".term").addEventListener("pointerdown", skip, { once: true });

    // A link like /#contact opens that folder after the intro.
    const start = hashDir();
    for (const c of ["whoami", "ls"].concat(start ? [`open ~/${nm(start)}`] : [])) {
      await typeOut(c);
      run(c);
    }
    line(ui().hint, "dim");

    removeEventListener("keydown", skip);
    state.booting = false;
    input.readOnly = false;
    if (!small()) input.focus({ preventScroll: true });
  }

  // ---------- start ----------

  setLang(state.lang);

  (async () => {
    await bootScreen();
    runScan();
    await intro();
  })();
})();
