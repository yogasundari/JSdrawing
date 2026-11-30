
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const shape = document.getElementById("shape");
const color = document.getElementById("color");
const width = document.getElementById("width");
const clear = document.getElementById("clear");
const erase = document.getElementById("erase");

let drawing = false;
let startX, startY;
let isErasing = false;

let savedImage;

canvas.addEventListener("mousedown", function(e) {
    drawing = true;

    startX = e.offsetX;
    startY = e.offsetY;

    savedImage = ctx.getImageData(
        0, 0, canvas.width, canvas.height
    );
});

canvas.addEventListener("mousemove", function(e) {
    if (!drawing) return;

    ctx.putImageData(savedImage, 0, 0);

    ctx.beginPath();

    ctx.strokeStyle = isErasing ? "white" : color.value;
    ctx.lineWidth = isErasing ? 20 : width.value;

    let x = e.offsetX;
    let y = e.offsetY;

    if (isErasing) {
        ctx.lineTo(x, y);
        ctx.stroke();
        return;
    }

    if (shape.value === "line") {
        ctx.moveTo(startX, startY);
        ctx.lineTo(x, y);
        ctx.stroke();
    }

    else if (shape.value === "rectangle") {
        ctx.strokeRect(
            startX, startY,
            x - startX, y - startY
        );
    }

    else if (shape.value === "circle") {
        let radius = Math.sqrt(
            Math.pow(x - startX, 2) +
            Math.pow(y - startY, 2)
        );

        ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        ctx.stroke();
    }
});

canvas.addEventListener("mouseup", function() {
    drawing = false;
});

canvas.addEventListener("mouseleave", function() {
    drawing = false;
});

clear.addEventListener("click", function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

erase.addEventListener("click", function() {
    isErasing = !isErasing;
    erase.textContent = isErasing ? "Stop Erasing" : "Erase";
});
