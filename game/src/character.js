// Lentera Senja — Mbah Sari, the stall keeper. Painted in code: kebaya, grey bun,
// warm smile. She stands behind the counter and remembers what you did.
const Character = {
  drawMbahSari(ctx, t, state, hovered) {
    const cx = 714; // centre of her body
    // Apron / lower body is hidden behind the counter (counter top at y 500).
    // Kebaya top.
    ctx.fillStyle = '#b8455e';
    ctx.beginPath();
    ctx.moveTo(cx - 52, 500);
    ctx.quadraticCurveTo(cx - 58, 420, cx - 34, 396);
    ctx.lineTo(cx + 34, 396);
    ctx.quadraticCurveTo(cx + 58, 420, cx + 52, 500);
    ctx.closePath();
    ctx.fill();
    // Kebaya collar and buttons.
    ctx.fillStyle = '#f5e6c8';
    ctx.beginPath();
    ctx.moveTo(cx - 14, 398);
    ctx.lineTo(cx, 424);
    ctx.lineTo(cx + 14, 398);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f5e6c8';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(cx, 440 + i * 18, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    // Arms resting on the counter.
    ctx.strokeStyle = '#b8455e';
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 46, 430);
    ctx.quadraticCurveTo(cx - 66, 470, cx - 44, 498);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 46, 430);
    ctx.quadraticCurveTo(cx + 66, 470, cx + 44, 498);
    ctx.stroke();
    ctx.lineCap = 'butt';
    // Hands.
    ctx.fillStyle = '#e8b98a';
    ctx.beginPath(); ctx.arc(cx - 44, 498, 9, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 44, 498, 9, 0, Math.PI * 2); ctx.fill();
    // Head.
    ctx.fillStyle = '#e8b98a';
    ctx.beginPath();
    ctx.arc(cx, 362, 30, 0, Math.PI * 2);
    ctx.fill();
    // Grey bun on top.
    ctx.fillStyle = '#cfc8bd';
    ctx.beginPath();
    ctx.arc(cx, 330, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, 338, 30, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#cfc8bd';
    ctx.fillRect(cx - 30, 336, 60, 8);
    // Headscarf edge (a batik band).
    ctx.fillStyle = '#7a3b6e';
    ctx.fillRect(cx - 30, 344, 60, 6);
    // Eyes and warm smile.
    ctx.fillStyle = '#241a2e';
    ctx.beginPath(); ctx.arc(cx - 11, 360, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 11, 360, 3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a4a2a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, 372, 10, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    // Rosy cheeks.
    ctx.fillStyle = 'rgba(255, 120, 120, 0.5)';
    ctx.beginPath(); ctx.arc(cx - 19, 372, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 19, 372, 5, 0, Math.PI * 2); ctx.fill();
    // She glows a little warmer once the lantern is lit.
    if (state.lanternLit) {
      const gg = ctx.createRadialGradient(cx, 380, 10, cx, 380, 120);
      gg.addColorStop(0, 'rgba(255, 210, 120, 0.18)');
      gg.addColorStop(1, 'rgba(255, 210, 120, 0)');
      ctx.fillStyle = gg;
      ctx.fillRect(cx - 120, 260, 240, 240);
    }
    if (hovered) Scene.drawHoverRing(ctx, cx, 420, 74);
  },
};
