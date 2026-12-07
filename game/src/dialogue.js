// Lentera Senja — the dialogue box: one line at a time, spoken by Mbah Sari
// or as narration. A line stays until the player clicks elsewhere or 6 seconds pass.
const Dialogue = {
  text: null,      // current line, or null when the box is hidden
  until: 0,        // timestamp (ms) when the line fades on its own
  speaker: null,   // 'Mbah Sari' or 'Narasi'

  show(text, speaker, now) {
    this.text = text;
    this.speaker = speaker || 'Narasi';
    this.until = now + 6000;
  },

  hide() {
    this.text = null;
    this.speaker = null;
  },

  update(now) {
    if (this.text && now > this.until) this.hide();
  },

  draw(ctx) {
    if (!this.text) return;
    const x = 200, y = 56, w = 880, h = 84;
    ctx.fillStyle = 'rgba(20, 12, 32, 0.92)';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffca6a';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(this.speaker, x + 18, y + 12);
    ctx.fillStyle = '#f5e6c8';
    ctx.font = '16px Georgia, serif';
    this.wrapText(ctx, this.text, x + 18, y + 34, w - 36, 21);
  },

  // Simple word wrap inside the dialogue box.
  wrapText(ctx, text, x, y, maxW, lineH) {
    const words = text.split(' ');
    let line = '';
    let ly = y;
    for (const word of words) {
      const test = line ? line + ' ' + word : word;
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, ly);
        line = word;
        ly += lineH;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, ly);
  },
};
