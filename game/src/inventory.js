// Lentera Senja — the inventory strip along the bottom of the screen.
// Two objects from the start; a third (the dried fish) joins after the chest opens.
const Inventory = {
  items: [
    { id: ITEM_MATCHBOX, name: 'Korek Api', short: 'Korek' },
    { id: ITEM_KEY, name: 'Kunci Karat', short: 'Kunci' },
  ],

  addFish() {
    if (!this.items.some((i) => i.id === ITEM_FISH)) {
      this.items.push({ id: ITEM_FISH, name: 'Ikan Kering', short: 'Ikan' });
    }
  },

  // The slot rect of item i (0-based).
  slotRect(i) {
    return { x: 40 + i * 132, y: INVENTORY_Y + 8, w: 116, h: 56 };
  },

  itemAt(x, y) {
    for (let i = 0; i < this.items.length; i++) {
      const r = this.slotRect(i);
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return this.items[i].id;
    }
    return null;
  },

  drawItemIcon(ctx, id, x, y) {
    ctx.save();
    ctx.translate(x, y);
    if (id === ITEM_MATCHBOX) {
      // Matchbox: red box with a striker strip and one match sticking out.
      ctx.fillStyle = '#c0392b';
      ctx.fillRect(0, 8, 34, 22);
      ctx.fillStyle = '#f5e6c8';
      ctx.fillRect(0, 8, 34, 6);
      ctx.fillStyle = '#8a2f24';
      ctx.fillRect(0, 26, 34, 4);
      ctx.strokeStyle = '#e8c98a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(28, 8);
      ctx.lineTo(36, -6);
      ctx.stroke();
      ctx.fillStyle = '#ff6a3c';
      ctx.beginPath();
      ctx.arc(37, -8, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === ITEM_KEY) {
      // Rusty key.
      ctx.strokeStyle = '#9a7a4a';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(10, 12, 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(18, 12);
      ctx.lineTo(40, 12);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(34, 12); ctx.lineTo(34, 20);
      ctx.moveTo(40, 12); ctx.lineTo(40, 20);
      ctx.stroke();
    } else if (id === ITEM_FISH) {
      // Dried fish.
      ctx.fillStyle = '#d9c27a';
      ctx.beginPath();
      ctx.ellipse(20, 14, 18, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(36, 14);
      ctx.lineTo(46, 7);
      ctx.lineTo(46, 21);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#241a2e';
      ctx.beginPath(); ctx.arc(8, 12, 1.8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  },

  draw(ctx, selectedId, hoveredItemId) {
    // Wooden strip.
    ctx.fillStyle = '#3a2212';
    ctx.fillRect(0, INVENTORY_Y, GAME_W, INVENTORY_H);
    ctx.fillStyle = '#5d3a22';
    ctx.fillRect(0, INVENTORY_Y, GAME_W, 4);
    ctx.fillStyle = '#f5e6c8';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Tas:', 14, INVENTORY_Y + 14);
    ctx.font = '13px Georgia, serif';
    ctx.fillStyle = 'rgba(245, 230, 200, 0.6)';
    ctx.fillText('klik benda, lalu klik tempat untuk menggunakannya', 480, INVENTORY_Y + 36);
    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      const r = this.slotRect(i);
      const selected = item.id === selectedId;
      const hovered = item.id === hoveredItemId;
      ctx.fillStyle = selected ? '#6a4a1e' : (hovered ? '#4a3018' : '#2c1a0c');
      ctx.beginPath();
      ctx.roundRect(r.x, r.y, r.w, r.h, 8);
      ctx.fill();
      ctx.strokeStyle = selected ? '#ffca6a' : '#8a6a3a';
      ctx.lineWidth = selected ? 3 : 1.5;
      ctx.stroke();
      this.drawItemIcon(ctx, item.id, r.x + 12, r.y + 14);
      ctx.fillStyle = selected ? '#ffe9b0' : '#f5e6c8';
      ctx.font = 'bold 14px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.fillText(item.short, r.x + 56, r.y + 29);
      if (selected) {
        ctx.font = '12px Georgia, serif';
        ctx.fillStyle = '#ffca6a';
        ctx.fillText('dipilih', r.x + 56, r.y + 46);
      }
    }
  },
};
