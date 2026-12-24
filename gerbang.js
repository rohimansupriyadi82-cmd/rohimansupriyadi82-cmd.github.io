// Gerbang akses portal: hanya perangkat yang sudah disetujui admin yang menerima link aplikasi
(function () {
  const K = 'portal-rs-kunci', L = 'portal-rs-link', akar = document.documentElement;
  const ambil = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const taruh = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } };
  const buang = k => { try { localStorage.removeItem(k); } catch (e) {} };
  const pasang = link => document.querySelectorAll('a[data-app]').forEach(a => { a.setAttribute('href', link[a.dataset.app] || '#'); });
  // dipasang lebih dulu agar fitur pencarian/asisten membaca link yang benar; layar tetap terkunci sampai server setuju
  let tersimpan = ambil(L);
  try { if (tersimpan) pasang(JSON.parse(tersimpan)); } catch (e) { tersimpan = null; }

  const I = p => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  const IK = {
    npsn: I('<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h4"/>'),
    sekolah: I('<path d="M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5M12 5V2h4"/>'),
    orang: I('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.500-6 8-6s7 1.500 8 6"/>'),
    hp: I('<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18h2"/>'),
    perisai: I('<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>'),
    jam: I('<path d="M6 3h12M6 21h12M7 3c0 6 10 6 10 9s-10 3-10 9M17 3c0 6-10 6-10 9s10 3 10 9"/>'),
    gembok: I('<rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V8a4 4 0 018 0v3"/>'),
    kirim: I('<path d="M21 3L3 10l7 3 3 7z M10 13l5-5"/>')
  };
  const gaya = document.createElement('style');
  gaya.textContent = `
#portal-izin{position:fixed;inset:0;z-index:999;overflow:auto;display:flex;padding:24px 14px;font-family:Outfit,system-ui,sans-serif;color:#eaf1ff;background:radial-gradient(900px 500px at 15% 10%,#1a5fd0 0,transparent 60%),radial-gradient(700px 500px at 90% 90%,#5b2bbd66 0,transparent 60%),#03163c}
#portal-izin::before{content:"";position:fixed;inset:0;pointer-events:none;background-image:radial-gradient(1.500px 1.500px at 20px 30px,#fff9,transparent),radial-gradient(1px 1px at 90px 120px,#ffd24a99,transparent),radial-gradient(1px 1px at 150px 60px,#fff7,transparent);background-size:190px 170px;animation:gKelip 5s ease-in-out infinite alternate}
@keyframes gKelip{from{opacity:.35}}
#portal-izin .kotak{position:relative;margin:auto;width:min(880px,100%);display:grid;grid-template-columns:1fr 1.150fr;border-radius:28px;overflow:hidden;background:#0a2257e6;border:1px solid #ffd24a55;box-shadow:0 30px 80px #0008}
#portal-izin .kiri{padding:36px 30px;background:linear-gradient(160deg,#0d3a8c,#07215a);text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}
#portal-izin .lambang{width:118px;height:118px;border-radius:50%;background:#fff;padding:8px;box-shadow:0 0 0 4px #ffc933,0 0 40px #ffc93366}
#portal-izin h1{font:700 2rem/1.100 'Cormorant Garamond',serif;color:#fff}
#portal-izin .emas{color:#ffd24a}
#portal-izin ul{list-style:none;text-align:left;display:grid;gap:10px;margin-top:8px;font-size:.9rem}
#portal-izin li{display:flex;gap:10px;align-items:center}
#portal-izin svg{width:22px;height:22px;flex:none}
#portal-izin li svg{color:#ffd24a}
#portal-izin .kanan{padding:32px 32px 28px;display:flex;flex-direction:column;justify-content:center}
#portal-izin h2{font:700 1.700rem 'Cormorant Garamond',serif;color:#ffd24a}
#portal-izin p{font-size:.92rem;line-height:1.600;color:#c6d6fb}
#portal-izin label{display:block;margin-top:13px;font-size:.8rem;font-weight:600;color:#dce7ff}
#portal-izin .isian{display:flex;align-items:center;gap:10px;margin-top:5px;padding:0 14px;border-radius:14px;background:#ffffff12;border:1px solid #ffffff2b;color:#ffd24a;transition:.2s}
#portal-izin .isian:focus-within{border-color:#ffd24a;box-shadow:0 0 0 3px #ffd24a33}
#portal-izin input{flex:1;min-width:0;background:none;border:0;outline:0;color:#fff;font:500 1rem Outfit,sans-serif;padding:12px 0}
#portal-izin input::placeholder{color:#8ea3d1}
#portal-izin .tombol{display:flex;gap:10px;justify-content:center;align-items:center;width:100%;margin-top:18px;padding:13px;border-radius:14px;font:700 1rem Outfit,sans-serif;color:#1c1503;background:linear-gradient(100deg,#ffe08a,#f5b81f)}
#portal-izin .tombol:hover{filter:brightness(1.080)}
#portal-izin .tombol:disabled{opacity:.6;cursor:wait}
#portal-izin .galat{color:#ff9d9d;min-height:1.400em;margin-top:8px}
#portal-izin .tengah{text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px}
#portal-izin .bulat{width:96px;height:96px;border-radius:50%;display:grid;place-items:center;color:#ffd24a;border:2px solid #ffd24a;animation:gDenyut 2s infinite}
#portal-izin .bulat svg{width:46px;height:46px}
@keyframes gDenyut{0%{box-shadow:0 0 0 0 #ffd24a66}100%{box-shadow:0 0 0 22px #ffd24a00}}
#portal-izin .kode{font:700 1.400rem monospace;letter-spacing:3px;padding:8px 20px;border:1px dashed #ffd24a;border-radius:12px;color:#fff}
@media(max-width:720px){#portal-izin .kotak{grid-template-columns:1fr}#portal-izin .kiri{padding:24px 18px}#portal-izin ul{display:none}#portal-izin .lambang{width:86px;height:86px}#portal-izin .kanan{padding:24px 20px}}`;
  document.head.append(gaya);

  const g = document.createElement('div'); g.id = 'portal-izin';
  g.innerHTML = '<div class="kotak"><div class="kiri"><img class="lambang" src="icon-192.png" alt="Lambang"><h1>Portal Aplikasi <span class="emas">Digital</span></h1><p>Rohiman Supriyadi</p><ul><li>' + IK.perisai + 'Akses hanya untuk sekolah terverifikasi</li><li>' + IK.hp + 'Izin berlaku untuk satu perangkat ini</li><li>' + IK.gembok + 'Link yang dibagikan tidak membuka akses</li></ul></div><div class="kanan" aria-live="polite"></div></div>';
  document.body.append(g);
  const isi = g.querySelector('.kanan');
  const terisolasi = v => [...document.body.children].forEach(x => { if (x !== g) x.inert = v; });
  terisolasi(true);

  let token = ambil(K), jeda;
  if (!token) token = [...crypto.getRandomValues(new Uint8Array(32))].map(n => n.toString(16).padStart(2, '0')).join('');
  const bisaSimpan = taruh(K, token);
  const kirim = data => fetch(API_PORTAL, { method: 'POST', body: JSON.stringify(data) }).then(r => r.json());
  const perangkat = () => { const u = navigator.userAgent; return (/Android/.test(u) ? 'Android' : /iPhone|iPad/.test(u) ? 'iPhone/iPad' : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'Mac' : 'Lainnya') + ' - ' + (/Edg\//.test(u) ? 'Edge' : /Firefox/.test(u) ? 'Firefox' : /Chrome/.test(u) ? 'Chrome' : /Safari/.test(u) ? 'Safari' : 'Browser'); };

  function layar(ikon, judul, teks, tombol, aksi, kode) {
    isi.innerHTML = '<div class="tengah"><div class="bulat">' + IK[ikon] + '</div><h2></h2><p></p>' + (kode ? '<span class="kode"></span><p>Kode pendaftaran Anda</p>' : '') + (tombol ? '<button type="button" class="tombol"></button>' : '') + '</div>';
    isi.querySelector('h2').textContent = judul;
    isi.querySelector('p').textContent = teks;
    if (kode) isi.querySelector('.kode').textContent = kode;
    if (tombol) { const b = isi.querySelector('.tombol'); b.textContent = tombol; b.onclick = aksi; }
  }

  function formulir() {
    const f = (nama, label, ikon, attr) => '<label for="g-' + nama + '">' + label + '</label><div class="isian">' + IK[ikon] + '<input id="g-' + nama + '" name="' + nama + '" required ' + attr + '></div>';
    isi.innerHTML = '<h2>Registrasi Perangkat</h2><p>Lengkapi data berikut, lalu tunggu persetujuan admin.</p><form>'
      + f('npsn', 'NPSN', 'npsn', 'inputmode="numeric" pattern="[0-9]{8}" maxlength="8" placeholder="8 angka" title="NPSN terdiri dari 8 angka"')
      + f('sekolah', 'Nama Sekolah', 'sekolah', 'minlength="3" maxlength="100" placeholder="SD Negeri ..."')
      + f('operator', 'Nama Operator Sekolah', 'orang', 'minlength="3" maxlength="100" placeholder="Nama lengkap" autocomplete="name"')
      + f('hp', 'No. HP / WhatsApp', 'hp', 'type="tel" maxlength="16" placeholder="08xxxxxxxxxx" autocomplete="tel"')
      + '<button class="tombol">' + IK.kirim + 'Kirim Permintaan Akses</button><p class="galat"></p><p>Data hanya dipakai untuk verifikasi akses portal.</p></form>';
    const form = isi.querySelector('form'), b = form.querySelector('button'), galat = form.querySelector('.galat');
    form.onsubmit = e => {
      e.preventDefault(); b.disabled = true; galat.textContent = '';
      const d = Object.fromEntries(new FormData(form));
      kirim(Object.assign({ aksi: 'daftar', token: token, perangkat: perangkat() }, d))
        .then(r => { if (r.ok) return periksa(); b.disabled = false; galat.textContent = r.pesan; })
        .catch(() => { b.disabled = false; galat.textContent = 'Gagal terhubung. Periksa internet lalu coba lagi.'; });
    };
  }

  function buka(r) {
    const baru = JSON.stringify(r.link);
    pasang(r.link);
    // muat ulang sekali bila link baru/berubah agar semua fitur portal memakainya
    if (baru !== tersimpan && taruh(L, baru)) { location.reload(); return; }
    terisolasi(false); g.remove(); akar.classList.remove('terkunci');
  }

  function periksa(diam) {
    clearTimeout(jeda);
    if (!diam) layar('perisai', 'Memeriksa izin...', 'Mohon tunggu sebentar.');
    return kirim({ aksi: 'status', token: token }).then(r => {
      if (!r.ok) throw new Error(r.pesan);
      if (r.status === 'Disetujui') return buka(r);
      if (tersimpan) { buang(L); location.reload(); return; }
      if (r.status === 'Menunggu') {
        layar('jam', 'Menunggu Persetujuan', 'Permintaan dari ' + r.sekolah + ' (' + r.operator + ') sudah terkirim. Halaman ini terbuka otomatis setelah disetujui.', 'Cek Sekarang', () => periksa(), r.id);
        jeda = setTimeout(() => periksa(true), 30000);
      } else if (r.status === 'Ditolak') layar('gembok', 'Permintaan Ditolak', 'Periksa kembali data Anda, lalu ajukan ulang atau hubungi admin.', 'Daftar Ulang', formulir, r.id);
      else if (r.status === 'Diblokir') layar('gembok', 'Akses Diblokir', 'Akses perangkat ini dinonaktifkan. Silakan hubungi admin.', null, null, r.id);
      else formulir();
    }).catch(() => layar('gembok', 'Tidak Dapat Terhubung', 'Izin akses diperiksa secara online. Periksa internet Anda lalu coba lagi.', 'Coba Lagi', () => periksa()));
  }

  if (typeof API_PORTAL === 'undefined' || !API_PORTAL) layar('gembok', 'Server Belum Dipasang', 'Isi URL Web App di berkas konfig.js sesuai petunjuk pemasangan.');
  else if (!bisaSimpan) layar('gembok', 'Browser Tidak Mendukung', 'Matikan mode penyamaran/incognito lalu buka kembali portal.');
  else periksa();
})();
