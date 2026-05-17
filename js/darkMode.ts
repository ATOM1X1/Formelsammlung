function darkMode() {
    let dark = localStorage.getItem("dark");
    const dm = document.getElementById("color-switch");
    const fh: NodeListOf<HTMLDivElement> = document.querySelectorAll(".formula-heading");

    function enable(){
        document.body.classList.add("dark-mode");
        fh.forEach(f => f.style.borderBottom = "3px solid var(--white-text)");
        localStorage.setItem("dark", "active");
    }

    function disable(){
        document.body.classList.remove("dark-mode");
        fh.forEach(f => f.style.borderBottom = "");
        localStorage.setItem("dark", null);
    }

    if(dark === "active") {
        enable();
    }

    dm.addEventListener("click", () => {
        dark = localStorage.getItem("dark");
        if (dark !== "active"){
            enable();
        } else {
            disable();
        }
    })
}

darkMode();