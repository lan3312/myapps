// 使用萬國碼 (Unicode) 定義黑白雙方的西洋棋子
const pieces = {
    black: { king: '♚', queen: '♛', rook: '♜', bishop: '♝', knight: '♞', pawn: '♟' },
    white: { king: '♔', queen: '♕', rook: '♖', bishop: '♗', knight: '♘', pawn: '♙' }
};

// 初始棋盤佈局陣列 (8x8)
// 大寫為黑方，小寫為白方，空字串代表空格
const initialBoard = [
    ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'],
    ['♟', '♟', '♟', '♟', '♟', '♟', '♟', '♟'],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['♙', '♙', '♙', '♙', '♙', '♙', '♙', '♙'],
    ['♖', '♘', '♗', '♕', '♔', '♗', '♘', '♖']
];

let boardState = [];
let currentTurn = 'white'; // 'white' 先手, 'black' 後手
let selectedSquare = null; // 當前被選取的格子物件 {row, col}

const boardElement = document.getElementById('chessboard');
const turnText = document.getElementById('turn-text');

// 1. 初始化棋盤與擺子
function initGame() {
    boardState = JSON.parse(JSON.stringify(initialBoard)); // 深拷貝初始陣列
    currentTurn = 'white';
    selectedSquare = null;
    updateTurnDisplay();
    renderBoard();
}

// 2. 判斷點擊到的棋子屬於哪一方
function getPieceColor(piece) {
    if (!piece) return null;
    // 檢查該棋子符號是否在白方物件裡
    return Object.values(pieces.white).includes(piece) ? 'white' : 'black';
}

// 3. 渲染網格到 HTML 畫面上
function renderBoard() {
    boardElement.innerHTML = ''; // 清空舊棋盤

    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            const square = document.createElement('div');
            square.classList.add('square');
            
            // 決定格子的底色 (行列相加，偶數為淺格、奇數為深格)
            if ((r + c) % 2 === 0) {
                square.classList.add('light-square');
            } else {
                square.classList.add('dark-square');
            }

            // 放入棋子符號
            const piece = boardState[r][c];
            square.innerText = piece;

            // 如果目前有格子被選中，幫該格子加上高亮外框
            if (selectedSquare && selectedSquare.row === r && selectedSquare.col === c) {
                square.classList.add('selected');
            }

            // 監聽格子點擊事件
            square.onclick = () => handleSquareClick(r, c);

            boardElement.appendChild(square);
        }
    }
}

// 4. 點擊棋格的邏輯處理
function handleSquareClick(row, col) {
    const clickedPiece = boardState[row][col];
    const clickedColor = getPieceColor(clickedPiece);

    // 情況 A：尚未選取棋子，或是點擊「己方同顏色」的棋子 -> 切換選取目標
    if (clickedColor === currentTurn) {
        selectedSquare = { row, col };
        renderBoard(); // 重新渲染以顯示高亮綠格
        return;
    }

    // 情況 B：已經選取了棋子，且現在點擊的是「空格」或「敵方棋子」 -> 執行移動
    if (selectedSquare) {
        // 將舊位置的棋子搬移到新位置
        const movingPiece = boardState[selectedSquare.row][selectedSquare.col];
        boardState[row][col] = movingPiece;
        boardState[selectedSquare.row][selectedSquare.col] = ''; // 舊格清空

        // 清除選取狀態，並切換回合
        selectedSquare = null;
        currentTurn = (currentTurn === 'white') ? 'black' : 'white';
        
        updateTurnDisplay();
        renderBoard();
    }
}

// 5. 更新頂部回合提示字樣
function updateTurnDisplay() {
    if (currentTurn === 'white') {
        turnText.innerText = "白方 (White)";
        turnText.className = "white-turn";
    } else {
        turnText.innerText = "黑方 (Black)";
        turnText.className = "black-turn";
    }
}

// 頁面載入時自動啟動遊戲
initGame();