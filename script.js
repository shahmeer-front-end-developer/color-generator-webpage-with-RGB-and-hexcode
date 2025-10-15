function randomColor() {
    var r = Math.floor(Math.random() * 256);
    var g = Math.floor(Math.random() * 256);
    var b = Math.floor(Math.random() * 256);
    return { r: r, g: g, b: b };
}

function rgbToHex(r, g, b) {
    return "#" + 
        ((1 << 24) + (r << 16) + (g << 8) + b)
        .toString(16).slice(1).toUpperCase();
}

function getColorName(hex) {
    var ctx = document.createElement("canvas").getContext("2d");
    ctx.fillStyle = hex;
    return ctx.fillStyle;
}

document.getElementById("colorBox").onclick = function () {
    var color = randomColor();
    var hex = rgbToHex(color.r, color.g, color.b);
    var rgb = "rgb(" + color.r + ", " + color.g + ", " + color.b + ")";
    this.style.background = hex;

    document.getElementById("hexCode").textContent = "HEX: " + hex;
    document.getElementById("rgbCode").textContent = "RGB: " + rgb;
    document.getElementById("colorName").textContent = "Name: " + getColorName(hex);
};
