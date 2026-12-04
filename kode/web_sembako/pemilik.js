document.addEventListener('DOMContentLoaded', () => {
    const sesi = JSON.parse(localStorage.getItem('user_login'));
    if (!sesi || sesi.role !== 'Pemilik') {
        alert('Akses ditolak! Halaman ini khusus untuk Pemilik Toko.');
        window.location.href = 'login.html';
        return;
    }

    const elNama = document.getElementById('nama-pemilik-aktif');
    if (elNama) elNama.innerText = sesi.nama;

    renderDashboardPemilik();
});

function renderDashboardPemilik() {
    const trx = JSON.parse(localStorage.getItem('pos_transaksi')) || [];
    const beli = JSON.parse(localStorage.getItem('data_pembelian')) || [];
    const katalog = JSON.parse(localStorage.getItem('katalog_sembako')) || [];

    const trxLunas = trx.filter(t => (t.status || 'Lunas') === 'Lunas');
    const omzetLunas = trxLunas.reduce((sum, t) => sum + Number(t.total), 0);
    const totalBeli = beli.reduce((sum, b) => sum + Number(b.total), 0);
    const selisihKas = omzetLunas - totalBeli;

    const piutangPelanggan = trx
        .filter(t => t.status === 'Belum Bayar')
        .reduce((sum, t) => sum + Number(t.total), 0);
    const hutangSupplier = beli
        .filter(b => b.status === 'Hutang')
        .reduce((sum, b) => sum + Number(b.total), 0);

    document.getElementById('kpi-omzet-penjualan').innerText = 'Rp ' + omzetLunas.toLocaleString('id-ID');
    document.getElementById('kpi-jumlah-transaksi').innerText = `${trxLunas.length} transaksi lunas`;
    document.getElementById('kpi-total-pembelian').innerText = 'Rp ' + totalBeli.toLocaleString('id-ID');
    document.getElementById('kpi-jumlah-pembelian').innerText = `${beli.length} faktur pembelian`;

    const elSelisih = document.getElementById('kpi-selisih-kas');
    elSelisih.innerText = (selisihKas < 0 ? '-Rp ' : 'Rp ') + Math.abs(selisihKas).toLocaleString('id-ID');
    elSelisih.className = selisihKas >= 0 ? 'fw-bold text-success my-2' : 'fw-bold text-danger my-2';

    document.getElementById('kpi-piutang-pelanggan').innerText = 'Piutang Pelanggan: Rp ' + piutangPelanggan.toLocaleString('id-ID');
    document.getElementById('kpi-hutang-supplier').innerText = 'Hutang Supplier: Rp ' + hutangSupplier.toLocaleString('id-ID');

    const tbodyTrx = document.getElementById('tabel-ringkasan-penjualan');
    const limaTerbaru = [...trx].reverse().slice(0, 5);
    tbodyTrx.innerHTML = limaTerbaru.length ? limaTerbaru.map(t => `
        <tr>
            <td class="fw-bold text-primary">${t.id}</td>
            <td>${t.waktu}</td>
            <td>${t.pelanggan}</td>
            <td class="fw-semibold">Rp ${Number(t.total).toLocaleString('id-ID')}</td>
            <td><span class="badge ${(t.status || 'Lunas') === 'Lunas' ? 'bg-success' : 'bg-warning text-dark'}">${t.status || 'Lunas'}</span></td>
        </tr>`).join('') : `<tr><td colspan="5" class="text-center text-muted py-3">Belum ada transaksi penjualan.</td></tr>`;

    const tbodyStok = document.getElementById('tabel-stok-kritis-pemilik');
    const stokKritis = katalog.filter(p => Number(p.stok) <= 5);
    tbodyStok.innerHTML = stokKritis.length ? stokKritis.map(p => `
        <tr>
            <td><code>${p.kode}</code></td>
            <td class="fw-semibold">${p.nama}</td>
            <td><span class="badge ${p.stok === 0 ? 'bg-danger' : 'bg-warning text-dark'}">${p.stok} ${p.satuan}</span></td>
        </tr>`).join('') : `<tr><td colspan="3" class="text-center text-success py-3">Semua stok barang dalam kondisi aman (&gt; 5).</td></tr>`;
}