/* Fills each page from the lists in the data folder. */
{
  const $ = id => document.getElementById(id);
  const LINKS = { website: ["globe", "Website"], scholar: ["graduation-cap", "Google Scholar"], researchgate: ["researchgate", "ResearchGate"], orcid: ["orcid", "ORCID"], linkedin: ["linkedin-in", "LinkedIn"], github: ["github", "GitHub"] };
  const links = (m, text) => Object.entries(LINKS).filter(([k]) => m.links?.[k]).map(([k, [ic, label]]) =>
    `<a href="${esc(m.links[k])}" ${ext}${text ? "" : ` aria-label="${label}: ${esc(m.name)}" title="${label}"`}>${icon(ic)}${text ? label : ""}</a>`).join("");
  const letter = n => n.replace(/^(Md\.?|Mosa\.)\s+/, "")[0];
  const face = m => m.photo ? `<img class="face" src="images/members/${esc(m.photo)}" alt="" width="88" height="88" loading="lazy">` : `<span class="face" aria-hidden="true">${esc(letter(m.name))}</span>`;
  const list = a => `<ul class="about">${a.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
  const authors = s => esc(s).replace(/\*(.+?)\*/g, "<b>$1</b>");
  const plain = p => `${p.authors.replace(/\*/g, "")} (${p.year}). ${p.title}. ${p.venue}.${p.link ? " " + p.link : ""}`;
  const GROUPS = [["current", "Current lab members", "Active researchers in the lab", "Lab member"], ["technical", "Technical collaborators", "People who build and support the lab's tools", "Technical collaborator"], ["alumni", "Alumni", "Former lab members and graduates", "Alumni"], ["collaborators", "Collaborators", "External research partners", "Collaborator"]];
  /* Session blocks: read from the last degree in members.js, e.g. "BSc (session 2021-22)". MSc comes first, then BSc, seniors before juniors. */
  const session = m => { const d = m.degree.split(",").pop().trim().match(/^(\w+).*session (\d{4}-\d{2})/); return d ? { level: d[1], year: d[2] } : { level: "", year: "" }; };
  const rank = m => { const s = session(m), i = ["PhD", "MSc", "BSc"].indexOf(s.level); return (i < 0 ? 9 : i) + s.year; };
  MEMBERS.current.sort((a, b) => rank(a).localeCompare(rank(b)));
  /* Alumni: oldest session first, whatever the degree. */
  MEMBERS.alumni.sort((a, b) => (session(a).year || "9").localeCompare(session(b).year || "9"));
  const isType = (p, t) => !t || p.type === t || (t === "conference" && !!p.conference);
  const tag = t => `<span class="tag ${t}">${PUB_TYPES.find(x => x[0] === t)?.[3] || "Paper"}</span>`;
  const pub = (p, i, copy) => `<article class="pub"><div><h3>${p.link ? `<a href="${esc(p.link)}" ${ext}>${esc(p.title)}</a>` : esc(p.title)}</h3><p>${authors(p.authors)}</p><p class="venue">${p.conference ? "Journal: " : ""}${esc(p.venue)}</p>${p.conference ? `<p class="venue">First presented at: ${esc(p.conference)}</p>` : ""}</div>
    <div class="side"><span class="tags">${p.conference ? tag("conference") : ""}${tag(p.type)}</span>${copy ? `<button type="button" data-copy="${i}">${icon("copy")}<span>Copy citation</span></button>` : ""}</div></article>`;
  const empty = (t, s) => `<div class="empty"><img src="images/logo.png?v=20261228v" width="96" height="96" alt=""><h2>${t}</h2><p>${s}</p></div>`;
  const all = GROUPS.flatMap(([k, , , label]) => MEMBERS[k].map(m => ({ ...m, group: k, label })));
  const piAt = all.push({ ...MEMBERS.pi[0], group: "pi", label: "Principal Investigator" }) - 1;
  const reach = m => (m.email ? `<a class="btn" href="mailto:${esc(m.email)}">${icon("envelope")}${esc(m.email)}</a>` : "") + (m.phone ? `<a href="tel:${esc(m.phone)}">${icon("phone")}${esc(m.phone)}</a>` : "");

  const slug = (t, kind = "topic") => kind + "-" + t.toLowerCase().replace(/[^a-z]+/g, "-");
  const papersOn = title => PUBLICATIONS.filter(p => (p.areas || []).includes(title));
  const person = n => "person-" + n.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "");
  const inArea = x => all.filter(m => (m.topics || []).some(t => x.topics.includes(t))).length;

  /* Home */
  if ($("explore")) $("explore").innerHTML = EXPLORE.map(x => { const n = inArea(x), k = papersOn(x.title).length;
    return `<article>${icon(x.icon)}<h3>${esc(x.title)}</h3><p>${esc(x.text)}</p><div class="more-on">${k ? `<a href="publications.html#${slug(x.title, "area")}">${k} published ${k === 1 ? "paper" : "papers"} ${icon("arrow-right")}</a>` : ""}${n ? `<a href="members.html#${slug(x.title)}">${n} ${n === 1 ? "person" : "people"} in this area ${icon("arrow-right")}</a>` : `<span>Open topic for students</span>`}</div></article>`; }).join("");
  if ($("people")) {
    const now = MEMBERS.current;
    $("people").innerHTML = now.map(m => `<a href="members.html#${person(m.name)}" data-name="${esc(m.name)}">${face(m)}<span>${esc(m.name)}<small class="batch">${esc(session(m).level)} ${esc(session(m).year)}</small></span><div class="tip"><strong>${esc(m.name)}</strong>${m.role ? `<em>${esc(m.role)}</em>` : ""}<p>${esc(m.degree)}</p>${list(m.about)}<small>Click to open full profile</small></div></a>`).join("");
    /* Keeps the info card inside the screen for people near the edges. */
    const fit = e => { const a = e.target.closest("#people a"); if (!a) return; const t = a.querySelector(".tip"), r = a.getBoundingClientRect(), mid = r.left + r.width / 2, half = 135;
      t.style.setProperty("--dx", Math.max(half + 10 - mid, Math.min(0, document.documentElement.clientWidth - half - 10 - mid)) + "px"); };
    $("people").addEventListener("pointerover", fit); $("people").addEventListener("focusin", fit);
    $("count").textContent = `${now.length} current members, ${MEMBERS.alumni.length} alumni and ${MEMBERS.collaborators.length} collaborators`;
    $("recent").innerHTML = PUBLICATIONS.slice(0, 4).map((p, i) => pub(p, i)).join("");
  }

  /* Lab */
  if ($("groups")) {
    const pi = MEMBERS.pi[0];
    $("pi-card").innerHTML = `<img src="images/members/${esc(pi.photo)}" alt="${esc(pi.name)}" width="440" height="440"><div><h2><button type="button">${esc(pi.name)}</button></h2><p class="role">${esc(pi.role)}, ${esc(pi.degree)}</p><p>Department of CSE, University of Barishal</p>${pi.about.map(t => `<p class="bio">${esc(t)}</p>`).join("")}<div class="btns">${reach(pi)}${links(pi, true)}</div></div>`;
    /* The session heading already gives a current student's latest degree, so the card shows only earlier ones. */
    const shown = m => m.group === "current" && session(m).year ? m.degree.split(", ").slice(0, -1).join(", ") : m.degree;
    const card = (m, i) => `<article class="card" data-i="${i}">${face(m)}<div><h3><button type="button" data-open="${i}">${esc(m.name)}</button></h3>${m.role ? `<p class="role">${esc(m.role)}</p>` : ""}${shown(m) ? `<p>${esc(shown(m))}</p>` : ""}</div>${list(m.about)}<div class="icons">${links(m)}</div></article>`;
    const cards = list => `<div class="cards">${list.map(m => card(m, all.indexOf(m))).join("")}</div>`;
    const blocks = k => { const people = all.filter(m => m.group === k); if (k !== "current") return cards(people);
      return [...new Set(people.map(rank))].map(x => { const them = people.filter(m => rank(m) === x), s = session(them[0]);
        return `<div class="block"><h3 class="session"><b>${esc(s.level || "Other")}</b>${s.year ? ` Session ${esc(s.year)}` : ""}<span></span></h3>${cards(them)}</div>`; }).join(""); };
    $("groups").innerHTML = GROUPS.filter(([k]) => MEMBERS[k].length).map(([k, title, sub]) => `<section id="${k}"><div class="head"><div><h2>${title}</h2><p>${sub}</p></div><span class="n">${MEMBERS[k].length} ${MEMBERS[k].length === 1 ? "person" : "people"}</span></div>${blocks(k)}</section>`).join("");

    const topics = [...new Set(all.flatMap(m => m.topics || []))];
    let topic = [];
    $("topics").innerHTML = ["", ...topics].map(t => `<button type="button" data-t="${esc(t)}" aria-pressed="${!t}">${esc(t || "Everyone")}</button>`).join("");
    const show = () => {
      const q = $("find").value.trim().toLowerCase(); let total = 0;
      document.querySelectorAll("#groups section").forEach(s => { let n = 0;
        s.querySelectorAll(".card").forEach(c => { const m = all[c.dataset.i]; const ok = (!topic.length || (m.topics || []).some(t => topic.includes(t))) && [m.name, m.role, m.degree, ...m.about, ...(m.interests || [])].join(" ").toLowerCase().includes(q); c.hidden = !ok; n += ok; });
        s.querySelectorAll(".block").forEach(b => { const k = [...b.querySelectorAll(".card")].filter(c => !c.hidden).length; b.hidden = !k; b.querySelector(".session span").textContent = `${k} ${k === 1 ? "student" : "students"}`; });
        s.hidden = !n; total += n; s.querySelector(".n").textContent = `${n} ${n === 1 ? "person" : "people"}`; });
      $("none").hidden = total > 0;
    };
    show();
    $("find").addEventListener("input", show);
    $("topics").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; pick(b.dataset.t ? [b.dataset.t] : []); });
    const pick = list => { topic = list; $("topics").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", list.length ? list.includes(x.dataset.t) : !x.dataset.t)); show(); };
    /* A link such as members.html#topic-deepfake-detection opens the page with that area selected. */
    const area = () => { const x = EXPLORE.find(e => "#" + slug(e.title) === location.hash); if (x) { $("find").value = ""; pick(x.topics); $("find").closest("section").scrollIntoView(); } };
    addEventListener("hashchange", () => setTimeout(arrive));

    const box = $("member"); let at = 0;
    const visible = () => [piAt, ...[...document.querySelectorAll("#groups .card")].filter(c => !c.closest("[hidden]")).map(c => +c.dataset.i)];
    const open = i => { at = i; const m = all[i];
      $("member-body").innerHTML = `<div class="who">${face(m)}<div><h2 id="member-name">${esc(m.name)}</h2>${m.role ? `<p class="role">${esc(m.role)}</p>` : ""}<p>${esc(m.degree)}</p><p>Department of CSE, University of Barishal</p><span class="tag">${m.label}</span>${["pi", "current"].includes(m.group) ? ` <span class="tag live">Active</span>` : ""}</div></div>${m.email || m.phone ? `<div class="btns reach">${reach(m)}</div>` : ""}<h3>${{ pi: "About", alumni: "Project" }[m.group] || "Research and work"}</h3>${m.group === "pi" ? m.about.map(t => `<p class="bio">${esc(t)}</p>`).join("") : list(m.about)}${m.interests ? `<h3>Research interests</h3>${list(m.interests)}` : ""}${m.achievements ? `<h3>Achievements</h3>${list(m.achievements)}` : ""}${m.papers ? `<h3>Papers</h3><ul class="about papers">${m.papers.map(x => `<li><a href="${esc(x.link)}" ${ext}>${esc(x.title)}</a><small>${esc(x.author)}, ${esc(x.venue)}</small></li>`).join("")}</ul>` : ""}${m.links ? `<h3>Profiles</h3><div class="btns">${links(m, true)}</div>` : ""}`;
      if (!box.open) box.showModal(); };
    const step = d => { const v = visible(); open(v[(v.indexOf(at) + d + v.length) % v.length]); };
    $("groups").addEventListener("click", e => { if (e.target.closest("a")) return; const c = e.target.closest(".card"); if (c) open(+c.dataset.i); });
    $("pi-card").addEventListener("click", e => { if (!e.target.closest("a")) open(piAt); });
    box.addEventListener("click", e => { if (e.target === box || e.target.closest("[data-close]")) box.close(); else if (e.target.closest("[data-prev]")) step(-1); else if (e.target.closest("[data-next]")) step(1); });
    box.addEventListener("keydown", e => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    /* A link such as members.html#person-md-ahad goes to that person's card and opens their box. */
    const arrive = () => { area();
      const i = all.findIndex(m => "#" + person(m.name) === location.hash); if (i < 0) return;
      $("find").value = ""; pick([]);
      const c = document.querySelector(`#groups .card[data-i="${i}"]`);
      if (c) { c.scrollIntoView({ block: "center", behavior: "instant" }); c.classList.add("found"); c.querySelector("button").focus({ preventScroll: true });
        box.addEventListener("close", () => setTimeout(() => c.classList.remove("found"), 2500), { once: true }); }
      open(i); };
    arrive();
  }

  /* Publications */
  if ($("pubs")) {
    let type = PUB_TYPES.find(t => !t[0]), area = null;
    $("ptypes").innerHTML = [type, ...PUB_TYPES.filter(t => t !== type && (LAB.showEmptyPages || PUBLICATIONS.some(p => isType(p, t[0]))))].map(t => `<a href="#${t[1]}">${t[0] ? t[2] : "All"} (${PUBLICATIONS.filter(p => isType(p, t[0])).length})</a>`).join("");
    const show = () => {
      const q = $("pfind").value.trim().toLowerCase();
      const hit = PUBLICATIONS.map((p, i) => [p, i]).filter(([p]) => isType(p, type[0]) && (!area || (p.areas || []).includes(area.title)) && (plain(p) + " " + (p.conference || "")).toLowerCase().includes(q));
      $("ptypes").querySelectorAll("a").forEach(a => !area && a.hash === "#" + type[1] ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
      $("pubs").innerHTML = (area ? `<p class="area">Papers on <strong>${esc(area.title)}</strong> <a href="#all">Show all papers</a></p>` : "") + ([...new Set(hit.map(([p]) => p.year))].map(y => `<section class="year"><h2>${y}</h2><div>${hit.filter(([p]) => p.year === y).map(([p, i]) => pub(p, i, true)).join("")}</div></section>`).join("") || `<p class="none">${q ? "Nothing matches that search." : "Nothing listed here yet."}</p>`);
    };
    const route = () => { const h = location.hash.slice(1); area = EXPLORE.find(x => slug(x.title, "area") === h) || null; type = PUB_TYPES.find(t => t[1] === h) || PUB_TYPES.find(t => !t[0]); show(); };
    $("pfind").addEventListener("input", show);
    addEventListener("hashchange", route);
    $("pubs").addEventListener("click", async e => { const b = e.target.closest("[data-copy]"); if (!b) return; const s = b.querySelector("span");
      try { await navigator.clipboard.writeText(plain(PUBLICATIONS[b.dataset.copy])); s.textContent = "Copied"; } catch { s.textContent = "Couldn't copy"; }
      setTimeout(() => { s.textContent = "Copy citation"; }, 1800); });
    route();
  }

  /* News, resources, teaching, album */
  if ($("news")) $("news").innerHTML = NEWS.map(n => `<article class="pub"><div><h3>${n.link ? `<a href="${esc(n.link)}" ${ext}>${esc(n.title)}</a>` : esc(n.title)}</h3><p>${esc(n.text)}</p></div><div class="side"><time>${esc(n.date)}</time></div></article>`).join("") || empty("No news yet", "Lab updates and announcements will appear here.");
  if ($("resources")) $("resources").innerHTML = RESOURCES.map(r => `<article class="pub"><div><h3><a href="${esc(r.link)}" ${ext}>${esc(r.title)}</a></h3><p>${esc(r.text)}</p></div>${r.label ? `<div class="side"><span class="tag">${esc(r.label)}</span></div>` : ""}</article>`).join("") || empty("No resources yet", "Datasets and tools from the lab will appear here.");

  /* Teaching */
  if ($("teaching")) {
    const ready = TEACHING.filter(c => c.link), other = TEACHING.filter(c => !c.link);
    $("courses").innerHTML = ready.map(c => `<article><span>${esc(c.code)}</span><h3><a href="${esc(c.link)}" ${ext}>${esc(c.name)}</a></h3><p>${esc(c.text)}</p><p class="has">${esc(c.has)}</p><div class="open" aria-hidden="true">Open course materials ${icon("arrow-right")}</div></article>`).join("");
    $("other-courses").hidden = !other.length;
    $("teaching").innerHTML = other.map(c => `<li><span>${esc(c.code)}</span><strong>${esc(c.name)}</strong>${c.level ? `<em>${esc(c.level)}</em>` : ""}</li>`).join("");
  }
  if ($("album")) $("album").innerHTML = ALBUM.length ? `<div class="photos">${ALBUM.map(a => `<figure><img src="${esc(a.photo)}" alt="${esc(a.caption)}" loading="lazy"><figcaption>${esc(a.caption)}</figcaption></figure>`).join("")}</div>` : empty("No photos yet", "Pictures from lab meetings and events will appear here.");
}
