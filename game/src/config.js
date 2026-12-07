// Lentera Senja — shared constants: canvas size, layout and dialogue text.
// All art is painted in code; no image or sound file is loaded.
const GAME_W = 1280;
const GAME_H = 720;

// Layout bands.
const SKY_BOTTOM = 430;      // horizon line where the sea starts
const SEA_BOTTOM = 560;      // where the sand starts
const FLOOR_Y = 648;         // top of the inventory strip
const INVENTORY_Y = 648;
const INVENTORY_H = 72;

// Hotspot hit areas (x, y, w, h) in canvas pixels.
const HOTSPOT_RECTS = {
  lantern: { x: 940, y: 372, w: 92, h: 92, label: 'Lentera Kuningan' },
  chest:   { x: 500, y: 578, w: 140, h: 64, label: 'Peti Tua' },
  window:  { x: 138, y: 372, w: 112, h: 88, label: 'Jendela Gubuk' },
  mbah:    { x: 648, y: 348, w: 132, h: 212, label: 'Mbah Sari' },
};

// Inventory item ids.
const ITEM_MATCHBOX = 'matchbox';
const ITEM_KEY = 'key';
const ITEM_FISH = 'fish';

// Dialogue lines. Mbah Sari remembers what the player has done.
const LINES = {
  intro: 'Mbah Sari: Selamat senja, nak. Tolong nyalakan lentera kuningan itu, dan buka peti tua di bawah meja — kucing hitamku pasti pulang kalau senja terang.',
  lanternLitOnly: 'Mbah Sari: Lenteranya sudah menyala, hangat sekali. Sekarang petinya, nak — kunci karat itu pasti cocok.',
  chestOpenOnly: 'Mbah Sari: Petinya terbuka! Sekarang nyalakan lenteranya, biar si Hitam melihat jalan pulang.',
  bothDone: 'Mbah Sari: Terima kasih, nak. Dengar... langkah kecil itu pasti si Hitam!',
  afterWin: 'Mbah Sari: Dia pulang! Senja pun terang kembali. Terima kasih, nak.',
  lanternPlain: 'Lentera kuningan ini belum menyala. Butuh api — korek di tasku mungkin bisa membantu.',
  lanternLit: 'Klik! Api kecil menyala... cahaya hangat menyebar ke seluruh warung.',
  lanternWrong: 'Kunci karat itu tidak cocok untuk lentera, nak.',
  chestPlain: 'Peti kayu tua ini terkunci. Gemboknya berkarat — butuh kunci yang pas.',
  chestOpen: 'Krek... peti terbuka! Ada ikan kering dan sepucuk surat di dalamnya.',
  chestWrong: 'Korek api tidak bisa membuka gembok, nak. Cari kunci.',
  chestAlreadyOpen: 'Petinya sudah terbuka. Surat itu berbunyi: "Untuk yang menyalakan senja — terima kasih."',
  windowPeek: 'Dari jendela gubuk, ekor hitam berkelebat... si Hitam mengintip dari dalam!',
  windowEmpty: 'Jendela gubuk itu gelap. Hanya bayangan pohon kelapa yang bergoyang.',
  fishMbah: 'Mbah Sari: Ikan kering itu kesukaan si Hitam. Simpan baik-baik, nak.',
  fishWindow: 'Kau letakkan ikan kering di ambang jendela. Dari dalam, terdengar suara "meong" pelan...',
  fishLantern: 'Ikan kering bukan bahan bakar lentera, nak.',
  fishChest: 'Petinya sudah terbuka — ikannya sudah di tanganmu.',
  nothingHere: 'Hanya angin senja dan suara ombak.',
};
