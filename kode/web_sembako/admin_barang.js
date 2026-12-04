const CADANGAN_PRODUK_AWAL = [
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

const SUPPLIER_AWAL = [
    { kode: 'SUP001', nama: 'PT Sumber Pangan Jaya', hp: '081228901122', alamat: 'Jl. Raya Kaligawe No. 45, Semarang' },
    { kode: 'SUP002', nama: 'CV Sembako Makmur Abadi', hp: '085740119988', alamat: 'Jl. Majapahit No. 112, Semarang' },
    { kode: 'SUP003', nama: 'UD Beras Sejahtera', hp: '081390445566', alamat: 'Jl. Pemuda No. 88, Slawi' }
];

const PELANGGAN_AWAL = [
    { id: 'PLG001', nama: 'Budi Santoso', hp: '081234567890', alamat: 'Jl. Melati No. 12, Slawi Wetan', keterangan: 'Pelanggan Member' },
    { id: 'PLG002', nama: 'Ibu Siti Aminah', hp: '085641239876', alamat: 'Perum Griya Asri Blok B4', keterangan: 'Pelanggan Tetap' }
];

// ==================== INISIALISASI & SINKRONISASI DATA ====================
function dapatkanKatalogSinkron() {
    let katalog = JSON.parse(localStorage.getItem('katalog_sembako'));
    if (!Array.isArray(katalog) || katalog.length === 0) {
        const sumber = (typeof produkAwal !== 'undefined' && Array.isArray(produkAwal) && produkAwal.length > 0) ? produkAwal : CADANGAN_PRODUK_AWAL;
        localStorage.setItem('katalog_sembako', JSON.stringify(sumber));
        return sumber;
    }
    return katalog;
}

function dapatkanSupplierSinkron() {
    let suppliers = JSON.parse(localStorage.getItem('data_supplier'));
    if (!Array.isArray(suppliers) || suppliers.length === 0) {
        localStorage.setItem('data_supplier', JSON.stringify(SUPPLIER_AWAL));
        return SUPPLIER_AWAL;
    }
    return suppliers;
}

function dapatkanPelangganSinkron() {
    let manual = JSON.parse(localStorage.getItem('data_pelanggan'));
    if (!Array.isArray(manual) || manual.length === 0) {
        manual = [...PELANGGAN_AWAL];
    }

    const sumberAkun = [
        ...(JSON.parse(localStorage.getItem('daftar_akun')) || []).filter(a => a.role === 'Pelanggan'),
        ...(JSON.parse(localStorage.getItem('akun_pelanggan')) || [])
    ];

    // 1. Tambah pelanggan baru ATAU perbarui nama, No. HP, dan alamat jika sudah ada
    sumberAkun.forEach(akun => {
        if (!akun.nama) return;
        const hpTerbaru = akun.hp || akun.telepon || '';
        const alamatTerbaru = akun.alamat || '';

        const existing = manual.find(p =>
            (akun.username && p.username === akun.username) ||
            p.nama.toLowerCase() === akun.nama.toLowerCase()
        );

        if (existing) {
            if (akun.username) existing.username = akun.username;
            existing.nama = akun.nama;
            if (hpTerbaru && hpTerbaru !== '-') existing.hp = hpTerbaru;
            if (alamatTerbaru && alamatTerbaru !== '-') existing.alamat = alamatTerbaru;
        } else {
            manual.push({
                id: 'PLG' + String(manual.length + 1).padStart(3, '0'),
                username: akun.username || '',
                nama: akun.nama,
                hp: hpTerbaru || '-',
                alamat: alamatTerbaru || '-',
                keterangan: 'Registrasi Mandiri'
            });
        }
    });

    // 2. Sinkronkan juga dari riwayat transaksi online
    const trx = JSON.parse(localStorage.getItem('pos_transaksi')) || [];
    trx.forEach(t => {
        if (!t.pelanggan || t.pelanggan === 'Pelanggan Umum') return;
        const existing = manual.find(p =>
            (t.username && p.username === t.username) ||
            p.nama.toLowerCase() === t.pelanggan.toLowerCase()
        );

        if (existing) {
            if ((!existing.alamat || existing.alamat === '-') && t.alamat && t.alamat !== '-') {
                existing.alamat = t.alamat;
            }
        } else {
            manual.push({
                id: 'PLG' + String(manual.length + 1).padStart(3, '0'),
                username: t.username || '',
                nama: t.pelanggan,
                hp: '-',
                alamat: t.alamat || '-',
                keterangan: 'Order Online'
            });
        }
    });

    localStorage.setItem('data_pelanggan', JSON.stringify(manual));
    return manual;
}

// ==================== KODE BARANG OTOMATIS ====================
function generateKodeBarangOtomatis() {
    const katalog = dapatkanKatalogSinkron();
    if (!katalog || katalog.length === 0) return 'BRG001';

    let maxNomor = 0;
    katalog.forEach(item => {
        const angka = parseInt(String(item.kode).replace(/\D/g, ''), 10);
        if (!isNaN(angka) && angka > maxNomor) {
            maxNomor = angka;
        }
    });

    return 'BRG' + String(maxNomor + 1).padStart(3, '0');
}

function isiKodeBarangOtomatis() {
    const inputKode = document.getElementById('barang-kode') || document.getElementById('kode-barang');
    if (inputKode) {
        inputKode.value = generateKodeBarangOtomatis();
        inputKode.readOnly = true;
    }
}

function resetKatalogDefault() {
    if (!confirm('Pulihkan 18 data barang awal ke katalog toko?')) return;
    localStorage.setItem('katalog_sembako', JSON.stringify(CADANGAN_PRODUK_AWAL));
    renderTabelBarangAdmin();
    isiDropdownBarangAdmin();
    isiKodeBarangOtomatis();
    alert('18 data barang awal berhasil dipulihkan dan disinkronkan!');
}

document.addEventListener('DOMContentLoaded', () => {
    const sesi = JSON.parse(localStorage.getItem('user_login'));
    if (!sesi || sesi.role !== 'Admin') {
        alert('Akses ditolak! Halaman ini khusus untuk Admin.');
        window.location.href = 'login.html';
        return;
    }

    const elNamaAdmin = document.getElementById('nama-admin-aktif');
    if (elNamaAdmin) elNamaAdmin.innerText = sesi.nama;

    dapatkanKatalogSinkron();
    dapatkanSupplierSinkron();
    dapatkanPelangganSinkron();

    sesuaikanLabelNavbarAdmin();
    isiDropdownBarangAdmin();

    renderTabelBarangAdmin();
    isiKodeBarangOtomatis();
    renderTabelSupplier();
    renderTabelPelanggan();
    renderTabelReturn();
    renderTabelTransfer();

    const formBarang = document.getElementById('form-barang-admin') || document.getElementById('form-master-barang');
    if (formBarang) formBarang.addEventListener('submit', simpanBarangAdmin);

    document.getElementById('form-supplier')?.addEventListener('submit', simpanSupplierBaru);
    document.getElementById('form-pelanggan')?.addEventListener('submit', simpanPelangganBaru);
    document.getElementById('form-return')?.addEventListener('submit', simpanReturnBarang);
    document.getElementById('form-transfer')?.addEventListener('submit', simpanTransferBarang);
});

// ==================== 1. LABEL DROPDOWN NAVBAR OTOMATIS ====================
function sesuaikanLabelNavbarAdmin() {
    const halaman = window.location.pathname.split('/').pop() || 'admin.html';
    const toggleDropdown = document.querySelector('.navbar .nav-item.dropdown > .dropdown-toggle');
    if (!toggleDropdown) return;

    const mapJudul = {
        'admin.html': '<i class="bi bi-box-seam-fill me-1"></i> Master Data Barang',
        'admin_supplier.html': '<i class="bi bi-truck me-1"></i> Data Supplier',
        'admin_pelanggan.html': '<i class="bi bi-people-fill me-1"></i> Data Pelanggan',
        'admin_return_barang.html': '<i class="bi bi-arrow-return-left me-1"></i> Return Barang',
        'admin_transfer_barang.html': '<i class="bi bi-arrow-left-right me-1"></i> Transfer Barang'
    };

    if (mapJudul[halaman]) {
        toggleDropdown.innerHTML = mapJudul[halaman];
    }
}

// ==================== 2. ISI DROPDOWN BARANG ====================
function isiDropdownBarangAdmin() {
    const katalog = dapatkanKatalogSinkron();
    ['return-barang', 'transfer-barang'].forEach(id => {
        const selectEl = document.getElementById(id);
        if (selectEl) {
            selectEl.innerHTML = katalog.map(p =>
                `<option value="${p.kode}">${p.kode} - ${p.nama} (Stok: ${p.stok})</option>`
            ).join('');
        }
    });
}

// ==================== 3. MASTER DATA BARANG ====================
function renderTabelBarangAdmin() {
    const tbody = document.getElementById('tbody-barang-admin') || document.getElementById('tbody-master-barang');
    if (!tbody) return;

    const katalog = dapatkanKatalogSinkron();
    const badgeTotal = document.getElementById('badge-total-barang');
    if (badgeTotal) badgeTotal.innerText = `${katalog.length} Produk`;

    tbody.innerHTML = katalog.map(p => `
        <tr>
            <td><code>${p.kode}</code></td>
            <td class="fw-semibold">${p.nama}</td>
            <td>${p.kategori}</td>
            <td>Rp ${Number(p.harga).toLocaleString('id-ID')}</td>
            <td><span class="badge ${p.stok <= 5 ? 'bg-danger' : 'bg-success'}">${p.stok} ${p.satuan}</span></td>
            <td>
                <button type="button" class="btn btn-warning btn-sm py-0 px-2 me-1" onclick="editBarangAdmin('${p.kode}')" title="Edit">
                    <i class="bi bi-pencil-square"></i>
                </button>
                <button type="button" class="btn btn-danger btn-sm py-0 px-2" onclick="hapusBarangAdmin('${p.kode}')" title="Hapus">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>`).join('');
}

function editBarangAdmin(kode) {
    const katalog = dapatkanKatalogSinkron();
    const p = katalog.find(item => item.kode === kode);
    if (!p) return;

    const elKode = document.getElementById('barang-kode') || document.getElementById('kode-barang');
    if (elKode) {
        elKode.value = p.kode;
        elKode.readOnly = true;
    }
    (document.getElementById('barang-nama') || document.getElementById('nama-barang')).value = p.nama;
    (document.getElementById('barang-kategori') || document.getElementById('kategori-barang')).value = p.kategori;
    (document.getElementById('barang-harga') || document.getElementById('harga-barang')).value = p.harga;
    (document.getElementById('barang-satuan') || document.getElementById('satuan-barang')).value = p.satuan;
    (document.getElementById('barang-stok') || document.getElementById('stok-barang')).value = p.stok;
}

function simpanBarangAdmin(e) {
    e.preventDefault();
    const katalog = dapatkanKatalogSinkron();

    const kode = (document.getElementById('barang-kode') || document.getElementById('kode-barang'))?.value.trim().toUpperCase() || generateKodeBarangOtomatis();
    const nama = (document.getElementById('barang-nama') || document.getElementById('nama-barang'))?.value.trim();
    const kategori = (document.getElementById('barang-kategori') || document.getElementById('kategori-barang'))?.value || 'Bahan Pokok';
    const harga = Number((document.getElementById('barang-harga') || document.getElementById('harga-barang'))?.value || 0);
    const satuan = (document.getElementById('barang-satuan') || document.getElementById('satuan-barang'))?.value.trim() || 'Pcs';
    const stok = Number((document.getElementById('barang-stok') || document.getElementById('stok-barang'))?.value || 0);

    if (!nama) {
        alert('Nama barang wajib diisi!');
        return;
    }

    const idx = katalog.findIndex(p => p.kode === kode);
    if (idx !== -1) {
        katalog[idx] = { ...katalog[idx], nama, kategori, harga, satuan, stok };
    } else {
        katalog.push({ kode, nama, kategori, harga, satuan, stok, icon: 'bi-box-seam-fill' });
    }

    localStorage.setItem('katalog_sembako', JSON.stringify(katalog));
    e.target.reset();
    isiKodeBarangOtomatis();
    renderTabelBarangAdmin();
    isiDropdownBarangAdmin();
    alert(`Barang ${kode} (${nama}) berhasil disimpan & langsung masuk ke Katalog dan Stok!`);
}

function hapusBarangAdmin(kode) {
    if (!confirm(`Hapus barang ${kode}?`)) return;
    const katalog = dapatkanKatalogSinkron();
    localStorage.setItem('katalog_sembako', JSON.stringify(katalog.filter(p => p.kode !== kode)));
    renderTabelBarangAdmin();
    isiDropdownBarangAdmin();
    isiKodeBarangOtomatis();
}

// ==================== 4. DATA SUPPLIER ====================
function renderTabelSupplier() {
    const tbody = document.getElementById('tbody-supplier');
    if (!tbody) return;

    const suppliers = dapatkanSupplierSinkron();
    const badge = document.getElementById('badge-jumlah-supplier');
    if (badge) badge.innerText = `${suppliers.length} Supplier`;

    tbody.innerHTML = suppliers.map((s, i) => `
        <tr>
            <td><code>${s.kode || 'SUP' + String(i + 1).padStart(3, '0')}</code></td>
            <td class="fw-semibold">${s.nama}</td>
            <td>${s.hp}</td>
            <td>${s.alamat}</td>
            <td>
                <button type="button" class="btn btn-danger btn-sm py-0 px-2" onclick="hapusSupplier(${i})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>`).join('');
}

function simpanSupplierBaru(e) {
    e.preventDefault();
    const suppliers = dapatkanSupplierSinkron();
    suppliers.push({
        kode: 'SUP' + String(suppliers.length + 1).padStart(3, '0'),
        nama: document.getElementById('supplier-nama').value.trim(),
        hp: document.getElementById('supplier-hp').value.trim(),
        alamat: document.getElementById('supplier-alamat').value.trim()
    });
    localStorage.setItem('data_supplier', JSON.stringify(suppliers));
    e.target.reset();
    renderTabelSupplier();
    alert('Data supplier berhasil disimpan!');
}

function hapusSupplier(idx) {
    if (!confirm('Hapus data supplier ini?')) return;
    const suppliers = dapatkanSupplierSinkron();
    suppliers.splice(idx, 1);
    localStorage.setItem('data_supplier', JSON.stringify(suppliers));
    renderTabelSupplier();
}

// ==================== 5. DATA PELANGGAN ====================
function renderTabelPelanggan() {
    const tbody = document.getElementById('tbody-pelanggan');
    if (!tbody) return;

    const daftar = dapatkanPelangganSinkron();
    const badge = document.getElementById('badge-jumlah-pelanggan');
    if (badge) badge.innerText = `${daftar.length} Pelanggan`;

    tbody.innerHTML = daftar.map((p, i) => `
        <tr>
            <td><code>${p.id || 'PLG' + String(i + 1).padStart(3, '0')}</code></td>
            <td class="fw-semibold">${p.nama}</td>
            <td>${p.hp || '-'}</td>
            <td>${p.alamat || '-'}</td>
            <td><span class="badge ${p.keterangan === 'Input Admin' ? 'bg-secondary' : 'bg-info text-dark'}">${p.keterangan || 'Pelanggan'}</span></td>
            <td>
                <button type="button" class="btn btn-danger btn-sm py-0 px-2" onclick="hapusPelanggan(${i})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>`).join('');
}

function simpanPelangganBaru(e) {
    e.preventDefault();
    const daftar = dapatkanPelangganSinkron();
    daftar.push({
        id: 'PLG' + String(daftar.length + 1).padStart(3, '0'),
        nama: document.getElementById('pelanggan-nama').value.trim(),
        hp: document.getElementById('pelanggan-hp').value.trim(),
        alamat: document.getElementById('pelanggan-alamat').value.trim(),
        keterangan: 'Input Admin'
    });

    localStorage.setItem('data_pelanggan', JSON.stringify(daftar));
    e.target.reset();
    renderTabelPelanggan();
    alert('Data pelanggan berhasil disimpan!');
}

function hapusPelanggan(idx) {
    if (!confirm('Hapus data pelanggan ini?')) return;
    const daftar = dapatkanPelangganSinkron();
    daftar.splice(idx, 1);
    localStorage.setItem('data_pelanggan', JSON.stringify(daftar));
    renderTabelPelanggan();
}

// ==================== 6. RETURN BARANG ====================
function renderTabelReturn() {
    const tbody = document.getElementById('tbody-return');
    if (!tbody) return;
    const data = JSON.parse(localStorage.getItem('data_return')) || [];

    tbody.innerHTML = data.length ? [...data].reverse().map(r => `
        <tr>
            <td><code>${r.id}</code></td>
            <td class="fw-semibold">${r.barang}</td>
            <td>${r.qty}</td>
            <td>${r.alasan}</td>
        </tr>`).join('') : `<tr><td colspan="4" class="text-center text-muted">Belum ada data return barang.</td></tr>`;
}

function simpanReturnBarang(e) {
    e.preventDefault();
    const kode = document.getElementById('return-barang').value;
    const qty = Number(document.getElementById('return-qty').value);
    const alasan = document.getElementById('return-alasan').value.trim();

    const katalog = dapatkanKatalogSinkron();
    const produk = katalog.find(p => p.kode === kode);
    if (!produk || produk.stok < qty) {
        alert('Stok barang tidak mencukupi untuk direturn!');
        return;
    }

    produk.stok -= qty;
    localStorage.setItem('katalog_sembako', JSON.stringify(katalog));

    const dataReturn = JSON.parse(localStorage.getItem('data_return')) || [];
    dataReturn.push({
        id: 'RTN-' + Math.floor(1000 + Math.random() * 9000),
        barang: `${produk.kode} - ${produk.nama}`,
        qty,
        alasan
    });
    localStorage.setItem('data_return', JSON.stringify(dataReturn));

    e.target.reset();
    isiDropdownBarangAdmin();
    renderTabelReturn();
    alert('Data return barang berhasil disimpan & stok diperbarui!');
}

// ==================== 7. TRANSFER BARANG ====================
function renderTabelTransfer() {
    const tbody = document.getElementById('tbody-transfer');
    if (!tbody) return;
    const data = JSON.parse(localStorage.getItem('data_transfer')) || [];

    tbody.innerHTML = data.length ? [...data].reverse().map(t => `
        <tr>
            <td><code>${t.id}</code></td>
            <td class="fw-semibold">${t.barang}</td>
            <td>${t.qty}</td>
            <td>${t.dari} &rarr; ${t.ke}</td>
        </tr>`).join('') : `<tr><td colspan="4" class="text-center text-muted">Belum ada riwayat transfer barang.</td></tr>`;
}

function simpanTransferBarang(e) {
    e.preventDefault();
    const kode = document.getElementById('transfer-barang').value;
    const qty = Number(document.getElementById('transfer-qty').value);
    const dari = document.getElementById('transfer-dari').value;
    const ke = document.getElementById('transfer-ke').value;

    if (dari === ke) {
        alert('Lokasi asal dan tujuan tidak boleh sama!');
        return;
    }

    const katalog = dapatkanKatalogSinkron();
    const produk = katalog.find(p => p.kode === kode);
    if (!produk || produk.stok < qty) {
        alert('Stok tidak mencukupi untuk transfer!');
        return;
    }

    const dataTransfer = JSON.parse(localStorage.getItem('data_transfer')) || [];
    dataTransfer.push({
        id: 'TRF-' + Math.floor(1000 + Math.random() * 9000),
        barang: `${produk.kode} - ${produk.nama}`,
        qty,
        dari,
        ke
    });
    localStorage.setItem('data_transfer', JSON.stringify(dataTransfer));

    e.target.reset();
    renderTabelTransfer();
    alert('Riwayat transfer barang berhasil disimpan!');
}