// Lentera Senja — the painted scene: dusk sky, sea, boat, hut, warung stall,
// hanging lanterns, the brass lantern and the old chest. All canvas 2D shapes.
const Scene = {
  // Animated sea phase, advanced by the main loop.
  wavePhase: 0,

  // Warm glow strength 0..1 once the lantern is lit (flickers a little).
  glowLevel: 0,

  drawSky(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, SKY_BOTTOM);
    g.addColorStop(0, '#2b1e4f');
    g.addColorStop(0.45, '#7a3b6e');
    g.addColorStop(0.75, '#ff7e5f');
    g.addColorStop(1, '#feb47b');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, GAME_W, SKY_BOTTOM);
    // Low sun, half-sunk at the horizon, clear of the stall.
    const sx = 1150, sy = 380;
    const sg = ctx.createRadialGradient(sx, sy, 8, sx, sy, 120);
    sg.addColorStop(0, 'rgba(255, 236, 180, 0.95)');
    sg.addColorStop(0.4, 'rgba(255, 170, 90, 0.55)');
    sg.addColorStop(1, 'rgba(255, 140, 80, 0)');
    ctx.fillStyle = sg;
    ctx.fillRect(sx - 130, sy - 130, 260, 260);
    ctx.fillStyle = '#ffe9b0';
    ctx.beginPath();
    ctx.arc(sx, sy, 34, 0, Math.PI * 2);
    ctx.fill();
    // A few drifting clouds.
    ctx.fillStyle = 'rgba(255, 190, 160, 0.35)';
    for (let i = 0; i < 3; i++) {
      const cx = 180 + i * 380 + Math.sin(t / 2400 + i * 2) * 14;
      const cy = 90 + i * 42;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 90, 16, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 50, cy + 8, 60, 12, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // Early stars fading in at the top.
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    for (let i = 0; i < 24; i++) {
      const px = (i * 173) % 1240 + 20;
      const py = (i * 97) % 110 + 12;
      ctx.globalAlpha = 0.25 + 0.45 * Math.abs(Math.sin(t / 900 + i));
      ctx.fillRect(px, py, 2, 2);
    }
    ctx.globalAlpha = 1;
  },

  drawSea(ctx, t) {
    const g = ctx.createLinearGradient(0, SKY_BOTTOM, 0, SEA_BOTTOM);
    g.addColorStop(0, '#e8907a');
    g.addColorStop(0.25, '#8a4a72');
    g.addColorStop(1, '#2e2a5e');
    ctx.fillStyle = g;
    ctx.fillRect(0, SKY_BOTTOM, GAME_W, SEA_BOTTOM - SKY_BOTTOM);
    // Sun glitter on the water.
    ctx.fillStyle = 'rgba(255, 220, 150, 0.5)';
    for (let i = 0; i < 9; i++) {
      const wy = SKY_BOTTOM + 12 + i * 14;
      const ww = 60 + i * 26;
      const wob = Math.sin(t / 700 + i * 1.7) * 12;
      ctx.fillRect(1150 - ww / 2 + wob, wy, ww, 3);
    }
    // Rolling wave lines.
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 2;
    for (let r = 0; r < 4; r++) {
      const wy = SKY_BOTTOM + 28 + r * 30;
      ctx.beginPath();
      for (let x = 0; x <= GAME_W; x += 16) {
        const y = wy + Math.sin(x / 90 + t / 900 + r * 1.3) * 4;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    // A little fishing boat in the gap between the hut and the stall,
    // silhouette against the sunset.
    const bx = 400 + Math.sin(t / 2600) * 8;
    const by = 470;
    ctx.fillStyle = '#241a3e';
    ctx.beginPath();
    ctx.moveTo(bx - 70, by);
    ctx.lineTo(bx + 70, by);
    ctx.lineTo(bx + 48, by + 22);
    ctx.lineTo(bx - 48, by + 22);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(bx - 4, by - 52, 7, 54); // mast
    ctx.beginPath(); // sail
    ctx.moveTo(bx + 4, by - 50);
    ctx.lineTo(bx + 4, by - 6);
    ctx.lineTo(bx + 44, by - 6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#241a3e';
    ctx.beginPath();
    ctx.arc(bx - 30, by - 8, 7, 0, Math.PI * 2); // fisherman's head
    ctx.fill();
  },

  drawSand(ctx) {
    const g = ctx.createLinearGradient(0, SEA_BOTTOM, 0, FLOOR_Y);
    g.addColorStop(0, '#c99a5e');
    g.addColorStop(1, '#8a6136');
    ctx.fillStyle = g;
    ctx.fillRect(0, SEA_BOTTOM, GAME_W, FLOOR_Y - SEA_BOTTOM);
    // Footprints and shells.
    ctx.fillStyle = 'rgba(90, 55, 25, 0.35)';
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.ellipse(120 + i * 130, 600 + (i % 2) * 14, 9, 4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  },

  drawHut(ctx, t, windowPeek) {
    // Small wooden hut on the left with a window.
    ctx.fillStyle = '#5d3a22';
    ctx.fillRect(80, 340, 240, 220); // walls
    ctx.fillStyle = '#7a4a28';
    ctx.beginPath(); // thatched roof
    ctx.moveTo(60, 344);
    ctx.lineTo(200, 262);
    ctx.lineTo(340, 344);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#4a2c17';
    ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(110 + i * 36, 322 - i * 8);
      ctx.lineTo(96 + i * 40, 344);
      ctx.stroke();
    }
    // Window frame.
    ctx.fillStyle = '#3a2212';
    ctx.fillRect(138, 372, 112, 88);
    ctx.fillStyle = windowPeek > 0 ? '#ffd98a' : '#1d1430';
    ctx.fillRect(146, 380, 96, 72);
    if (windowPeek > 0) {
      // The black cat's tail flicks in the window.
      ctx.strokeStyle = '#14101c';
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      const wag = Math.sin(t / 130) * 10;
      ctx.beginPath();
      ctx.moveTo(210, 452);
      ctx.quadraticCurveTo(228 + wag, 420, 208 + wag, 392);
      ctx.stroke();
      ctx.lineCap = 'butt';
    }
    ctx.strokeStyle = '#2c1a0c';
    ctx.lineWidth = 5;
    ctx.strokeRect(138, 372, 112, 88);
    ctx.beginPath();
    ctx.moveTo(194, 372); ctx.lineTo(194, 460);
    ctx.moveTo(138, 416); ctx.lineTo(250, 416);
    ctx.stroke();
    // Door of the hut.
    ctx.fillStyle = '#4a2c17';
    ctx.fillRect(272, 430, 40, 130);
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(302, 492, 5, 5);
  },

  drawStall(ctx, t, lanternLit) {
    // Wooden posts.
    ctx.fillStyle = '#6b4226';
    ctx.fillRect(470, 330, 18, 230);
    ctx.fillRect(1060, 330, 18, 230);
    // Striped awning.
    const stripes = ['#c0392b', '#f5e6c8'];
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = stripes[i % 2];
      const x0 = 452 + i * 64;
      ctx.beginPath();
      ctx.moveTo(x0, 330);
      ctx.lineTo(x0 + 64, 330);
      ctx.lineTo(x0 + 58, 386);
      ctx.lineTo(x0 + 6, 386);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#8a2f24';
    ctx.fillRect(452, 326, 640, 8);
    // String of small hanging lanterns across the stall.
    for (let i = 0; i < 7; i++) {
      const lx = 500 + i * 88;
      const ly = 386 + Math.sin(t / 800 + i) * 2;
      ctx.strokeStyle = '#3a2212';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(lx, 386);
      ctx.lineTo(lx, ly);
      ctx.stroke();
      const lit = lanternLit || i % 2 === 0;
      ctx.fillStyle = lit ? '#ffca6a' : '#b08a4a';
      ctx.beginPath();
      ctx.arc(lx, ly + 12, 9, 0, Math.PI * 2);
      ctx.fill();
      if (lit) {
        ctx.fillStyle = 'rgba(255, 200, 100, 0.25)';
        ctx.beginPath();
        ctx.arc(lx, ly + 12, 18, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // Counter.
    ctx.fillStyle = '#7a4a28';
    ctx.fillRect(460, 500, 620, 26);
    ctx.fillStyle = '#5d3a22';
    ctx.fillRect(470, 526, 600, 122);
    ctx.fillStyle = '#8a5a30';
    for (let x = 480; x < 1060; x += 40) ctx.fillRect(x, 526, 3, 122);
    // Goods on the counter: jars, a basket of fruit, a teapot.
    ctx.fillStyle = '#d96a4a';
    ctx.beginPath(); ctx.arc(520, 482, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath(); ctx.arc(560, 486, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7a9a4a';
    ctx.beginPath(); ctx.arc(1000, 484, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#a86a2e';
    ctx.fillRect(1020, 478, 34, 22); // basket
    ctx.fillStyle = '#e07840';
    ctx.beginPath(); ctx.arc(1026, 476, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(1040, 474, 7, 0, Math.PI * 2); ctx.fill();
    // Warm glow from the lit lantern spills over the stall.
    if (lanternLit) {
      const flick = 0.85 + Math.sin(t / 140) * 0.06 + Math.sin(t / 47) * 0.05;
      const gg = ctx.createRadialGradient(986, 418, 10, 986, 418, 260);
      gg.addColorStop(0, 'rgba(255, 205, 110, ' + (0.5 * flick).toFixed(3) + ')');
      gg.addColorStop(1, 'rgba(255, 205, 110, 0)');
      ctx.fillStyle = gg;
      ctx.fillRect(700, 180, 580, 480);
    }
  },

  drawBrassLantern(ctx, t, lit, hovered) {
    const cx = 986, cy = 418;
    // Chain.
    ctx.strokeStyle = '#3a2212';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, 386);
    ctx.lineTo(cx, cy - 26);
    ctx.stroke();
    // Brass body.
    ctx.fillStyle = '#c9962e';
    ctx.beginPath();
    ctx.moveTo(cx - 26, cy - 20);
    ctx.lineTo(cx + 26, cy - 20);
    ctx.lineTo(cx + 20, cy + 22);
    ctx.lineTo(cx - 20, cy + 22);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = lit ? '#ffe9a8' : '#8a6a2a';
    ctx.beginPath();
    ctx.moveTo(cx - 18, cy - 14);
    ctx.lineTo(cx + 18, cy - 14);
    ctx.lineTo(cx + 14, cy + 16);
    ctx.lineTo(cx - 14, cy + 16);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#8a6a2a';
    ctx.fillRect(cx - 6, cy - 30, 12, 10);
    ctx.fillRect(cx - 22, cy + 22, 44, 6);
    if (lit) {
      const flick = 0.8 + Math.sin(t / 130) * 0.12 + Math.sin(t / 53) * 0.08;
      const gg = ctx.createRadialGradient(cx, cy, 6, cx, cy, 90);
      gg.addColorStop(0, 'rgba(255, 220, 130, ' + (0.75 * flick).toFixed(3) + ')');
      gg.addColorStop(1, 'rgba(255, 220, 130, 0)');
      ctx.fillStyle = gg;
      ctx.beginPath();
      ctx.arc(cx, cy, 90, 0, Math.PI * 2);
      ctx.fill();
      // Little flame.
      ctx.fillStyle = '#ff9a3c';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 6, 10 + Math.sin(t / 120) * 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    if (hovered) this.drawHoverRing(ctx, cx, cy, 46);
  },

  drawChest(ctx, open, hovered) {
    const x = 500, y = 578, w = 140, h = 64;
    ctx.fillStyle = '#6b4226';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#8a5a30';
    ctx.fillRect(x, y, w, 10);
    ctx.strokeStyle = '#4a2c17';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, w, h);
    ctx.beginPath();
    ctx.moveTo(x + 8, y + 10); ctx.lineTo(x + 8, y + h);
    ctx.moveTo(x + w - 8, y + 10); ctx.lineTo(x + w - 8, y + h);
    ctx.stroke();
    if (open) {
      // Lid swung open, fish and note inside.
      ctx.fillStyle = '#7a4a28';
      ctx.save();
      ctx.translate(x + 4, y + 4);
      ctx.rotate(-0.7);
      ctx.fillRect(0, -34, w - 8, 34);
      ctx.restore();
      ctx.fillStyle = '#c9a86a';
      ctx.fillRect(x + 18, y + 22, 104, 30);
      // Dried fish.
      ctx.fillStyle = '#d9c27a';
      ctx.beginPath();
      ctx.ellipse(x + 46, y + 36, 22, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x + 66, y + 36);
      ctx.lineTo(x + 78, y + 28);
      ctx.lineTo(x + 78, y + 44);
      ctx.closePath();
      ctx.fill();
      // Note.
      ctx.fillStyle = '#f5ead0';
      ctx.fillRect(x + 88, y + 26, 22, 28);
      ctx.strokeStyle = '#7a6a4a';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 92, y + 34); ctx.lineTo(x + 106, y + 34);
      ctx.moveTo(x + 92, y + 40); ctx.lineTo(x + 106, y + 40);
      ctx.stroke();
    } else {
      // Rusty padlock.
      ctx.fillStyle = '#7a7a7a';
      ctx.fillRect(x + w / 2 - 12, y + 18, 24, 22);
      ctx.strokeStyle = '#5a5a5a';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(x + w / 2, y + 18, 9, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = '#3a3a3a';
      ctx.fillRect(x + w / 2 - 2, y + 26, 4, 8);
    }
    if (hovered) this.drawHoverRing(ctx, x + w / 2, y + h / 2, 52);
  },

  drawCat(ctx, x, sitting) {
    // A small black cat, drawn in silhouette with two amber eyes.
    const y = 606;
    ctx.fillStyle = '#14101c';
    ctx.beginPath(); // body
    ctx.ellipse(x, y, 26, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath(); // head
    ctx.arc(x + 28, y - 14, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath(); // ears
    ctx.moveTo(x + 18, y - 24); ctx.lineTo(x + 22, y - 36); ctx.lineTo(x + 28, y - 25);
    ctx.moveTo(x + 30, y - 26); ctx.lineTo(x + 36, y - 37); ctx.lineTo(x + 40, y - 24);
    ctx.fill();
    // Tail, raised when sitting, swaying when walking.
    ctx.strokeStyle = '#14101c';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 24, y - 4);
    if (sitting) ctx.quadraticCurveTo(x - 40, y - 26, x - 30, y - 40);
    else ctx.quadraticCurveTo(x - 38, y - 18, x - 30, y - 34);
    ctx.stroke();
    ctx.lineCap = 'butt';
    if (!sitting) {
      // Walking legs.
      ctx.fillRect(x - 16, y + 8, 5, 12);
      ctx.fillRect(x + 8, y + 8, 5, 12);
    }
    // Amber eyes.
    ctx.fillStyle = '#ffb347';
    ctx.beginPath(); ctx.arc(x + 32, y - 16, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 24, y - 16, 2.4, 0, Math.PI * 2); ctx.fill();
  },

  drawHoverRing(ctx, cx, cy, r) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 220, 130, 0.9)';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  },
};
