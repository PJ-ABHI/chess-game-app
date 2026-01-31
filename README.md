# Svelte Chess App

A modern, premium Chess application built with Svelte 5 and Chess.js.

## Features

- **Full Chess Logic**: Powered by `chess.js`, supporting all standard rules including castling, en passant, and checkmate detection.
- **Svelte 5 Runes**: Utilizes the latest Svelte 5 reactivity model for performant state management.
- **Interactive Board**:
  - Drag-and-drop feel (via click-click).
  - Legal move highlighting (dots for moves, circles for captures).
  - Selected piece highlighting.
  - Check/Checkmate indicators.
- **Game Info**:
  - Turn indicator.
  - Move history (SAN format).
  - FEN string display.
- **Premium UI**:
  - Dark mode aesthetic.
  - Glassmorphism effects.
  - Responsive design.

## How to Run

1.  **Install Dependencies** (if not already done):
    ```bash
    npm install
    ```

2.  **Start Development Server**:
    ```bash
    npm run dev -- --open
    ```

3.  **Build for Production**:
    ```bash
    npm run build
    ```

## Controls

- Click a piece to select it.
- Click a valid target square (highlighted) to move.
- Click "New Game" to reset the board.

## Tech Stack

- **Framework**: SvelteKit (Svelte 5)
- **Logic**: Chess.js
- **Icons**: Lucide-svelte
- **Styles**: Vanilla CSS (Custom Properties)
