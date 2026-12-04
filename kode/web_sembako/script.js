// ==================== DATA AWAL 18 PRODUK SEMBAKO ====================
const produkAwal = [
    { kode: 'BRG001', nama: 'Beras Premium Pulen 5kg', kategori: 'Bahan Pokok', harga: 75000, satuan: 'Karung (5kg)', stok: 18, icon: 'bi-bag-fill' },
    { kode: 'BRG002', nama: 'Beras Medium Harian 5kg', kategori: 'Bahan Pokok', harga: 66000, satuan: 'Karung (5kg)', stok: 25, icon: 'bi-bag' },
    { kode: 'BRG003', nama: 'Telur Ayam Negeri Segar 1kg', kategori: 'Bahan Pokok', harga: 28000, satuan: 'Kilogram', stok: 15, icon: 'bi-egg-fill' },
    { kode: 'BRG004', nama: 'Tepung Terigu Segitiga Biru 1kg', kategori: 'Bahan Pokok', harga: 12500, satuan: 'Pouch (1kg)', stok: 20, icon: 'bi-archive-fill' },
    { kode: 'BRG005', nama: 'Minyak Goreng Sawit 1 Liter', kategori: 'Minyak & Gula', harga: 16000, satuan: 'Pouch (1L)', stok: 4, icon: 'bi-droplet-fill' },
    { kode: 'BRG006', nama: 'Minyak Goreng Sawit 2 Liter', kategori: 'Minyak & Gula', harga: 31500, satuan: 'Pouch (2L)', stok: 14, icon: 'bi-droplet-half' },
    { kode: 'BRG007', nama: 'Gula Pasir Putih Kristal 1kg', kategori: 'Minyak & Gula', harga: 14000, satuan: 'Bungkus (1kg)', stok: 15, icon: 'bi-box2-fill' },
    { kode: 'BRG008', nama: 'Gula Merah / Gula Jawa 500gr', kategori: 'Minyak & Gula', harga: 11000, satuan: 'Bungkus', stok: 12, icon: 'bi-circle-fill' },
    { kode: 'BRG009', nama: 'Kecap Manis Refill 520ml', kategori: 'Bumbu & Saus', harga: 17500, satuan: 'Pouch', stok: 16, icon: 'bi-cup-straw' },
    { kode: 'BRG010', nama: 'Saus Sambal Ekstra Pedas 335ml', kategori: 'Bumbu & Saus', harga: 13000, satuan: 'Botol', stok: 11, icon: 'bi-fire' },
    { kode: 'BRG011', nama: 'Garam Dapur Beryodium 250gr', kategori: 'Bumbu & Saus', harga: 3500, satuan: 'Bungkus', stok: 30, icon: 'bi-snow' },
    { kode: 'BRG012', nama: 'Margarin Serbaguna 200gr', kategori: 'Bumbu & Saus', harga: 7500, satuan: 'Sachet', stok: 19, icon: 'bi-square-fill' },
    { kode: 'BRG013', nama: 'Mie Instan Goreng (1 Dus isi 40)', kategori: 'Minuman & Mie', harga: 112000, satuan: 'Dus', stok: 8, icon: 'bi-box-seam-fill' },
    { kode: 'BRG014', nama: 'Kopi Hitam Bubuk Kapal Api 165gr', kategori: 'Minuman & Mie', harga: 14500, satuan: 'Bungkus', stok: 22, icon: 'bi-cup-hot-fill' },
    { kode: 'BRG015', nama: 'Teh Celup Melati (Isi 25 Kantong)', kategori: 'Minuman & Mie', harga: 6500, satuan: 'Kotak', stok: 24, icon: 'bi-cup-fill' },
    { kode: 'BRG016', nama: 'Susu Kental Manis Putih 370gr', kategori: 'Minuman & Mie', harga: 12000, satuan: 'Kaleng', stok: 15, icon: 'bi-cylinder' },
    { kode: 'BRG017', nama: 'Isi Ulang Gas LPG 3kg (Melon)', kategori: 'Kebutuhan Rumah', harga: 20000, satuan: 'Tabung', stok: 9, icon: 'bi-fuel-pump-fill' },
    { kode: 'BRG018', nama: 'Isi Ulang Air Galon Mineral 19L', kategori: 'Kebutuhan Rumah', harga: 19000, satuan: 'Galon', stok: 12, icon: 'bi-moisture' }
];

// ==================== 1. SINKRONISASI TUNGGAL DATA BARANG ====================
function ambilKatalogSembako() {
    let data = null;
    try {
        data = JSON.parse(localStorage.getItem('katalog_sembako'));
    } catch (err) {
        data = null;
    }

    // Jika katalog_sembako belum pernah ada di localStorage, isi sekali dari produkAwal
    if (!Array.isArray(data) || data.length === 0) {
        // Cek apakah ada sisa key lama 'data_barang' agar tidak hilang
        const keyLama = JSON.parse(localStorage.getItem('data_barang'));
        data = (Array.isArray(keyLama) && keyLama.length > 0) ? keyLama : [...produkAwal];
        simpanKatalogSembako(data);
    }
    return data;
}

function simpanKatalogSembako(dataBaru) {
    localStorage.setItem('katalog_sembako', JSON.stringify(dataBaru));
    // Hapus key duplikat lama jika ada supaya tidak bentrok
    localStorage.removeItem('data_barang');
    daftarSembako = dataBaru;
}

let daftarSembako = ambilKatalogSembako();
let userAktif = JSON.parse(localStorage.getItem('user_login'));

// Otomatis perbarui variabel daftarSembako jika ada tab lain yang mengubah stok/barang
window.addEventListener('storage', (e) => {
    if (e.key === 'katalog_sembako') {
        daftarSembako = ambilKatalogSembako();
    }
});

// ==================== 2. PROTEKSI HALAMAN SESUAI ROLE ====================
function cekAksesHalaman() {
    if (!userAktif) return;

    const halamanSekarang = window.location.pathname.split('/').pop() || 'index.html';
    const halamanUmum = ['index.html', 'katalog.html', 'promo.html', 'tentang.html', 'profil.html', 'pesanan.html', 'login.html'];
    const halamanKasir = ['kasir.html', 'kasir_riwayat.html', 'kasir_stok.html'];
    const halamanAdmin = [
        'admin.html',
        'admin_supplier.html',
        'admin_pelanggan.html',
        'admin_return_barang.html',
        'admin_transfer_barang.html',
        'admin_pembelian.html',
        'laporan.html'
    ];
    const halamanPemilik = ['pemilik.html', 'laporan.html'];

    if (userAktif.role === 'Pemilik' && !halamanPemilik.includes(halamanSekarang)) {
        window.location.href = 'pemilik.html';
        return;
    }

    if (userAktif.role === 'Admin' && !halamanAdmin.includes(halamanSekarang)) {
        window.location.href = 'admin.html';
        return;
    }

    if (userAktif.role === 'Kasir' && !halamanKasir.includes(halamanSekarang)) {
        window.location.href = 'kasir.html';
        return;
    }

    if (userAktif.role === 'Pelanggan' && !halamanUmum.includes(halamanSekarang)) {
        window.location.href = 'katalog.html';
    }
}

// ==================== 3. CEK STATUS NAVBAR & NOTIFIKASI PESANAN ====================
function cekStatusNavbar() {
    userAktif = JSON.parse(localStorage.getItem('user_login'));
    const btnLogin = document.getElementById('btn-login-nav') || document.getElementById('nav-login-btn');
    const inputNama = document.getElementById('checkout-nama');

    if (userAktif && userAktif.role === 'Pelanggan') {
        const semuaTransaksi = JSON.parse(localStorage.getItem('pos_transaksi')) || [];
        const jumlahBelumBayar = semuaTransaksi.filter(t =>
            (t.username === userAktif.username || (t.pelanggan && t.pelanggan.toLowerCase().startsWith(userAktif.nama.toLowerCase()))) &&
            (t.status || 'Lunas') === 'Belum Bayar'
        ).length;

        const badgeNotif = jumlahBelumBayar > 0
            ? `<span class="badge rounded-pill bg-danger ms-1" title="${jumlahBelumBayar} pesanan belum dibayar">!</span>`
            : '';

        if (btnLogin) {
            btnLogin.outerHTML = `
                <div class="dropdown">
                    <button class="btn btn-primary dropdown-toggle rounded-pill px-3 fw-semibold position-relative" data-bs-toggle="dropdown">
                        <i class="bi bi-person-check-fill"></i> ${userAktif.nama}
                        ${jumlahBelumBayar > 0 ? `<span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-light">!</span>` : ''}
                    </button>
                    <ul class="dropdown-menu dropdown-menu-end shadow border-0">
                        <li>
                            <a class="dropdown-item fw-semibold d-flex justify-content-between align-items-center" href="pesanan.html">
                                <span><i class="bi bi-bag-check text-primary me-1"></i> Pesanan Saya</span>
                                ${badgeNotif}
                            </a>
                        </li>
                        <li><a class="dropdown-item fw-semibold" href="profil.html"><i class="bi bi-person-gear text-primary me-1"></i> Profil Saya</a></li>
                        <li><hr class="dropdown-divider"></li>
                        <li><a class="dropdown-item text-danger fw-semibold" href="#" onclick="logoutUser()"><i class="bi bi-box-arrow-right me-1"></i> Logout</a></li>
                    </ul>
                </div>`;
        }
    }

    if (userAktif && inputNama) {
        inputNama.value = userAktif.nama;
        inputNama.readOnly = true;
    }
}

// ==================== 4. CHECKOUT PELANGGAN ====================
function prosesCheckoutPelanggan(e) {
    if (!e || e.type !== 'submit') return;
    e.preventDefault();

    userAktif = JSON.parse(localStorage.getItem('user_login'));
    if (!userAktif || userAktif.role !== 'Pelanggan') {
        alert('Silakan login sebagai Pelanggan terlebih dahulu!');
        window.location.href = 'login.html';
        return;
    }

    const keranjangAktif = JSON.parse(localStorage.getItem('keranjang_belanja')) || [];
    if (keranjangAktif.length === 0) {
        alert('Keranjang belanja masih kosong!');
        return;
    }

    const totalBelanja = keranjangAktif.reduce((sum, item) => sum + (item.harga * item.qty), 0);
    const metodeBayar = document.getElementById('checkout-metode')?.value || 'COD (Bayar di Tempat)';
    const alamatKirim = document.getElementById('checkout-alamat')?.value?.trim() || userAktif.alamat || '-';

    let katalog = ambilKatalogSembako();
    keranjangAktif.forEach(item => {
        const produk = katalog.find(p => p.kode === item.kode);
        if (produk && produk.stok >= item.qty) {
            produk.stok -= item.qty;
        }
    });
    simpanKatalogSembako(katalog);

    const semuaTransaksi = JSON.parse(localStorage.getItem('pos_transaksi')) || [];
    semuaTransaksi.push({
        id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
        waktu: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
        username: userAktif.username,
        pelanggan: userAktif.nama,
        alamat: alamatKirim,
        metode: metodeBayar,
        total: totalBelanja,
        status: 'Belum Bayar',
        items: keranjangAktif
    });
    localStorage.setItem('pos_transaksi', JSON.stringify(semuaTransaksi));

    localStorage.removeItem('keranjang_belanja');
    if (typeof keranjang !== 'undefined') keranjang = [];

    const modalEl = document.getElementById('modalKeranjang') || document.getElementById('modalCheckout');
    if (modalEl) bootstrap.Modal.getInstance(modalEl)?.hide();

    alert('Pesanan berhasil dibuat! Status: Belum Bayar.');
    window.location.reload();
}

function logoutUser() {
    localStorage.removeItem('user_login');
    window.location.href = 'login.html';
}

cekAksesHalaman();
document.addEventListener('DOMContentLoaded', cekStatusNavbar);