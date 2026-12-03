// 導覽列圖示功能
(function () {
  // 網站頁面順序（上一頁 / 下一頁依此順序切換，首尾相接）
  var pages = ["index.html", "web01.html", "web02.html", "web03.html", "web04.html"];

  function currentIndex() {
    var name = location.pathname.split("/").pop() || "index.html";
    var i = pages.indexOf(name);
    return i === -1 ? 0 : i;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var panel = document.querySelector(".menu-panel");

    document.querySelectorAll("[data-action]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        var action = el.dataset.action;
        var i = currentIndex();

        if (action === "prev") {
          e.preventDefault();
          location.href = pages[(i - 1 + pages.length) % pages.length];
        }
        if (action === "next") {
          e.preventDefault();
          location.href = pages[(i + 1) % pages.length];
        }
        if (action === "menu") {          // 第 5 個：打開所有網頁
          e.preventDefault();
          e.stopPropagation();
          panel.hidden = !panel.hidden;
          el.setAttribute("aria-expanded", String(!panel.hidden));
        }
        if (action === "exit") {          // 第 6 個：離開網站
          e.preventDefault();
          if (confirm("確定要離開網站嗎？")) {
            window.close();               // 瀏覽器不允許關閉時，改為空白頁
            location.href = "about:blank";
          }
        }
      });
    });

    // 點選單以外的地方或按 Esc 關閉選單
    document.addEventListener("click", function () { if (panel) panel.hidden = true; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel) panel.hidden = true; });
  });
})();
