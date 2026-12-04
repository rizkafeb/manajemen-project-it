document.addEventListener('DOMContentLoaded', () => {
    const sesi = JSON.parse(localStorage.getItem('user_login'));
    if (!sesi || (sesi.role !== 'Admin' && sesi.role !== 'Pemilik')) {
        alert('Akses ditolak! Halaman ini khusus untuk Admin atau Pemilik.');
        window.location.href = 'login.html';
        return;
    }

    renderNavbarLaporan(sesi);
    renderSemuaLaporan(sesi.role);

    // Otomatis sinkron jika ada perubahan data dari tab Kasir / Admin / Pembelian
    window.addEventListener('storage', (e) => {
        if (['pos_transaksi', 'data_pembelian', 'katalog_sembako', 'pesanan_pelanggan', 'riwayat_pesanan', 'daftar_pesanan'].includes(e.key)) {
            renderSemuaLaporan(sesi.role);
        }
    });
});

function renderNavbarLaporan(sesi) {
    const nav = document.getElementById('navbar-laporan-dinamis');
    if (!nav) return;

    if (sesi.role === 'Admin') {
        nav.innerHTML = `
            <div class="container-fluid px-4">
                <a class="navbar-brand d-flex align-items-center gap-2" href="admin.html">
                    <i class="bi bi-shield-lock-fill text-primary fs-3"></i>
                    <span>Toko Sembako <span class="text-primary">Rezeki</span> <span class="badge bg-danger fs-6 ms-1">AREA ADMIN</span></span>
                </a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarLap">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarLap">
                    <ul class="navbar-nav mx-auto gap-lg-2 fw-semibold small">
                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown"><i class="bi bi-box-seam-fill me-1"></i> Kelola Barang</a>
                            <ul class="dropdown-menu shadow border-0">
                                <li><a class="dropdown-item" href="admin.html">Master Data Barang</a></li>
                                <li><a class="dropdown-item" href="admin_supplier.html">Data Supplier</a></li>
                                <li><a class="dropdown-item" href="admin_pelanggan.html">Data Pelanggan</a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><a class="dropdown-item" href="admin_return_barang.html">Return Barang</a></li>
                                <li><a class="dropdown-item" href="admin_transfer_barang.html">Transfer Barang</a></li>
                            </ul>
                        </li>
                        <li class="nav-item"><a class="nav-link" href="admin_pembelian.html"><i class="bi bi-cart-plus-fill me-1"></i> Kelola Pembelian</a></li>
                        <li class="nav-item"><a class="nav-link active text-primary" href="laporan.html"><i class="bi bi-file-earmark-bar-graph-fill me-1"></i> Laporan</a></li>
                    </ul>
                    <div class="d-flex align-items-center gap-2">
                        <span class="fw-semibold text-dark small me-2"><i class="bi bi-person-fill-gear text-danger"></i> ${sesi.nama}</span>
                        <button type="button" onclick="logoutUser()" class="btn btn-danger btn-sm rounded-pill px-3 fw-semibold"><i class="bi bi-box-arrow-right"></i> Logout</button>
                    </div>
                </div>
            </div>`;
    } else {
        // Navbar khusus Pemilik
        nav.innerHTML = `
            <div class="container-fluid px-4">
                <a class="navbar-brand d-flex align-items-center gap-2" href="pemilik.html">
                    <i class="bi bi-graph-up-arrow text-primary fs-3"></i>
                    <span>Toko Sembako <span class="text-primary">Rezeki</span> <span class="badge bg-dark fs-6 ms-1">AREA PEMILIK</span></span>
                </a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarLap">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarLap">
                    <ul class="navbar-nav mx-auto gap-lg-3 fw-semibold small">
                        <li class="nav-item"><a class="nav-link" href="pemilik.html"><i class="bi bi-speedometer2 me-1"></i> Ringkasan Usaha</a></li>
                        <li class="nav-item"><a class="nav-link active text-primary" href="laporan.html"><i class="bi bi-file-earmark-bar-graph-fill me-1"></i> Laporan</a></li>
                    </ul>
                    <div class="d-flex align-items-center gap-2">
                        <span class="fw-semibold text-dark small me-2"><i class="bi bi-person-badge-fill text-primary"></i> ${sesi.nama}</span>
                        <button type="button" onclick="logoutUser()" class="btn btn-danger btn-sm rounded-pill px-3 fw-semibold"><i class="bi bi-box-arrow-right"></i> Logout</button>
                    </div>
                </div>
            </div>`;
    }
}

function ambilSemuaTransaksiSinkron() {
    const sumberKunci = ['pos_transaksi', 'pesanan_pelanggan', 'riwayat_pesanan', 'daftar_pesanan'];
    const peta = new Map();

    sumberKunci.forEach(key => {
        const list = JSON.parse(localStorage.getItem(key));
        if (Array.isArray(list)) {
            list.forEach(item => {
                const idUnik = item.id || item.noOrder;
                if (idUnik && !peta.has(idUnik)) {
                    peta.set(idUnik, {
                        id: idUnik,
                        waktu: item.waktu || item.tanggal || '-',
                        pelanggan: item.pelanggan || item.namaPelanggan || 'Pelanggan Umum',
                        metode: item.metode || item.metodeBayar || 'Tunai',
                        total: Number(item.total || item.totalBayar || 0),
                        status: item.status || 'Lunas'
                    });
                }
            });
        }
    });

    return Array.from(peta.values());
}

function ambilKatalogLaporanSinkron() {
    let katalog = JSON.parse(localStorage.getItem('katalog_sembako'));
    if (!Array.isArray(katalog) || katalog.length === 0) {
        if (typeof produkAwal !== 'undefined' && Array.isArray(produkAwal) && produkAwal.length > 0) {
            katalog = [...produkAwal];
            localStorage.setItem('katalog_sembako', JSON.stringify(katalog));
        } else {
            katalog = [];
        }
    }
    return katalog;
}

function renderSemuaLaporan(role) {
    const isAdmin = role === 'Admin';
    const trx = ambilSemuaTransaksiSinkron();
    const beli = JSON.parse(localStorage.getItem('data_pembelian')) || [];
    const katalog = ambilKatalogLaporanSinkron();

    // Tampilkan kontrol hapus hanya jika role === Admin
    const btnReset = document.getElementById('btn-reset-transaksi-admin');
    if (btnReset) btnReset.classList.toggle('d-none', !isAdmin);
    document.querySelectorAll('.khusus-admin').forEach(el => el.classList.toggle('d-none', !isAdmin));

    // 1. Laporan Penjualan
    const totalJual = trx.filter(t => (t.status || 'Lunas') === 'Lunas').reduce((s, t) => s + Number(t.total || 0), 0);
    document.getElementById('lap-total-penjualan').innerText = 'Total Lunas: Rp ' + totalJual.toLocaleString('id-ID');
    document.getElementById('tbody-lap-penjualan').innerHTML = trx.length ? [...trx].reverse().map(t => `
        <tr>
            <td>${t.id}</td>
            <td>${t.waktu}</td>
            <td>${t.pelanggan}</td>
            <td>${t.metode}</td>
            <td class="fw-bold">Rp ${Number(t.total || 0).toLocaleString('id-ID')}</td>
            <td><span class="badge ${(t.status || 'Lunas') === 'Lunas' ? 'bg-success' : 'bg-warning text-dark'}">${t.status || 'Lunas'}</span></td>
            ${isAdmin ? `<td class="no-print"><button type="button" class="btn btn-danger btn-sm py-0 px-2" onclick="hapusSatuTransaksiAdmin('${t.id}')"><i class="bi bi-trash"></i></button></td>` : ''}
        </tr>`).join('') : `<tr><td colspan="${isAdmin ? 7 : 6}" class="text-center text-muted">Belum ada data penjualan.</td></tr>`;

    // 2. Laporan Pembelian
    const totalBeli = beli.reduce((s, b) => s + Number(b.total || b.totalHarga || 0), 0);
    document.getElementById('lap-total-pembelian').innerText = 'Total Pembelian: Rp ' + totalBeli.toLocaleString('id-ID');
    document.getElementById('tbody-lap-pembelian').innerHTML = beli.length ? [...beli].reverse().map(b => {
        const noFaktur = b.faktur || b.id || '-';
        const waktuBeli = b.waktu || b.tanggal || '-';
        const namaSup = b.supplier || '-';
        const infoBarang = b.barang || (b.namaBarang ? `${b.namaBarang}${b.qty ? ` (${b.qty})` : ''}` : '-');
        const nominalBeli = Number(b.total || b.totalHarga || 0);
        const statusBeli = b.status || b.statusBayar || 'Lunas';

        return `
        <tr>
            <td>${noFaktur}</td>
            <td>${waktuBeli}</td>
            <td>${namaSup}</td>
            <td>${infoBarang}</td>
            <td>Rp ${nominalBeli.toLocaleString('id-ID')}</td>
            <td>${statusBeli}</td>
        </tr>`;
    }).join('') : `<tr><td colspan="6" class="text-center text-muted">Belum ada data pembelian.</td></tr>`;

    // 3. Laporan Stok
    document.getElementById('tbody-lap-stok').innerHTML = katalog.length ? katalog.map(p => {
        const stok = Number(p.stok ?? p.jumlah ?? 0);
        const satuan = p.satuan || 'Pcs';
        return `
        <tr>
            <td>${p.kode}</td>
            <td>${p.nama}</td>
            <td class="fw-bold">${stok} ${satuan}</td>
            <td>${stok === 0 ? '<span class="text-danger fw-bold">Habis</span>' : (stok <= 5 ? '<span class="text-warning fw-bold">Menipis</span>' : '<span class="text-success">Aman</span>')}</td>
        </tr>`;
    }).join('') : `<tr><td colspan="4" class="text-center text-muted">Belum ada data barang.</td></tr>`;

    // 4. Laporan Hutang & Piutang
    const hutangSup = beli.filter(b => (b.status || b.statusBayar) === 'Hutang');
    document.getElementById('tbody-lap-hutang-supplier').innerHTML = hutangSup.length ? hutangSup.map(h => `
        <tr><td>${h.faktur || h.id || '-'}</td><td>${h.supplier}</td><td class="text-danger fw-bold">Rp ${Number(h.total || h.totalHarga || 0).toLocaleString('id-ID')}</td></tr>
    `).join('') : `<tr><td colspan="3" class="text-center text-muted">Nihil</td></tr>`;

    const piutangPel = trx.filter(t => t.status === 'Belum Bayar');
    document.getElementById('tbody-lap-piutang-pelanggan').innerHTML = piutangPel.length ? piutangPel.map(p => `
        <tr><td>${p.id}</td><td>${p.pelanggan}</td><td class="text-danger fw-bold">Rp ${Number(p.total || 0).toLocaleString('id-ID')}</td></tr>
    `).join('') : `<tr><td colspan="3" class="text-center text-muted">Nihil</td></tr>`;
}

function hapusSatuTransaksiAdmin(id) {
    if (confirm(`Hapus riwayat transaksi ${id}?`)) {
        const kunciTransaksi = ['pos_transaksi', 'pesanan_pelanggan', 'riwayat_pesanan', 'daftar_pesanan'];
        kunciTransaksi.forEach(key => {
            const data = JSON.parse(localStorage.getItem(key));
            if (Array.isArray(data)) {
                const sisa = data.filter(item => item.id !== id && item.noOrder !== id);
                localStorage.setItem(key, JSON.stringify(sisa));
            }
        });
        renderSemuaLaporan('Admin');
    }
}

function hapusSemuaTransaksiAdmin() {
    if (confirm('Hapus semua riwayat transaksi penjualan & pesanan pelanggan?')) {
        ['pos_transaksi', 'pesanan_pelanggan', 'riwayat_pesanan', 'daftar_pesanan'].forEach(key => {
            localStorage.removeItem(key);
        });
        renderSemuaLaporan('Admin');
    }
}