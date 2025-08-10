const gridContainer = document.getElementById("gridContainer");
const resetBtn = document.getElementById("resetBtn");
let gridSize = 16;

function createGrid(gridSize){
    gridContainer.innerHTML = "";

    const squareSize = 500 / gridSize;

    for(let i = 0; i < gridSize * gridSize; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.addEventListener("mouseover", () => {
            square.style.backgroundColor = getRandomColor();
        });

        gridContainer.appendChild(square);
    }
}

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`
}

resetBtn.addEventListener("click", () => {
    gridSize = prompt("Enter grid size (max 100): ", 16);
    gridSize = parseInt(gridSize);

    if(gridSize < 1 || gridSize > 100) {
        alert("Invalid size! Using the default size: 16");
        gridSize = 16;
    }
    createGrid(gridSize);
})


createGrid(gridSize);