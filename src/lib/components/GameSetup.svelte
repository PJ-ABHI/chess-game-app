<script lang="ts">
    import type { Player } from "$lib/game.svelte";
    import { User, Cpu, Play } from "lucide-svelte";

    let { onStart } = $props<{
        onStart: (white: Player, black: Player) => void;
    }>();

    let whiteName = $state("White");
    let whiteType = $state<"human" | "ai">("human");

    let blackName = $state("Black");
    let blackType = $state<"human" | "ai">("human"); // Defaults to human for local coop, or could be ai

    function handleStart() {
        onStart(
            { name: whiteName || "White", type: whiteType },
            { name: blackName || "Black", type: blackType },
        );
    }
</script>

<div class="setup-container">
    <h2>Game Setup</h2>

    <div class="players-grid">
        <!-- White Player Setup -->
        <div class="player-card white-player">
            <h3>White Player</h3>
            <div class="input-group">
                <label for="w-name">Name</label>
                <input
                    id="w-name"
                    type="text"
                    bind:value={whiteName}
                    placeholder="Player Name"
                    maxlength="15"
                />
            </div>

            <div class="type-selector">
                <button
                    class:active={whiteType === "human"}
                    onclick={() => (whiteType = "human")}
                    aria-label="Human Player"
                >
                    <User size={20} /> Human
                </button>
                <button
                    class:active={whiteType === "ai"}
                    onclick={() => {
                        whiteType = "ai";
                        blackType = "human";
                    }}
                    aria-label="Computer Player"
                >
                    <Cpu size={20} /> Computer
                </button>
            </div>
        </div>

        <div class="vs">VS</div>

        <!-- Black Player Setup -->
        <div class="player-card black-player">
            <h3>Black Player</h3>
            <div class="input-group">
                <label for="b-name">Name</label>
                <input
                    id="b-name"
                    type="text"
                    bind:value={blackName}
                    placeholder="Player Name"
                    maxlength="15"
                />
            </div>

            <div class="type-selector">
                <button
                    class:active={blackType === "human"}
                    onclick={() => (blackType = "human")}
                >
                    <User size={20} /> Human
                </button>
                <button
                    class:active={blackType === "ai"}
                    onclick={() => {
                        blackType = "ai";
                        whiteType = "human";
                    }}
                >
                    <Cpu size={20} /> Computer
                </button>
            </div>
        </div>
    </div>

    <button class="start-btn" onclick={handleStart}>
        <Play size={20} /> Start Game
    </button>
</div>

<style>
    .setup-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        background: var(--bg-panel);
        padding: 2rem;
        border-radius: 16px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        width: 100%;
        max-width: 600px;
        gap: 2rem;
        animation: fadeIn 0.3s ease-out;
    }

    h2 {
        font-size: 2rem;
        background: linear-gradient(to right, #ffffff, #a0a0a0);
        background-clip: text;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
    }

    .players-grid {
        display: flex;
        align-items: center;
        gap: 1rem;
        width: 100%;
    }

    .player-card {
        flex: 1;
        background: rgba(255, 255, 255, 0.03);
        padding: 1.5rem;
        border-radius: 12px;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        border: 1px solid rgba(255, 255, 255, 0.05);
    }

    .vs {
        font-weight: bold;
        color: var(--text-muted);
        font-size: 1.2rem;
    }

    h3 {
        text-align: center;
        color: var(--text-muted);
        font-size: 1rem;
        text-transform: uppercase;
        letter-spacing: 1px;
    }

    .input-group {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    input {
        background: rgba(0, 0, 0, 0.2);
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: white;
        padding: 0.75rem;
        border-radius: 6px;
        font-size: 1rem;
    }
    input:focus {
        border-color: var(--selection);
        outline: none;
    }

    .type-selector {
        display: flex;
        gap: 0.5rem;
        background: rgba(0, 0, 0, 0.2);
        padding: 4px;
        border-radius: 8px;
    }

    .type-selector button {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        background: transparent;
        color: var(--text-muted);
        font-size: 0.9rem;
        padding: 0.5rem;
    }

    .type-selector button.active {
        background: var(--bg-panel);
        color: white;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    }

    .start-btn {
        width: 100%;
        padding: 1rem;
        font-size: 1.2rem;
        background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
        color: #000;
        font-weight: bold;
        border-radius: 8px;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 0.5rem;
        margin-top: 1rem;
    }
    .start-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(79, 172, 254, 0.3);
    }

    @media (max-width: 600px) {
        .players-grid {
            flex-direction: column;
        }
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
</style>
