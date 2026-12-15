const titel = document.getElementById("titel");

function light_mode() {
    document.body.style.backgroundColor = "white";
    titel.innerText = "Goedemorgen ☀️"
    titel.style.color = "black"
}

function dark_mode() {
    document.body.style.backgroundColor = "black";
    titel.style.color = "white";
    titel.innerText = "Goedenavond 🌙"
}