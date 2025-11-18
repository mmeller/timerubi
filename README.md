# 🎲 Rummikub Timer

A web-based timer application designed specifically for Rummikub games, helping players manage turn time limits and track game progress.

## Features

### Current Features

- ✅ **Player Management** - Support for 2-6 players
- ✅ **Customizable Time Limits** - Set turn duration from 10 to 300 seconds (default 30s)
- ✅ **Player Customization** - Optional player names and color assignments
- ✅ **Visual Timer** - Large, easy-to-read countdown display with overtime tracking
- ✅ **Automatic Player Rotation** - Seamless turn progression
- ✅ **Pause/Resume** - Control game flow as needed
- ✅ **Time Tracking** - Monitor total time spent per player
- ✅ **Round Counter** - Keep track of game rounds
- ✅ **Audio Alerts** - Sound notification when time runs out
- ✅ **Warning Animation** - Customizable warning threshold (default 10s)
- ✅ **Responsive Design** - Works on desktop and mobile devices
- ✅ **Sound Settings** - Volume control and enable/disable sound options
- ✅ **Game Statistics** - Track fastest/slowest turns, average time per player, detailed turn history
- ✅ **CSV Export** - Export complete game statistics to CSV file
- ✅ **Auto-Save** - Automatic game state persistence using localStorage
- ✅ **Resume Game** - Continue where you left off after page reload
- ✅ **Settings Modal** - In-game settings control (sound, volume, sleep prevention)
- ✅ **Statistics Modal** - View detailed player performance metrics
- ✅ **PWA Support** - Install as Progressive Web App (Add to Home Screen)
- ✅ **Wake Lock** - Prevent screen sleep during gameplay (mobile)
- ✅ **Enhanced Timer Controls** - Add extra time (+10s, +30s buttons)
- ✅ **Progressive Time Mode** - Decrease time limit by 5s each round
- ✅ **Overtime Tracking** - Track overtime with auto-advance after 5 seconds
- ✅ **Theme System** - Multiple themes (Default, Dark Mode, Neon, Minimal)
- ✅ **Font Size Adjustment** - Small, Medium, Large options
- ✅ **Fullscreen Mode** - Toggle fullscreen for immersive experience
- ✅ **Eliminate Player** - Remove players mid-game
- ✅ **Continuous Alarm Sound** - Alert sound plays continuously during last 3 seconds
- ✅ **Click-to-Advance Timer** - Click on timer display to advance to next player
- ✅ **Smart Warning Indicator** - Warning stops blinking when time extended above threshold
- ✅ **End Game Scoring** - Complete game with Rummikub scoring rules and results tracking
- ✅ **Lifetime Statistics** - Track cumulative stats across all games (small points, big points, win rate)

## Getting Started

1. Open `index.html` in your web browser
2. Configure your game:
   - Select number of players (2-6)
   - Set time limit per turn (default: 30 seconds)
   - Set warning threshold for timer alerts
   - Enable progressive time mode for increasing difficulty
   - Choose a theme (Default, Dark, Neon, Minimal)
   - Adjust sound settings (enable/disable, volume)
   - Optionally add player names and choose colors
3. Click "Start Game" to begin
4. During gameplay:
   - Use "Next Player" to advance turns manually
   - **Click on the timer display** to quickly advance to next player
   - Click "Pause" to pause the timer
   - Use "+10s" or "+30s" buttons to add extra time (warning stops if time > threshold)
   - Click 📊 to view detailed statistics (current game + lifetime stats)
   - Click ⚙️ to adjust settings (sound, fullscreen, font size)
   - Continuous alarm sounds during the last 3 seconds of each turn
5. Click "End Game" to finish and calculate final scores based on Rummikub rules
6. Export game data to CSV from the statistics modal

### PWA Installation

- On mobile: Tap "Add to Home Screen" from your browser menu
- On desktop Chrome/Edge: Look for the install icon in the address bar

## Rummikub Scoring System

The app implements official Rummikub scoring rules:

1. Players enter their remaining tile values at game end
2. The winner (with 0 tiles remaining) receives points equal to the sum of all other players' tile values
3. Losing players receive negative points equal to their remaining tile values
4. Final standings show rankings with medals (🥇🥈🥉)
5. Game results are automatically saved to browser history (last 50 games retained)

### Lifetime Statistics

The app tracks cumulative statistics across all games:

- **Games Played** - Total number of completed games
- **Wins** - Number of games won
- **Win Rate** - Percentage of games won
- **Small Points** - Cumulative tile values left at end of games (negative score)
- **Big Points** - Cumulative winning bonuses (positive score)
- **Total Score** - Overall lifetime score (Big Points - Small Points)

Lifetime statistics persist across browser sessions and can be viewed in the statistics modal. Use the "Clear Lifetime Stats" button to reset all lifetime data.

## Planned Improvements

### Nice to Have

- [ ] **Game Modes and Variants** - Speed mode (decreasing time), sudden death (one mistake = out), practice mode (no timer pressure), tournament mode
- [ ] **Timer Visualizations** - Circular progress bar, animated countdown, color gradient based on time remaining, confetti on round completion
- [ ] **Multi-language Support** - Add i18n framework, support English, Spanish, German, French, Polish languages
- [ ] **Social Features** - Share results on social media, leaderboard for multiple games, player profiles with win/loss records
- [ ] **Accessibility Improvements** - Screen reader support, keyboard shortcuts, high contrast mode, larger touch targets, ARIA labels

## Technology Stack

- HTML5
- CSS3 (with animations and gradients)
- Vanilla JavaScript (ES6+)
- Web Audio API (for sound alerts)
- LocalStorage API (for game state persistence)
- Wake Lock API (for screen sleep prevention)
- PWA (Progressive Web App) capabilities

## Browser Compatibility

Works in all modern browsers that support:

- ES6 JavaScript
- CSS Grid and Flexbox
- Web Audio API

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use and modify as needed.
