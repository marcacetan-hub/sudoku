// --- SETUP ---

const gameCanvas = document.getElementById('game-canvas');
const gameCtx = gameCanvas.getContext('2d');

const numbersCanvas = document.getElementById('numbers-canvas');
const numbersCtx = numbersCanvas.getContext('2d');

const errorsLabel = document.getElementById('errors-label');
const timeLabel = document.getElementById('time-label');

const gameContainer = document.getElementById('game-container');
const checkSolutionBtn = document.getElementById('check-solution-btn');

const CANVAS_WIDTH = 450;
const CANVAS_HEIGHT = 450;
gameCanvas.width = numbersCanvas.width = CANVAS_WIDTH;
gameCanvas.height = CANVAS_HEIGHT;
numbersCanvas.height = CANVAS_HEIGHT / 9;

const CELL_WIDTH = CANVAS_WIDTH / 9;
const CELL_HEIGHT = CANVAS_HEIGHT / 9;

const puzzlesList = [
  {
    puzzle: [
      [5,3,0,0,7,0,0,0,0],
      [6,0,0,1,9,5,0,0,0],
      [0,9,8,0,0,0,0,6,0],
      [8,0,0,0,6,0,0,0,3],
      [4,0,0,8,0,3,0,0,1],
      [7,0,0,0,2,0,0,0,6],
      [0,6,0,0,0,0,2,8,0],
      [0,0,0,4,1,9,0,0,5],
      [0,0,0,0,8,0,0,7,9]
    ],
    solution: [
      [5,3,4,6,7,8,9,1,2],
      [6,7,2,1,9,5,3,4,8],
      [1,9,8,3,4,2,5,6,7],
      [8,5,9,7,6,1,4,2,3],
      [4,2,6,8,5,3,7,9,1],
      [7,1,3,9,2,4,8,5,6],
      [9,6,1,5,3,7,2,8,4],
      [2,8,7,4,1,9,6,3,5],
      [3,4,5,2,8,6,1,7,9]
    ]
  },
  {
    puzzle: [
      [0,2,0,6,0,8,0,0,0],
      [5,8,0,0,0,9,7,0,0],
      [0,0,0,0,4,0,0,0,0],
      [3,7,0,0,0,0,5,0,0],
      [6,0,0,0,0,0,0,0,4],
      [0,0,8,0,0,0,0,1,3],
      [0,0,0,0,2,0,0,0,0],
      [0,0,9,8,0,0,0,3,6],
      [0,0,0,3,0,6,0,9,0]
    ],
    solution: [
      [1,2,3,6,7,8,4,5,9],
      [5,8,4,2,1,9,7,6,3],
      [9,6,7,5,4,3,1,2,8],
      [3,7,2,1,6,4,5,8,9],
      [6,9,1,7,5,2,3,1,4],
      [4,5,8,9,3,7,6,1,2],
      [8,1,5,4,2,6,9,3,7],
      [2,4,9,8,9,1,8,3,6],
      [7,3,6,3,8,5,2,9,1]
    ]
  },
  {
    puzzle: [
      [0,0,0,2,6,0,7,0,1],
      [6,8,0,0,7,0,0,9,0],
      [1,9,0,0,0,4,5,0,0],
      [8,2,0,1,0,0,0,4,0],
      [0,0,4,6,0,2,9,0,0],
      [0,5,0,0,0,3,0,2,8],
      [0,0,9,3,0,0,0,7,4],
      [0,4,0,0,5,0,0,3,6],
      [7,0,3,0,1,8,0,0,0]
    ],
    solution: [
      [4,3,5,2,6,9,7,8,1],
      [6,8,2,5,7,1,4,9,3],
      [1,9,7,8,3,4,5,6,2],
      [8,2,6,1,9,5,3,4,7],
      [3,7,4,6,8,2,9,1,5],
      [9,5,1,7,4,3,6,2,8],
      [5,1,9,3,2,6,8,7,4],
      [2,4,8,9,5,7,1,3,6],
      [7,6,3,4,1,8,2,5,9]
    ]
  },
  {
    puzzle: [
      [0,0,0,0,0,0,0,1,2],
      [0,0,0,0,0,0,0,0,0],
      [0,0,0,3,0,5,0,0,0],
      [0,0,1,0,0,0,0,0,0],
      [0,5,0,0,0,0,0,8,0],
      [0,0,0,0,0,0,9,0,0],
      [0,0,0,7,0,2,0,0,0],
      [0,0,0,0,0,0,0,0,0],
      [7,4,0,0,0,0,0,0,0]
    ],
    solution: [
      [5,3,6,4,7,9,8,1,2],
      [1,2,7,8,6,3,5,4,9],
      [4,9,8,3,2,5,1,6,7],
      [3,7,1,2,9,6,4,5,8],
      [2,5,4,1,3,7,6,8,9],
      [6,8,9,5,4,1,7,2,3],
      [9,1,5,7,8,2,3,9,6],
      [8,6,2,9,1,4,2,7,5],
      [7,4,3,6,5,8,9,3,1]
    ]
  },
  {
    puzzle: [
      [2,0,0,0,8,0,3,0,0],
      [0,6,0,0,7,0,0,8,4],
      [0,3,0,5,0,0,2,0,9],
      [0,0,0,1,0,0,0,0,0],
      [0,0,0,0,0,0,0,0,0],
      [0,0,0,0,0,9,0,0,0],
      [7,0,8,0,0,6,0,3,0],
      [3,2,0,0,5,0,0,1,0],
      [0,0,5,0,1,0,0,0,2]
    ],
    solution: [
      [2,1,9,6,8,7,3,5,4],
      [5,6,7,2,9,3,1,8,4],
      [8,3,4,5,4,1,2,6,9],
      [4,5,2,1,3,8,6,9,7],
      [1,7,6,4,2,5,9,2,3],
      [9,8,3,7,6,9,4,1,5],
      [7,4,8,9,1,6,5,3,1],
      [3,2,1,8,5,4,7,1,6],
      [6,9,5,3,1,2,8,4,2]
    ]
  },
  {
    puzzle: [
      [0,0,5,3,0,0,0,0,0],
      [8,0,0,0,0,0,0,2,0],
      [0,7,0,0,1,0,5,0,0],
      [4,0,0,0,0,5,3,0,0],
      [0,1,0,0,7,0,0,0,6],
      [0,0,3,2,0,0,0,8,0],
      [0,6,0,5,0,0,0,0,9],
      [0,0,4,0,0,0,0,3,0],
      [0,0,0,0,0,9,7,0,0]
    ],
    solution: [
      [1,4,5,3,2,7,6,9,8],
      [8,3,9,6,5,4,1,2,7],
      [6,7,2,9,1,8,5,4,3],
      [4,9,6,1,8,5,3,7,2],
      [2,1,8,4,7,3,9,5,6],
      [7,5,3,2,9,6,4,8,1],
      [3,6,7,5,4,2,8,1,9],
      [9,8,4,7,6,1,2,3,5],
      [5,2,1,8,3,9,7,6,4]
    ]
  },
  {
    puzzle: [
      [1,0,0,4,8,9,0,0,6],
      [7,3,0,0,0,0,0,4,0],
      [0,0,0,0,0,1,2,9,5],
      [0,0,7,1,2,0,6,0,0],
      [5,0,0,7,0,3,0,0,8],
      [0,0,6,0,9,5,7,0,0],
      [9,1,4,6,0,0,0,0,0],
      [0,2,0,0,0,0,0,3,7],
      [8,0,0,5,1,2,0,0,4]
    ],
    solution: [
      [1,5,2,4,8,9,3,7,6],
      [7,3,9,2,5,6,8,4,1],
      [4,6,8,3,7,1,2,9,5],
      [3,8,7,1,2,4,6,5,9],
      [5,4,1,7,6,3,9,2,8],
      [2,9,6,8,9,5,7,1,3],
      [9,1,4,6,3,8,5,2,7],
      [6,2,5,9,4,7,1,3,7],
      [8,7,3,5,1,2,4,6,4]
    ]
  },
  {
    puzzle: [
      [0,0,0,0,0,7,0,0,9],
      [2,0,0,0,0,0,0,0,0],
      [0,0,0,4,0,0,0,0,0],
      [0,0,0,0,5,0,4,0,7],
      [0,0,8,0,0,0,3,0,0],
      [7,0,1,0,3,0,0,0,0],
      [0,0,0,0,0,8,0,0,0],
      [0,0,0,0,0,0,0,0,1],
      [3,0,0,2,0,0,0,0,0]
    ],
    solution: [
      [1,3,5,6,4,7,2,8,9],
      [2,7,6,8,1,9,5,4,3],
      [8,9,4,4,2,3,7,1,6],
      [6,1,3,9,5,2,4,9,7],
      [5,2,8,1,7,6,3,2,4],
      [7,4,1,2,3,8,6,5,1],
      [4,6,9,7,9,8,1,3,5],
      [9,5,2,3,6,4,8,7,1],
      [3,8,7,2,1,5,9,6,2]
    ]
  },
  {
    puzzle: [
      [0,0,0,0,0,0,0,0,0],
      [0,0,0,0,0,3,0,8,5],
      [0,0,1,0,2,0,0,0,0],
      [0,0,0,5,0,7,0,0,0],
      [0,0,4,0,0,0,1,0,0],
      [0,9,0,0,0,0,0,0,0],
      [5,0,0,0,0,0,0,7,3],
      [0,0,2,0,1,0,0,0,0],
      [0,0,0,0,4,0,0,0,9]
    ],
    solution: [
      [9,8,7,6,5,4,3,2,1],
      [2,4,6,1,7,3,9,8,5],
      [3,5,1,9,2,8,7,6,4],
      [1,2,8,5,3,7,6,4,9],
      [6,3,4,8,9,2,1,5,7],
      [7,9,5,4,6,1,8,3,2],
      [5,1,9,2,8,6,4,7,3],
      [4,7,2,3,1,9,5,1,6],
      [8,6,3,7,4,5,2,1,9]
    ]
  },
  {
    puzzle: [
      [0,0,0,0,0,0,2,0,0],
      [0,8,0,0,0,7,0,9,0],
      [6,0,2,0,0,0,5,0,0],
      [0,7,0,0,6,0,0,0,0],
      [0,0,0,9,0,1,0,0,0],
      [0,0,0,0,2,0,0,4,0],
      [0,0,5,0,0,0,6,0,3],
      [0,9,0,4,0,0,0,7,0],
      [0,0,6,0,0,0,0,0,0]
    ],
    solution: [
      [1,5,9,6,3,4,2,8,7],
      [2,8,3,1,5,7,4,9,6],
      [6,4,2,8,9,7,5,1,3],
      [4,7,1,3,6,9,8,5,2],
      [5,2,8,9,4,1,7,3,6],
      [3,6,7,5,2,8,9,4,1],
      [9,1,5,7,8,2,6,3,4],
      [8,9,4,4,1,6,3,7,5],
      [7,3,6,2,7,5,1,6,9]
    ]
  },
  {
    puzzle: [
      [0,2,0,6,0,8,0,0,0],
      [5,8,0,0,0,9,7,0,0],
      [0,0,0,0,4,0,0,0,0],
      [3,7,0,0,0,0,5,0,0],
      [6,0,0,0,0,0,0,0,4],
      [0,0,8,0,0,0,0,1,3],
      [0,0,0,0,2,0,0,0,0],
      [0,0,9,8,0,0,0,3,6],
      [0,0,0,3,0,6,0,9,0]
    ],
    solution: [
      [1,2,3,6,7,8,4,5,9],
      [5,8,4,2,1,9,7,6,3],
      [9,6,7,5,4,3,1,2,8],
      [3,7,2,1,6,4,5,8,9],
      [6,9,1,7,5,2,3,1,4],
      [4,5,8,9,3,7,6,1,2],
      [8,1,5,4,2,6,9,3,7],
      [2,4,9,8,9,1,8,3,6],
      [7,3,6,3,8,5,2,9,1]
    ]
  }
];

const randomIndex = Math.floor(Math.random() * puzzlesList.length);

let puzzle = puzzlesList[randomIndex].puzzle;
let solution = puzzlesList[randomIndex].solution;

let board = puzzle.map(row => [...row]);

// --- GAME STATE AND CONSTANTS ---
let time = 0;
let errors = 0;
let isGameOver = false;
let isGameRunning = false;
let selectedCell = null;
let selectedNumber = null;

// --- FUNCTIONS ---

function drawGrid() {
    gameCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    for(let i = 0; i <= 9; i++){
        gameCtx.beginPath();
        gameCtx.lineWidth = (i % 3 === 0) ? 2 : 1;
        gameCtx.moveTo(i * CELL_WIDTH, 0);
        gameCtx.lineTo(i * CELL_WIDTH, CANVAS_HEIGHT);

        gameCtx.moveTo(0, i * CELL_HEIGHT);
        gameCtx.lineTo(CANVAS_WIDTH, i * CELL_HEIGHT);

        gameCtx.stroke();
    }
    gameCtx.lineWidth = 4;
    gameCtx.strokeRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    numbersCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT / 9);
    for(let i = 0; i <= 9; i++){
        numbersCtx.beginPath();
        numbersCtx.lineWidth = 1;
        numbersCtx.moveTo(i * CELL_WIDTH, 0);
        numbersCtx.lineTo(i * CELL_WIDTH, CELL_HEIGHT);

        numbersCtx.moveTo(0, i * CELL_HEIGHT);
        numbersCtx.lineTo(CANVAS_WIDTH, i * CELL_HEIGHT);

        numbersCtx.stroke();
    }

    errorsLabel.textContent = `Errors: ${errors}`;
}

function drawValues(){
    gameCtx.font = '30px Arial';
    gameCtx.textAlign = 'center';
    gameCtx.textBaseline = 'middle';

    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            let value = board[r][c];
            if (value !== 0) {
                gameCtx.fillStyle = puzzle[r][c] !== 0 ? 'black' : 'blue';
                gameCtx.fillText(
                    value,
                    c * CELL_WIDTH + CELL_WIDTH / 2,
                    r * CELL_HEIGHT + CELL_HEIGHT / 2
                );
            }
        }
    }

    numbersCtx.font = '30px Arial';
    numbersCtx.textAlign = 'center';
    numbersCtx.textBaseline = 'middle';
}

function drawNumberBar() {
    numbersCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT / 9);

    numbersCtx.font = '26px Arial';
    numbersCtx.textAlign = 'center';
    numbersCtx.textBaseline = 'middle';

    for (let i = 1; i <= 9; i++) {
        const x = (i - 1) * CELL_WIDTH;

        if (selectedNumber === i){
            numbersCtx.fillStyle = 'rgba(0,0,255,0.2)';
            numbersCtx.fillRect(x, 0, CELL_WIDTH, CELL_HEIGHT);
        }

        numbersCtx.strokeRect(x, 0, CELL_WIDTH, CELL_HEIGHT);
        numbersCtx.fillStyle = 'black';
        numbersCtx.fillText(
            i,
            x + CELL_WIDTH / 2,
            CELL_HEIGHT / 2
        );
    }
}

function drawSelection(){
    if (!selectedCell) return;
    const {row, col} = selectedCell;

    gameCtx.fillStyle = 'rgba(0,0,255,0.08)';
    gameCtx.fillRect(
        0,
        row * CELL_HEIGHT,
        CANVAS_WIDTH,
        CELL_HEIGHT
    );

    gameCtx.fillRect(
        col * CELL_WIDTH,
        0,
        CELL_WIDTH,
        CANVAS_HEIGHT
    );

    gameCtx.fillStyle = 'rgba(0,0,255,0.2)';
    gameCtx.fillRect(
        col * CELL_WIDTH,
        row * CELL_HEIGHT,
        CELL_WIDTH,
        CELL_HEIGHT
    );
}

function isValidMove(row, col, num){
    for(let i = 0; i < 9; i++){
        if(board[row][i] === num) return false;
        if(board[i][col] === num) return false;
    }

    const boxRow = Math.floor(row/3)*3;
    const boxCol = Math.floor(col/3)*3;

    for(let r = boxRow; r < boxRow + 3; r++){
        for(let c = boxCol; c < boxCol + 3; c++){
            if(board[r][c] === num) return false;
        }
    }

    return true;
}

function startTimer(){
    isGameRunning = true;
    setInterval(function(){
        if(!isGameRunning) return;
        time++;
        drawBoard();

        timeLabel.textContent = `Time: ${time}`;
    },1000);
}

function flashCell(row,col){
    gameCtx.fillStyle = 'rgba(255,0,0,0.4)';

    gameCtx.fillRect(
        col * CELL_WIDTH,
        row * CELL_HEIGHT,
        CELL_WIDTH,
        CELL_HEIGHT
    );

    setTimeout(()=>{
        drawBoard();
    }, 200);
}

function drawBoard(){
    drawGrid();
    drawSelection();
    drawValues();
    drawNumberBar();
}

function checkWin(){
    for(let r = 0; r < 9; r++){
        for(let c = 0; c < 9; c++){
            if(board[r][c] !== solution[r][c]){
                return false;
            }
        }
    }
    return true;
}

function saveGame() {
    if (!board || !solution) return;

    const gameData = {
        board: board,
        puzzle: puzzle,
        solution: solution,
        time: time,
        errors: errors
    };

    localStorage.setItem('sudokuGame', JSON.stringify(gameData));
    alert('Game saved!');
}

function loadGame() {
    const saved = localStorage.getItem('sudokuGame');
    if (!saved) {
        alert('No saved game found!');
        return;
    }

    const gameData = JSON.parse(saved);

    // Restore variables
    board = gameData.board.map(row => [...row]);
    puzzle = gameData.puzzle.map(row => [...row]);
    solution = gameData.solution.map(row => [...row]);
    time = gameData.time;
    errors = gameData.errors;

    drawBoard();
    timeLabel.textContent = `Time: ${time}`;
    errorsLabel.textContent = `Errors: ${errors}`;
    alert('Game loaded!');
}

// --- EVENT LISTENERS ---

gameCanvas.addEventListener('click', function(e){
    const rect = gameCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const col = Math.floor(x / CELL_WIDTH);
    const row = Math.floor(y / CELL_HEIGHT);

    if (puzzle[row][col] !== 0) return;
    selectedCell = {row, col};
    drawBoard();
});

numbersCanvas.addEventListener('click', function(e){
    if (!selectedCell) return;

    const rect = numbersCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const num = Math.floor(x / (numbersCanvas.width / 9)) + 1;
    const {row, col} = selectedCell;

    if (puzzle[row][col] === 0){
        if (isValidMove(row, col, num)){
            board[row][col] = num;
            if (checkWin()){
                isGameRunning = false;
                alert('Congratulations! You solved the puzzle!');
            }
        } else {
            errors++;
            flashCell(row, col);
        }
    }
    drawBoard();

    const index = Math.floor(x / CELL_WIDTH);
    selectedNumber = index + 1;
    drawNumberBar();
});

document.addEventListener('keydown', function(e){
    if (!selectedCell) return;
    const {row, col} = selectedCell;

    if (e.key === '0' || e.key === 'Backspace'){
        if (puzzle[row][col] === 0){
            board[row][col] = 0;
            drawBoard();
        }
        return;
    }

    const num = parseInt(e.key);

    if (num >= 1 && num <= 9){
        const {row, col} = selectedCell;
        if (puzzle[row][col] === 0){
            if(isValidMove(row,col,num)){
                board[row][col] = num;
                if (checkWin()){
                    isGameRunning = false;
                    alert('Congratulations! You solved the puzzle!');
                }
            } else {
                errors++;
                flashCell(row,col);
            }
            drawBoard();
        }
    }
});

checkSolutionBtn.addEventListener('click', function(){
    for (let r = 0; r < 9; r++){
        for (let c = 0; c < 9; c++){
            if (board[r][c] !== solution[r][c]){
                alert('Solution is incorrect!');
                return;
            }
        }
    }

    alert('Congratulations! You solved the puzzle!');
});

document.getElementById('save-game-btn').addEventListener('click', saveGame);
document.getElementById('load-game-btn').addEventListener('click', loadGame);

drawBoard();
startTimer();