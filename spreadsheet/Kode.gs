/* Pak Hazz Mengajar: penghubung spreadsheet dengan situs.
   Pasang di spreadsheet: Ekstensi > Apps Script, hapus isi Kode.gs, tempel semua ini, simpan.
   Terapkan > Penerapan baru > Aplikasi web. Jalankan sebagai: Saya. Yang memiliki akses: Siapa saja.
   Nama murid hanya dikirim bila kunci sambungan cocok. Nilai tidak pernah dikirim. */
var KOLOM = {
  Murid: ['Kelas', 'No', 'Nama', 'Panggilan', 'Mapel'],
  Soal: ['ID', 'Materi', 'Jenis', 'Level', 'TP', 'Kognitif', 'Indikator', 'Soal', 'Opsi A', 'Opsi B', 'Opsi C', 'Opsi D', 'Kunci', 'Pembahasan',
    'Salah paham A', 'Salah paham B', 'Salah paham C', 'Salah paham D', 'Aktif']
};

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Pak Hazz Mengajar')
    .addItem('Tampilkan kunci sambungan', 'tampilkanKunci').addItem('Ganti kunci sambungan', 'gantiKunci').addItem('Siapkan lembar kosong', 'siapkanLembar').addToUi();
}
function kunci_() {
  var p = PropertiesService.getScriptProperties(), k = p.getProperty('KUNCI');
  if (!k) { k = Utilities.getUuid().replace(/-/g, '').slice(0, 16); p.setProperty('KUNCI', k); }
  return k;
}
function tampilkanKunci() { SpreadsheetApp.getUi().alert('Kunci sambungan', kunci_() + '\n\nKetik di Ruang guru pada laptop mengajar. Jangan dibagikan.', SpreadsheetApp.getUi().ButtonSet.OK); }
function gantiKunci() { PropertiesService.getScriptProperties().deleteProperty('KUNCI'); tampilkanKunci(); }
function siapkanLembar() {
  var ss = SpreadsheetApp.getActive();
  Object.keys(KOLOM).forEach(function (n) {
    if (ss.getSheetByName(n)) return;                                       // lembar yang sudah ada tidak disentuh
    var s = ss.insertSheet(n); s.getRange(1, 1, s.getMaxRows(), KOLOM[n].length).setNumberFormat('@');
    s.getRange(1, 1, 1, KOLOM[n].length).setValues([KOLOM[n]]).setFontWeight('bold'); s.setFrozenRows(1);
  });
}

function doGet() { return balas_({ ok: false, galat: 'Alamat ini dipakai oleh Ruang guru.' }); }
function doPost(e) {
  try {
    var p = JSON.parse(e.postData.contents);
    if (String(p.kunci || '') !== kunci_()) return balas_({ ok: false, galat: 'kunci' });
    return balas_({ ok: true, murid: baca_('Murid'), soal: baca_('Soal') });
  } catch (x) { return balas_({ ok: false, galat: String(x.message || x) }); }
}
/* Hanya kolom yang terdaftar di KOLOM yang dikirim, jadi kolom tambahan (misalnya nilai) tetap tinggal di spreadsheet. */
function baca_(nama) {
  var s = SpreadsheetApp.getActive().getSheetByName(nama); if (!s) throw new Error('Lembar "' + nama + '" tidak ada.');
  var d = s.getDataRange().getDisplayValues(), judul = d[0].map(function (x) { return String(x).trim(); }), hasil = [];
  KOLOM[nama].slice(0, 3).forEach(function (k) { if (judul.indexOf(k) < 0) throw new Error('Kolom "' + k + '" tidak ada di lembar ' + nama + '.'); });
  for (var i = 1; i < d.length; i++) {
    if (!d[i].join('').trim()) continue;
    var o = { baris: i + 1 };
    KOLOM[nama].forEach(function (k) { var j = judul.indexOf(k); if (j >= 0 && d[i][j] !== '') o[k] = d[i][j]; });
    hasil.push(o);
  }
  return hasil;
}
function balas_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
