let keranjangPromo = JSON.parse(localStorage.getItem('keranjang_sembako')) || [];

function simpanKeranjangPromo() {
    localStorage.setItem('keranjang_sembako', JSON.stringify(keranjangPromo));
}

function pesanPaket(namaPaket, harga) {
    const sesi = JSON.parse(localStorage.getItem('user_login'));
    if (!sesi || sesi.role !== 'Pelanggan') {
        alert('Silakan login sebagai Pelanggan terlebih dahulu untuk memesan paket hemat!');
        localStorage.setItem('redirect_after_login', 'promo.html');
        window.location.href = 'login.html';
        return;
    }

    keranjangPromo = JSON.parse(localStorage.getItem('keranjang_sembako')) || [];
    const kodePaket = 'PKT-' + namaPaket.toUpperCase().replace(/[^A-Z0-9]/g, '');
    const indexAda = keranjangPromo.findIndex(item => item.kode === kodePaket);

    if (indexAda !== -1) {
        keranjangPromo[indexAda].qty += 1;
    } else {
        keranjangPromo.push({
            kode: kodePaket,
            nama: namaPaket,
            kategori: 'Paket Hemat',
            harga: Number(harga),
            satuan: 'Paket',
            stok: 99,
            qty: 1
        });
    }

    simpanKeranjangPromo();
    updateKeranjangPromo();

    const panel = document.getElementById('panelKeranjang');
    if (panel) {
        bootstrap.Offcanvas.getOrCreateInstance(panel).show();
    }
}

function ubahQtyPromo(kode, delta) {
    keranjangPromo = JSON.parse(localStorage.getItem('keranjang_sembako')) || [];
    const item = keranjangPromo.find(c => c.kode === kode);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        keranjangPromo = keranjangPromo.filter(c => c.kode !== kode);
    }
    simpanKeranjangPromo();
    updateKeranjangPromo();
}

function updateKeranjangPromo() {
    keranjangPromo = JSON.parse(localStorage.getItem('keranjang_sembako')) || [];
    const badge = document.getElementById('badge-keranjang');
    const wadah = document.getElementById('daftar-keranjang');
    const totalEl = document.getElementById('total-keranjang');
    if (!badge || !wadah || !totalEl) return;

    const totalItem = keranjangPromo.reduce((sum, c) => sum + c.qty, 0);
    badge.innerText = totalItem;

    if (keranjangPromo.length === 0) {
        wadah.innerHTML = `<p class="text-center text-muted my-5">Keranjang belanja masih kosong.</p>`;
        totalEl.innerText = 'Rp 0';
        return;
    }

    let totalHarga = 0;
    wadah.innerHTML = keranjangPromo.map(c => {
        const sub = c.harga * c.qty;
        totalHarga += sub;
        return `
            <div class="d-flex justify-content-between align-items-center border-bottom py-2">
                <div style="max-width: 55%;">
                    <div class="fw-semibold small">${c.nama}</div>
                    <small class="text-muted">Rp ${c.harga.toLocaleString('id-ID')}</small>
                </div>
                <div class="d-flex align-items-center gap-1">
                    <button type="button" class="btn btn-sm btn-outline-secondary py-0 px-2" onclick="ubahQtyPromo('${c.kode}', -1)">-</button>
                    <span class="fw-bold small px-1">${c.qty}</span>
                    <button type="button" class="btn btn-sm btn-outline-secondary py-0 px-2" onclick="ubahQtyPromo('${c.kode}', 1)">+</button>
                </div>
                <span class="fw-bold small text-primary">Rp ${sub.toLocaleString('id-ID')}</span>
            </div>`;
    }).join('');

    totalEl.innerText = 'Rp ' + totalHarga.toLocaleString('id-ID');
}

function prosesCheckoutWebsite() {
    const sesi = JSON.parse(localStorage.getItem('user_login'));
    if (!sesi) {
        alert('Silakan login terlebih dahulu sebelum checkout!');
        localStorage.setItem('redirect_after_login', 'promo.html');
        window.location.href = 'login.html';
        return;
    }

    keranjangPromo = JSON.parse(localStorage.getItem('keranjang_sembako')) || [];
    if (keranjangPromo.length === 0) {
        alert('Keranjang belanja masih kosong! Silakan pilih produk atau paket dulu.');
        return;
    }

    const namaPembeli = document.getElementById('checkout-nama').value.trim();
    const metode = document.getElementById('checkout-metode').value;
    if (!namaPembeli) {
        alert('Silakan isi Nama Pembeli terlebih dahulu.');
        return;
    }

    const sumberKatalog = JSON.parse(localStorage.getItem('katalog_sembako')) || [];
    let totalBayar = 0;
    let rincianHTML = '';

    keranjangPromo.forEach(item => {
        const brg = sumberKatalog.find(p => p.kode === item.kode);
        if (brg) brg.stok = Math.max(0, brg.stok - item.qty);

        const sub = item.harga * item.qty;
        totalBayar += sub;
        rincianHTML += `
            <div class="d-flex justify-content-between small border-bottom py-1">
                <span>${item.nama} (${item.qty}x)</span>
                <span class="fw-semibold">Rp ${sub.toLocaleString('id-ID')}</span>
            </div>`;
    });

    if (sumberKatalog.length > 0) {
        localStorage.setItem('katalog_sembako', JSON.stringify(sumberKatalog));
    }

    const noOrder = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
    const riwayat = JSON.parse(localStorage.getItem('pos_transaksi')) || [];
    riwayat.push({
        id: noOrder,
        username: sesi.username,
        waktu: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
        pelanggan: namaPembeli,
        sumber: 'Online (Web)',
        metode: metode,
        status: 'Belum Bayar',
        items: keranjangPromo.map(i => ({ nama: i.nama, qty: i.qty, harga: i.harga })),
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

    keranjangPromo = [];
    simpanKeranjangPromo();
    updateKeranjangPromo();

    const offcanvasEl = document.getElementById('panelKeranjang');
    const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
    if (bsOffcanvas) bsOffcanvas.hide();

    new bootstrap.Modal(document.getElementById('modalNota')).show();
}

function kirimPesan(e) {
    e.preventDefault();
    alert('Terima kasih! Pesan Anda telah diterima oleh admin Toko Sembako Rezeki.');
    e.target.reset();
}

function kirimPesanKontak(e) {
    kirimPesan(e);
}

document.addEventListener('DOMContentLoaded', () => {
    updateKeranjangPromo();
    const sesi = JSON.parse(localStorage.getItem('user_login'));
    const inputNama = document.getElementById('checkout-nama');
    if (inputNama && sesi && !inputNama.value) {
        inputNama.value = sesi.nama;
    }
});