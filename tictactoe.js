

let currentPlayer = "X";
let array = Array(9).fill(null);

function checkWinner() {
    if (
        array[0] !== null && array[0] === array[1] && array[1] === array[2] || // Row 1
        array[3] !== null && array[3] === array[4] && array[4] === array[5] || // Row 2
        array[6] !== null && array[6] === array[7] && array[7] === array[8] || // Row 3
        array[0] !== null && array[0] === array[3] && array[3] === array[6] || // Col 1
        array[1] !== null && array[1] === array[4] && array[4] === array[7] || // Col 2
        array[2] !== null && array[2] === array[5] && array[5] === array[8] || // Col 3
        array[0] !== null && array[0] === array[4] && array[4] === array[8] || // Diagonal
        array[2] !== null && array[2] === array[4] && array[4] === array[6]    // Diagonal
    ) {
        document.write("Winner is " + currentPlayer);
        return;
    }

    if (!array.some((e) => e === null)) {
        document.write("Game is Draw");
        return;
    }
}

function handleClick(el) {
    const id = Number(el.id);
    if (array[id] !== null) return;

    array[id] = currentPlayer;
    el.innerText = currentPlayer;
    checkWinner();
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    console.log(array);
}

