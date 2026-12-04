let kategoriAktif = 'Semua';
let keranjang = [];

function pilihKategori(kategori, btn) {
    kategoriAktif = kategori;
    document.querySelectorAll('#filter-kategori button').forEach(b => {
        b.classList.remove('btn-primary', 'active');
        b.classList.add('btn-outline-primary');
    });
    btn.classList.remove('btn-outline-primary');
    btn.classList.add('btn-primary', 'active');
    renderKatalog();
}

function renderKatalog() {
    const grid = document.getElementById('grid-produk');
    const inputCari = document.getElementById('input-cari');
    if (!grid) return;

    const keyword = inputCari ? inputCari.value.toLowerCase() : '';
    grid.innerHTML = '';

    const hasil = daftarSembako.filter(item => {
        const cocokKategori = (kategoriAktif === 'Semua' || item.kategori === kategoriAktif);
        const cocokNama = item.nama.toLowerCase().includes(keyword) || item.kategori.toLowerCase().includes(keyword);
        return cocokKategori && cocokNama;
    });

    const infoJumlah = document.getElementById('info-jumlah');
    if (infoJumlah) {
        infoJumlah.innerText = `Menampilkan ${hasil.length} produk sembako`;
    }

    if (hasil.length === 0) {
        grid.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="bi bi-search fs-1 text-muted d-block mb-2"></i>
                <h5 class="text-muted">Produk tidak ditemukan</h5>
                <p class="small text-muted">Coba cari dengan kata kunci lain atau pilih kategori "Semua Produk".</p>
            </div>`;
        return;
    }

    hasil.forEach(item => {
        let badgeStok = `<span class="badge bg-success bg-opacity-10 text-success"><i class="bi bi-check-circle-fill"></i> Stok Tersedia (${item.stok})</span>`;
        let tombolAksi = `<button class="btn btn-primary btn-sm rounded-pill px-3" onclick="tambahKeranjang('${item.kode}')"><i class="bi bi-cart-plus"></i> Beli</button>`;

        if (item.stok === 0) {
            badgeStok = `<span class="badge bg-danger bg-opacity-10 text-danger"><i class="bi bi-x-circle-fill"></i> Stok Habis</span>`;
            tombolAksi = `<button class="btn btn-secondary btn-sm rounded-pill px-3" disabled>Habis</button>`;
        } else if (item.stok <= 5) {
            badgeStok = `<span class="badge bg-warning bg-opacity-25 text-dark"><i class="bi bi-exclamation-circle-fill"></i> Sisa ${item.stok}</span>`;
        }

        grid.innerHTML += `
            <div class="col-sm-6 col-md-4 col-lg-3">
                <div class="featured-card h-100 d-flex flex-column">
                    <div class="featured-icon position-relative">
                        <span class="badge bg-white text-primary border position-absolute top-0 start-0 m-2 small fw-normal">${item.kategori}</span>
                        <i class="bi ${item.icon}"></i>
                    </div>
                    <div class="p-3 d-flex flex-column flex-grow-1">
                        <div class="mb-2">${badgeStok}</div>
                        <h6 class="fw-bold mb-1">${item.nama}</h6>
                        <small class="text-muted d-block mb-3">Satuan: ${item.satuan}</small>
                        <div class="mt-auto pt-2 border-top d-flex justify-content-between align-items-center">
                            <div>
                                <small class="text-muted d-block" style="font-size: 0.7rem;">Harga</small>
                                <span class="fw-bold text-primary fs-6">Rp ${item.harga.toLocaleString('id-ID')}</span>
                            </div>
                            ${tombolAksi}
                        </div>
                    </div>
                </div>
            </div>`;
    });
}

function tambahKeranjang(kode) {
    if (!userAktif) {
        alert('Silakan login terlebih dahulu untuk mulai berbelanja!');
        localStorage.setItem('redirect_after_login', 'katalog.html');
        window.location.href = 'login.html';
        return;
    }

    const produk = daftarSembako.find(p => p.kode === kode);
    const cek = keranjang.find(c => c.kode === kode);
    if (cek) {
        if (cek.qty >= produk.stok) {
            alert(`Maaf, stok maksimal ${produk.nama} hanya ${produk.stok}.`);
            return;
        }
        cek.qty += 1;
    } else {
        keranjang.push({ ...produk, qty: 1 });
    }
    updateKeranjang();
}

function ubahQty(kode, delta) {
    const item = keranjang.find(c => c.kode === kode);
    const produk = daftarSembako.find(p => p.kode === kode);
    if (!item) return;

    if (item.qty + delta > produk.stok) {
        alert(`Stok tersedia hanya ${produk.stok}.`);
        return;
    }

    item.qty += delta;
    if (item.qty <= 0) {
        keranjang = keranjang.filter(c => c.kode !== kode);
    }
    updateKeranjang();
}

function updateKeranjang() {
    const badge = document.getElementById('badge-keranjang');
    const wadah = document.getElementById('daftar-keranjang');
    const totalEl = document.getElementById('total-keranjang');
    if (!badge || !wadah || !totalEl) return;

    const totalItem = keranjang.reduce((sum, c) => sum + c.qty, 0);
    badge.innerText = totalItem;

    if (keranjang.length === 0) {
        wadah.innerHTML = `<p class="text-center text-muted my-5">Keranjang belanja masih kosong.</p>`;
        totalEl.innerText = 'Rp 0';
        return;
    }

    let totalHarga = 0;
    wadah.innerHTML = keranjang.map(c => {
        const sub = c.harga * c.qty;
        totalHarga += sub;
        return `
            <div class="d-flex justify-content-between align-items-center border-bottom py-2">
                <div style="max-width: 55%;">
                    <div class="fw-semibold small">${c.nama}</div>
                    <small class="text-muted">Rp ${c.harga.toLocaleString('id-ID')}</small>
                </div>
                <div class="d-flex align-items-center gap-1">
                    <button class="btn btn-sm btn-outline-secondary py-0 px-2" onclick="ubahQty('${c.kode}', -1)">-</button>
                    <span class="fw-bold small px-1">${c.qty}</span>
                    <button class="btn btn-sm btn-outline-secondary py-0 px-2" onclick="ubahQty('${c.kode}', 1)">+</button>
                </div>
                <span class="fw-bold small text-primary">Rp ${sub.toLocaleString('id-ID')}</span>
            </div>`;
    }).join('');

    totalEl.innerText = 'Rp ' + totalHarga.toLocaleString('id-ID');
}

function prosesCheckoutWebsite() {
    if (!userAktif) {
        alert('Silakan login terlebih dahulu sebelum checkout!');
        localStorage.setItem('redirect_after_login', 'katalog.html');
        window.location.href = 'login.html';
        return;
    }

    if (keranjang.length === 0) {
        alert('Keranjang belanja masih kosong! Silakan pilih produk dulu.');
        return;
    }

    const namaPembeli = document.getElementById('checkout-nama').value.trim();
    const metode = document.getElementById('checkout-metode').value;

    if (!namaPembeli) {
        alert('Silakan isi Nama Pembeli terlebih dahulu.');
        return;
    }

    let totalBayar = 0;
    let rincianHTML = '';

    keranjang.forEach(item => {
        const brg = daftarSembako.find(p => p.kode === item.kode);
        if (brg) brg.stok -= item.qty;

        const sub = item.harga * item.qty;
        totalBayar += sub;
        rincianHTML += `
            <div class="d-flex justify-content-between small border-bottom py-1">
                <span>${item.nama} (${item.qty}x)</span>
                <span class="fw-semibold">Rp ${sub.toLocaleString('id-ID')}</span>
            </div>`;
    });

    localStorage.setItem('katalog_sembako', JSON.stringify(daftarSembako));
    const noOrder = 'ORD-' + Math.floor(1000 + Math.random() * 9000);

    const riwayat = JSON.parse(localStorage.getItem('pos_transaksi')) || [];
    riwayat.push({
        id: noOrder,
        username: userAktif.username,
        waktu: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
        pelanggan: namaPembeli,
        sumber: 'Online (Web)',
        metode: metode,
        status: 'Belum Bayar',
        items: keranjang.map(i => ({ nama: i.nama, qty: i.qty, harga: i.harga })),
        total: totalBayar
    });
    localStorage.setItem('pos_transaksi', JSON.stringify(riwayat));

    document.getElementById('isi-nota').innerHTML = `
        <div class="bg-light p-3 rounded-3 mb-3 small">
            <div class="d-flex justify-content-between mb-1">
                <span class="text-muted">No. Pesanan:</span>
                <span class="fw-bold text-primary">${noOrder}</span>
            </div>
            <div class="d-flex justify-content-between mb-1">
                <span class="text-muted">Nama Pembeli:</span>
                <span class="fw-semibold">${namaPembeli}</span>
            </div>
            <div class="d-flex justify-content-between mb-1">
                <span class="text-muted">Metode:</span>
                <span class="fw-semibold">${metode}</span>
            </div>
            <div class="d-flex justify-content-between">
                <span class="text-muted">Status:</span>
                <span class="badge bg-warning text-dark">Belum Bayar (Cek di Pesanan Saya)</span>
            </div>
        </div>
        <h6 class="fw-bold small mb-2">Rincian Belanja:</h6>
        ${rincianHTML}
        <div class="d-flex justify-content-between fw-bold fs-5 mt-3 text-success">
            <span>Total Tagihan:</span>
            <span>Rp ${totalBayar.toLocaleString('id-ID')}</span>
        </div>`;

    keranjang = [];
    updateKeranjang();
    renderKatalog();

    const offcanvasEl = document.getElementById('panelKeranjang');
    const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
    if (bsOffcanvas) bsOffcanvas.hide();

    const modalNota = new bootstrap.Modal(document.getElementById('modalNota'));
    modalNota.show();
}

document.addEventListener('DOMContentLoaded', renderKatalog);