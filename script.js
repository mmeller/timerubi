// Game state
let gameState = {
    players: [],
    currentPlayerIndex: 0,
    timeLimit: 30,
    timeRemaining: 30,
    round: 1,
    isPaused: false,
    timerInterval: null,
    turnHistory: [],
    soundEnabled: true,
    volume: 0.5,
    warningThreshold: 10,
    progressiveTime: false,
    overtimeSeconds: 0
};

// Settings state
let settings = {
    soundEnabled: true,
    volume: 50,
    preventSleep: true,
    theme: 'default',
    fontSize: 'medium'
};

// Wake Lock API
let wakeLock = null;

// Alarm sound state
let alarmAudioContext = null;
let alarmOscillator = null;
let alarmGainNode = null;

// Default colors for players
const defaultColors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F'];

// DOM Elements
const setupScreen = document.getElementById('setupScreen');
const gameScreen = document.getElementById('gameScreen');
const playerCountInput = document.getElementById('playerCount');
const timeLimitInput = document.getElementById('timeLimit');
const useNamesCheckbox = document.getElementById('useNames');
const playerNamesSection = document.getElementById('playerNamesSection');
const playerInputsDiv = document.getElementById('playerInputs');
const startGameBtn = document.getElementById('startGame');
const resetGameBtn = document.getElementById('resetGame');
const pauseBtn = document.getElementById('pauseBtn');
const nextPlayerBtn = document.getElementById('nextPlayerBtn');
const currentPlayerDiv = document.getElementById('currentPlayer');
const timeRemainingDiv = document.getElementById('timeRemaining');
const roundNumberSpan = document.getElementById('roundNumber');
const playersListDiv = document.getElementById('playersList');
const timerDisplay = document.querySelector('.timer-display');
const soundEnabledCheckbox = document.getElementById('soundEnabled');
const volumeSlider = document.getElementById('volume');
const volumeValue = document.getElementById('volumeValue');
const statsBtn = document.getElementById('statsBtn');
const settingsBtn = document.getElementById('settingsBtn');
const statsModal = document.getElementById('statsModal');
const settingsModal = document.getElementById('settingsModal');
const statsContent = document.getElementById('statsContent');
const exportStatsBtn = document.getElementById('exportStats');
const gameSoundEnabled = document.getElementById('gameSoundEnabled');
const gameVolume = document.getElementById('gameVolume');
const gameVolumeValue = document.getElementById('gameVolumeValue');
const preventSleepCheckbox = document.getElementById('preventSleep');
const modalCloses = document.querySelectorAll('.modal-close');
const warningThresholdInput = document.getElementById('warningThreshold');
const progressiveTimeCheckbox = document.getElementById('progressiveTime');
const themeSelect = document.getElementById('theme');
const addTime10Btn = document.getElementById('addTime10');
const addTime30Btn = document.getElementById('addTime30');
const subtractTime3Btn = document.getElementById('subtractTime3');
const subtractTime5Btn = document.getElementById('subtractTime5');
const fontSizeSelect = document.getElementById('fontSize');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const playerModal = document.getElementById('playerModal');
const playerManagementList = document.getElementById('playerManagementList');
const endGameBtn = document.getElementById('endGameBtn');
const calculateResultsBtn = document.getElementById('calculateResultsBtn');
const finishGameBtn = document.getElementById('finishGameBtn');

// Event Listeners
playerCountInput.addEventListener('change', generatePlayerInputs);
useNamesCheckbox.addEventListener('change', togglePlayerNames);
startGameBtn.addEventListener('click', startGame);
resetGameBtn.addEventListener('click', resetGame);
pauseBtn.addEventListener('click', togglePause);
nextPlayerBtn.addEventListener('click', nextPlayer);
soundEnabledCheckbox.addEventListener('change', updateSoundSettings);
volumeSlider.addEventListener('input', updateVolume);
statsBtn.addEventListener('click', showStats);
settingsBtn.addEventListener('click', showSettings);
exportStatsBtn.addEventListener('click', exportToCSV);
gameSoundEnabled.addEventListener('change', updateGameSoundSettings);
gameVolume.addEventListener('input', updateGameVolume);
preventSleepCheckbox.addEventListener('change', updateSleepSettings);
themeSelect.addEventListener('change', updateTheme);
addTime10Btn.addEventListener('click', () => addExtraTime(10));
addTime30Btn.addEventListener('click', () => addExtraTime(30));
subtractTime3Btn.addEventListener('click', () => subtractTime(3));
subtractTime5Btn.addEventListener('click', () => subtractTime(5));
fontSizeSelect.addEventListener('change', updateFontSize);
fullscreenBtn.addEventListener('click', toggleFullscreen);
timerDisplay.addEventListener('click', () => {
    if (gameState.players.length > 0 && !gameState.isPaused) {
        nextPlayer();
    }
});
endGameBtn.addEventListener('click', showEndGameModal);
calculateResultsBtn.addEventListener('click', calculateEndGameResults);
finishGameBtn.addEventListener('click', finishEndGame);

// Close modals
modalCloses.forEach(close => {
    close.addEventListener('click', (e) => {
        e.target.closest('.modal').classList.remove('active');
    });
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// Initialize
generatePlayerInputs();
loadSettings();
loadGameState();
applyTheme();
applyFontSize();

function togglePlayerNames() {
    if (useNamesCheckbox.checked) {
        playerNamesSection.classList.remove('hidden');
        generatePlayerInputs();
    } else {
        playerNamesSection.classList.add('hidden');
    }
}

function generatePlayerInputs() {
    const count = parseInt(playerCountInput.value);
    playerInputsDiv.innerHTML = '';
    
    for (let i = 0; i < count; i++) {
        const playerInput = document.createElement('div');
        playerInput.className = 'player-input';
        playerInput.innerHTML = `
            <input type="text" 
                   placeholder="Player ${i + 1}" 
                   value="Player ${i + 1}"
                   data-player-index="${i}">
            <input type="color" 
                   value="${defaultColors[i]}"
                   data-player-index="${i}">
        `;
        playerInputsDiv.appendChild(playerInput);
    }
}

function startGame() {
    const playerCount = parseInt(playerCountInput.value);
    const timeLimit = parseInt(timeLimitInput.value);
    const warningThreshold = parseInt(warningThresholdInput.value);
    const progressiveTime = progressiveTimeCheckbox.checked;
    
    // Validate inputs
    if (playerCount < 2 || playerCount > 6) {
        alert('Please select 2-6 players');
        return;
    }
    
    if (timeLimit < 10) {
        alert('Time limit must be at least 10 seconds');
        return;
    }
    
    // Initialize players
    gameState.players = [];
    for (let i = 0; i < playerCount; i++) {
        let playerName = `Player ${i + 1}`;
        let playerColor = defaultColors[i];
        
        if (useNamesCheckbox.checked) {
            const nameInput = playerInputsDiv.querySelector(`input[type="text"][data-player-index="${i}"]`);
            const colorInput = playerInputsDiv.querySelector(`input[type="color"][data-player-index="${i}"]`);
            playerName = nameInput.value.trim() || `Player ${i + 1}`;
            playerColor = colorInput.value;
        }
        
        gameState.players.push({
            name: playerName,
            color: playerColor,
            totalTime: 0,
            turnCount: 0,
            fastestTurn: Infinity,
            slowestTurn: 0,
            eliminated: false
        });
    }
    
    gameState.timeLimit = timeLimit;
    gameState.timeRemaining = timeLimit;
    gameState.currentPlayerIndex = 0;
    gameState.round = 1;
    gameState.isPaused = false;
    gameState.turnHistory = [];
    gameState.soundEnabled = settings.soundEnabled;
    gameState.volume = settings.volume / 100;
    gameState.warningThreshold = warningThreshold;
    gameState.progressiveTime = progressiveTime;
    gameState.overtimeSeconds = 0;
    
    // Switch screens
    setupScreen.classList.remove('active');
    gameScreen.classList.add('active');
    
    // Update display
    updateDisplay();
    startTimer();
    saveGameState();
    requestWakeLock();
}

function startTimer() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
    
    gameState.timerInterval = setInterval(() => {
        if (!gameState.isPaused) {
            gameState.timeRemaining--;
            gameState.players[gameState.currentPlayerIndex].totalTime++;
            
            updateDisplay();
            saveGameState();
            
            // Start continuous alarm 3 seconds before end
            if (gameState.timeRemaining === 3) {
                playAlarmSound();
            }
            
            if (gameState.timeRemaining <= gameState.warningThreshold && gameState.timeRemaining > 0) {
                timerDisplay.classList.add('warning');
            }
            
            // Auto-advance when time runs out (no overtime allowed)
            if (gameState.timeRemaining <= 0) {
                stopAlarmSound();
                playTimeUpSound();
                nextPlayer();
            }
        }
    }, 1000);
}

function updateDisplay() {
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    
    // Update current player
    currentPlayerDiv.textContent = currentPlayer.name;
    currentPlayerDiv.style.color = currentPlayer.color;
    
    // Update time
    timeRemainingDiv.textContent = gameState.timeRemaining;
    
    // Update round
    roundNumberSpan.textContent = gameState.round;
    
    // Update players list
    playersListDiv.innerHTML = '';
    gameState.players.forEach((player, index) => {
        const playerItem = document.createElement('div');
        playerItem.className = 'player-item';
        if (index === gameState.currentPlayerIndex) {
            playerItem.classList.add('active');
        }
        if (player.eliminated) {
            playerItem.classList.add('eliminated');
        }
        
        playerItem.innerHTML = `
            <div class="player-name">
                <div class="player-color" style="background-color: ${player.color}"></div>
                ${player.name}${player.eliminated ? ' (Eliminated)' : ''}
            </div>
            <div class="player-stats">
                Total: ${formatTime(player.totalTime)}
            </div>
        `;
        playersListDiv.appendChild(playerItem);
    });
    
    // Update pause button
    pauseBtn.textContent = gameState.isPaused ? 'Resume' : 'Pause';
}

function nextPlayer() {
    stopAlarmSound();
    timerDisplay.classList.remove('warning');
    
    // Record turn stats
    const turnTime = gameState.timeLimit - gameState.timeRemaining;
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    
    if (!currentPlayer.eliminated) {
        currentPlayer.turnCount++;
        currentPlayer.fastestTurn = Math.min(currentPlayer.fastestTurn, turnTime);
        currentPlayer.slowestTurn = Math.max(currentPlayer.slowestTurn, turnTime);
        
        gameState.turnHistory.push({
            player: currentPlayer.name,
            round: gameState.round,
            turnTime: turnTime,
            overtime: gameState.overtimeSeconds,
            timestamp: new Date().toISOString()
        });
    }
    
    // Find next non-eliminated player
    let nextIndex = gameState.currentPlayerIndex;
    let attempts = 0;
    do {
        nextIndex = (nextIndex + 1) % gameState.players.length;
        attempts++;
        if (attempts > gameState.players.length) {
            alert('All players eliminated!');
            resetGame();
            return;
        }
    } while (gameState.players[nextIndex].eliminated);
    
    gameState.currentPlayerIndex = nextIndex;
    
    // Check if round is complete (all active players have played)
    const activePlayers = gameState.players.filter(p => !p.eliminated);
    if (gameState.currentPlayerIndex === 0 || (nextIndex === 0 && activePlayers.length > 0)) {
        gameState.round++;
        
        // Apply progressive time decrease
        if (gameState.progressiveTime && gameState.timeLimit > 15) {
            gameState.timeLimit = Math.max(15, gameState.timeLimit - 5);
        }
    }
    
    // Reset timer
    gameState.timeRemaining = gameState.timeLimit;
    gameState.isPaused = false;
    gameState.overtimeSeconds = 0;
    
    updateDisplay();
    saveGameState();
}

function togglePause() {
    gameState.isPaused = !gameState.isPaused;
    updateDisplay();
    saveGameState();
}

function resetGame() {
    if (confirm('Are you sure you want to start a new game?')) {
        if (gameState.timerInterval) {
            clearInterval(gameState.timerInterval);
        }
        
        setupScreen.classList.add('active');
        gameScreen.classList.remove('active');
        timerDisplay.classList.remove('warning');
        
        // Reset state
        gameState = {
            players: [],
            currentPlayerIndex: 0,
            timeLimit: 60,
            timeRemaining: 60,
            round: 1,
            isPaused: false,
            timerInterval: null,
            turnHistory: [],
            soundEnabled: settings.soundEnabled,
            volume: settings.volume / 100,
            warningThreshold: 10,
            progressiveTime: false,
            overtimeSeconds: 0
        };
        
        clearGameState();
        releaseWakeLock();
    }
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function playTimeUpSound() {
    if (!gameState.soundEnabled) return;
    
    // Create a simple beep sound using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(gameState.volume * 0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
        console.log('Audio not supported');
    }
}

function playAlarmSound() {
    if (!gameState.soundEnabled) return;
    
    // Stop any existing alarm
    stopAlarmSound();
    
    // Create a continuous pulsing alarm sound
    try {
        alarmAudioContext = new (window.AudioContext || window.webkitAudioContext)();
        alarmOscillator = alarmAudioContext.createOscillator();
        alarmGainNode = alarmAudioContext.createGain();
        
        alarmOscillator.connect(alarmGainNode);
        alarmGainNode.connect(alarmAudioContext.destination);
        
        alarmOscillator.frequency.value = 1000;
        alarmOscillator.type = 'square';
        
        // Create pulsing effect by modulating gain
        const now = alarmAudioContext.currentTime;
        alarmGainNode.gain.setValueAtTime(0, now);
        
        // Pulse every 0.5 seconds
        for (let i = 0; i < 6; i++) {
            const pulseStart = now + (i * 0.5);
            alarmGainNode.gain.setValueAtTime(gameState.volume * 0.3, pulseStart);
            alarmGainNode.gain.exponentialRampToValueAtTime(0.01, pulseStart + 0.2);
        }
        
        alarmOscillator.start(now);
        alarmOscillator.stop(now + 3); // Stop after 3 seconds
    } catch (e) {
        console.log('Audio not supported');
    }
}

function stopAlarmSound() {
    if (alarmOscillator) {
        try {
            alarmOscillator.stop();
        } catch (e) {
            // Already stopped
        }
        alarmOscillator = null;
    }
    if (alarmAudioContext) {
        try {
            alarmAudioContext.close();
        } catch (e) {
            // Already closed
        }
        alarmAudioContext = null;
    }
    alarmGainNode = null;
}

// Settings functions
function updateSoundSettings() {
    settings.soundEnabled = soundEnabledCheckbox.checked;
    saveSettings();
}

function updateVolume() {
    settings.volume = parseInt(volumeSlider.value);
    volumeValue.textContent = settings.volume + '%';
    saveSettings();
}

function updateGameSoundSettings() {
    settings.soundEnabled = gameSoundEnabled.checked;
    gameState.soundEnabled = settings.soundEnabled;
    saveSettings();
}

function updateGameVolume() {
    settings.volume = parseInt(gameVolume.value);
    gameVolumeValue.textContent = settings.volume + '%';
    gameState.volume = settings.volume / 100;
    saveSettings();
}

function updateSleepSettings() {
    settings.preventSleep = preventSleepCheckbox.checked;
    saveSettings();
    if (settings.preventSleep) {
        requestWakeLock();
    } else {
        releaseWakeLock();
    }
}

// Statistics functions
function showStats() {
    if (gameState.players.length === 0) {
        alert('No game in progress');
        return;
    }
    
    let statsHTML = '<div class="stat-card"><h4>Current Game Statistics</h4>';
    statsHTML += `<p>Total Rounds: <span class="stat-value">${gameState.round}</span></p>`;
    statsHTML += `<p>Total Turns: <span class="stat-value">${gameState.turnHistory.length}</span></p>`;
    statsHTML += '</div>';
    
    statsHTML += '<table class="stats-table"><thead><tr>';
    statsHTML += '<th>Player</th><th>Turns</th><th>Total Time</th><th>Avg Time</th><th>Fastest</th><th>Slowest</th>';
    statsHTML += '</tr></thead><tbody>';
    
    gameState.players.forEach(player => {
        const avgTime = player.turnCount > 0 ? Math.round(player.totalTime / player.turnCount) : 0;
        const fastest = player.fastestTurn === Infinity ? '-' : player.fastestTurn + 's';
        const slowest = player.slowestTurn === 0 ? '-' : player.slowestTurn + 's';
        
        statsHTML += '<tr>';
        statsHTML += `<td><div class="player-color" style="background-color: ${player.color}; display: inline-block; margin-right: 8px;"></div>${player.name}</td>`;
        statsHTML += `<td>${player.turnCount}</td>`;
        statsHTML += `<td>${formatTime(player.totalTime)}</td>`;
        statsHTML += `<td>${avgTime}s</td>`;
        statsHTML += `<td>${fastest}</td>`;
        statsHTML += `<td>${slowest}</td>`;
        statsHTML += '</tr>';
    });
    
    statsHTML += '</tbody></table>';
    
    // Add lifetime statistics
    const lifetimeStats = getLifetimeStats();
    const hasLifetimeStats = Object.keys(lifetimeStats).length > 0;
    
    if (hasLifetimeStats) {
        statsHTML += '<div class="stat-card" style="margin-top: 20px;"><h4>Lifetime Statistics</h4></div>';
        statsHTML += '<table class="stats-table"><thead><tr>';
        statsHTML += '<th>Player</th><th>Games</th><th>Wins</th><th>Win Rate</th><th>Small Pts</th><th>Big Pts</th><th>Total Score</th>';
        statsHTML += '</tr></thead><tbody>';
        
        // Sort by total score
        const sortedPlayers = Object.entries(lifetimeStats)
            .sort(([, a], [, b]) => b.totalScore - a.totalScore);
        
        sortedPlayers.forEach(([playerName, stats]) => {
            const winRate = stats.gamesPlayed > 0 ? ((stats.wins / stats.gamesPlayed) * 100).toFixed(1) : '0.0';
            
            statsHTML += '<tr>';
            statsHTML += `<td>${playerName}</td>`;
            statsHTML += `<td>${stats.gamesPlayed}</td>`;
            statsHTML += `<td>${stats.wins}</td>`;
            statsHTML += `<td>${winRate}%</td>`;
            statsHTML += `<td class="negative-score">-${stats.smallPoints}</td>`;
            statsHTML += `<td class="positive-score">+${stats.bigPoints}</td>`;
            statsHTML += `<td><strong>${stats.totalScore > 0 ? '+' : ''}${stats.totalScore}</strong></td>`;
            statsHTML += '</tr>';
        });
        
        statsHTML += '</tbody></table>';
        statsHTML += '<div style="margin-top: 15px; text-align: center;">';
        statsHTML += '<button onclick="clearLifetimeStats()" class="btn btn-warning" style="font-size: 0.9em;">Clear Lifetime Stats</button>';
        statsHTML += '</div>';
    }
    
    statsContent.innerHTML = statsHTML;
    statsModal.classList.add('active');
}

function showSettings() {
    gameSoundEnabled.checked = settings.soundEnabled;
    gameVolume.value = settings.volume;
    gameVolumeValue.textContent = settings.volume + '%';
    preventSleepCheckbox.checked = settings.preventSleep;
    settingsModal.classList.add('active');
}

function exportToCSV() {
    if (gameState.turnHistory.length === 0) {
        alert('No data to export');
        return;
    }
    
    let csv = 'Player,Round,Turn Time (seconds),Timestamp\n';
    
    gameState.turnHistory.forEach(turn => {
        csv += `"${turn.player}",${turn.round},${turn.turnTime},"${turn.timestamp}"\n`;
    });
    
    // Add player statistics
    csv += '\n\nPlayer Statistics\n';
    csv += 'Player,Total Turns,Total Time,Average Time,Fastest Turn,Slowest Turn\n';
    
    gameState.players.forEach(player => {
        const avgTime = player.turnCount > 0 ? (player.totalTime / player.turnCount).toFixed(2) : 0;
        const fastest = player.fastestTurn === Infinity ? 'N/A' : player.fastestTurn;
        const slowest = player.slowestTurn === 0 ? 'N/A' : player.slowestTurn;
        
        csv += `"${player.name}",${player.turnCount},${player.totalTime},${avgTime},${fastest},${slowest}\n`;
    });
    
    // Download CSV
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rummikub-stats-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// LocalStorage functions
function saveSettings() {
    localStorage.setItem('rummikub-settings', JSON.stringify(settings));
}

function loadSettings() {
    const saved = localStorage.getItem('rummikub-settings');
    if (saved) {
        const loadedSettings = JSON.parse(saved);
        settings = Object.assign(settings, loadedSettings);
        soundEnabledCheckbox.checked = settings.soundEnabled;
        volumeSlider.value = settings.volume;
        volumeValue.textContent = settings.volume + '%';
        if (themeSelect) themeSelect.value = settings.theme || 'default';
        if (fontSizeSelect) fontSizeSelect.value = settings.fontSize || 'medium';
    }
}

function saveGameState() {
    const stateToSave = {
        players: gameState.players,
        currentPlayerIndex: gameState.currentPlayerIndex,
        timeLimit: gameState.timeLimit,
        timeRemaining: gameState.timeRemaining,
        round: gameState.round,
        isPaused: gameState.isPaused,
        turnHistory: gameState.turnHistory
    };
    localStorage.setItem('rummikub-gamestate', JSON.stringify(stateToSave));
}

function loadGameState() {
    const saved = localStorage.getItem('rummikub-gamestate');
    if (saved) {
        const state = JSON.parse(saved);
        // Only load if there's an active game
        if (state.players && state.players.length > 0) {
            const resume = confirm('Resume previous game?');
            if (resume) {
                Object.assign(gameState, state);
                gameState.soundEnabled = settings.soundEnabled;
                gameState.volume = settings.volume / 100;
                gameState.timerInterval = null;
                
                setupScreen.classList.remove('active');
                gameScreen.classList.add('active');
                updateDisplay();
                startTimer();
                requestWakeLock();
            }
        }
    }
}

function clearGameState() {
    localStorage.removeItem('rummikub-gamestate');
}

// Wake Lock API for preventing screen sleep
async function requestWakeLock() {
    if (!settings.preventSleep) return;
    
    try {
        if ('wakeLock' in navigator) {
            wakeLock = await navigator.wakeLock.request('screen');
            console.log('Wake Lock activated');
            
            wakeLock.addEventListener('release', () => {
                console.log('Wake Lock released');
            });
        }
    } catch (err) {
        console.log('Wake Lock not supported:', err);
    }
}

function releaseWakeLock() {
    if (wakeLock !== null) {
        wakeLock.release()
            .then(() => {
                wakeLock = null;
            });
    }
}

// Re-request wake lock when page becomes visible
document.addEventListener('visibilitychange', async () => {
    if (wakeLock !== null && document.visibilityState === 'visible') {
        await requestWakeLock();
    }
});

// Enhanced Timer Features
function addExtraTime(seconds) {
    gameState.timeRemaining += seconds;
    
    // Stop blinking if time is now above warning threshold
    if (gameState.timeRemaining > gameState.warningThreshold) {
        timerDisplay.classList.remove('warning');
    }
    
    updateDisplay();
    saveGameState();
}

function subtractTime(seconds) {
    gameState.timeRemaining -= seconds;
    if (gameState.timeRemaining < 0) {
        gameState.timeRemaining = 0;
    }
    updateDisplay();
    saveGameState();
}

// Theme and Customization
function updateTheme() {
    settings.theme = themeSelect.value;
    saveSettings();
    applyTheme();
}

function applyTheme() {
    document.body.className = document.body.className.replace(/theme-\w+/g, '');
    if (settings.theme !== 'default') {
        document.body.classList.add(`theme-${settings.theme}`);
    }
    // Also apply font size
    applyFontSize();
}

function updateFontSize() {
    settings.fontSize = fontSizeSelect.value;
    saveSettings();
    applyFontSize();
}

function applyFontSize() {
    document.body.className = document.body.className.replace(/font-\w+/g, '');
    document.body.classList.add(`font-${settings.fontSize}`);
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            alert(`Error attempting to enable fullscreen: ${err.message}`);
        });
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
}

// Player Management
function eliminatePlayer(index) {
    if (confirm(`Eliminate ${gameState.players[index].name}?`)) {
        gameState.players[index].eliminated = true;
        
        // If current player is eliminated, move to next
        if (index === gameState.currentPlayerIndex) {
            nextPlayer();
        } else {
            updateDisplay();
            saveGameState();
        }
    }
}

function showPlayerManagement() {
    let html = '';
    gameState.players.forEach((player, index) => {
        html += `
            <div class="player-item">
                <div class="player-name">
                    <div class="player-color" style="background-color: ${player.color}"></div>
                    ${player.name}
                </div>
                ${!player.eliminated ? 
                    `<button class="btn-eliminate" onclick="eliminatePlayer(${index})">Eliminate</button>` : 
                    '<span>Eliminated</span>'
                }
            </div>
        `;
    });
    playerManagementList.innerHTML = html;
    playerModal.classList.add('active');
}

// End Game and Rummikub Scoring
function showEndGameModal() {
    if (gameState.players.length === 0) {
        alert('No game in progress');
        return;
    }
    
    // Stop timer and sounds
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
        gameState.timerInterval = null;
    }
    stopAlarmSound();
    gameState.isPaused = true;
    timerDisplay.classList.remove('warning');
    
    const endGameModal = document.getElementById('endGameModal');
    const endGameScoresDiv = document.getElementById('endGameScores');
    
    let html = '<div class="end-game-instructions"><p>Enter remaining tile values for each player. The winner should have 0.</p></div>';
    
    gameState.players.forEach((player, index) => {
        html += `
            <div class="form-group">
                <label for="score-${index}">
                    <div class="player-color" style="background-color: ${player.color}; display: inline-block; width: 12px; height: 12px; border-radius: 50%; margin-right: 8px;"></div>
                    ${player.name}:
                </label>
                <input type="number" id="score-${index}" min="0" value="0" placeholder="Tile value">
            </div>
        `;
    });
    
    endGameScoresDiv.innerHTML = html;
    endGameModal.classList.add('active');
}

function calculateEndGameResults() {
    const scores = [];
    
    // Collect scores from inputs
    gameState.players.forEach((player, index) => {
        const input = document.getElementById(`score-${index}`);
        const tileValue = parseInt(input.value) || 0;
        scores.push({
            name: player.name,
            color: player.color,
            tileValue: tileValue,
            totalTime: player.totalTime,
            isWinner: tileValue === 0
        });
    });
    
    // Find winner(s) - player(s) with 0 tiles
    const winners = scores.filter(s => s.isWinner);
    
    if (winners.length === 0) {
        alert('At least one player must have 0 tiles remaining (the winner)');
        return;
    }
    
    // Calculate total of all losers' tiles
    const totalLoserTiles = scores.reduce((sum, s) => !s.isWinner ? sum + s.tileValue : sum, 0);
    
    // According to Rummikub rules: winner gets the sum of all other players' remaining tile values
    const winnerBonus = totalLoserTiles;
    
    // Calculate final scores
    const finalResults = scores.map(s => ({
        ...s,
        finalScore: s.isWinner ? winnerBonus : -s.tileValue,
        displayScore: s.isWinner ? `+${winnerBonus}` : `-${s.tileValue}`
    }));
    
    // Sort by final score descending
    finalResults.sort((a, b) => b.finalScore - a.finalScore);
    
    // Update lifetime statistics for each player
    updateLifetimeStats(finalResults);
    
    // Save to game history
    const gameResult = {
        date: new Date().toISOString(),
        rounds: gameState.round,
        players: finalResults,
        totalTurns: gameState.turnHistory.length
    };
    
    saveGameResult(gameResult);
    
    // Display results
    displayEndGameResults(finalResults);
}

function displayEndGameResults(results) {
    const endGameModal = document.getElementById('endGameModal');
    const resultsModal = document.getElementById('endGameResultsModal');
    const resultsContent = document.getElementById('endGameResultsContent');
    
    let html = '<h3>🏆 Final Results</h3>';
    html += '<table class="stats-table"><thead><tr>';
    html += '<th>Rank</th><th>Player</th><th>Tile Value</th><th>Total Time</th><th>Score</th>';
    html += '</tr></thead><tbody>';
    
    results.forEach((result, index) => {
        const rank = index + 1;
        const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank;
        
        html += '<tr>';
        html += `<td>${medal}</td>`;
        html += `<td><div class="player-color" style="background-color: ${result.color}; display: inline-block; margin-right: 8px;"></div>${result.name}</td>`;
        html += `<td>${result.tileValue}</td>`;
        html += `<td>${formatTime(result.totalTime)}</td>`;
        html += `<td class="${result.finalScore > 0 ? 'positive-score' : 'negative-score'}">${result.displayScore}</td>`;
        html += '</tr>';
    });
    
    html += '</tbody></table>';
    
    resultsContent.innerHTML = html;
    endGameModal.classList.remove('active');
    resultsModal.classList.add('active');
}

function saveGameResult(result) {
    let history = JSON.parse(localStorage.getItem('rummikub-game-history') || '[]');
    history.push(result);
    // Keep last 50 games
    if (history.length > 50) {
        history = history.slice(-50);
    }
    localStorage.setItem('rummikub-game-history', JSON.stringify(history));
}

function finishEndGame() {
    const resultsModal = document.getElementById('endGameResultsModal');
    resultsModal.classList.remove('active');
    resetGame();
}

// Lifetime Statistics
function updateLifetimeStats(gameResults) {
    let lifetimeStats = JSON.parse(localStorage.getItem('rummikub-lifetime-stats') || '{}');
    
    gameResults.forEach(result => {
        if (!lifetimeStats[result.name]) {
            lifetimeStats[result.name] = {
                gamesPlayed: 0,
                wins: 0,
                smallPoints: 0, // Total tile points (negative)
                bigPoints: 0,   // Total winning points (positive)
                totalScore: 0
            };
        }
        
        const stats = lifetimeStats[result.name];
        stats.gamesPlayed++;
        
        if (result.isWinner) {
            stats.wins++;
            stats.bigPoints += result.finalScore;
        } else {
            stats.smallPoints += result.tileValue; // Store as positive for display
        }
        
        stats.totalScore += result.finalScore;
    });
    
    localStorage.setItem('rummikub-lifetime-stats', JSON.stringify(lifetimeStats));
}

function getLifetimeStats() {
    return JSON.parse(localStorage.getItem('rummikub-lifetime-stats') || '{}');
}

function clearLifetimeStats() {
    if (confirm('Are you sure you want to clear all lifetime statistics? This cannot be undone.')) {
        localStorage.removeItem('rummikub-lifetime-stats');
        alert('Lifetime statistics cleared');
    }
}
