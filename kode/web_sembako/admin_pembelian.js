document.addEventListener('DOMContentLoaded', () => {
    const sesi = JSON.parse(localStorage.getItem('user_login'));
    if (!sesi || sesi.role !== 'Admin') {
        alert('Akses ditolak! Halaman ini khusus untuk Admin.');
        window.location.href = 'login.html';
        return;
    }

    const elNamaAdmin = document.getElementById('nama-admin-aktif');
    if (elNamaAdmin) elNamaAdmin.innerText = sesi.nama;

    isiDropdownPembelian();
    renderTabelPembelian();
    renderTabelHutangPembelian();
    renderTabelReturnPembelian();
});

function isiDropdownPembelian() {
    let katalog = JSON.parse(localStorage.getItem('katalog_sembako'));
    if (!Array.isArray(katalog) || katalog.length === 0) {
        katalog = (typeof produkAwal !== 'undefined' && Array.isArray(produkAwal)) ? [...produkAwal] : [];
        if (katalog.length > 0) localStorage.setItem('katalog_sembako', JSON.stringify(katalog));
    }

    const opsiBarang = katalog.map(p =>
        `<option value="${p.kode}">${p.kode} - ${p.nama} (Stok: ${p.stok})</option>`
    ).join('');

    const selectBarang = document.getElementById('beli-barang');
    if (selectBarang) selectBarang.innerHTML = opsiBarang;

    const selectRetBarang = document.getElementById('ret-beli-barang');
    if (selectRetBarang) selectRetBarang.innerHTML = opsiBarang;

    let suppliers = JSON.parse(localStorage.getItem('data_supplier')) || [];
    if (suppliers.length === 0) {
        suppliers = [
            { kode: 'SUP001', nama: 'PT Sumber Pangan Jaya', hp: '081228901122', alamat: 'Jl. Raya Kaligawe No. 45, Semarang' },
            { kode: 'SUP002', nama: 'CV Sembako Makmur Abadi', hp: '085740119988', alamat: 'Jl. Majapahit No. 112, Semarang' },
            { kode: 'SUP003', nama: 'UD Beras Sejahtera', hp: '081390445566', alamat: 'Jl. Pemuda No. 88, Slawi' }
        ];
        localStorage.setItem('data_supplier', JSON.stringify(suppliers));
    }

    const opsiSupplier = suppliers.map(s => `<option value="${s.nama}">${s.nama}</option>`).join('');

    const selectSup = document.getElementById('beli-supplier');
    if (selectSup) selectSup.innerHTML = opsiSupplier;

    const selectRetSup = document.getElementById('ret-beli-supplier');
    if (selectRetSup) selectRetSup.innerHTML = opsiSupplier;
}

function renderTabelPembelian() {
    const tbody = document.getElementById('tabel-pembelian-admin');
    if (!tbody) return;
    const data = JSON.parse(localStorage.getItem('data_pembelian')) || [];

    tbody.innerHTML = data.length ? [...data].reverse().map(b => `
        <tr>
            <td><code>${b.faktur}</code></td>
            <td>${b.waktu}</td>
            <td>${b.supplier}</td>
            <td>${b.barang}</td>
            <td class="fw-bold">Rp ${Number(b.total).toLocaleString('id-ID')}</td>
            <td><span class="badge ${b.status === 'Lunas' ? 'bg-success' : 'bg-danger'}">${b.status}</span></td>
        </tr>`).join('') : `<tr><td colspan="6" class="text-center text-muted">Belum ada transaksi pembelian.</td></tr>`;
}

function simpanPembelianStok(e) {
    e.preventDefault();
    const supplier = document.getElementById('beli-supplier').value;
    const kode = document.getElementById('beli-barang').value;
    const qty = Number(document.getElementById('beli-qty').value);
    const hargaBeli = Number(document.getElementById('beli-harga').value);
    const status = document.getElementById('beli-status').value;

    const katalog = JSON.parse(localStorage.getItem('katalog_sembako')) || [];
    const produk = katalog.find(p => p.kode === kode);
    if (!produk) return;

    produk.stok += qty;
    localStorage.setItem('katalog_sembako', JSON.stringify(katalog));

    const pembelian = JSON.parse(localStorage.getItem('data_pembelian')) || [];
    pembelian.push({
        faktur: 'FB-' + Math.floor(1000 + Math.random() * 9000),
        waktu: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
        supplier,
        barang: `${produk.nama} (${qty} ${produk.satuan})`,
        total: qty * hargaBeli,
        status
    });
    localStorage.setItem('data_pembelian', JSON.stringify(pembelian));

    e.target.reset();
    isiDropdownPembelian();
    renderTabelPembelian();
    renderTabelHutangPembelian();
    alert('Pembelian berhasil disimpan & stok barang otomatis bertambah!');
}

function renderTabelHutangPembelian() {
    const tbody = document.getElementById('tabel-hutang-pembelian');
    const badgeTotal = document.getElementById('total-hutang-supplier');
    if (!tbody) return;

    const data = JSON.parse(localStorage.getItem('data_pembelian')) || [];
    const hutang = data.filter(b => b.status === 'Hutang');
    const totalHutang = hutang.reduce((sum, item) => sum + Number(item.total), 0);

    if (badgeTotal) badgeTotal.innerText = 'Rp ' + totalHutang.toLocaleString('id-ID');

    tbody.innerHTML = hutang.length ? hutang.map(h => `
        <tr>
            <td><code>${h.faktur}</code></td>
            <td>${h.supplier}</td>
            <td class="text-danger fw-bold">Rp ${Number(h.total).toLocaleString('id-ID')}</td>
            <td>
                <button type="button" class="btn btn-success btn-sm py-0 px-2" onclick="lunasiHutangSupplier('${h.faktur}')">
                    Lunasi
                </button>
            </td>
        </tr>`).join('') : `<tr><td colspan="4" class="text-center text-muted">Tidak ada hutang pembelian.</td></tr>`;
}

function lunasiHutangSupplier(faktur) {
    if (!confirm(`Tandai faktur ${faktur} sebagai Lunas?`)) return;
    const data = JSON.parse(localStorage.getItem('data_pembelian')) || [];
    const item = data.find(b => b.faktur === faktur);
    if (item) {
        item.status = 'Lunas';
        localStorage.setItem('data_pembelian', JSON.stringify(data));
        renderTabelPembelian();
        renderTabelHutangPembelian();
    }
}

function renderTabelReturnPembelian() {
    const tbody = document.getElementById('tabel-return-pembelian');
    if (!tbody) return;
    const data = JSON.parse(localStorage.getItem('data_return_pembelian')) || [];

    tbody.innerHTML = data.length ? [...data].reverse().map(r => `
        <tr>
            <td><code>${r.id}</code></td>
            <td>${r.supplier}</td>
            <td>${r.barang}</td>
            <td>${r.alasan}</td>
        </tr>`).join('') : `<tr><td colspan="4" class="text-center text-muted">Belum ada return pembelian.</td></tr>`;
}

function simpanReturnPembelian(e) {
    e.preventDefault();
    const supplier = document.getElementById('ret-beli-supplier').value;
    const kode = document.getElementById('ret-beli-barang').value;
    const qty = Number(document.getElementById('ret-beli-qty').value);
    const alasan = document.getElementById('ret-beli-ket').value.trim();

    const katalog = JSON.parse(localStorage.getItem('katalog_sembako')) || [];
    const produk = katalog.find(p => p.kode === kode);
    if (!produk || produk.stok < qty) {
        alert('Stok barang tidak mencukupi untuk diretur ke supplier!');
        return;
    }

    produk.stok -= qty;
    localStorage.setItem('katalog_sembako', JSON.stringify(katalog));

    const listRetur = JSON.parse(localStorage.getItem('data_return_pembelian')) || [];
    listRetur.push({
        id: 'RBL-' + Math.floor(1000 + Math.random() * 9000),
        supplier,
        barang: `${produk.nama} (${qty} ${produk.satuan})`,
        alasan
    });
    localStorage.setItem('data_return_pembelian', JSON.stringify(listRetur));

    e.target.reset();
    isiDropdownPembelian();
    renderTabelReturnPembelian();
    alert('Return pembelian berhasil dicatat & stok otomatis berkurang!');
}