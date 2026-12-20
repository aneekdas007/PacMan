# Pac-Man

An interactive browser-based Pac-Man game built using **HTML, CSS, and Vanilla JavaScript**. The game features canvas-based rendering, ghost AI movement, collision detection, scoring, power-ups, and multiple lives.

## 🎮 Live Demo

[Play Pac-Man](https://pacman-amber-eight.vercel.app/)

## Features

- Interactive Pac-Man gameplay.
- Custom maze rendered using HTML5 Canvas.
- Four ghosts with independent movement.
- Arrow-key controls for movement.
- Collision detection with maze barriers.
- Collectible dots and power pellets.
- Power pellets temporarily turn ghosts blue, allowing Pac-Man to catch them for bonus points.
- Scoring system with a persistent high score.
- Multiple lives and collectible bonus lives.
- Win and Game Over screens with replay functionality.
- Adjustable game speed.

## Controls

| Key | Action |
|---|---|
| ↑ | Move Up |
| ↓ | Move Down |
| ← | Move Left |
| → | Move Right |
| Enter | Start the game |
| Ctrl (on intro screen) | Toggle game speed |

## Technologies Used

- HTML5
- CSS3
- JavaScript
- HTML5 Canvas API
- Local Storage API
- `requestAnimationFrame()` for game animation

## Getting Started

1. Clone the repository:

   ```bash
   git clone <[repository-url](https://github.com/aneekdas007/PacMan/)>
   ```

2. Open the project folder.
3. Open `index.html` in your browser.

No additional dependencies or installation required.

## Project Structure

```text
PacMan/
├── index.html
├── style.css
├── script.js
├── logo.png
├── pacman.png
├── bg.png
├── life.png
├── g1.png
├── g2.png
├── g3.png
├── g4.png
├── g5.png
└── g6.png
```

## Implementation Highlights

- **Canvas Rendering:** Uses two HTML5 canvases to render the maze, characters, and collectible objects.
- **Movement System:** Uses JavaScript animation frames to handle continuous character movement.
- **Collision Detection:** Detects collisions between Pac-Man, ghosts, and maze barriers.
- **Ghost Behaviour:** Ghosts move independently through available paths.
- **Game Mechanics:** Implements scoring, lives, power-ups, and game states.
- **Persistent Data:** Uses browser Local Storage to save the high score and game speed.

## Deployment

Deployed using [Vercel](https://vercel.com/).

**Live Demo:** https://pacman-amber-eight.vercel.app/

## License

No license specified.
