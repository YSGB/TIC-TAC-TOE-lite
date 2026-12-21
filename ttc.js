let turn = "O";


let columns = document.querySelectorAll(".columns");

columns.forEach((col) => {
    col.addEventListener( "click", (e) => {
        if (e.target.innerText !== "") {
            return;
        }

        e.target.innerText = turn;

        if (turn === "O") {
            turn = "X";
        } else {
            turn = "O";
        }
    });
});


let refreshBtn = document.querySelector("#refresh-btn");

refreshBtn.addEventListener("click", () => {
    columns.forEach((col) => {
        col.innerText = "";
    });
});




let body = document.querySelector("body");
let themeMode = document.querySelector("#theme-mode");
let fullBox = document.querySelector("#Full-Box")


let currTheme = "light";
themeMode.addEventListener("click", () => {
    if(currTheme === "light") {
        body.style.backgroundColor = "#450920";
        columns.forEach((col) => {
            col.style.color = "#A53860";
            col.style.borderColor= "#FFA5AB";
        });
        fullBox.style.borderColor= "#DA627D";
        refreshBtn.style.color= "#DA627D";
        refreshBtn.style.backgroundColor = "#A53860";
        refreshBtn.style.borderColor = "#DA627D";
        themeMode.style.backgroundColor = "#A53860";
        themeMode.style.color = "#DA627D";
        themeMode.style.borderColor = "#DA627D";
        currTheme = "dark";
    } else {
        body.style.backgroundColor = "#F2E8CF";
        columns.forEach((col) => {
            col.style.color = "#A7C957";
            col.style.borderColor= "#386641";
        });
        fullBox.style.borderColor= "#BC4749";
        refreshBtn.style.color= "#BC4749";
        refreshBtn.style.backgroundColor = "#A7C957";
        refreshBtn.style.borderColor = "#BC4749";
        themeMode.style.backgroundColor = "#A7C957";
        themeMode.style.color = "#BC4749";
        themeMode.style.borderColor = "#BC4749";
        currTheme = "light";
    }
});