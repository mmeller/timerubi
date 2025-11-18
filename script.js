// Game state
let gameState = {
    players: [],
    currentPlayerIndex: 0,
    timeLimit: 60,
    timeRemaining: 60,
    round: 1,
    isPaused: false,
    timerInterval: null
};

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

// Event Listeners
playerCountInput.addEventListener('change', generatePlayerInputs);
useNamesCheckbox.addEventListener('change', togglePlayerNames);
startGameBtn.addEventListener('click', startGame);
resetGameBtn.addEventListener('click', resetGame);
pauseBtn.addEventListener('click', togglePause);
nextPlayerBtn.addEventListener('click', nextPlayer);

// Initialize
generatePlayerInputs();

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
            totalTime: 0
        });
    }
    
    gameState.timeLimit = timeLimit;
    gameState.timeRemaining = timeLimit;
    gameState.currentPlayerIndex = 0;
    gameState.round = 1;
    gameState.isPaused = false;
    
    // Switch screens
    setupScreen.classList.remove('active');
    gameScreen.classList.add('active');
    
    // Update display
    updateDisplay();
    startTimer();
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
            
            if (gameState.timeRemaining <= 10) {
                timerDisplay.classList.add('warning');
            }
            
            if (gameState.timeRemaining <= 0) {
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
        
        playerItem.innerHTML = `
            <div class="player-name">
                <div class="player-color" style="background-color: ${player.color}"></div>
                ${player.name}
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
    timerDisplay.classList.remove('warning');
    
    gameState.currentPlayerIndex++;
    
    // Check if round is complete
    if (gameState.currentPlayerIndex >= gameState.players.length) {
        gameState.currentPlayerIndex = 0;
        gameState.round++;
    }
    
    // Reset timer
    gameState.timeRemaining = gameState.timeLimit;
    gameState.isPaused = false;
    
    updateDisplay();
}

function togglePause() {
    gameState.isPaused = !gameState.isPaused;
    updateDisplay();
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
            timerInterval: null
        };
    }
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function playTimeUpSound() {
    // Create a simple beep sound using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
        console.log('Audio not supported');
    }
}
