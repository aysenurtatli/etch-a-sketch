const container = document.querySelector('.container');
const clearBtn = document.getElementById('clearBtn');
const resizeBtn = document.getElementById('resizeBtn');
const rainbowBtn = document.getElementById('rainbowBtn');
const blackBtn = document.getElementById('blackBtn');

function createGrid(size){
    container.innerHTML = '';
    const squareSize = 500 / size;

    for (let i = 0; i < size * size; i++){
        const square = document.createElement('div');
        square.classList.add('square');
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.addEventListener(`mouseover`, () => {
            square.style.backgroundColor = 'black';
        })
        container.appendChild(square);
    }
}

function resizeGrid(){
    let newSize = prompt("Enter a new grid size (1-100):");
    newSize = parseInt(newSize);
    if (newSize >= 1 && newSize <= 100) {
        createGrid(newSize);
    } else {
        alert("Please enter a valid number between 1 and 100.");
    }
}

function clearGrid(){
    const squares = document.querySelectorAll('.square');
    squares.forEach(square => {
        square.style.backgroundColor = 'white';
    });
}

function rainbowMode(){
    const squares = document.querySelectorAll('.square');
    squares.forEach(square => {
        square.addEventListener('mouseover', () => {
            const randomColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
            square.style.backgroundColor = randomColor;
        });
    });
}

function blackMode(){
    const squares = document.querySelectorAll('.square');
    squares.forEach(square => {
        square.addEventListener('mouseover', () => {
            square.style.backgroundColor = 'black';
        })
    })
}

clearBtn.addEventListener('click', clearGrid);
resizeBtn.addEventListener('click', resizeGrid);
rainbowBtn.addEventListener('click', rainbowMode);
blackBtn.addEventListener('click', blackMode);


createGrid(16);