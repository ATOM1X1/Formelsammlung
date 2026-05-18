function darkMode() {
    var dark = localStorage.getItem("dark");
    var dm = document.getElementById("color-switch");
    var fh = document.querySelectorAll(".formula-heading");
    function enable() {
        document.body.classList.add("dark-mode");
        fh.forEach(function (f) { return f.style.borderBottom = "3px solid var(--white-text)"; });
        localStorage.setItem("dark", "active");
    }
    function disable() {
        document.body.classList.remove("dark-mode");
        fh.forEach(function (f) { return f.style.borderBottom = ""; });
        localStorage.setItem("dark", null);
    }
    if (dark === "active") {
        enable();
    }
    dm.addEventListener("click", function () {
        dark = localStorage.getItem("dark");
        if (dark !== "active") {
            enable();
        }
        else {
            disable();
        }
    });
}
darkMode();
