var formulas = [];
function createFormulas() {
    var mainContainer = document.querySelector(".main-header-wrapper");
    var formulaContainer = document.createElement("div");
    formulaContainer.classList.add("group");
    var secondContainer = document.createElement("div");
    secondContainer.classList.add("group");
    secondContainer.ariaHidden = "true";
    for (var i = 0; i < 30; i++) {
        var leftStyle = Math.random() * 100;
        var bottomStyle = Math.random() * 100;
        var fiftyFifty = Math.floor(Math.random() * 2);
        formulas[i] = new Image();
        formulas[i].classList.add("formula-wrapper");
        formulas[i].style.left = "".concat(leftStyle, "%");
        formulas[i].style.bottom = "".concat(bottomStyle, "%");
        formulas[i].src = "images/main".concat(i, ".svg");
        if (fiftyFifty > 0.5) {
            formulas[i].style.animation = "rotationClockwise 60s linear infinite";
        }
        else {
            formulas[i].style.animation = "rotationCounterClockwise 60s linear infinite";
        }
        formulaContainer.append(formulas[i]);
        formulas[i] = new Image();
        formulas[i].classList.add("formula-wrapper");
        formulas[i].style.left = "".concat(leftStyle, "%");
        formulas[i].style.bottom = "".concat(bottomStyle, "%");
        formulas[i].src = "images/main".concat(i, ".svg");
        if (fiftyFifty > 0.5) {
            formulas[i].style.animation = "rotationClockwise 60s linear infinite";
        }
        else {
            formulas[i].style.animation = "rotationCounterClockwise 60s linear infinite";
        }
        secondContainer.append(formulas[i]);
    }
    formulaContainer.style.top = "-100vh";
    document.querySelector(".container").insertBefore(formulaContainer, mainContainer);
    document.querySelector(".container").insertBefore(secondContainer, mainContainer);
}
createFormulas();
