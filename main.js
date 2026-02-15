// ===== Game Board Module =====
const gameBoard = (() => {
    const board = ["", "", "", "", "", "", "", "", ""];

    const winningCombos = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    const setCell = (index, player) => {
        if (board[index] !== "") return false;
        board[index] = player;
        return true;
    };

    const checkWinner = () => {
        for (let combo of winningCombos) {
            const [a, b, c] = combo;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return { winner: board[a], combo };
            }
        }
        return null;
    };

    return { board, setCell, checkWinner };
})();


// ===== Game Controller Module =====
const gameController = (() => {
    let currentPlayer = "X"; // player is always X
    let gameOver = false;

    const arrayDOM = document.querySelectorAll(".cell");
    const message = document.createElement("div");
    message.id = "message";
    document.body.appendChild(message);

    // ===== Render the board to DOM =====
    const renderBoard = () => {
        for (let i = 0; i < gameBoard.board.length; i++) {
            arrayDOM[i].textContent = gameBoard.board[i];
            arrayDOM[i].className = "cell"; // reset classes
            if (gameBoard.board[i] === "X") arrayDOM[i].classList.add("cell-x");
            if (gameBoard.board[i] === "O") arrayDOM[i].classList.add("cell-o");
        }
    };

    // ===== Handle AI move =====
    const aiMove = () => {
        if (gameOver) return;

        const emptyCells = gameBoard.board
            .map((cell, idx) => cell === "" ? idx : null)
            .filter(idx => idx !== null);

        if (emptyCells.length === 0) return;

        const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        playRound(randomIndex, true);
    };

    // ===== Main play function =====
    const playRound = (index, isAI = false) => {
        if (gameOver) return;

        const player = isAI ? "O" : "X";

        const validMove = gameBoard.setCell(index, player);
        if (!validMove) {
            if (!isAI) message.textContent = "Cell already taken!";
            return;
        }

        renderBoard(); // Update DOM

        const result = gameBoard.checkWinner();
        if (result) {
            gameOver = true;
            message.textContent = `${result.winner} wins!`;
            // highlight winning cells
            result.combo.forEach(idx => arrayDOM[idx].classList.add("win"));
            return;
        }

        if (!gameBoard.board.includes("")) {
            gameOver = true;
            message.textContent = "It's a draw!";
            return;
        }

        if (!isAI) {
            aiMove(); // trigger AI
        }
    };

    // ===== Add click listeners to cells =====
    for (let i = 0; i < arrayDOM.length; i++) {
        arrayDOM[i].addEventListener("click", () => playRound(i));
    }

    // ===== Reset game function =====
    const resetGame = () => {
        for (let i = 0; i < gameBoard.board.length; i++) {
            gameBoard.board[i] = "";
        }
        gameOver = false;
        message.textContent = "";
        renderBoard();
    };

    // Add a reset button
    const resetBtn = document.createElement("button");
    resetBtn.textContent = "Restart Game";
    resetBtn.addEventListener("click", resetGame);
    document.body.appendChild(resetBtn);

    return { playRound, resetGame };
})();
