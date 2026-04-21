var query = "";
var id;
function searchOnPage() {
    var blackBox = document.querySelector(".black-wrapper");
    window.addEventListener("keydown", function (e) {
        if (e.key === "Backspace") {
            query = query.substring(0, query.length - 1);
        }
        else if (e.key === "Escape") {
            query = "";
        }
        else if (e.key !== "Tab" && e.key !== "CapsLock" && e.key !== "Shift" && e.key !== "Control" && e.key !== "MetaShift"
            && e.key !== "Alt" && e.key !== "F1" && e.key !== "F2" && e.key !== "F3" && e.key !== "F4" && e.key !== "F5" && e.key !== "F6"
            && e.key !== "F7" && e.key !== "F8" && e.key !== "F9" && e.key !== "F10" && e.key !== "F11" && e.key !== "F12" && e.key !== "PrintScreen"
            && e.key !== "Enter") {
            console.log("".concat(e.key));
            query += e.key;
        }
        else {
            return;
        }
        blackBox.textContent = query;
        blackBox.style.animation = "0.3s both fadeIn";
        blackBox.style.zIndex = "15";
        clearTimeout(id);
        id = setTimeout(function () {
            blackBox.style.animation = "0.3s both fadeOut";
            blackBox.style.zIndex = "-1";
        }, 1300);
    });
    // if(document.body.innerHTML.search(query) != -1){
    //
    // }
}
searchOnPage();
