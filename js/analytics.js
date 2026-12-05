/* Microsoft Clarity, loaded only after the visitor presses the button in the notice. Choice is kept in localStorage "my365-consent". */
(function () {
  var RU = (document.documentElement.lang || "").indexOf("ru") === 0;
  var ID = RU ? "zkmlujlwp0" : "zkmli54dg0";
  var KEY = "my365-consent";
  var T = RU
    ? { before: "Оставаясь с нами, вы соглашаетесь <br>на использование ", link: "файлов куки", ok: "Хорошо", label: "Файлы куки", page: "cookies.html" }
    : { before: "By staying with us, you agree <br>to our use of ", link: "cookies", ok: "OK", label: "Cookies", page: "privacy.html" };

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function live() { return /(^|\.)my365plan\.com$/.test(location.hostname); }

  function start() {
    if (window.clarity || !live()) return;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", ID);
    window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  }
  function ev(name) { if (window.clarity) window.clarity("event", name); }

  /* named events, so the important clicks can be filtered in Clarity */
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a, button") : null; if (!a) return;
    if (a.hasAttribute("download")) ev(/goals/i.test(a.getAttribute("href")) ? "download_goals_sheet" : "download_free_kit");
    else if (a.matches("[data-buy], .rp-buy")) ev("buy_planner_click");
    else if (a.matches(".wq-pdf")) ev("download_wheel_pdf");
  }, true);
  var report = document.getElementById("wq-report");
  if (report && window.MutationObserver) {
    var sent = false;
    new MutationObserver(function () { if (!sent && !report.hidden) { sent = true; ev("wheel_completed"); } }).observe(report, { attributes: true, attributeFilter: ["hidden"] });
  }

  function banner() {
    var css = ".cc{position:fixed;right:16px;bottom:16px;z-index:1000;max-width:calc(100% - 32px);display:flex;align-items:center;gap:16px;background:#050C18;color:#fff;border-radius:14px;padding:13px 14px 13px 16px;box-shadow:0 14px 34px -14px rgba(5,12,24,.6);font:400 15px/1.4 'Segoe UI',Roboto,Arial,sans-serif}" +
      ".cc img{flex:none;width:40px;height:40px}.cc p{margin:0}.cc a{color:#fff;text-decoration:underline;text-underline-offset:3px}" +
      ".cc button{flex:none;font:600 15px 'Segoe UI',Roboto,Arial,sans-serif;padding:11px 20px;border:0;border-radius:9px;background:#fff;color:#050C18;cursor:pointer}" +
      "@media(max-width:480px){.cc{left:12px;right:12px;bottom:12px;max-width:none;gap:10px;font-size:13.5px;padding:11px}.cc img{width:32px;height:32px}.cc p{flex:1}.cc p br{display:none}.cc button{padding:10px 14px;font-size:14px}}";
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var box = document.createElement("div"); box.className = "cc"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", T.label);
    box.innerHTML = '<img src="img/cookie.png" alt="" width="40" height="40"><p>' + T.before + '<a href="' + T.page + '">' + T.link + '</a>.</p><button type="button" class="y">' + T.ok + "</button>";
    box.querySelector(".y").addEventListener("click", function () { write("yes"); box.remove(); start(); });
    document.body.appendChild(box);
  }

  /* "change my choice" button on the privacy page */
  var reset = document.getElementById("cc-reset");
  if (reset) reset.addEventListener("click", function () {
    write(""); if (window.clarity) window.clarity("consent", false);
    if (!document.querySelector(".cc")) banner();
  });

  var choice = read();
  if (choice === "yes") start(); else if (choice !== "no") banner();
})();
