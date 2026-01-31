import { Chess, type Square } from 'chess.js';

export type PlayerType = 'human' | 'ai';

export interface Player {
    name: string;
    type: PlayerType;
}

export class ChessGame {
    chess = new Chess();

    // Reactive state
    board = $state(this.chess.board());
    turn = $state(this.chess.turn());
    isGameOver = $state(this.chess.isGameOver());
    inCheck = $state(this.chess.inCheck());
    inCheckmate = $state(this.chess.isCheckmate());
    inDraw = $state(this.chess.isDraw());
    fen = $state(this.chess.fen());
    history = $state(this.chess.history({ verbose: true }));

    // Game Settings & Status
    status = $state<'setup' | 'playing'>('setup');
    whitePlayer = $state<Player>({ name: 'White', type: 'human' });
    blackPlayer = $state<Player>({ name: 'Black', type: 'human' });

    // UI state
    selectedSquare = $state<Square | null>(null);
    possibleMoves = $state<string[]>([]);
    suggestedMove = $state<{ from: string, to: string } | null>(null);

    constructor() {
        this.updateState();
    }

    startGame(white: Player, black: Player) {
        this.whitePlayer = white;
        this.blackPlayer = black;
        this.status = 'playing';
        this.resetGameLogic();

        // If White is AI, move immediately
        if (this.whitePlayer.type === 'ai') {
            setTimeout(() => this.makeComputerMove(), 500);
        }
    }

    resetGameLogic() {
        this.chess.reset();
        this.updateState();
        this.selectedSquare = null;
        this.possibleMoves = [];
        this.suggestedMove = null;
    }

    reset() {
        // Go back to setup or just restart? Let's go back to setup for now to allow changing players
        this.status = 'setup';
        this.resetGameLogic();
    }

    selectSquare(square: Square | null) {
        // Only allow selection if game is playing and it is human's turn
        if (this.status !== 'playing') return;

        const currentPlayer = this.turn === 'w' ? this.whitePlayer : this.blackPlayer;
        if (currentPlayer.type === 'ai') return;

        if (square && this.chess.get(square)?.color === this.turn) {
            this.selectedSquare = square;
            const moves = this.chess.moves({ square, verbose: true });
            this.possibleMoves = moves.map(m => m.to);
        } else {
            this.selectedSquare = null;
            this.possibleMoves = [];
        }
    }

    move(to: string) {
        if (!this.selectedSquare) return;

        try {
            const move = this.chess.move({
                from: this.selectedSquare,
                to: to,
                promotion: 'q'
            });

            if (move) {
                this.updateState();
                this.selectedSquare = null;
                this.possibleMoves = [];
                this.suggestedMove = null;

                // Check if next player is AI
                if (!this.isGameOver) {
                    const nextPlayer = this.turn === 'w' ? this.whitePlayer : this.blackPlayer;
                    if (nextPlayer.type === 'ai') {
                        setTimeout(() => this.makeComputerMove(), 500);
                    }
                }
            }
        } catch (e) {
            console.error("Invalid move", e);
        }
    }

    makeComputerMove() {
        if (this.isGameOver) return;

        const bestMove = this.calculateBestMove();
        if (!bestMove) return;

        this.chess.move(bestMove);
        this.updateState();

        // Check if next player is also AI (AI vs AI)
        if (!this.isGameOver) {
            const nextPlayer = this.turn === 'w' ? this.whitePlayer : this.blackPlayer;
            if (nextPlayer.type === 'ai') {
                setTimeout(() => this.makeComputerMove(), 500);
            }
        }
    }

    suggestHint() {
        const bestMove = this.calculateBestMove();
        if (bestMove) {
            this.suggestedMove = { from: bestMove.from, to: bestMove.to };
            // Auto Select the piece to make it easier
            this.selectSquare(bestMove.from as Square);
        }
    }

    calculateBestMove() {
        const moves = this.chess.moves({ verbose: true });
        if (moves.length === 0) return null;

        // heuristic values
        const pieces: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

        // 1. Checkmate immediately
        const mateMove = moves.find(m => {
            this.chess.move(m);
            const isMate = this.chess.isCheckmate();
            this.chess.undo();
            return isMate;
        });
        if (mateMove) return mateMove;

        // 2. Captures - rudimentary MVV-LVA
        const captures = moves.filter(m => m.captured);
        if (captures.length > 0) {
            captures.sort((a, b) => {
                const valA = pieces[a.captured!] || 0;
                const valB = pieces[b.captured!] || 0;
                return valB - valA;
            });
            return captures[0];
        }

        // 3. Checks (forcing moves)
        const checks = moves.filter(m => {
            this.chess.move(m);
            const isCheck = this.chess.inCheck();
            this.chess.undo();
            return isCheck;
        });
        if (checks.length > 0) {
            return checks[Math.floor(Math.random() * checks.length)];
        }

        // 4. Random
        return moves[Math.floor(Math.random() * moves.length)];
    }

    updateState() {
        this.board = this.chess.board();
        this.turn = this.chess.turn();
        this.isGameOver = this.chess.isGameOver();
        this.inCheck = this.chess.inCheck();
        this.inCheckmate = this.chess.isCheckmate();
        this.inDraw = this.chess.isDraw();
        this.fen = this.chess.fen();
        this.history = this.chess.history({ verbose: true });
    }

    getPiece(square: Square) {
        return this.chess.get(square);
    }
}
