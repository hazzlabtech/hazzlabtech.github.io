/* @file: mesin/sheet.js. Sambungan ke spreadsheet: daftar murid dan bank soal.
   Alamat dan kunci sambungan diketik sekali di Ruang guru dan hanya disimpan di browser laptop itu. JANGAN ditulis di repositori.
   Data terakhir disimpan di laptop, jadi kelas tetap berjalan tanpa internet. */
"use strict";
const Sheet = (() => {
  const K_SAMBUNG = 'papan-sheet:v1', K_DATA = 'papan-sheet-data:v1', JENIS = ['latihan', 'penentu', 'ingat', 'juara'];
  const baca = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const rapi = t => String(t == null ? '' : t).trim();
  const kelasSama = t => rapi(t).toUpperCase().replace(/[\s._-]+/g, ' ');
  /* Teks dari spreadsheet tidak boleh menjadi kode. Yang diizinkan hanya tag tanpa atribut ini. */
  const aman = t => rapi(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
    .replace(/&lt;(\/?(?:b|i|u|sup|sub))&gt;/gi, '<$1>').replace(/&lt;br\s*\/?&gt;/gi, '<br>').replace(/\r?\n/g, '<br>');
  const opsiDari = s => ['A', 'B', 'C', 'D'].map(h => ({ h, t: rapi(s['Opsi ' + h]), s: rapi(s['Salah paham ' + h]) })).filter(o => o.t);
  const dimatikan = s => /^(tidak|t|no|n|0|false)$/i.test(rapi(s.Aktif));

  function periksa(s) {                                                    // mengembalikan sebab bila baris belum bisa dipakai
    const jenis = rapi(s.Jenis).toLowerCase(), op = opsiDari(s), k = rapi(s.Kunci).toUpperCase();
    if (!rapi(s.ID)) return 'kolom ID kosong';
    if (!rapi(s.Materi)) return 'kolom Materi kosong';
    if (!JENIS.includes(jenis)) return 'kolom Jenis harus latihan, penentu, ingat, atau juara';
    if (!rapi(s.Soal)) return 'kolom Soal kosong';
    if (!/^TP\d+$/i.test(rapi(s.TP))) return 'kolom TP ditulis seperti TP1';
    if (jenis === 'latihan' && !/^[1-4]$/.test(rapi(s.Level))) return 'kolom Level harus 1, 2, 3, atau 4';
    if (jenis === 'ingat' || jenis === 'juara') return rapi(s.Pembahasan) ? '' : 'jawaban ditulis di kolom Pembahasan';
    if (jenis === 'latihan' && !op.length) return /^(BENAR|SALAH)$/.test(k) ? '' : 'isi opsi A sampai D, atau tulis Benar/Salah di kolom Kunci';
    if (op.length < 3) return 'isi paling sedikit tiga opsi';
    if (new Set(op.map(o => o.t)).size < op.length) return 'ada opsi yang sama';
    return op.some(o => o.h === k) ? '' : 'kolom Kunci harus huruf opsi yang terisi';
  }
  function ubah(s) {
    const jenis = rapi(s.Jenis).toLowerCase(), op = opsiDari(s), k = rapi(s.Kunci).toUpperCase(), i = op.findIndex(o => o.h === k);
    const m = { id: rapi(s.ID), tp: rapi(s.TP).toUpperCase(), level: +rapi(s.Level) || 1, kognitif: aman(s.Kognitif), indikator: aman(s.Indikator) };
    if (jenis === 'ingat') return { ...m, t: aman(s.Soal), j: aman(s.Pembahasan) };
    if (jenis === 'juara') return { ...m, judul: aman(s.Indikator) || 'Soal lain', t: aman(s.Soal), petunjuk: [], jawab: aman(s.Pembahasan) };
    if (jenis === 'penentu') return { ...m, soal: aman(s.Soal), opsi: op.map(o => ({ t: aman(o.t), s: aman(o.s) })), kunci: i, alasan: aman(s.Pembahasan) };
    if (!op.length) return { ...m, tipe: 'bs', soal: aman(s.Soal), kunci: k === 'BENAR', pembahasan: aman(s.Pembahasan) };
    return { ...m, tipe: 'pg', soal: aman(s.Soal), opsi: op.map(o => aman(o.t)), kunci: i, pembahasan: aman(s.Pembahasan) };
  }
  const data = () => { const d = baca(K_DATA); return d && Array.isArray(d.murid) && Array.isArray(d.soal) ? d : null; };

  async function ambil(url, kunci) {
    url = rapi(url); kunci = rapi(kunci);
    if (!/^https:\/\/script\.google\.com\/(a\/)?macros\/.+\/exec$/.test(url)) throw new Error('Alamatnya harus diawali https://script.google.com/macros/ dan diakhiri /exec.');
    if (!kunci) throw new Error('Kunci sambungan belum diisi.');
    const batal = new AbortController(), jam = setTimeout(() => batal.abort(), 30000); let teks;
    try { teks = await (await fetch(url, { method: 'POST', body: JSON.stringify({ kunci }), signal: batal.signal })).text(); }   // tanpa header tambahan, supaya tidak ditolak browser
    catch (e) { throw new Error('Spreadsheet tidak terjangkau. Periksa internet, lalu periksa akses aplikasi web ("Siapa saja"). Data lama di laptop tetap dipakai.'); }
    finally { clearTimeout(jam); }
    let d; try { d = JSON.parse(teks); } catch (e) { throw new Error('Alamat itu tidak membalas dengan data. Di Apps Script, akses aplikasi web harus "Siapa saja".'); }
    if (!d.ok) throw new Error(d.galat === 'kunci' ? 'Kunci sambungan tidak cocok. Lihat lagi di menu "Pak Hazz Mengajar" pada spreadsheet.' : 'Spreadsheet menjawab: ' + rapi(d.galat || 'ada kesalahan'));
    const murid = (d.murid || []).filter(m => rapi(m.Kelas) && rapi(m.Nama)).map(m => ({ kelas: kelasSama(m.Kelas), nama: rapi(m.Nama), panggilan: rapi(m.Panggilan), mapel: rapi(m.Mapel) }));
    const soal = (d.soal || []).filter(s => rapi(s.Soal) || rapi(s.ID));
    if (!murid.length && !soal.length) throw new Error('Lembar Murid dan Soal masih kosong. Data lama di laptop tidak diganti.');
    try { localStorage.setItem(K_SAMBUNG, JSON.stringify({ url, kunci })); localStorage.setItem(K_DATA, JSON.stringify({ waktu: Date.now(), murid, soal })); }
    catch (e) { throw new Error('Data terbaca, tetapi browser ini menolak menyimpannya.'); }
    return ringkas();
  }
  function ringkas() {
    const d = data(); if (!d) return null;
    const salah = d.soal.filter(s => !dimatikan(s)).map(s => ({ baris: s.baris, id: rapi(s.ID), sebab: periksa(s) })).filter(x => x.sebab);
    return { waktu: d.waktu, murid: d.murid.length, kelas: daftarKelas(), soal: d.soal.filter(s => !dimatikan(s)).length - salah.length, salah };
  }
  function daftarKelas() { const m = new Map(); (data() || { murid: [] }).murid.forEach(x => { const k = m.get(x.kelas) || { nama: x.kelas, mapel: x.mapel, n: 0 }; k.n++; m.set(x.kelas, k); }); return [...m.values()]; }
  /* Soal satu materi, sudah dipisah menurut jenis. mati = ID yang dimatikan guru lewat kolom Aktif. */
  function untuk(materi) {
    const h = { latihan: [], penentu: [], ingat: [], juara: [], mati: [] }, d = data(); if (!d) return h;
    d.soal.filter(s => rapi(s.Materi).toLowerCase() === materi).forEach(s => { if (dimatikan(s)) h.mati.push(rapi(s.ID)); else if (!periksa(s)) h[rapi(s.Jenis).toLowerCase()].push(ubah(s)); });
    return h;
  }
  return { ambil, ringkas, daftarKelas, untuk, kelasSama, sambungan: () => baca(K_SAMBUNG) || { url: '', kunci: '' },
    murid: kelas => { const k = kelasSama(kelas), d = data(); return d ? d.murid.filter(m => m.kelas === k) : []; },
    putus() { try { localStorage.removeItem(K_SAMBUNG); localStorage.removeItem(K_DATA); } catch (e) { /* penyimpanan diblokir */ } } };
})();
