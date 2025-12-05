// Game State
const gameState = {
    players: [
        { name: 'Cơ', score: 0, icon: '♥', color: '#E53935' },
        { name: 'Rô', score: 0, icon: '♦', color: '#F57C00' },
        { name: 'Chuồn', score: 0, icon: '♣', color: '#388E3C' },
        { name: 'Bích', score: 0, icon: '♠', color: '#1976D2' }
    ],
    currentTurn: 0,
    playersPlayedThisTurn: new Set(),
    buttonsUsedThisTurn: new Set(),
    scoresBeforeTurn: [0, 0, 0, 0],
    turnHistory: []
};

// Button values
const BUTTON_VALUES = {
    1: 2,   // +2
    2: 1,   // +1
    3: -1,  // -1
    4: -2   // -2
};

// Initialize the app
function initApp() {
    renderPlayers();
    updateTotalSum();
    loadGameState();
}

// Render player cards
function renderPlayers() {
    const grid = document.getElementById('playersGrid');
    grid.innerHTML = '';
    
    gameState.players.forEach((player, index) => {
        const card = document.createElement('div');
        card.className = 'player-card';
        card.innerHTML = `
            <div class="player-icon" style="color: ${player.color}; border-color: ${player.color}">
                ${player.icon}
            </div>
            <input 
                type="text" 
                class="player-name" 
                value="${player.name}"
                onchange="updatePlayerName(${index}, this.value)"
            >
            <div class="buttons-grid">
                ${[1, 2, 3, 4].map(btnNum => `
                    <button 
                        class="game-btn btn-${btnNum}" 
                        id="player${index}-btn${btnNum}"
                        onclick="handleButtonClick(${index}, ${btnNum})"
                    >
                        ${btnNum}<br>${BUTTON_VALUES[btnNum] > 0 ? '+' : ''}${BUTTON_VALUES[btnNum]}
                    </button>
                `).join('')}
            </div>
            <div class="score-display">
                <span class="score-label">ĐIỂM</span>
                <span class="score-value" id="score-${index}">0</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Handle button click
function handleButtonClick(playerIndex, buttonNum) {
    // Save scores before turn starts
    if (gameState.playersPlayedThisTurn.size === 0) {
        gameState.scoresBeforeTurn = gameState.players.map(p => p.score);
    }
    
    // Check if player already played
    if (gameState.playersPlayedThisTurn.has(playerIndex)) {
        return;
    }
    
    // Check if button already used
    if (gameState.buttonsUsedThisTurn.has(buttonNum)) {
        return;
    }
    
    // Mark as played
    gameState.playersPlayedThisTurn.add(playerIndex);
    gameState.buttonsUsedThisTurn.add(buttonNum);
    
    // Disable this button for all players
    for (let i = 0; i < 4; i++) {
        const btn = document.getElementById(`player${i}-btn${buttonNum}`);
        if (btn) {
            btn.disabled = true;
        }
    }
    
    // Update score
    const value = BUTTON_VALUES[buttonNum];
    gameState.players[playerIndex].score += value;
    
    // Update display
    updateScoreDisplay(playerIndex);
    updateTotalSum();
    
    // Check if turn is complete
    if (gameState.playersPlayedThisTurn.size === 4) {
        completeTurn();
    }
    
    saveGameState();
}

// Complete turn
function completeTurn() {
    gameState.currentTurn++;
    
    // Save turn snapshot
    const snapshot = {
        turn: gameState.currentTurn,
        scores: [...gameState.players.map(p => p.score)]
    };
    gameState.turnHistory.push(snapshot);
    
    // Update turn counter
    document.getElementById('turnLabel').textContent = `Turn: ${gameState.currentTurn}`;
    
    // Add to history
    addToHistory(gameState.currentTurn);
    
    // Reset for next turn
    gameState.playersPlayedThisTurn.clear();
    gameState.buttonsUsedThisTurn.clear();
    
    // Re-enable all buttons
    for (let i = 0; i < 4; i++) {
        for (let btn = 1; btn <= 4; btn++) {
            const button = document.getElementById(`player${i}-btn${btn}`);
            if (button) {
                button.disabled = false;
            }
        }
    }
    
    saveGameState();
}

// Add turn to history
function addToHistory(turnNum) {
    const historyContent = document.getElementById('historyContent');
    
    // Remove empty message if exists
    const emptyMsg = historyContent.querySelector('.empty-history');
    if (emptyMsg) {
        emptyMsg.remove();
    }
    
    const entry = document.createElement('div');
    entry.className = 'history-entry';
    
    let html = `<div class="history-turn">═══ Turn ${turnNum} ═══</div>`;
    gameState.players.forEach((player, index) => {
        const score = player.score;
        const className = score >= 0 ? 'positive' : 'negative';
        html += `<div class="history-player ${className}">${player.name}: ${score}</div>`;
    });
    
    entry.innerHTML = html;
    historyContent.appendChild(entry);
    historyContent.scrollTop = historyContent.scrollHeight;
}

// Update score display
function updateScoreDisplay(playerIndex) {
    const scoreEl = document.getElementById(`score-${playerIndex}`);
    const score = gameState.players[playerIndex].score;
    
    scoreEl.textContent = score;
    scoreEl.className = 'score-value';
    if (score > 0) scoreEl.classList.add('positive');
    if (score < 0) scoreEl.classList.add('negative');
}

// Update total sum
function updateTotalSum() {
    const total = gameState.players.reduce((sum, p) => sum + p.score, 0);
    const totalEl = document.getElementById('totalSum');
    
    totalEl.textContent = total;
    totalEl.className = 'total-value';
    if (total < 0) totalEl.classList.add('negative');
}

// Update player name
function updatePlayerName(index, newName) {
    if (newName.trim()) {
        gameState.players[index].name = newName.trim();
        saveGameState();
    }
}

// Undo last turn
function undoLastTurn() {
    if (gameState.currentTurn === 0) {
        alert('Chưa có turn nào để xóa!');
        return;
    }
    
    if (gameState.playersPlayedThisTurn.size > 0) {
        alert('Vui lòng hoàn thành turn hiện tại trước khi xóa turn trước đó!');
        return;
    }
    
    if (!confirm(`Bạn có chắc muốn xóa Turn ${gameState.currentTurn}?\nĐiểm sẽ trở về sau Turn ${gameState.currentTurn - 1}.`)) {
        return;
    }
    
    // Remove last turn
    gameState.turnHistory.pop();
    
    // Restore scores
    if (gameState.turnHistory.length > 0) {
        const prevState = gameState.turnHistory[gameState.turnHistory.length - 1];
        gameState.players.forEach((player, i) => {
            player.score = prevState.scores[i];
        });
    } else {
        gameState.players.forEach(player => player.score = 0);
    }
    
    // Update displays
    gameState.players.forEach((_, i) => updateScoreDisplay(i));
    updateTotalSum();
    
    // Decrease turn counter
    gameState.currentTurn--;
    document.getElementById('turnLabel').textContent = `Turn: ${gameState.currentTurn}`;
    
    // Rebuild history
    rebuildHistory();
    
    saveGameState();
}

// Rebuild history display
function rebuildHistory() {
    const historyContent = document.getElementById('historyContent');
    historyContent.innerHTML = '';
    
    if (gameState.turnHistory.length === 0) {
        historyContent.innerHTML = '<p class="empty-history">Chưa có lịch sử</p>';
        return;
    }
    
    gameState.turnHistory.forEach(snapshot => {
        const entry = document.createElement('div');
        entry.className = 'history-entry';
        
        let html = `<div class="history-turn">═══ Turn ${snapshot.turn} ═══</div>`;
        gameState.players.forEach((player, index) => {
            const score = snapshot.scores[index];
            const className = score >= 0 ? 'positive' : 'negative';
            html += `<div class="history-player ${className}">${player.name}: ${score}</div>`;
        });
        
        entry.innerHTML = html;
        historyContent.appendChild(entry);
    });
    
    historyContent.scrollTop = historyContent.scrollHeight;
}

// Reset all
function resetAll() {
    if (!confirm('Bạn có chắc muốn reset tất cả điểm và lịch sử về 0?')) {
        return;
    }
    
    // Reset game state
    gameState.players.forEach(player => player.score = 0);
    gameState.currentTurn = 0;
    gameState.playersPlayedThisTurn.clear();
    gameState.buttonsUsedThisTurn.clear();
    gameState.turnHistory = [];
    
    // Update displays
    gameState.players.forEach((_, i) => updateScoreDisplay(i));
    updateTotalSum();
    document.getElementById('turnLabel').textContent = 'Turn: 0';
    
    // Re-enable all buttons
    for (let i = 0; i < 4; i++) {
        for (let btn = 1; btn <= 4; btn++) {
            const button = document.getElementById(`player${i}-btn${btn}`);
            if (button) {
                button.disabled = false;
            }
        }
    }
    
    // Clear history
    const historyContent = document.getElementById('historyContent');
    historyContent.innerHTML = '<p class="empty-history">Chưa có lịch sử</p>';
    
    saveGameState();
}

// Save game state to localStorage
function saveGameState() {
    try {
        localStorage.setItem('scoreCalculatorState', JSON.stringify({
            players: gameState.players,
            currentTurn: gameState.currentTurn,
            turnHistory: gameState.turnHistory
        }));
    } catch (e) {
        console.error('Failed to save game state:', e);
    }
}

// Load game state from localStorage
function loadGameState() {
    try {
        const saved = localStorage.getItem('scoreCalculatorState');
        if (saved) {
            const data = JSON.parse(saved);
            
            // Restore player data
            data.players.forEach((player, i) => {
                gameState.players[i].name = player.name;
                gameState.players[i].score = player.score;
            });
            
            gameState.currentTurn = data.currentTurn || 0;
            gameState.turnHistory = data.turnHistory || [];
            
            // Update displays
            renderPlayers();
            gameState.players.forEach((_, i) => updateScoreDisplay(i));
            updateTotalSum();
            document.getElementById('turnLabel').textContent = `Turn: ${gameState.currentTurn}`;
            rebuildHistory();
        }
    } catch (e) {
        console.error('Failed to load game state:', e);
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
