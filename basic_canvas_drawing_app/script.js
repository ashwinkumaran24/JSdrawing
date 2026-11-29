const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const tool = document.getElementById("tool");
const color = document.getElementById("color");
const width = document.getElementById("width");
const clearButton = document.getElementById("clear");

let drawing = false;
let startX = 0;
let startY = 0;
let savedCanvas;

function getPosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (event.clientX - rect.left) * canvas.width / rect.width,
        y: (event.clientY - rect.top) * canvas.height / rect.height
    };
}

canvas.addEventListener("pointerdown", function(event) {
    drawing = true;

    const position = getPosition(event);
    startX = position.x;
    startY = position.y;

    savedCanvas = ctx.getImageData(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.moveTo(startX, startY);
    canvas.setPointerCapture(event.pointerId);
});

canvas.addEventListener("pointermove", function(event) {
    if (!drawing) return;

    const position = getPosition(event);

    ctx.strokeStyle = tool.value === "eraser" ? "white" : color.value;
    ctx.lineWidth = width.value;
    ctx.lineCap = "round";

    if (tool.value === "pen" || tool.value === "eraser") {
        ctx.lineTo(position.x, position.y);
        ctx.stroke();
    } else {
        ctx.putImageData(savedCanvas, 0, 0);

        ctx.beginPath();

        if (tool.value === "line") {
            ctx.moveTo(startX, startY);
            ctx.lineTo(position.x, position.y);
        } else if (tool.value === "rectangle") {
            ctx.rect(startX, startY, position.x - startX, position.y - startY);
        } else if (tool.value === "circle") {
            const radius = Math.sqrt(
                (position.x - startX) ** 2 +
                (position.y - startY) ** 2
            );
            ctx.arc(startX, startY, radius, 0, Math.PI * 2);
        }

        ctx.stroke();
    }
});

function stopDrawing() {
    drawing = false;
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

clearButton.addEventListener("click", function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});
