/* @file: mesin/blok.js. Jenis slide untuk modul, function, procedure, dan library dalam pemrograman blok (Informatika IX).
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   Gambar blok: setiap baris ditulis 'jenis:teks'. Jenis: def (kepala modul Scratch), call (memanggil modul), set (mengisi variabel),
   say (menampilkan), op (hitungan), ctl (kontrol: if, else, repeat), sen (sensing: ask), evt (event: when flag clicked), fn (kepala function/procedure Blockly), run (memanggil procedure Blockly), ret (return Blockly). Awalan > pada teks menjorokkan baris satu tingkat (isi if atau repeat). Teks di dalam kurung kurawal {…} digambar sebagai lonjong (isian atau parameter); di dalamnya boleh ada kurung biasa.
   Slide 'jalanmodul': s.soal[] = {n, tumpukan: [{x, y, baris, nama, label}] atau fungsi(args) yang menghasilkan daftar itu, param: [{n, v, min, max}], langkah(args) -> [{m: nama tumpukan, b: indeks baris, t: teks}], keluar(args), tanya, a}.
     Murid mengubah nilai parameter lalu menjalankan program langkah demi langkah. Temuan muncul sesudah program dijalankan dengan dua set nilai berbeda.
   Slide 'pilah': s.soal[] = {n, pilihan: [[kunci, teks]], kartu: [{t, jawab, alasan}], tanya, a}. Murid memilih kelompok untuk setiap kartu.
   Slide 'praktik': s.soal[] = {n, langkah: [{t, tumpukan?}], uji: {param, hitung(args), label}, tanya, a}. Panduan praktik di lab: langkah satu per satu
     dengan gambar blok, lalu kotak "Cek hasil programmu" yang menghitung hasil yang benar untuk nilai masukan pilihan murid. */
'use strict';
const WB = { def: '#ff6680', call: '#ff6680', set: '#ff8c1a', say: '#9966ff', op: '#59c059', fn: '#995ba5', ret: '#995ba5', run: '#995ba5', ctl: '#ffab19', sen: '#5cb1d6', evt: '#ffbf00', ink: '#2b2118' };
const lebarTeks = (t, f) => t.length * f * .56;
/* Satu baris blok. Mengembalikan {svg, w}. */
function barisBlok(jenis, teks, x, y, f, sorot) {
  const warna = WB[jenis] || WB.op, potong = teks.split(/(\{[^}]*\})/).filter(Boolean), h = jenis === 'def' || jenis === 'fn' ? 54 : 40, ty = y + h - (h - f) / 2 - 3;
  let cx = x + 12, isi = '';
  potong.forEach(p => { if (/^\{.*\}$/.test(p)) { const t = p.slice(1, -1), w = Math.max(28, lebarTeks(t, f) + 18);
      isi += `<rect x="${cx}" y="${ty - f + 1}" width="${w}" height="${f + 8}" rx="${(f + 8) / 2}" fill="#fff" stroke="rgba(0,0,0,.25)"/><text x="${cx + w / 2}" y="${ty + 2}" text-anchor="middle" font-size="${f}" font-weight="700" fill="${WB.ink}">${t}</text>`; cx += w + 6; }
    else { isi += `<text x="${cx}" y="${ty + 2}" font-size="${f}" font-weight="800" fill="#fff" xml:space="preserve">${p}</text>`; cx += lebarTeks(p, f) + 4; } });
  const w = Math.max(120, cx - x + 10), atas = jenis === 'def' ? `M${x} ${y + 18}Q${x + 40} ${y - 8} ${x + 80} ${y + 14}H${x + w - 8}Q${x + w} ${y + 14} ${x + w} ${y + 22}` : `M${x} ${y + 6}Q${x} ${y} ${x + 6} ${y}H${x + 16}L${x + 22} ${y + 6}H${x + 38}L${x + 44} ${y}H${x + w - 6}Q${x + w} ${y} ${x + w} ${y + 6}`;
  const svg = `<path d="${atas}V${y + h - 6}Q${x + w} ${y + h} ${x + w - 6} ${y + h}H${x + 44}L${x + 38} ${y + h + 6}H${x + 22}L${x + 16} ${y + h}H${x + 6}Q${x} ${y + h} ${x} ${y + h - 6}Z" fill="${warna}" stroke="${sorot ? '#ffd400' : 'rgba(0,0,0,.25)'}" stroke-width="${sorot ? 5 : 1.5}"/>${isi}`;
  return { svg, w, h };
}
/* Gambar beberapa tumpukan blok dalam kotak 600 x 420. sorot = {nama, b}. */
function gambarBlok(tumpukan, o = {}) {
  const f = o.f || 15; let g = '';
  tumpukan.forEach(tp => { let y = tp.y; const aktif = o.sorot && o.sorot.m === tp.nama;
    if (tp.label) g += `<text x="${tp.x}" y="${tp.y - 10}" font-size="14" font-weight="800" fill="${aktif ? '#c2410c' : '#6b6359'}">${tp.label}</text>`;
    tp.baris.forEach((b, i) => { const k = b.indexOf(':'), teks = b.slice(k + 1).replace(/^>+/, ''), jorok = b.slice(k + 1).length - teks.length, r = barisBlok(b.slice(0, k), teks, tp.x + (i && tp.inden && !/^ret:/.test(b) ? 18 : 0) + jorok * 22, y, f, aktif && o.sorot.b === i); g += r.svg; y += r.h; }); });
  if (o.keluar) g += `<g><rect x="${o.kx || 330}" y="${o.ky || 340}" width="${Math.max(140, lebarTeks(o.keluar, 18) + 40)}" height="52" rx="14" fill="#fff" stroke="${WB.ink}" stroke-width="2.5"/><text x="${(o.kx || 330) + 20}" y="${(o.ky || 340) + 33}" font-size="18" font-weight="800" fill="${WB.ink}">${o.keluar}</text></g>`;
  return `<svg viewBox="0 0 ${o.vw || 600} ${o.vh || 420}" role="img" aria-label="${o.aria || 'Blok program'}">${g}</svg>`;
}
/* Gaya kecil untuk layar teks dan tabel pada slide praktik. */
(() => { const st = document.createElement('style'); st.textContent = '.lyr{font-size:1.25em;line-height:1.5;padding:.6em 1em;text-align:left}.lyr table{border-collapse:collapse;margin:.2em auto;font-size:.9em}.lyr td,.lyr th{border:1px solid var(--line,#ccc);padding:.12em .55em;text-align:center}.lyr th{background:var(--accw,#eef)}'; document.head.appendChild(st); })();
const pilihanB = s => `<div class="chips" role="group" aria-label="Pilih percobaan">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${q.n}</button>`).join('')}</div>`;
const kerangkaB = (s, panel) => kpl(s) + (s.soal.length > 1 ? pilihanB(s) : '') + `<div class="gk rl w1 gf"><div class="kartu layar"><div class="vw" style="flex:1;display:flex;align-items:center;justify-content:center;padding:.4em;overflow:hidden"></div></div><div class="sisi" style="gap:.4em"><p class="lead rt"></p>${panel}<div class="umpan" hidden aria-live="polite"></div></div></div>`;
const selesaiB = (s, U, q, catat) => { umpan(U, 'info', 'Temuan.', q.a); if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); } };
const tandaiB = (el, i) => $$('[data-q]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.q === i));
const fmtB = v => (Math.round(v * 1000) / 1000).toString().replace('.', ',');
/* Pengatur nilai parameter: tombol − dan + di sekitar angka. */
const pengatur = (param, nilai) => `<div class="aksi" role="group" aria-label="Nilai parameter" style="gap:.2em .5em;flex-wrap:wrap;font-size:.9em">${param.map((p, i) => `<span style="display:inline-flex;align-items:center;gap:.15em;font-weight:800">${p.n} <button type="button" class="chip" data-kurang="${i}" aria-label="Kurangi ${p.n}">−</button><span style="min-width:1.6em;text-align:center">${fmtB(nilai[i])}</span><button type="button" class="chip" data-tambah="${i}" aria-label="Tambah ${p.n}">+</button></span>`).join('')}</div>`;
const pasangPengatur = (el, q, nilai, sesudah) => {
  $$('[data-kurang]', el).forEach(b => b.onclick = () => { const i = +b.dataset.kurang, p = q.param[i]; nilai[i] = Math.max(p.min, nilai[i] - (p.step || 1)); sesudah(); });
  $$('[data-tambah]', el).forEach(b => b.onclick = () => { const i = +b.dataset.tambah, p = q.param[i]; nilai[i] = Math.min(p.max, nilai[i] + (p.step || 1)); sesudah(); });
};
const TIPE_BLOK = {
  jalanmodul(s, el) {
    el.innerHTML = kerangkaB(s, `<div class="pg"></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div><div class="aksi"><button type="button" class="btn" data-l>Langkah</button><button type="button" class="btn o" data-j>Jalankan semua</button><button type="button" class="btn o" data-u aria-label="Ulang">↺</button></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, nilai, k, jejak, catat = {}, riwayat;
    const gambar = () => {
      const L = q.langkah(nilai), st = k >= 0 ? L[Math.min(k, L.length - 1)] : null, habis = k >= L.length - 1;
      V.innerHTML = gambarBlok(typeof q.tumpukan === 'function' ? q.tumpukan(nilai) : q.tumpukan, { sorot: st, keluar: habis ? q.keluar(nilai) : '', kx: q.kx, ky: q.ky });
      $('.pg', el).innerHTML = pengatur(q.param, nilai); pasangPengatur(el, q, nilai, () => { k = -1; gambar(); });
      HS.innerHTML = `${st ? `<b>Langkah ${k + 1}/${L.length}:</b> ${st.t}` : 'Atur nilai parameter, lalu tekan Langkah.'}${riwayat.length ? `<br><span class="soft">Percobaan: ${riwayat.join(' · ')}</span>` : ''}`;
      if (habis) { const kunci = `(${nilai.map(fmtB).join(', ')}) → ${q.keluar(nilai).replace(/^[^\d]*/, '')}`; if (!riwayat.includes(kunci)) { riwayat.push(kunci); if (riwayat.length > 2) riwayat.shift(); gambar(); return; } }
      if (riwayat.length >= 2) selesaiB(s, U, q, catat); else U.hidden = true;
    };
    const mulai = i => { q = s.soal[i]; nilai = q.param.map(p => p.v); k = -1; riwayat = []; $('.rt', el).innerHTML = q.tanya; tandaiB(el, i); gambar(); };
    $('[data-l]', el).onclick = () => { const L = q.langkah(nilai); k = k >= L.length - 1 ? 0 : k + 1; gambar(); };
    $('[data-j]', el).onclick = () => { k = q.langkah(nilai).length - 1; gambar(); };
    $('[data-u]', el).onclick = () => { k = -1; gambar(); };
    $$('[data-q]', el).forEach(t => t.onclick = () => mulai(+t.dataset.q)); mulai(0);
  },
  pilah(s, el) {
    el.innerHTML = kerangkaB(s, `<div class="chips nn" role="group" aria-label="Pilih kartu" style="gap:.3em;font-size:.85em"></div><div class="chips pp" role="group" aria-label="Pilihan" style="gap:.3em"></div>`);
    const V = $('.vw', el), U = $('.umpan', el); let q, k, pilih, benar, catat = {};
    const gambar = () => {
      const c = q.kartu[k], tepat = pilih === c.jawab;
      V.innerHTML = `<div style="font-size:1.2em;line-height:1.5;padding:.6em 1em;text-align:left">${c.t}${pilih ? `<p style="margin-top:.6em;font-size:.9em">${tepat ? `<b style="color:#4c9a2a">Tepat. ${c.alasan}</b>` : `<span style="color:var(--bad,#c2410c)">Belum tepat. ${c.salah || q.salah || 'Baca lagi kartunya, lalu coba pilihan lain.'}</span>`}</p>` : ''}</div>`;
      if (tepat) benar.add(k);
      $$('[data-j]', el).forEach(b => b.setAttribute('aria-pressed', b.dataset.j === pilih));
      $$('[data-k]', el).forEach(t => { t.setAttribute('aria-pressed', +t.dataset.k === k); t.textContent = (benar.has(+t.dataset.k) ? '✓ ' : '') + (+t.dataset.k + 1); });
      if (benar.size >= q.kartu.length) selesaiB(s, U, q, catat); else U.hidden = true;
    };
    const ke = j => { k = j; pilih = null; gambar(); };
    const mulai = i => { q = s.soal[i]; benar = new Set(); $('.rt', el).innerHTML = q.tanya;
      $('.nn', el).innerHTML = '<span class="soft">kartu</span>' + q.kartu.map((c, j) => `<button type="button" class="chip" data-k="${j}" aria-pressed="false">${j + 1}</button>`).join('');
      $('.pp', el).innerHTML = q.pilihan.map(([kk, t]) => `<button type="button" class="chip" data-j="${kk}" aria-pressed="false">${t}</button>`).join('');
      $$('[data-k]', el).forEach(t => t.onclick = () => ke(+t.dataset.k));
      $$('[data-j]', el).forEach(b => b.onclick = () => { pilih = b.dataset.j; gambar(); const nx = k + 1; if (pilih === q.kartu[k].jawab && nx < q.kartu.length && !benar.has(nx)) setTimeout(() => { if (k === nx - 1 && q.kartu[nx]) ke(nx); }, 1800); });
      tandaiB(el, i); ke(0); };
    $$('[data-q]', el).forEach(t => t.onclick = () => mulai(+t.dataset.q)); mulai(0);
  },
  praktik(s, el) {
    el.innerHTML = kerangkaB(s, `<div class="chips nn" role="group" aria-label="Pilih langkah" style="gap:.3em;font-size:.85em"></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div><div class="aksi"><button type="button" class="btn" data-l>Langkah berikutnya</button><button type="button" class="btn o" data-c>Cek hasil programmu</button></div><div class="cek" hidden><div class="pg"></div><div class="kartu hc" style="padding:.3em .7em"></div></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, k, nilai, lihat, cek, catat = {};
    const gambar = () => {
      const L = q.langkah[k], tp = L.tumpukan || (L.layar ? null : q.langkah.slice(0, k + 1).reverse().find(x => x.tumpukan)?.tumpukan);
      V.innerHTML = tp ? gambarBlok(tp, { keluar: L.keluar || '' }) : `<div class="lyr">${L.layar || ''}</div>`;
      HS.innerHTML = `<b>Langkah ${k + 1}/${q.langkah.length}.</b> ${L.t}`;
      $$('[data-k]', el).forEach(t => { t.setAttribute('aria-pressed', +t.dataset.k === k); t.textContent = (lihat.has(+t.dataset.k) ? '✓ ' : '') + (+t.dataset.k + 1); });
      $('[data-l]', el).disabled = k >= q.langkah.length - 1;
      $('.cek', el).hidden = !cek; HS.hidden = cek; $('[data-l]', el).hidden = cek; $('[data-c]', el).hidden = !q.uji; $('[data-c]', el).textContent = cek ? 'Kembali ke langkah' : 'Cek hasil programmu';
      if (cek && q.uji) { $('.pg', el).innerHTML = pengatur(q.uji.param, nilai); pasangPengatur(el, q.uji, nilai, gambar); $('.hc', el).innerHTML = `Program yang benar menampilkan: <b>${q.uji.label(nilai, q.uji.hitung(nilai))}</b>`; }
      if (lihat.size >= q.langkah.length) selesaiB(s, U, q, catat); else U.hidden = true;
    };
    const ke = j => { k = j; lihat.add(j); gambar(); };
    const mulai = i => { q = s.soal[i]; lihat = new Set(); cek = false; nilai = q.uji ? q.uji.param.map(p => p.v) : []; $('.rt', el).innerHTML = q.tanya;
      $('.nn', el).innerHTML = '<span class="soft">langkah</span>' + q.langkah.map((L, j) => `<button type="button" class="chip" data-k="${j}" aria-pressed="false">${j + 1}</button>`).join('');
      $$('[data-k]', el).forEach(t => t.onclick = () => ke(+t.dataset.k)); tandaiB(el, i); ke(0); };
    $('[data-l]', el).onclick = () => { if (k < q.langkah.length - 1) ke(k + 1); };
    $('[data-c]', el).onclick = () => { cek = !cek; gambar(); };
    $$('[data-q]', el).forEach(t => t.onclick = () => mulai(+t.dataset.q)); mulai(0);
  }
};
