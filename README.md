# 🎲 Rummikub Timer

A web-based timer application designed specifically for Rummikub games, helping players manage turn time limits and track game progress.

## Features

### Current Features
- ✅ **Player Management** - Support for 2-6 players
- ✅ **Customizable Time Limits** - Set turn duration from 10 to 300 seconds
- ✅ **Player Customization** - Optional player names and color assignments
- ✅ **Visual Timer** - Large, easy-to-read countdown display
- ✅ **Automatic Player Rotation** - Seamless turn progression
- ✅ **Pause/Resume** - Control game flow as needed
- ✅ **Time Tracking** - Monitor total time spent per player
- ✅ **Round Counter** - Keep track of game rounds
- ✅ **Audio Alerts** - Sound notification when time runs out
- ✅ **Warning Animation** - Visual alert at 10 seconds remaining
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

## Getting Started

1. Open `index.html` in your web browser
2. Configure your game:
   - Select number of players (2-6)
   - Set time limit per turn
   - Adjust sound settings (enable/disable, volume)
   - Optionally add player names and choose colors
3. Click "Start Game" to begin
4. Use "Next Player" to advance turns or let the timer expire automatically
5. Pause/Resume as needed during gameplay
6. Click 📊 to view statistics or ⚙️ to adjust settings during gameplay
7. Export game data to CSV from the statistics modal

### PWA Installation
- On mobile: Tap "Add to Home Screen" from your browser menu
- On desktop Chrome/Edge: Look for the install icon in the address bar

## Planned Improvements

### Medium Priority
- [ ] **Enhanced Timer Features** - Add extra time button (+10s, +30s), warning threshold customization, overtime tracking, progressive time decrease per round
- [ ] **Themes & Customization** - Dark mode, multiple color themes (classic, neon, minimal), font size adjustment, fullscreen mode
- [ ] **Advanced Player Management** - Skip player option, eliminate player mid-game, player avatars/icons, team mode (pairs)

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
