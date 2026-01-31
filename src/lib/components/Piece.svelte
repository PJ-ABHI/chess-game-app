<script lang="ts">
    interface Props {
        type: 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
        color: 'w' | 'b';
    }
    
    let { type, color }: Props = $props();

    const pieces = {
        w: {
            p: "M45 45h-9c-1.657 0-3-1.343-3-3V31c0-1.657 1.343-3 3-3h9c1.657 0 3 1.343 3 3v11c0 1.657-1.343 3-3 3zM31.5 25.5 28 29h-4l-3.5-3.5 1.5-1.5 3 1 1-3 1.5-3 1.5 3 1 3 3-1 1.5 1.5z",
        },
        // We will use standard extensive paths for better look, but to save space here I'll use a known open source set logic or simplified paths if I can.
        // Actually, let's use a simpler approach: use image URLs from Wikimedia if possible, OR full SVG paths.
        // Full SVG paths are robust. I will use the standard Cburnett set which is CC BY-SA 3.0.
    };
    
    // Simplification: I'll use a URL approach for now to ensure high quality without 100 lines of SVG paths, 
    // or use a smart mapping. Wikimedia images are reliable.
    // Normalized URLs: https://upload.wikimedia.org/wikipedia/commons/4/45/Chess_plt45.svg (pawn light) etc.
    
    const assetMap: Record<string, string> = {
        wp: "https://upload.wikimedia.org/wikipedia/commons/4/45/Chess_plt45.svg",
        wn: "https://upload.wikimedia.org/wikipedia/commons/7/70/Chess_nlt45.svg",
        wb: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Chess_blt45.svg",
        wr: "https://upload.wikimedia.org/wikipedia/commons/7/72/Chess_rlt45.svg",
        wq: "https://upload.wikimedia.org/wikipedia/commons/1/15/Chess_qlt45.svg",
        wk: "https://upload.wikimedia.org/wikipedia/commons/4/42/Chess_klt45.svg",
        bp: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Chess_pdt45.svg",
        bn: "https://upload.wikimedia.org/wikipedia/commons/e/ef/Chess_ndt45.svg",
        bb: "https://upload.wikimedia.org/wikipedia/commons/9/98/Chess_bdt45.svg",
        br: "https://upload.wikimedia.org/wikipedia/commons/f/ff/Chess_rdt45.svg",
        bq: "https://upload.wikimedia.org/wikipedia/commons/4/47/Chess_qdt45.svg",
        bk: "https://upload.wikimedia.org/wikipedia/commons/f/f0/Chess_kdt45.svg",
    };

    const src = $derived(assetMap[color + type]);
</script>

<img {src} alt="{color}{type}" class="piece no-select" draggable="false" />

<style>
    .piece {
        width: 100%;
        height: 100%;
        cursor: grab;
        pointer-events: none; /* Let clicks pass through to the square usually, but we might want to click the piece */
    }
    
    .no-select {
        user-select: none;
        -webkit-user-select: none;
    }
</style>
