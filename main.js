
let trafficColor = prompt ("Введите цвет светофора").toLowerCase()
if (trafficColor === "red" || trafficColor === "yellow" || trafficColor === "green") {
    document.body.style.backgroundColor = trafficColor;
        document.querySelector("#red").textContent = ""
        document.querySelector("#yellow").textContent = ""
        document.querySelector("#green").textContent = ""
    if (trafficColor === "red") {
        document.querySelector("#red").textContent = "STOP"
    } else if (trafficColor === "yellow") {
        document.querySelector("#yellow").textContent = "WAIT"

    } else if (trafficColor === "green") {
        document.querySelector("#green").textContent = "GO"
    }
} else {
    alert ("Введен неккоректный цвет")
}
