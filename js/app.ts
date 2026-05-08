let formulas: HTMLImageElement[] = [];

function createFormulas() {
    const mainContainer: HTMLElement = document.querySelector(".main-header-wrapper");
    const formulaContainer: HTMLDivElement = document.createElement("div");
    formulaContainer.classList.add("group");
    const secondContainer: HTMLDivElement = document.createElement("div");
    secondContainer.classList.add("group");
    secondContainer.ariaHidden = "true";
    for (let i: number = 0; i < 30; i++) {
        let leftStyle: number = Math.random() * 100;
        let bottomStyle: number = Math.random() * 100;
        let fiftyFifty: number = Math.floor(Math.random() * 2);
        formulas[i] = new Image();
        formulas[i].classList.add("formula-wrapper");
        formulas[i].style.left = `${leftStyle}%`;
        formulas[i].style.bottom = `${bottomStyle}%`;
        formulas[i].src = `images/main${i}.svg`;
        if (fiftyFifty > 0.5){
            formulas[i].style.animation = "rotationClockwise 60s linear infinite";
        } else {
            formulas[i].style.animation = "rotationCounterClockwise 60s linear infinite";
        }
        formulaContainer.append(formulas[i]);
        formulas[i] = new Image();
        formulas[i].classList.add("formula-wrapper");
        formulas[i].style.left = `${leftStyle}%`;
        formulas[i].style.bottom = `${bottomStyle}%`;
        formulas[i].src = `images/main${i}.svg`;
        if (fiftyFifty > 0.5){
            formulas[i].style.animation = "rotationClockwise 60s linear infinite";
        } else {
            formulas[i].style.animation = "rotationCounterClockwise 60s linear infinite";
        }
        secondContainer.append(formulas[i]);
    }
    formulaContainer.style.top = `-100vh`;
    document.querySelector(".container").insertBefore(formulaContainer, mainContainer);
    document.querySelector(".container").insertBefore(secondContainer, mainContainer);
}

createFormulas();