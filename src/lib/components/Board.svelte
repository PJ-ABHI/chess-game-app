<script lang="ts">
    import { ChessGame } from "../game.svelte";
    import Piece from "./Piece.svelte";

    let { game }: { game: ChessGame } = $props();

    const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
    const ranks = ["8", "7", "6", "5", "4", "3", "2", "1"];

    function getSquareId(i: number, j: number) {
        return files[j] + ranks[i];
    }

    function isDark(i: number, j: number) {
        return (i + j) % 2 === 1;
    }

    // Helper to check if a square is part of the hint
    function isHint(squareId: string) {
        if (!game.suggestedMove) return false;
        return (
            game.suggestedMove.from === squareId ||
            game.suggestedMove.to === squareId
        );
    }

    function handleSquareClick(i: number, j: number) {
        const squareId = getSquareId(i, j);

        // If we have a selection and this is a valid move, move
        if (game.selectedSquare && game.possibleMoves.includes(squareId)) {
            game.move(squareId);
        } else {
            // Otherwise try to select
            // Note: If we click on our own piece, we select it.
            // If we click on empty or enemy (and not a move), we deselect (handled by game logic)
            game.selectSquare(squareId as any);
        }
    }
</script>

<div class="board-container">
    <div class="board">
        {#each game.board as row, i}
            {#each row as piece, j}
                {@const squareId = getSquareId(i, j)}
                {@const isSelected = game.selectedSquare === squareId}
                {@const isPossible = game.possibleMoves.includes(squareId)}
                {@const isDarkSquare = isDark(i, j)}
                {@const inCheck =
                    piece?.type === "k" &&
                    piece?.color === game.turn &&
                    game.inCheck}
                {@const isHintSquare = isHint(squareId)}

                <div
                    class="square {isDarkSquare ? 'dark' : 'light'} {isSelected
                        ? 'selected'
                        : ''} {inCheck ? 'check' : ''} {isHintSquare
                        ? 'hint'
                        : ''}"
                    onclick={() => handleSquareClick(i, j)}
                    role="button"
                    tabindex="0"
                    onkeydown={(e) =>
                        e.key === "Enter" && handleSquareClick(i, j)}
                >
                    {#if i === 7}
                        <span
                            class="coordinate file {isDarkSquare
                                ? 'light-text'
                                : 'dark-text'}">{files[j]}</span
                        >
                    {/if}
                    {#if j === 0}
                        <span
                            class="coordinate rank {isDarkSquare
                                ? 'light-text'
                                : 'dark-text'}">{ranks[i]}</span
                        >
                    {/if}

                    {#if isPossible}
                        <div
                            class="possible-marker {piece ? 'capture' : ''}"
                        ></div>
                    {/if}

                    {#if piece}
                        <Piece type={piece.type} color={piece.color} />
                    {/if}
                </div>
            {/each}
        {/each}
    </div>
</div>

<style>
    .board-container {
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    }

    .board {
        display: grid;
        grid-template-columns: repeat(8, 1fr);
        width: 100%;
        aspect-ratio: 1; /* Keep it square */
    }

    .square {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        width: 100%;
        height: 100%;
    }

    .square.light {
        background-color: var(--board-light);
        color: var(--board-dark);
    }

    .square.dark {
        background-color: var(--board-dark);
        color: var(--board-light);
    }

    .square.selected {
        background-color: var(--selection) !important;
    }

    .square.check {
        background: radial-gradient(
            circle,
            rgba(255, 0, 0, 0.8) 0%,
            transparent 80%
        );
    }

    .square.hint {
        box-shadow: inset 0 0 0 4px #00e676; /* Green highlight for hint */
        animation: pulse 1.5s infinite;
    }

    @keyframes pulse {
        0% {
            box-shadow: inset 0 0 0 4px rgba(0, 230, 118, 0.4);
        }
        50% {
            box-shadow: inset 0 0 0 4px rgba(0, 230, 118, 1);
        }
        100% {
            box-shadow: inset 0 0 0 4px rgba(0, 230, 118, 0.4);
        }
    }

    /* Markers */
    .possible-marker {
        position: absolute;
        width: 30%;
        height: 30%;
        border-radius: 50%;
        background-color: rgba(0, 0, 0, 0.2);
        z-index: 1;
    }

    .possible-marker.capture {
        width: 100%;
        height: 100%;
        background-color: transparent;
        border: 4px solid rgba(0, 0, 0, 0.2);
        box-sizing: border-box;
    }

    /* Coordinates */
    .coordinate {
        position: absolute;
        font-size: 0.75rem;
        font-weight: bold;
        pointer-events: none;
        user-select: none;
    }

    .coordinate.file {
        bottom: 2px;
        right: 2px;
    }

    .coordinate.rank {
        top: 2px;
        left: 2px;
    }

    .light-text {
        color: var(--board-light);
    }

    .dark-text {
        color: var(--board-dark);
    }

    /* Responsive */
    @media (max-width: 500px) {
        .coordinate {
            font-size: 0.6rem;
        }
    }
</style>
