// Lentera Senja — hotspots: what can be clicked, hover glow and tooltip labels.
const Hotspots = {
  // Order matters for the tooltip: the first hotspot under the cursor wins.
  list: [
    { id: 'lantern', rect: HOTSPOT_RECTS.lantern },
    { id: 'chest', rect: HOTSPOT_RECTS.chest },
    { id: 'window', rect: HOTSPOT_RECTS.window },
    { id: 'mbah', rect: HOTSPOT_RECTS.mbah },
  ],

  // Return the hotspot id at (x, y), or null. The brass lantern is a circle.
  at(x, y) {
    for (const h of this.list) {
      const r = h.rect;
      if (h.id === 'lantern') {
        const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
        if (Math.hypot(x - cx, y - cy) <= r.w / 2 + 6) return h.id;
      } else if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
        return h.id;
      }
    }
    return null;
  },

  isHovered(id, hoveredId) { return id === hoveredId; },

  // A small label tooltip that follows the cursor.
  drawTooltip(ctx, id, mx, my) {
    const h = this.list.find((o) => o.id === id);
    if (!h) return;
    ctx.font = 'bold 15px Georgia, serif';
    const w = ctx.measureText(h.rect.label).width + 20;
    let tx = Math.min(Math.max(mx + 14, 8), GAME_W - w - 8);
    let ty = Math.min(Math.max(my - 34, 40), GAME_H - 30);
    ctx.fillStyle = 'rgba(20, 12, 32, 0.88)';
    ctx.beginPath();
    ctx.roundRect(tx, ty, w, 26, 6);
    ctx.fill();
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#ffe9b0';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(h.rect.label, tx + 10, ty + 14);
  },
};
