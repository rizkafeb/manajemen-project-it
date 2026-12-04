let keranjangKasir = [];
let totalTagihanSekarang = 0;

// ==================== 1. PROTEKSI HALAMAN KHUSUS KASIR ====================
document.addEventListener('DOMContentLoaded', () => {
    if (!userAktif || userAktif.role !== 'Kasir') {
        alert('Akses ditolak! Halaman ini khusus untuk Kasir Toko.');
        window.location.href = 'login.html';
        return;
    }

    const labelNama = document.getElementById('nama-kasir-aktif');
    if (labelNama) labelNama.innerText = userAktif.nama;

    if (document.getElementById('grid-produk-kasir')) {
        renderProdukKasir();
    }
    if (document.getElementById('tabel-riwayat-kasir')) {
        updateRingkasanKasir();
        renderRiwayatTransaksi();
    }
    if (document.getElementById('tabel-stok-kasir')) {
        renderTabelStokKasir();
    }
});

// ==================== 2. MESIN KASIR (kasir.html) ====================
function renderProdukKasir() {
    const wadah = document.getElementById('grid-produk-kasir');
    const keyword = (document.getElementById('cari-barang-kasir')?.value || '').toLowerCase();
    if (!wadah) return;

    const hasil = daftarSembako.filter(p =>
        p.nama.toLowerCase().includes(keyword) || p.kode.toLowerCase().includes(keyword)
    );

    wadah.innerHTML = hasil.map(p => {
        const habis = p.stok <= 0;
        return `
            <div class="col-sm-6 col-md-4">
                <div class="border rounded-3 p-2 h-100 d-flex flex-column justify-content-between ${habis ? 'bg-light opacity-75' : 'bg-white'}">
                    <div>
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <span class="badge bg-light text-dark border" style="font-size: 0.7rem;">${p.kode}</span>
                            <span class="badge ${habis ? 'bg-danger' : (p.stok <= 5 ? 'bg-warning text-dark' : 'bg-success')}" style="font-size: 0.7rem;">
                                Stok: ${p.stok}
                            </span>
                        </div>
                        <div class="fw-bold small mb-1">${p.nama}</div>
                    </div>
                    <div class="d-flex justify-content-between align-items-center mt-2 pt-1 border-top">
                        <span class="fw-bold text-primary small">Rp ${p.harga.toLocaleString('id-ID')}</span>
                        <button class="btn btn-primary btn-sm py-0 px-2 rounded-pill" onclick="tambahItemKasir('${p.kode}')" ${habis ? 'disabled' : ''}>
                            <i class="bi bi-plus-lg"></i>
                        </button>
                    </div>
                </div>
            </div>`;
    }).join('');
}

function tambahItemKasir(kode) {
    const produk = daftarSembako.find(p => p.kode === kode);
    if (!produk || produk.stok <= 0) return;

    const ada = keranjangKasir.find(item => item.kode === kode);
    if (ada) {
        if (ada.qty >= produk.stok) {
            alert(`Stok ${produk.nama} hanya tersisa ${produk.stok}.`);
            return;
        }
        ada.qty += 1;
    } else {
        keranjangKasir.push({ ...produk, qty: 1 });
    }
    renderKeranjangKasir();
}

function ubahQtyKasir(kode, delta) {
    const item = keranjangKasir.find(i => i.kode === kode);
    const produk = daftarSembako.find(p => p.kode === kode);
    if (!item) return;

    if (item.qty + delta > produk.stok) {
        alert(`Stok maksimal hanya ${produk.stok}.`);
        return;
    }

    item.qty += delta;
    if (item.qty <= 0) {
        keranjangKasir = keranjangKasir.filter(i => i.kode !== kode);
    }
    renderKeranjangKasir();
}

function kosongkanKeranjangKasir() {
    keranjangKasir = [];
    const inputBayar = document.getElementById('kasir-uang-bayar');
    if (inputBayar) inputBayar.value = '';
    renderKeranjangKasir();
}

function renderKeranjangKasir() {
    const wadah = document.getElementById('list-keranjang-kasir');
    const totalEl = document.getElementById('kasir-total-tagihan');
    if (!wadah || !totalEl) return;

    if (keranjangKasir.length === 0) {
        wadah.innerHTML = `<p class="text-center text-muted my-5 small">Belum ada barang yang dipilih.</p>`;
        totalTagihanSekarang = 0;
        totalEl.innerText = 'Rp 0';
        hitungKembalian();
        return;
    }

    let total = 0;
    wadah.innerHTML = keranjangKasir.map(item => {
        const sub = item.harga * item.qty;
        total += sub;
        return `
            <div class="d-flex justify-content-between align-items-center border-bottom py-2">
                <div style="max-width: 52%;">
                    <div class="fw-semibold small">${item.nama}</div>
                    <small class="text-muted">Rp ${item.harga.toLocaleString('id-ID')}</small>
                </div>
                <div class="d-flex align-items-center gap-1">
                    <button class="btn btn-sm btn-outline-secondary py-0 px-2" onclick="ubahQtyKasir('${item.kode}', -1)">-</button>
                    <span class="fw-bold small px-1">${item.qty}</span>
                    <button class="btn btn-sm btn-outline-secondary py-0 px-2" onclick="ubahQtyKasir('${item.kode}', 1)">+</button>
                </div>
                <span class="fw-bold small text-primary">Rp ${sub.toLocaleString('id-ID')}</span>
            </div>`;
    }).join('');

    totalTagihanSekarang = total;
    totalEl.innerText = 'Rp ' + total.toLocaleString('id-ID');
    hitungKembalian();
}

function setUangPas() {
    document.getElementById('kasir-uang-bayar').value = totalTagihanSekarang;
    hitungKembalian();
}

function tambahUang(nominal) {
    const input = document.getElementById('kasir-uang-bayar');
    input.value = (Number(input.value) || 0) + nominal;
    hitungKembalian();
}

function hitungKembalian() {
    const bayar = Number(document.getElementById('kasir-uang-bayar')?.value) || 0;
    const kembali = bayar - totalTagihanSekarang;
    const elKembali = document.getElementById('kasir-kembalian');
    if (!elKembali) return;

    if (totalTagihanSekarang === 0) {
        elKembali.innerText = 'Rp 0';
        elKembali.className = 'fw-bold fs-5 text-success';
    } else if (kembali < 0) {
        elKembali.innerText = 'Kurang Rp ' + Math.abs(kembali).toLocaleString('id-ID');
        elKembali.className = 'fw-bold fs-6 text-danger';
    } else {
        elKembali.innerText = 'Rp ' + kembali.toLocaleString('id-ID');
        elKembali.className = 'fw-bold fs-5 text-success';
    }
}

function prosesBayarKasir() {
    if (keranjangKasir.length === 0) {
        alert('Pilih barang terlebih dahulu!');
        return;
    }

    const uangBayar = Number(document.getElementById('kasir-uang-bayar').value) || 0;

    if (uangBayar < totalTagihanSekarang) {
        alert('Uang tunai kurang dari total tagihan!');
        return;
    }

    const kembalian = uangBayar - totalTagihanSekarang;
    const namaPembeli = document.getElementById('kasir-nama-pembeli').value.trim() || 'Pembeli Umum';
    const noTrx = 'TRX-' + Math.floor(1000 + Math.random() * 9000);
    const waktuStr = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';

    let rincianStruk = '';
    keranjangKasir.forEach(item => {
        const brg = daftarSembako.find(p => p.kode === item.kode);
        if (brg) brg.stok -= item.qty;

        const sub = item.harga * item.qty;
        rincianStruk += `
            <div class="d-flex justify-content-between small py-1 border-bottom">
                <span>${item.nama} (${item.qty}x)</span>
                <span>Rp ${sub.toLocaleString('id-ID')}</span>
            </div>`;
    });
    localStorage.setItem('katalog_sembako', JSON.stringify(daftarSembako));

    const riwayat = JSON.parse(localStorage.getItem('pos_transaksi')) || [];
    riwayat.push({
        id: noTrx,
        waktu: waktuStr,
        pelanggan: `${namaPembeli} (Kasir: ${userAktif.nama})`,
        sumber: 'Kasir Toko',
        metode: 'Tunai',
        status: 'Lunas',
        total: totalTagihanSekarang
    });
    localStorage.setItem('pos_transaksi', JSON.stringify(riwayat));

    document.getElementById('isi-struk-kasir').innerHTML = `
        <div class="text-center border-bottom pb-2 mb-3">
            <h5 class="fw-bold mb-0">TOKO SEMBAKO REZEKI</h5>
            <small class="text-muted">Jl. Raya Pasar Lama No. 45, Slawi Wetan</small>
        </div>
        <div class="small mb-3">
            <div class="d-flex justify-content-between"><span>No. Struk:</span><strong>${noTrx}</strong></div>
            <div class="d-flex justify-content-between"><span>Waktu:</span><span>${waktuStr}</span></div>
            <div class="d-flex justify-content-between"><span>Kasir:</span><span>${userAktif.nama}</span></div>
            <div class="d-flex justify-content-between"><span>Pembeli:</span><span>${namaPembeli}</span></div>
        </div>
        <div class="border-top pt-2 mb-3">${rincianStruk}</div>
        <div class="small">
            <div class="d-flex justify-content-between fw-bold fs-6"><span>Total:</span><span>Rp ${totalTagihanSekarang.toLocaleString('id-ID')}</span></div>
            <div class="d-flex justify-content-between"><span>Tunai:</span><span>Rp ${uangBayar.toLocaleString('id-ID')}</span></div>
            <div class="d-flex justify-content-between text-success fw-bold"><span>Kembalian:</span><span>Rp ${kembalian.toLocaleString('id-ID')}</span></div>
        </div>
    `;

    kosongkanKeranjangKasir();
    renderProdukKasir();

    const modal = new bootstrap.Modal(document.getElementById('modalStrukKasir'));
    modal.show();
}

// ==================== 3. RIWAYAT TRANSAKSI (kasir_riwayat.html) ====================
function updateRingkasanKasir() {
    const riwayat = JSON.parse(localStorage.getItem('pos_transaksi')) || [];
    const totalOmzet = riwayat
        .filter(trx => (trx.status || 'Lunas') === 'Lunas')
        .reduce((sum, trx) => sum + trx.total, 0);
    const belumBayar = riwayat.filter(trx => trx.status === 'Belum Bayar').length;

    const elJml = document.getElementById('stat-jumlah-transaksi');
    const elOmzet = document.getElementById('stat-total-omzet');
    const elBelum = document.getElementById('stat-belum-bayar');
    if (elJml) elJml.innerText = `${riwayat.length} Transaksi`;
    if (elOmzet) elOmzet.innerText = 'Rp ' + totalOmzet.toLocaleString('id-ID');
    if (elBelum) elBelum.innerText = `${belumBayar} Pesanan`;
}

function renderRiwayatTransaksi() {
    const tbody = document.getElementById('tabel-riwayat-kasir');
    const filterStatus = document.getElementById('filter-status-transaksi')?.value || 'Semua';
    if (!tbody) return;

    const riwayat = JSON.parse(localStorage.getItem('pos_transaksi')) || [];
    const hasil = riwayat.filter(t => {
        const statusSaatIni = t.status || 'Lunas';
        return filterStatus === 'Semua' || statusSaatIni === filterStatus;
    });

    if (hasil.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted py-4">Tidak ada data transaksi yang sesuai.</td></tr>`;
        return;
    }

    tbody.innerHTML = [...hasil].reverse().map(t => {
        const status = t.status || 'Lunas';
        const sumber = t.sumber || (t.id.startsWith('ORD-') ? 'Online (Web)' : 'Kasir Toko');
        const isLunas = status === 'Lunas';

        const badgeStatus = isLunas
            ? `<span class="badge bg-success bg-opacity-10 text-success border border-success"><i class="bi bi-check-circle-fill"></i> Sudah Lunas</span>`
            : `<span class="badge bg-warning bg-opacity-25 text-dark border border-warning"><i class="bi bi-hourglass-split"></i> Belum Bayar</span>`;

        const tombolAksi = isLunas
            ? `<button class="btn btn-sm btn-outline-secondary rounded-pill px-3" onclick="ubahStatusBayar('${t.id}', 'Belum Bayar')" title="Batalkan status lunas">
                   <i class="bi bi-arrow-counterclockwise"></i> Batal Lunas
               </button>`
            : `<button class="btn btn-sm btn-success rounded-pill px-3 fw-semibold" onclick="ubahStatusBayar('${t.id}', 'Lunas')">
                   <i class="bi bi-check-lg"></i> Tandai Sudah Bayar
               </button>`;

        return `
            <tr>
                <td class="fw-bold text-primary">${t.id}</td>
                <td>${t.waktu}</td>
                <td>${t.pelanggan}</td>
                <td>
                    <span class="badge ${sumber.includes('Online') ? 'bg-info text-dark' : 'bg-secondary'} mb-1">${sumber}</span><br>
                    <small class="text-muted">${t.metode}</small>
                </td>
                <td class="fw-bold">Rp ${t.total.toLocaleString('id-ID')}</td>
                <td>${badgeStatus}</td>
                <td>${tombolAksi}</td>
            </tr>`;
    }).join('');
}

function ubahStatusBayar(idTransaksi, statusBaru) {
    const riwayat = JSON.parse(localStorage.getItem('pos_transaksi')) || [];
    const index = riwayat.findIndex(t => t.id === idTransaksi);

    if (index !== -1) {
        riwayat[index].status = statusBaru;
        localStorage.setItem('pos_transaksi', JSON.stringify(riwayat));

        updateRingkasanKasir();
        renderRiwayatTransaksi();
    }
}

// ==================== 4. CEK STOK BARANG (kasir_stok.html) ====================
function renderTabelStokKasir() {
    const tbody = document.getElementById('tabel-stok-kasir');
    const keyword = (document.getElementById('cari-stok-kasir')?.value || '').toLowerCase();
    if (!tbody) return;

    const hasil = daftarSembako.filter(p =>
        p.nama.toLowerCase().includes(keyword) || p.kode.toLowerCase().includes(keyword) || p.kategori.toLowerCase().includes(keyword)
    );

    tbody.innerHTML = hasil.map(p => {
        let badge = `<span class="badge bg-success">Aman</span>`;
        if (p.stok === 0) badge = `<span class="badge bg-danger">Habis</span>`;
        else if (p.stok <= 5) badge = `<span class="badge bg-warning text-dark">Menipis</span>`;

        return `
            <tr>
                <td><code>${p.kode}</code></td>
                <td class="fw-semibold">${p.nama}</td>
                <td>${p.kategori}</td>
                <td>Rp ${p.harga.toLocaleString('id-ID')}</td>
                <td class="fw-bold">${p.stok} ${p.satuan}</td>
                <td>${badge}</td>
            </tr>`;
    }).join('');
}