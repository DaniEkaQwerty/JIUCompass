/* JIUCompass — logged-in app (prototype, no backend) */
(function () {
  "use strict";

  /* ---------- toast ---------- */
  var toastEl = document.getElementById("toast");
  var toastMsg = document.getElementById("toastMsg");
  var toastTimer;
  function toast(msg) {
    toastMsg.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2400);
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-toast]");
    if (t) toast(t.getAttribute("data-toast"));
  });

  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };
  var initials = function (n) {
    var p = n.trim().split(/\s+/);
    return (p.length === 1 ? p[0].slice(0, 2) : p[0][0] + p[p.length - 1][0]).toUpperCase();
  };
  var avatar = function (name, cls) {
    return '<span class="avatar ' + (cls || "avatar--sm") + ' avatar--v">' + esc(initials(name)) + "</span>";
  };
  var $ = function (id) { return document.getElementById(id); };

  /* ================= MOCK DATA ================= */
  var people = [
    { name: "Raka Adiwijaya", major: "Computer Science", batch: "2026", tags: ["photography","basketball","ui/ux"] },
    { name: "Sinta Maharani", major: "Design", batch: "2026", tags: ["illustration","typography","coffee"] },
    { name: "Bagas Pratama", major: "Business Management", batch: "2025", tags: ["startups","football","finance"] },
    { name: "Nadia Kusuma", major: "Communications", batch: "2026", tags: ["podcasts","writing","film"] },
    { name: "Farrel Wijaya", major: "Computer Science", batch: "2024", tags: ["backend","chess","anime"] },
    { name: "Alya Rahmawati", major: "Psychology", batch: "2025", tags: ["research","volunteering","music"] },
    { name: "Dimas Nugroho", major: "Information Systems", batch: "2026", tags: ["data","gaming","ui/ux"] },
    { name: "Kirana Putri", major: "Law", batch: "2023", tags: ["debate","reading","tennis"] },
    { name: "Yoga Saputra", major: "Design", batch: "2025", tags: ["3d","photography","sneakers"] },
    { name: "Melati Anggraini", major: "Business Management", batch: "2026", tags: ["marketing","travel","baking"] },
  ];

  var notes = [
    { title: "Data Structures — full semester summary", course: "CS201", by: "Farrel Wijaya", up: 128, pages: 24 },
    { title: "Calculus II past exam + worked answers", course: "MATH102", by: "Dimas Nugroho", up: 96, pages: 12 },
    { title: "Intro to UX — lecture notes wk1–7", course: "DSN110", by: "Sinta Maharani", up: 74, pages: 18 },
    { title: "Marketing Principles cheat sheet", course: "BUS150", by: "Melati Anggraini", up: 61, pages: 6 },
    { title: "Database Systems — ERD & SQL recap", course: "IS220", by: "Raka Adiwijaya", up: 143, pages: 20 },
    { title: "Business Statistics formula pack", course: "BUS201", by: "Bagas Pratama", up: 52, pages: 8 },
    { title: "Constitutional Law — case digests", course: "LAW101", by: "Kirana Putri", up: 39, pages: 15 },
  ];

  var questions = [
    { q: "How do I access the CS lab computers after hours?", tags: ["campus","cs-dept"], answers: 4, votes: 12, by: "Nadia Kusuma", when: "2h ago", solved: true },
    { q: "Best elective to pair with Data Structures in batch 2026?", tags: ["cs201","electives"], answers: 7, votes: 21, by: "Raka Adiwijaya", when: "5h ago", solved: true },
    { q: "Anyone have the MATH102 midterm study group link?", tags: ["math102","study-group"], answers: 2, votes: 6, by: "Dimas Nugroho", when: "1d ago", solved: false },
    { q: "Is the library open during exam week weekends?", tags: ["library","exams"], answers: 3, votes: 9, by: "Alya Rahmawati", when: "1d ago", solved: true },
    { q: "How does credit transfer work if I switch to Info Systems?", tags: ["academics","transfer"], answers: 1, votes: 4, by: "Yoga Saputra", when: "2d ago", solved: false },
  ];

  var market = [
    { title: "Calculus textbook (8th ed)", price: "Rp 85.000", cond: "Good", by: "Bagas P.", ico: "\uD83D\uDCD8" },
    { title: "Wacom drawing tablet", price: "Rp 420.000", cond: "Like new", by: "Sinta M.", ico: "\uD83D\uDD8A\uFE0F" },
    { title: "Dorm mini fridge", price: "Rp 550.000", cond: "Used", by: "Farrel W.", ico: "\uD83E\uDDCA" },
    { title: "Scientific calculator", price: "Rp 120.000", cond: "Good", by: "Dimas N.", ico: "\uD83E\uDDEE" },
    { title: "Basketball (size 7)", price: "Rp 90.000", cond: "Good", by: "Raka A.", ico: "\uD83C\uDFC0" },
    { title: "Desk lamp (USB)", price: "Rp 65.000", cond: "Like new", by: "Melati A.", ico: "\uD83D\uDCA1" },
  ];

  var channels = [
    { name: "CS Batch 2026", last: "Sinta: anyone starting the DS assignment?", unread: 2,
      msgs: [
        { who: "Nadia Kusuma", t: "Reminder: DSN110 group project due Friday!" },
        { who: "Sinta Maharani", t: "anyone starting the DS assignment? \uD83D\uDE05" },
        { who: "me", t: "starting tonight, wanna pair up?" },
      ] },
    { name: "JIU Basketball", last: "Coach: practice moved to 5pm", unread: 1,
      msgs: [
        { who: "Coach Andi", t: "Practice moved to 5pm tomorrow, court B." },
        { who: "me", t: "noted, I'll be there \uD83C\uDFC0" },
      ] },
    { name: "UI/UX Club", last: "Yoga: figma workshop slides are up", unread: 0,
      msgs: [
        { who: "Yoga Saputra", t: "Figma workshop slides are up in Notes \uD83C\uDFA8" },
        { who: "me", t: "amazing, downloading now" },
      ] },
    { name: "Marketplace Deals", last: "Bagas: selling calc textbook cheap", unread: 0,
      msgs: [ { who: "Bagas Pratama", t: "Selling my calc textbook cheap, DM me" } ] },
    { name: "Freshman Help", last: "Alya: how to register for electives?", unread: 0,
      msgs: [ { who: "Alya Rahmawati", t: "How do we register for electives again?" } ] },
  ];

  var updates = [
    { org: "Student Affairs", ico: "SA", cat: "acad", cls: "cat--acad", date: "Today",
      title: "Course add/drop closes this Friday", body: "Final day to adjust your semester schedule through the portal is Friday 5 PM. Late changes need faculty approval." },
    { org: "JIU Tech Society", ico: "TS", cat: "event", cls: "cat--event", date: "In 3 days",
      title: "Hackathon 2026 — registration open", body: "48-hour campus hackathon, Batch 2023–2026 welcome. Teams of up to 4. Prizes and mentor sessions with industry partners." },
    { org: "Library Services", ico: "LS", cat: "org", cls: "cat--org", date: "This week",
      title: "Extended hours during exam period", body: "The main library stays open until midnight on weekdays and 8 PM weekends throughout finals." },
    { org: "Career Center", ico: "CC", cat: "event", cls: "cat--event", date: "Next Mon",
      title: "Internship fair: 30+ companies", body: "Bring your student ID and a printed CV. Verified JIUCompass profiles can pre-register for priority slots." },
    { org: "Student Council", ico: "SC", cat: "org", cls: "cat--org", date: "2 weeks",
      title: "Campus clean-up & welcome day", body: "Volunteers needed for Batch 2026 welcome day. Sign up through your org chat to earn a contributor badge." },
  ];

  /* ================= DIRECTORY ================= */
  var dirGrid = $("dirGrid"), dirCount = $("dirCount");
  function renderDirectory() {
    var q = ($("dirSearch").value || "").toLowerCase().trim();
    var mj = $("dirMajor").value;
    var bt = $("dirBatch").value;
    var list = people.filter(function (p) {
      var hay = (p.name + " " + p.tags.join(" ")).toLowerCase();
      return (!q || hay.indexOf(q) > -1) && (!mj || p.major === mj) && (!bt || p.batch === bt);
    });
    dirCount.textContent = list.length + " student" + (list.length === 1 ? "" : "s");
    dirGrid.innerHTML = list.length ? list.map(function (p) {
      return '<article class="person"><div class="person__head">' + avatar(p.name, "avatar--md") +
        '<div><h3 class="person__name">' + esc(p.name) + '</h3><span class="person__meta">' +
        esc(p.major) + " \u00B7 " + p.batch + "</span></div></div>" +
        '<div class="person__tags">' + p.tags.map(function (t) {
          return '<span class="idcard__tag">' + esc(t) + "</span>"; }).join("") + "</div>" +
        '<button class="btn btn--solid" data-toast="Messaging ' + esc(p.name) + ' (mock)">Message</button></article>';
    }).join("") : '<div class="empty">No students match those filters.</div>';
  }

  /* ================= NOTES ================= */
  var noteList = $("noteList");
  function renderNotes() {
    var q = ($("noteSearch").value || "").toLowerCase().trim();
    var list = notes.filter(function (n) {
      return !q || (n.title + " " + n.course + " " + n.by).toLowerCase().indexOf(q) > -1;
    });
    noteList.innerHTML = list.length ? list.map(function (n) {
      return '<article class="note">' +
        '<button class="vote" data-toast="Upvoted (mock)"><b>' + n.up + "</b><span>upvotes</span></button>" +
        '<div><h3 class="note__title">' + esc(n.title) + "</h3>" +
        '<div class="note__meta"><span class="note__course">' + esc(n.course) + "</span>" +
        "<span>" + n.pages + " pages</span><span>by " + esc(n.by) + "</span></div></div>" +
        '<button class="btn btn--ghost" style="color:var(--ink);border-color:#e0dced" data-toast="Downloading ' +
        esc(n.course) + ' notes (mock)">Download</button></article>';
    }).join("") : '<div class="empty">No notes found. Try another course code.</div>';
  }

  /* ================= Q&A (static) ================= */
  $("qaList").innerHTML = questions.map(function (x) {
    return '<article class="qitem"><div class="qstats">' +
      "<div><b>" + x.votes + "</b><span>votes</span></div>" +
      '<div class="' + (x.solved ? "answered" : "") + '"><b>' + x.answers + "</b><span>" +
      (x.solved ? "solved" : "answers") + "</span></div></div>" +
      '<div><h3 class="qtitle">' + esc(x.q) + "</h3>" +
      '<div class="qmeta">' + x.tags.map(function (t) { return '<span class="tag">#' + esc(t) + "</span>"; }).join("") +
      (x.solved ? '<span class="tag tag--gold">\u2713 answered</span>' : "") + "</div>" +
      '<p class="qfoot">Asked by ' + esc(x.by) + " \u00B7 " + x.when + "</p></div></article>";
  }).join("");

  /* ================= MARKETPLACE (static) ================= */
  $("marketGrid").innerHTML = market.map(function (m) {
    return '<article class="item"><div class="item__img" style="background:var(--pill-bg)">' + m.ico + "</div>" +
      '<div class="item__body"><h3 class="item__title">' + esc(m.title) + "</h3>" +
      '<div class="item__price">' + esc(m.price) + "</div>" +
      '<div class="item__meta"><span class="pill-cond">' + esc(m.cond) + "</span><span>" + esc(m.by) + "</span></div>" +
      '<button class="btn btn--solid btn--block" style="margin-top:12px" data-toast="Contacting seller (mock)">Contact seller</button>' +
      "</div></article>";
  }).join("");

  /* ================= CAMPUS UPDATES (static) ================= */
  $("updateList").innerHTML = updates.map(function (u) {
    return '<article class="update"><div class="update__logo">' + esc(u.ico) + "</div><div>" +
      '<div class="update__top"><span class="update__org">' + esc(u.org) + "</span>" +
      '<span class="cat ' + u.cls + '">' + u.cat + "</span>" +
      '<span class="update__date">' + esc(u.date) + "</span></div>" +
      '<h3 class="update__title">' + esc(u.title) + "</h3>" +
      '<p class="update__body">' + esc(u.body) + "</p></div></article>";
  }).join("");

  /* ================= CHAT ================= */
  var channelList = $("channelList"), threadHead = $("threadHead"), threadBody = $("threadBody");
  var active = 0;
  function renderChannels() {
    channelList.innerHTML = channels.map(function (c, i) {
      return '<button class="channel' + (i === active ? " is-active" : "") + '" data-ch="' + i + '">' +
        avatar(c.name, "avatar--sm") +
        '<span class="who"><b>' + esc(c.name) + "</b><span>" + esc(c.last) + "</span></span>" +
        (c.unread ? '<span class="unread">' + c.unread + "</span>" : "") + "</button>";
    }).join("");
  }
  function renderThread() {
    var c = channels[active];
    threadHead.innerHTML = avatar(c.name, "avatar--sm") + "<div><b>" + esc(c.name) +
      "</b><br><span>" + c.msgs.length + " messages \u00B7 verified members only</span></div>";
    threadBody.innerHTML = c.msgs.map(function (m) {
      var me = m.who === "me";
      return '<div class="msg' + (me ? " msg--me" : "") + '">' + (me ? "" : avatar(m.who, "avatar--sm")) +
        '<div class="msg__bubble"><div class="msg__who">' + esc(me ? "You" : m.who) + "</div>" +
        '<div class="msg__text">' + esc(m.t) + "</div></div></div>";
    }).join("");
    threadBody.scrollTop = threadBody.scrollHeight;
  }
  channelList.addEventListener("click", function (e) {
    var b = e.target.closest(".channel");
    if (!b) return;
    active = +b.getAttribute("data-ch");
    channels[active].unread = 0;
    renderChannels(); renderThread();
  });
  $("composer").addEventListener("submit", function (e) {
    e.preventDefault();
    var input = $("msgInput"), v = input.value.trim();
    if (!v) return;
    channels[active].msgs.push({ who: "me", t: v });
    channels[active].last = "You: " + v;
    input.value = "";
    renderChannels(); renderThread();
  });

  /* ================= FILTER SELECTS ================= */
  (function fillSelects() {
    var majors = people.map(function (p) { return p.major; })
      .filter(function (v, i, a) { return a.indexOf(v) === i; }).sort();
    var batches = people.map(function (p) { return p.batch; })
      .filter(function (v, i, a) { return a.indexOf(v) === i; }).sort().reverse();
    majors.forEach(function (m) {
      $("dirMajor").insertAdjacentHTML("beforeend", '<option value="' + esc(m) + '">' + esc(m) + "</option>");
    });
    batches.forEach(function (b) {
      $("dirBatch").insertAdjacentHTML("beforeend", '<option value="' + esc(b) + '">Batch ' + esc(b) + "</option>");
    });
  })();

  $("dirSearch").addEventListener("input", renderDirectory);
  $("dirMajor").addEventListener("change", renderDirectory);
  $("dirBatch").addEventListener("change", renderDirectory);
  $("noteSearch").addEventListener("input", renderNotes);

  /* ================= VIEW SWITCHING ================= */
  var meta = {
    profile:     ["My Profile", "Your verified student identity across JIUCompass."],
    directory:   ["Directory", "Find classmates by major, batch, or interest."],
    notes:       ["Course Notes", "Shared summaries, lectures, and past papers."],
    qa:          ["Q&A", "Ask the campus. Answers from real students."],
    marketplace: ["Marketplace", "Buy, sell, and rent between JIU students."],
    chat:        ["Group Chat", "Verified-only groups for your campus life."],
    updates:     ["Campus Updates", "Announcements from faculty and student orgs."],
  };
  var rendered = { profile: true, qa: true, marketplace: true, updates: true };
  function setView(id) {
    document.querySelectorAll(".navitem").forEach(function (n) {
      n.classList.toggle("is-active", n.getAttribute("data-view") === id);
    });
    document.querySelectorAll(".view").forEach(function (v) {
      v.hidden = v.id !== "view-" + id;
    });
    $("pageTitle").textContent = meta[id][0];
    $("pageSub").textContent = meta[id][1];
    if (!rendered[id]) {
      if (id === "directory") renderDirectory();
      if (id === "notes") renderNotes();
      if (id === "chat") { renderChannels(); renderThread(); }
      rendered[id] = true;
    }
    if (history.replaceState) history.replaceState(null, "", "#" + id);
    window.scrollTo({ top: 0 });
  }
  document.querySelectorAll("[data-view]").forEach(function (b) {
    b.addEventListener("click", function () { setView(b.getAttribute("data-view")); });
  });

  var start = (location.hash || "").replace("#", "");
  setView(meta[start] ? start : "profile");

  $("globalSearch").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      setView("directory");
      var d = $("dirSearch");
      d.value = this.value; renderDirectory(); d.focus();
    }
  });
})();
