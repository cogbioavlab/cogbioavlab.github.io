/* Draws the top bar, menu and footer on every page. */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ext = 'target="_blank" rel="noopener noreferrer"';
{
  const page = document.body.dataset.page;
  const groups = [["pi", "Principal Investigator"], ["current", "Current Lab Members"], ["technical", "Technical Collaborators"], ["alumni", "Alumni"], ["collaborators", "Collaborators"]].filter(g => MEMBERS[g[0]].length);
  const cur = p => p === page ? ' aria-current="page"' : "";
  const item = (p, file, label) => `<li><a href="${file}"${cur(p)}>${label}</a></li>`;
  const maybe = (p, file, label, list) => LAB.showEmptyPages || list.length ? item(p, file, label) : "";
  const pubTypes = PUB_TYPES.filter(([t]) => LAB.showEmptyPages || !t || PUBLICATIONS.some(p => p.type === t));
  const drop = (id, label, links, p, file) => `<li class="drop"><button type="button"${file ? ` data-file="${file}"` : ""} aria-expanded="false" aria-controls="${id}"${p === page ? ' class="here"' : ""}>${label}${icon("chevron-down")}</button><ul id="${id}">${links}</ul></li>`;

  const left = item("home", "index.html", "Home") + maybe("news", "news.html", "News", NEWS)
    + drop("m-lab", "Lab", groups.map(g => `<li><a href="members.html#${g[0]}">${g[1]}</a></li>`).join(""), "members", "members.html")
    + drop("m-pub", "Publication", pubTypes.map(t => `<li><a href="publications.html#${t[1]}">${t[2]}</a></li>`).join(""), "publications", "publications.html");
  const right = item("teaching", "teaching.html", "Teaching") + maybe("resources", "resources.html", "Resources", RESOURCES) + maybe("album", "album.html", "Album", ALBUM)
    + drop("m-soc", "Social", LAB.social.map(s => `<li><a href="${esc(s.url)}" ${ext}>${icon(s.icon)}${esc(s.label)}</a></li>`).join(""), "")
    + `<li><a href="${esc(LAB.profile)}" ${ext}>Profile</a></li>`;

  document.body.insertAdjacentHTML("afterbegin", `<a class="skip" href="#main">Skip to content</a>
  <header class="top">
    <div class="bar"><div class="wrap"><span>Welcome to <i>C</i>og<b>B</b>ioAV Lab</span><a href="index.html#contact">${icon("envelope")}Contact us</a></div></div>
    <nav aria-label="Main"><div class="wrap">
      <button class="burger" type="button" aria-expanded="false" aria-controls="menu">${icon("bars")}<span>Menu</span></button>
      <div id="menu"><ul>${left}</ul><ul>${right}</ul></div>
    </div></nav>
    <a class="logo" href="index.html"><img src="images/logo.png?v=20261228v" width="144" height="144" alt="CogBioAV Lab home"><img class="mini" src="images/logo-small.png" width="144" height="144" alt=""></a>
  </header>`);

  /* When the page is scrolled past the top bar, the logo shrinks into the menu (see "Scrolled header" in site.css). */
  const top = document.querySelector(".top");
  const shrink = () => top.classList.toggle("scrolled", scrollY > 40);
  addEventListener("scroll", shrink, { passive: true }); shrink();

  const nav = document.querySelector(".top nav"), burger = nav.querySelector(".burger");
  const closeAll = keep => nav.querySelectorAll(".drop > button").forEach(b => { if (b !== keep) b.setAttribute("aria-expanded", "false"); });
  nav.addEventListener("click", e => {
    const b = e.target.closest("button");
    /* With a mouse, menus open on hover and a click on Lab or Publication opens the full page. */
    if (b?.dataset.file && e.detail && matchMedia("(hover:hover) and (min-width:1081px)").matches) { const a = document.createElement("a"); a.href = b.dataset.file; nav.append(a); a.click(); a.remove(); }
    else if (b) { const open = b.getAttribute("aria-expanded") !== "true"; if (b !== burger) closeAll(b); b.setAttribute("aria-expanded", open); }
    else if (e.target.closest("a")) { closeAll(); e.target.closest(".drop")?.classList.add("shut"); burger.setAttribute("aria-expanded", "false"); }
  });
  nav.querySelectorAll(".drop").forEach(d => d.addEventListener("mouseleave", () => d.classList.remove("shut")));
  document.addEventListener("click", e => { if (!nav.contains(e.target)) closeAll(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });

  document.addEventListener("DOMContentLoaded", () => document.body.insertAdjacentHTML("beforeend", `<footer><div class="wrap">
    <div><strong><i>C</i>og<b>B</b>ioAV Lab</strong><p>${esc(LAB.name)}</p></div>
    <p>Department of Computer Science and Engineering<br>University of Barishal, Bangladesh<br><a href="mailto:${esc(LAB.email)}">${esc(LAB.email)}</a></p>
    <p>© ${new Date().getFullYear()} CogBioAV Laboratory.<br>All rights reserved.</p></div></footer>`));
}
