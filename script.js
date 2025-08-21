const gameboard = (function () {
    let board = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    const pOne = {
        nickname: 'Player1',
        value: 1,
        flag: true,
        win: false
    };
    const pTwo = {
        nickname: 'Player2',
        value: 2,
        flag: false,
        win: false
    };
    const pOneTurn = (rowPosition, columnPosition) => {
        board[rowPosition][columnPosition] = pOne.value
        return checkGameboard(pOne)
    };
    const pTwoTurn = (rowPosition, columnPosition) => {
        board[rowPosition][columnPosition] = pTwo.value
        return checkGameboard(pTwo)
    };
    const checkVertical = (player) => {
        const equalsPlayer = (value) => value === player.value;
        for (let i = 0; i < board.length; i++) {
            let tempArray = [];
            board.forEach((col) => tempArray.push(col[i]));
            if (tempArray.every(equalsPlayer)) {
                console.log(`${player.nickname} WINS ON VERTICAL: ${tempArray}, COLUMN: ${i}`)
                return true
            }
        }
    }
    const checkHorizontal = (player) => {
        const equalsPlayer = (value) => value === player.value;
        for (let i = 0; i < board.length; i++) {
            if (board[i].every(equalsPlayer)) {
                console.log(`${player.nickname} WINS ON HORIZONTAL: ${board[i]}, ROW: ${i}`)
                return true
            }
        }
    }

    const checkDiagonal = (player) => {
        const equalsPlayer = (value) => value === player.value;
        const indexes = [2, 1, 0]
        const leftDiagonal = []
        const rightDiagonal = []
        for (let i = 0; i < board.length; i++) {
            leftDiagonal.push(board[i][i])
            rightDiagonal.push(board[i][indexes[i]]);
        }
        if (leftDiagonal.every(equalsPlayer) || rightDiagonal.every(equalsPlayer)) {
            console.log(`${player.nickname} WINS  ON DIAGONAL`)
            console.log(leftDiagonal)
            console.log(rightDiagonal)
            return true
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
            return true
        }
    }

    const checkGameboard = (player) => {
        if (checkVertical(player) || checkHorizontal(player) || checkDiagonal(player)) {
            player.win = true;
            return true
        }
    }

    const playGame = (row, col) => {
        if (!(checkGameboard(pOne)) || !(checkGameboard(pTwo))) {
            if (pOne.flag) {
                pOneTurn(row, col)
                pOne.flag = false;
                pTwo.flag = true;
                return pOne.value
            } else if (pTwo.flag) {
                pTwoTurn(row, col);
                pOne.flag = true;
                pTwo.flag = false
                return pTwo.value
            }
        }
    }

    const playerWin = () => {
        if (pOne.win || pTwo.win && !checkTie()) {
            if (pOne.win) {
                return `${pOne.nickname} (X) WINS!`
            } else if (pTwo.win) {
                return `${pTwo.nickname} (O) WINS!`
            }
        } else if (checkTie()) {
            return 'DRAW!'
        }
    }

    const currentPlayer = () => {
        if (pOne.flag) {
            return `${pOne.nickname} turn (X)`
        } else if (pTwo.flag) {
            return `${pTwo.nickname} turn (O)`
        }
    }

    const getBoard = () => board;
    const resetGame = () => {
        board = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
        pOne.flag = true;
        pTwo.flag = false;
        pOne.win = false;
        pTwo.win = false;
    };
    return {getBoard, playGame, resetGame, currentPlayer, playerWin};
})();


const displayGameboard = (function() {
    const container = document.querySelector('.container');
    const gameboardButtons = document.querySelector('.gameboard-buttons');
    const gameboardInfo = document.querySelector('.gameboard-info')
    const createLayout = () => {
        const gameboardDiv = document.createElement('div')
        gameboardDiv.classList.add('gameboard')
        container.appendChild(gameboardDiv)
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                let cell = document.createElement('button')
                cell.classList.add('cell')
                cell.setAttribute('data-coords', [i, j])
                cell.setAttribute('data-currentValue', '')
                const symbol = document.createElement('p')
                symbol.classList.add('symbol')
                cell.appendChild(symbol)
                gameboardDiv.appendChild(cell)
            }
        }

        const resetButton = document.createElement('button');
        resetButton.innerText = 'Restart';
        resetButton.id = 'reset';
        gameboardButtons.appendChild(resetButton);

        const currentPlayer = document.createElement('p');
        currentPlayer.innerText = gameboard.currentPlayer();
        gameboardInfo.appendChild(currentPlayer);
    }



    const displayPlayerSymbol = (e, val) => {
        let symbol = e.firstElementChild
        if (val === '1') {
            symbol.innerText = 'X'
            e.classList.add('pOne')
        } else if (val === '2') {
            symbol.innerText = 'O'
            e.classList.add('pTwo')
        }
        e.appendChild(symbol)
    }

    container.addEventListener('click', e => {
        if (e.target.matches('.cell') && e.target.dataset.currentvalue === '') {
            // console.log('click on cell!!!')
            const unformattedCoords = e.target.dataset.coords.split(',');
            let [x, y] = unformattedCoords.map((x) => Number(x))
            const currentValue = gameboard.playGame(x, y).toString();
            e.target.dataset.currentvalue = currentValue;
            displayPlayerSymbol(e.target, currentValue);
            e.target.disabled = true;
            if (gameboard.playerWin()) {
                gameboardInfo.lastElementChild.innerText = gameboard.playerWin();
                blockRemainingCells();
            } else {
                gameboardInfo.firstElementChild.innerText = gameboard.currentPlayer();
            }
        }
    })

    gameboardButtons.addEventListener('click', e => {
        if (e.target.id === 'reset') {
            displayGameboard.resetBoard()
        }
    })

    const blockRemainingCells = () => {
        const gameboardElement = document.querySelector('.gameboard');
        for (let child of gameboardElement.children) {
            child.disabled = true;
        }
    }

    const resetBoard = () => {
        const gameboardElement = document.querySelector('.gameboard')
        gameboard.resetGame()
        for (let child of gameboardElement.children) {
            child.classList.remove('pOne', 'pTwo');
            child.firstElementChild.innerText = '';
            child.dataset.currentvalue = '';
            child.disabled = false;
        }
        gameboardInfo.firstElementChild.innerText = gameboard.currentPlayer()
    }

    return {createLayout, resetBoard}
})();

displayGameboard.createLayout()