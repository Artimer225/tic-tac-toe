let gameboard = (function () {
    let board = [[0, 1, 1], [0, 0, 0], [0, 0, 0]];
    const pOne = 1;
    const pTwo = 2;
    let pOneFlag = true;
    let pTwoFlag = false;
    const pOneTurn = (rowPosition, columnPosition) => {
        board[rowPosition][columnPosition] = pOne
        return checkGameboard(pOne)
    };
    const pTwoTurn = (rowPosition, columnPosition) => {
        board[rowPosition][columnPosition] = pTwo
        return checkGameboard(pTwo)
    };
    const checkVertical = (player) => {
        const equalsPlayer = (value) => value === player;
        for (let i = 0; i < board.length; i++) {
            let tempArray = [];
            board.forEach((col) => tempArray.push(col[i]));
            if (tempArray.every(equalsPlayer)) {
                console.log(`WINNER ON VERTICAL: ${tempArray}, COLUMN: ${i}`)
                return true
            // } else {
                // console.log('NO WINNER ON VERTICAL')
            }
        }
    }
    const checkHorizontal = (player) => {
        const equalsPlayer = (value) => value === player;
        for (let i = 0; i < board.length; i++) {
            if (board[i].every(equalsPlayer)) {
                console.log(`WINNER ON HORIZONTAL: ${board[i]}, ROW: ${i}`)
                return true
            // } else {
                // console.log('NO WINNER ON HORIZONTAL')
            }
        }
    }

    const checkDiagonal = (player) => {
        const equalsPlayer = (value) => value === player;
        const indexes = [2, 1, 0]
        const leftDiagonal = []
        const rightDiagonal = []
        for (let i = 0; i < board.length; i++) {
            leftDiagonal.push(board[i][i])
            rightDiagonal.push(board[i][indexes[i]]);
        }
        if (leftDiagonal.every(equalsPlayer) || rightDiagonal.every(equalsPlayer)) {
            console.log(`WINNER ON DIAGONAL`)
            console.log(leftDiagonal)
            console.log(rightDiagonal)
            return true
        // } else {
            // console.log('NO WINNER ON DIAGONAL')
        }
    }

    const checkTie = () => {
        const equalsNull = (value) => value === 0;
        const equalsNullStorage = [];

        for (let i = 0; i < board.length; i++) {
            if (!board[i].some(equalsNull)) {
                equalsNullStorage.push(true)
            }
        }
        if (equalsNullStorage.length === 3) {
            console.log('ITS A TIE INDEED! RESET THIS BITCH YOU WILL')
            return true
        }
    }

    const checkGameboard = (player) => {
        if (checkVertical(player) || checkHorizontal(player) || checkDiagonal(player)) {
            resetBoard()
            resetFlags()
            return true
        } else if (checkTie()) {
            resetBoard()
            resetFlags()
            return true
        }
    }

    const playGame = (row, col) => {
        if (!(checkGameboard(pOne)) || !(checkGameboard(pTwo))) {
            if (pOneFlag) {
                pOneTurn(row, col)
                pOneFlag = false;
                pTwoFlag = true;
            } else if (pTwoFlag) {
                pTwoTurn(row, col);
                pOneFlag = true;
                pTwoFlag = false
            }
        }
    }

    const getBoard = () => board;
    const resetFlags = () => {
        pOneFlag = true;
        pTwoFlag = false;
    };
    const currentFlags = () => {console.log(`RESETTING FLAGS NOW! CURRENT FLAGS ARE: ${pOneFlag} for p1, ${pTwoFlag} for p2` )}
    const resetBoard = () => board = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    return {getBoard, playGame, currentFlags};
})();
