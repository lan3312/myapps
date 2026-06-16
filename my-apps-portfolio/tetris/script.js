const canvas = document.getElementById('tetris');
const context = canvas.getContext('2d');

// 將畫面放大 20 倍，這樣程式碼裡可以用 1 代表 1 個方塊格 (畫布寬12格, 高20格)
context.scale(20, 20);

// 建立 12x20 的遊戲矩陣
function createMatrix(w, h) {
    const matrix = [];
    while (h--) {
        matrix.push(new Array(w).fill(0));
    }
    return matrix;
}

// 定義七種經典方塊形狀與顏色
function createPiece(type) {
    if (type === 'I') return [[0, 1, 0, 0], [0, 1, 0, 0], [0, 1, 0, 0], [0, 1, 0, 0]];
    if (type === 'L') return [[0, 2, 0], [0, 2, 0], [0, 2, 2]];
    if (type === 'J') return [[0, 3, 0], [0, 3, 0], [3, 3, 0]];
    if (type === 'O') return [[4, 4], [4, 4]];
    if (type === 'Z') return [[5, 5, 0], [0, 5, 5], [0, 0, 0]];
    if (type === 'S') return [[0, 6, 6], [6, 6, 0], [0, 0, 0]];
    if (type === 'T') return [[0, 7, 0], [7, 7, 7], [0, 0, 0]];
}

const colors = [
    null,
    '#06b6d4', // I - 青
    '#f97316', // L - 橘
    '#3b82f6', // J - 藍
    '#eab308', // O - 黃
    '#ef4444', // Z - 紅
    '#22c55e', // S - 綠
    '#a855f7'  // T - 紫
];

// 檢查方塊是否與邊界或既有方塊碰撞
function collide(arena, player) {
    const [m, o] = [player.matrix, player.pos];
    for (let r = 0; r < m.length; ++r) {
        for (let c = 0; c < m[r].length; ++c) {
            if (m[r][c] !== 0 &&
               (arena[r + o.y] === undefined ||
                arena[r + o.y][c + o.x] === undefined ||
                arena[r + o.y][c + o.x] !== 0)) {
                return true;
            }
        }
    }
    return false;
}

// 將玩家固定住的方塊合併到大背景矩陣 (arena) 中
function merge(arena, player) {
    player.matrix.forEach((row, r) => {
        row.forEach((value, c) => {
            if (value !== 0) {
                arena[r + player.pos.y][c + player.pos.x] = value;
            }
        });
    });
}

// 檢查是否有滿行，有則消除並計分
function arenaSweep() {
    let rowCount = 1;
    outer: for (let r = arena.length - 1; r > 0; --r) {
        for (let c = 0; c < arena[r].length; ++c) {
            if (arena[r][c] === 0) {
                continue outer;
            }
        }
        const row = arena.splice(r, 1)[0].fill(0);
        arena.unshift(row);
        ++r;

        player.score += rowCount * 10;
        rowCount *= 2;
    }
    document.getElementById('score').innerText = player.score;
}

// 繪製矩陣（包括背景與當前方塊）
function drawMatrix(matrix, offset) {
    matrix.forEach((row, r) => {
        row.forEach((value, c) => {
            if (value !== 0) {
                context.fillStyle = colors[value];
                context.fillRect(c + offset.x, r + offset.y, 1, 1);
                // 畫方塊的黑色內邊線，看起來更有顆粒感
                context.strokeStyle = '#0f172a';
                context.lineWidth = 0.05;
                context.strokeRect(c + offset.x, r + offset.y, 1, 1);
            }
        });
    });
}

// 主要繪製函式
function draw() {
    context.fillStyle = '#0f172a'; // 清空畫布
    context.fillRect(0, 0, canvas.width, canvas.height);

    drawMatrix(arena, {x: 0, y: 0});
    drawMatrix(player.matrix, player.pos);
}

// 讓方塊往下掉落
function moveDown() {
    player.pos.y++;
    if (collide(arena, player)) {
        player.pos.y--;
        merge(arena, player);
        playerReset();
        arenaSweep();
    }
    dropCounter = 0;
}

// 左右移動
function moveLeft() {
    player.pos.x--;
    if (collide(arena, player)) player.pos.x++;
}
function moveRight() {
    player.pos.x++;
    if (collide(arena, player)) player.pos.x--;
}

// 隨機重獲新方塊
function playerReset() {
    const piecesStr = 'ILJOSZT';
    player.matrix = createPiece(piecesStr[piecesStr.length * Math.random() | 0]);
    player.pos.y = 0;
    player.pos.x = (arena[0].length / 2 | 0) - (player.matrix[0].length / 2 | 0);

    // 一出生就撞到，代表頂天了，Game Over
    if (collide(arena, player)) {
        document.getElementById('game-over-screen').classList.remove('hidden');
        cancelAnimationFrame(animationId);
    }
}

// 方塊旋轉矩陣變換
function rotate() {
    const matrix = player.matrix;
    for (let r = 0; r < matrix.length; ++r) {
        for (let c = 0; c < r; ++c) {
            [matrix[c][r], matrix[r][c]] = [matrix[r][c], matrix[c][r]];
        }
    }
    matrix.forEach(row => row.reverse());

    // 旋轉如果撞牆，往旁邊推一下（防穿牆邊界處理）
    const pos = player.pos.x;
    let offset = 1;
    while (collide(arena, player)) {
        player.pos.x += offset;
        offset = -(offset + (offset > 0 ? 1 : -1));
        if (offset > matrix[0].length) {
            // 實在轉不過去，就還原旋轉
            matrix.forEach(row => row.reverse());
            for (let r = 0; r < matrix.length; ++r) {
                for (let c = 0; c < r; ++c) {
                    [matrix[c][r], matrix[r][c]] = [matrix[r][c], matrix[c][r]];
                }
            }
            player.pos.x = pos;
            return;
        }
    }
}

// 計時核心邏輯
let dropCounter = 0;
let dropInterval = 1000; // 預設每 1 秒掉一格
let lastTime = 0;
let animationId;

function update(time = 0) {
    const deltaTime = time - lastTime;
    lastTime = time;

    dropCounter += deltaTime;
    if (dropCounter > dropInterval) {
        moveDown();
    }

    draw();
    animationId = requestAnimationFrame(update);
}

// 重新開始遊戲
function resetGame() {
    arena.forEach(row => row.fill(0));
    player.score = 0;
    document.getElementById('score').innerText = 0;
    document.getElementById('game-over-screen').classList.add('hidden');
    playerReset();
    update();
}

// 綁定鍵盤事件
document.addEventListener('keydown', event => {
    if (document.getElementById('game-over-screen').classList.contains('hidden')) {
        if (event.keyCode === 37) moveLeft();  // 左
        if (event.keyCode === 39) moveRight(); // 右
        if (event.keyCode === 40) moveDown();  // 下
        if (event.keyCode === 38) rotate();    // 上（旋轉）
    }
});

const arena = createMatrix(12, 20);
const player = {
    pos: {x: 0, y: 0},
    matrix: null,
    score: 0,
};

// 啟動遊戲
resetGame();