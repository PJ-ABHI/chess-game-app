<script lang="ts">
    import { ChessGame } from "$lib/game.svelte";
    import Board from "$lib/components/Board.svelte";
    import GameSetup from "$lib/components/GameSetup.svelte";
    import {
        RefreshCw,
        Trophy,
        AlertTriangle,
        User,
        Cpu,
        Lightbulb,
    } from "lucide-svelte";

    // Create game instance
    const game = new ChessGame();

    // Status Text
    let statusText = $derived.by(() => {
        if (game.inCheckmate) {
            const winner =
                game.turn === "w"
                    ? game.blackPlayer.name
                    : game.whitePlayer.name;
            return `Checkmate! ${winner} wins!`;
        }
        if (game.inDraw) return "Draw!";
        if (game.inCheck) return "Check!";

        const currentPlayer =
            game.turn === "w" ? game.whitePlayer : game.blackPlayer;
        return `${currentPlayer.name}'s Turn`;
    });
</script>

<div class="layout">
    <main class="game-area">
        <h1>Svelte Chess</h1>

        {#if game.status === "setup"}
            <GameSetup onStart={(w, b) => game.startGame(w, b)} />
        {:else}
            <Board {game} />
        {/if}
    </main>

    {#if game.status === "playing"}
        <aside class="sidebar">
            <div class="panel status-panel">
                <div
                    class="turn-indicator {game.turn === 'w'
                        ? 'turn-white'
                        : 'turn-black'}"
                >
                    {#if game.inCheckmate}
                        <Trophy size={24} />
                    {:else if game.inCheck}
                        <AlertTriangle size={24} />
                    {/if}
                    <h2>{statusText}</h2>
                </div>

                <div class="player-vs">
                    <div class="p-badge" class:active={game.turn === "w"}>
                        {#if game.whitePlayer.type === "human"}<User
                                size={14}
                            />{:else}<Cpu size={14} />{/if}
                        {game.whitePlayer.name}
                    </div>
                    <span>vs</span>
                    <div class="p-badge" class:active={game.turn === "b"}>
                        {#if game.blackPlayer.type === "human"}<User
                                size={14}
                            />{:else}<Cpu size={14} />{/if}
                        {game.blackPlayer.name}
                    </div>
                </div>

                <div class="actions">
                    <button
                        onclick={() => game.suggestHint()}
                        class="btn-hint"
                        disabled={game.isGameOver}
                    >
                        <Lightbulb size={18} /> Hint
                    </button>
                    <button onclick={() => game.reset()} class="btn-reset">
                        <RefreshCw size={18} /> New Game
                    </button>
                </div>
            </div>

            <div class="panel history-panel">
                <h3>History</h3>
                <div class="history-list">
                    {#if game.history.length === 0}
                        <p class="empty-history">Game started</p>
                    {/if}
                    <div class="moves-grid">
                        {#each game.history as move, i}
                            {#if i % 2 === 0}
                                <div class="move-number">
                                    {Math.floor(i / 2) + 1}.
                                </div>
                            {/if}
                            <div class="move-san">{move.san}</div>
                        {/each}
                    </div>
                </div>
            </div>

            <div class="panel info-panel">
                <p>
                    FEN: <input
                        readonly
                        value={game.fen}
                        onclick={(e) => e.currentTarget.select()}
                    />
                </p>
            </div>
        </aside>
    {/if}
</div>

<style>
    main.game-area {
        flex: 2;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
    }

    h1 {
        font-size: 2.5rem;
        background: linear-gradient(to right, #ffffff, #a0a0a0);
        background-clip: text;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 1rem;
    }

    .sidebar {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        min-width: 300px;
        animation: slideIn 0.3s ease-out;
    }

    @media (max-width: 768px) {
        .sidebar {
            min-width: 100%;
            width: 100%;
        }
        main.game-area {
            width: 100%;
        }
    }

    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    .panel {
        background: var(--bg-panel);
        border-radius: 12px;
        padding: 1.5rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.05);
    }

    .status-panel {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        align-items: center;
        text-align: center;
    }

    .turn-indicator {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.05);
        width: 100%;
        justify-content: center;
        transition: background 0.3s;
    }

    .turn-white {
        border-left: 4px solid #fff;
    }
    .turn-black {
        border-left: 4px solid #555;
    }

    .player-vs {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        width: 100%;
        justify-content: space-between;
        font-size: 0.9rem;
        color: var(--text-muted);
    }

    .p-badge {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 4px 8px;
        border-radius: 4px;
        transition: all 0.2s;
    }
    .p-badge.active {
        background: rgba(255, 255, 255, 0.1);
        color: white;
        font-weight: bold;
    }

    .btn-hint {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: linear-gradient(135deg, #ffd700, #ffa500);
        color: #000;
        width: 100%;
        justify-content: center;
        padding: 0.8rem;
        margin-bottom: 0.5rem;
        font-weight: bold;
    }
    .btn-hint:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        filter: grayscale(1);
    }

    .btn-reset {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: linear-gradient(135deg, #444, #222);
        width: 100%;
        justify-content: center;
        padding: 0.8rem;
    }

    .history-panel {
        flex: 1;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        max-height: 400px;
    }

    .history-list {
        overflow-y: auto;
        flex: 1;
        padding-right: 0.5rem;
        margin-top: 1rem;
    }

    .moves-grid {
        display: grid;
        grid-template-columns: 30px 1fr 1fr;
        gap: 0.5rem;
        font-family: monospace;
        font-size: 1.1rem;
    }

    .move-number {
        color: var(--text-muted);
        text-align: right;
    }

    .move-san {
        background: rgba(255, 255, 255, 0.05);
        padding: 2px 6px;
        border-radius: 4px;
        text-align: center;
    }

    .empty-history {
        color: var(--text-muted);
        text-align: center;
        font-style: italic;
    }

    .info-panel input {
        width: 100%;
        background: rgba(0, 0, 0, 0.2);
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: var(--text-muted);
        padding: 0.5rem;
        border-radius: 4px;
        font-family: monospace;
        font-size: 0.8rem;
    }

    /* Scrollbar styling */
    .history-list::-webkit-scrollbar {
        width: 6px;
    }
    .history-list::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.1);
    }
    .history-list::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.2);
        border-radius: 3px;
    }
</style>
