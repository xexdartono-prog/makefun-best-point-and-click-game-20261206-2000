// Lentera Senja — game state, input, the main loop and the win path.
// A single scene: light the brass lantern and open the old chest, and the
// black cat comes home. Vanilla canvas 2D, no libraries, no network.
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const Game = {
  screen: 'start', // 'start' | 'play' | 'win'
  lanternLit: false,
  chestOpen: false,
  selectedItem: null,
  hoveredHotspot: null,
  hoveredItem: null,
  mouse: { x: 0, y: 0 },
  catX: -80,        // cat walks in from the left once both tasks are done
  catArrived: false,
  catTimer: 0,
  windowPeek: 0,    // >0 while the cat's tail shows in the hut window
  winShownAt: 0,
  startedAt: 0,
};

function resetGame() {
  Game.screen = 'play';
  Game.lanternLit = false;
  Game.chestOpen = false;
  Game.selectedItem = null;
  Game.catX = -80;
  Game.catArrived = false;
  Game.catTimer = 0;
  Game.windowPeek = 0;
  Game.winShownAt = 0;
  Inventory.items = [
    { id: ITEM_MATCHBOX, name: 'Korek Api', short: 'Korek' },
    { id: ITEM_KEY, name: 'Kunci Karat', short: 'Kunci' },
  ];
  Dialogue.hide();
}

function checkWin(now) {
  if (Game.screen !== 'play') return;
  if (Game.lanternLit && Game.chestOpen && !Game.catArrived) {
    Game.catArrived = true;
    Game.catTimer = now;
    SoundEngine.meow();
    Dialogue.show(LINES.bothDone, 'Mbah Sari', now);
  }
}

function useItemOn(hotspotId, now) {
  const item = Game.selectedItem;
  if (hotspotId === 'lantern') {
    if (Game.lanternLit) {
      Dialogue.show('Lenteranya sudah menyala terang, nak.', 'Mbah Sari', now);
    } else if (item === ITEM_MATCHBOX) {
      Game.lanternLit = true;
      SoundEngine.chime();
      Dialogue.show(LINES.lanternLit, 'Narasi', now);
      checkWin(now);
    } else if (item === ITEM_KEY) {
      SoundEngine.click();
      Dialogue.show(LINES.lanternWrong, 'Mbah Sari', now);
    }
    Game.selectedItem = null;
    return;
  }
  if (hotspotId === 'chest') {
    if (Game.chestOpen) {
      Dialogue.show(LINES.chestAlreadyOpen, 'Narasi', now);
    } else if (item === ITEM_KEY) {
      Game.chestOpen = true;
      Inventory.addFish();
      SoundEngine.creak();
      Dialogue.show(LINES.chestOpen, 'Narasi', now);
      checkWin(now);
    } else if (item === ITEM_MATCHBOX) {
      SoundEngine.click();
      Dialogue.show(LINES.chestWrong, 'Mbah Sari', now);
    } else if (item === ITEM_FISH) {
      Dialogue.show(LINES.fishChest, 'Narasi', now);
    }
    Game.selectedItem = null;
    return;
  }
  if (hotspotId === 'window') {
    if (item === ITEM_FISH) {
      SoundEngine.meow();
      Dialogue.show(LINES.fishWindow, 'Narasi', now);
      Game.windowPeek = now + 3000;
    } else {
      Dialogue.show(LINES.windowPeek, 'Narasi', now);
      Game.windowPeek = now + 3000;
    }
    Game.selectedItem = null;
    return;
  }
  if (hotspotId === 'mbah') {
    if (item === ITEM_FISH) {
      Dialogue.show(LINES.fishMbah, 'Mbah Sari', now);
    } else {
      talkToMbah(now);
    }
    Game.selectedItem = null;
  }
}

function talkToMbah(now) {
  if (Game.lanternLit && Game.chestOpen) {
    Dialogue.show(LINES.afterWin, 'Mbah Sari', now);
  } else if (Game.lanternLit) {
    Dialogue.show(LINES.lanternLitOnly, 'Mbah Sari', now);
  } else if (Game.chestOpen) {
    Dialogue.show(LINES.chestOpenOnly, 'Mbah Sari', now);
  } else {
    Dialogue.show(LINES.intro, 'Mbah Sari', now);
  }
}

function clickHotspot(hotspotId, now) {
  if (Game.selectedItem) {
    useItemOn(hotspotId, now);
    return;
  }
  SoundEngine.click();
  if (hotspotId === 'lantern') {
    Dialogue.show(Game.lanternLit ? LINES.lanternLit : LINES.lanternPlain, 'Narasi', now);
  } else if (hotspotId === 'chest') {
    Dialogue.show(Game.chestOpen ? LINES.chestAlreadyOpen : LINES.chestPlain, 'Narasi', now);
  } else if (hotspotId === 'window') {
    Dialogue.show(LINES.windowPeek, 'Narasi', now);
    Game.windowPeek = now + 3000;
  } else if (hotspotId === 'mbah') {
    talkToMbah(now);
  }
}

function canvasPos(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - r.left) * (GAME_W / r.width),
    y: (e.clientY - r.top) * (GAME_H / r.height),
  };
}

function buttonRect(label) {
  // Shared geometry for the overlay buttons, so clicks and drawing agree.
  if (label === 'start') return { x: 540, y: 430, w: 200, h: 64 };
  if (label === 'again') return { x: 540, y: 500, w: 200, h: 64 };
  if (label === 'mute') return { x: 1232, y: 10, w: 38, h: 32 };
  return null;
}

function inRect(p, r) {
  return r && p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
}

canvas.addEventListener('mousemove', (e) => {
  const p = canvasPos(e);
  Game.mouse = p;
  if (Game.screen === 'play') {
    Game.hoveredHotspot = Hotspots.at(p.x, p.y);
    Game.hoveredItem = Inventory.itemAt(p.x, p.y);
    const over = Game.hoveredHotspot || Game.hoveredItem || inRect(p, buttonRect('mute'));
    canvas.style.cursor = over ? 'pointer' : 'default';
  } else {
    const btn = Game.screen === 'start' ? buttonRect('start') : buttonRect('again');
    canvas.style.cursor = (inRect(p, btn) || inRect(p, buttonRect('mute'))) ? 'pointer' : 'default';
  }
});

canvas.addEventListener('click', (e) => {
  const p = canvasPos(e);
  const now = performance.now();
  SoundEngine.ensure();
  if (inRect(p, buttonRect('mute'))) {
    SoundEngine.toggleMute();
    return;
  }
  if (Game.screen === 'start') {
    if (inRect(p, buttonRect('start'))) {
      SoundEngine.click();
      Game.startedAt = now;
      resetGame();
    }
    return;
  }
  if (Game.screen === 'win') {
    if (inRect(p, buttonRect('again'))) {
      SoundEngine.click();
      resetGame();
    }
    return;
  }
  // Playing.
  const item = Inventory.itemAt(p.x, p.y);
  if (item) {
    SoundEngine.click();
    Game.selectedItem = (Game.selectedItem === item) ? null : item;
    return;
  }
  const hotspot = Hotspots.at(p.x, p.y);
  if (hotspot) {
    clickHotspot(hotspot, now);
    return;
  }
  Dialogue.hide();
  Game.selectedItem = null;
});

document.addEventListener('keydown', (e) => {
  if (Game.screen !== 'play') return;
  if (e.key === 'm' || e.key === 'M') SoundEngine.toggleMute();
  if (e.key === '1' && Inventory.items[0]) Game.selectedItem = Inventory.items[0].id;
  if (e.key === '2' && Inventory.items[1]) Game.selectedItem = Inventory.items[1].id;
  if (e.key === '3' && Inventory.items[2]) Game.selectedItem = Inventory.items[2].id;
  if (e.key === 'Escape') { Dialogue.hide(); Game.selectedItem = null; }
});

function drawObjective(ctx) {
  ctx.fillStyle = 'rgba(20, 12, 32, 0.75)';
  ctx.beginPath();
  ctx.roundRect(14, 10, 560, 30, 8);
  ctx.fill();
  const doneLantern = Game.lanternLit ? '✓' : '○';
  const doneChest = Game.chestOpen ? '✓' : '○';
  ctx.fillStyle = '#ffe9b0';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Tujuan: ' + doneLantern + ' nyalakan lentera   ' + doneChest + ' buka peti', 26, 26);
}

function drawMuteButton(ctx) {
  const r = buttonRect('mute');
  ctx.fillStyle = 'rgba(20, 12, 32, 0.75)';
  ctx.beginPath();
  ctx.roundRect(r.x, r.y, r.w, r.h, 6);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#ffe9b0';
  ctx.font = '16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(SoundEngine.muted ? '🔇' : '🔊', r.x + r.w / 2, r.y + r.h / 2 + 1);
}

function drawStartOverlay(ctx) {
  ctx.fillStyle = 'rgba(20, 10, 40, 0.62)';
  ctx.fillRect(0, 0, GAME_W, GAME_H);
  ctx.fillStyle = '#ffe9b0';
  ctx.font = 'bold 72px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Lentera Senja', GAME_W / 2, 210);
  ctx.fillStyle = '#f5e6c8';
  ctx.font = '22px Georgia, serif';
  ctx.fillText('Warung Mbah Sari di tepi laut — nyalakan lentera, buka peti,', GAME_W / 2, 300);
  ctx.fillText('dan panggil si kucing hitam pulang sebelum gelap.', GAME_W / 2, 332);
  const b = buttonRect('start');
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.roundRect(b.x, b.y, b.w, b.h, 12);
  ctx.fill();
  ctx.strokeStyle = '#ffca6a';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText('Mulai', GAME_W / 2, b.y + b.h / 2 + 1);
  ctx.fillStyle = 'rgba(245, 230, 200, 0.75)';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('Klik benda di warung, lalu pakai isi tasmu. Tombol 1-3 memilih benda, M mematikan suara.', GAME_W / 2, 540);
}

function drawWinOverlay(ctx) {
  ctx.fillStyle = 'rgba(20, 10, 40, 0.55)';
  ctx.fillRect(0, 0, GAME_W, GAME_H);
  ctx.fillStyle = '#ffe9b0';
  ctx.font = 'bold 52px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Senja pun terang kembali', GAME_W / 2, 200);
  ctx.fillStyle = '#f5e6c8';
  ctx.font = '22px Georgia, serif';
  ctx.fillText('Si Hitam pulang — lentera menyala, peti terbuka,', GAME_W / 2, 280);
  ctx.fillText('dan warung Mbah Sari hangat lagi.', GAME_W / 2, 312);
  const b = buttonRect('again');
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.roundRect(b.x, b.y, b.w, b.h, 12);
  ctx.fill();
  ctx.strokeStyle = '#ffca6a';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('Main Lagi', GAME_W / 2, b.y + b.h / 2 + 1);
}

function draw(now) {
  const t = now;
  Scene.drawSky(ctx, t);
  Scene.drawSea(ctx, t);
  Scene.drawSand(ctx);
  Scene.drawHut(ctx, t, Game.windowPeek > now ? 1 : 0);
  Scene.drawStall(ctx, t, Game.lanternLit);
  Scene.drawChest(ctx, Game.chestOpen, Hotspots.isHovered('chest', Game.hoveredHotspot));
  Character.drawMbahSari(ctx, t, Game, Hotspots.isHovered('mbah', Game.hoveredHotspot));
  Scene.drawBrassLantern(ctx, t, Game.lanternLit, Hotspots.isHovered('lantern', Game.hoveredHotspot));
  // The cat walks in once both tasks are done.
  if (Game.catArrived) {
    const target = 470;
    if (Game.catX < target) {
      Game.catX = Math.min(target, Game.catX + 2.2);
      Scene.drawCat(ctx, Game.catX, false);
    } else {
      Scene.drawCat(ctx, target, true);
      if (Game.screen === 'play' && now - Game.catTimer > 1800) {
        Game.screen = 'win';
        Game.winShownAt = now;
      }
    }
  }
  if (Game.windowPeek > 0 && now > Game.windowPeek) Game.windowPeek = 0;
  Inventory.draw(ctx, Game.selectedItem, Game.hoveredItem);
  if (Game.screen === 'play') {
    drawObjective(ctx);
    Dialogue.update(now);
    Dialogue.draw(ctx);
    if (Game.hoveredHotspot) Hotspots.drawTooltip(ctx, Game.hoveredHotspot, Game.mouse.x, Game.mouse.y);
  }
  drawMuteButton(ctx);
  if (Game.screen === 'start') drawStartOverlay(ctx);
  if (Game.screen === 'win') drawWinOverlay(ctx);
}

function loop(now) {
  draw(now);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// Exposed for headless play-testing: the current state, read-only.
window.LenteraSenja = {
  state() {
    return {
      screen: Game.screen,
      lanternLit: Game.lanternLit,
      chestOpen: Game.chestOpen,
      selectedItem: Game.selectedItem,
      inventory: Inventory.items.map((i) => i.id),
      dialogue: Dialogue.text,
      catArrived: Game.catArrived,
    };
  },
};
