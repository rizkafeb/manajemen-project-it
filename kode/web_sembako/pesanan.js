let filterTabPesanan = 'Semua';

document.addEventListener('DOMContentLoaded', () => {
    if (!userAktif || userAktif.role !== 'Pelanggan') {
        alert('Silakan login sebagai pelanggan untuk melihat daftar pesanan Anda.');
        localStorage.setItem('redirect_after_login', 'pesanan.html');
        window.location.href = 'login.html';
        return;
    }

    renderPesananSaya();
});

function pilihTabPesanan(status, btn) {
    filterTabPesanan = status;
    document.querySelectorAll('#tab-pesanan-saya .nav-link').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
    renderPesananSaya();
}

function batalkanPesananPelanggan(idOrder) {
    if (!confirm(`Yakin ingin membatalkan pesanan ${idOrder}? Stok barang akan dikembalikan ke toko.`)) {
        return;
    }

    const semuaTransaksi = JSON.parse(localStorage.getItem('pos_transaksi')) || [];
    const idx = semuaTransaksi.findIndex(t => t.id === idOrder);
    if (idx === -1) return;

    const order = semuaTransaksi[idx];
    if ((order.status || 'Lunas') !== 'Belum Bayar') {
        alert('Pesanan yang sudah lunas tidak dapat dibatalkan.');
        return;
    }

    // 1. Kembalikan stok produk ke katalog_sembako
    const sumberKatalog = JSON.parse(localStorage.getItem('katalog_sembako')) || (typeof daftarSembako !== 'undefined' ? daftarSembako : []);
    if (Array.isArray(order.items) && sumberKatalog.length > 0) {
        order.items.forEach(item => {
            const brg = sumberKatalog.find(p =>
                (item.kode && p.kode === item.kode) ||
                p.nama.toLowerCase() === item.nama.toLowerCase()
            );
            if (brg) {
                brg.stok = Number(brg.stok || 0) + Number(item.qty || 0);
            }
        });
        localStorage.setItem('katalog_sembako', JSON.stringify(sumberKatalog));
    }

    // 2. Ubah status transaksi menjadi Dibatalkan
    semuaTransaksi[idx].status = 'Dibatalkan';
    localStorage.setItem('pos_transaksi', JSON.stringify(semuaTransaksi));

    // 3. Perbarui badge notifikasi di navbar jika tersedia
    if (typeof updateNavbarLogin === 'function') {
        updateNavbarLogin();
    }

    alert(`Pesanan ${idOrder} berhasil dibatalkan & stok barang telah dikembalikan.`);
    renderPesananSaya();
}

function renderPesananSaya() {
    const wadah = document.getElementById('wadah-daftar-pesanan');
    if (!wadah) return;

    const semuaTransaksi = JSON.parse(localStorage.getItem('pos_transaksi')) || [];

    const pesananMilikku = semuaTransaksi.filter(t =>
        t.username === userAktif.username ||
        t.pelanggan.toLowerCase().startsWith(userAktif.nama.toLowerCase())
    );

    const belumBayarList = pesananMilikku.filter(t => (t.status || 'Lunas') === 'Belum Bayar');
    const lunasList = pesananMilikku.filter(t => (t.status || 'Lunas') === 'Lunas');
    const totalUtang = belumBayarList.reduce((sum, t) => sum + Number(t.total || 0), 0);

    document.getElementById('pelanggan-total-utang').innerText = 'Rp ' + totalUtang.toLocaleString('id-ID');
    document.getElementById('pelanggan-jumlah-belum').innerText = `${belumBayarList.length} pesanan menunggu pembayaran`;
    document.getElementById('pelanggan-jumlah-lunas').innerText = `${lunasList.length} Pesanan`;
    document.getElementById('badge-tab-belum').innerText = belumBayarList.length;

    const hasil = pesananMilikku.filter(t => {
        const st = t.status || 'Lunas';
        return filterTabPesanan === 'Semua' || st === filterTabPesanan;
    });

    if (hasil.length === 0) {
        wadah.innerHTML = `
            <div class="card border-0 shadow-sm rounded-4 p-5 text-center bg-white">
                <i class="bi bi-bag-x fs-1 text-muted d-block mb-2"></i>
                <h6 class="fw-bold text-muted">Belum ada pesanan di kategori ini</h6>
                <p class="small text-muted mb-3">Yuk belanja kebutuhan sembako harian Anda di katalog kami.</p>
                <div>
                    <a href="katalog.html" class="btn btn-primary btn-sm rounded-pill px-4">Mulai Belanja</a>
                </div>
            </div>`;
        return;
    }

    wadah.innerHTML = [...hasil].reverse().map(order => {
        const statusOrder = order.status || 'Lunas';
        const isLunas = statusOrder === 'Lunas';
        const isBatal = statusOrder === 'Dibatalkan';

        let badgeStatus = `<span class="badge bg-warning bg-opacity-25 text-dark border border-warning px-3 py-2"><i class="bi bi-hourglass-split me-1"></i> Belum Bayar</span>`;
        if (isLunas) {
            badgeStatus = `<span class="badge bg-success bg-opacity-10 text-success border border-success px-3 py-2"><i class="bi bi-check-circle-fill me-1"></i> Sudah Lunas</span>`;
        } else if (isBatal) {
            badgeStatus = `<span class="badge bg-secondary bg-opacity-10 text-secondary border border-secondary px-3 py-2"><i class="bi bi-x-circle-fill me-1"></i> Dibatalkan</span>`;
        }

        const daftarItemHTML = (order.items && order.items.length > 0)
            ? order.items.map(it => `
                <div class="d-flex justify-content-between align-items-center py-1 small">
                    <span>${it.nama} <span class="text-muted">x${it.qty}</span></span>
                    <span class="fw-semibold">Rp ${(it.harga * it.qty).toLocaleString('id-ID')}</span>
                </div>`).join('')
            : `<div class="small text-muted fst-italic">Pesanan sembako (${order.metode})</div>`;

        let catatanBayar = `<small class="text-danger fw-semibold"><i class="bi bi-info-circle-fill"></i> Silakan lakukan pembayaran tunai sebesar Rp ${Number(order.total).toLocaleString('id-ID')} di kasir toko / saat barang diantar.</small>`;
        if (isLunas) {
            catatanBayar = `<small class="text-success"><i class="bi bi-shield-check"></i> Pembayaran telah diterima kasir.</small>`;
        } else if (isBatal) {
            catatanBayar = `<small class="text-muted"><i class="bi bi-x-circle"></i> Pesanan ini telah dibatalkan oleh pelanggan.</small>`;
        }

        const tombolBatal = (!isLunas && !isBatal)
            ? `<button type="button" class="btn btn-outline-danger btn-sm rounded-pill px-3 mt-2" onclick="batalkanPesananPelanggan('${order.id}')">
                    <i class="bi bi-x-circle me-1"></i> Batalkan Pesanan
               </button>`
            : '';

        return `
            <div class="card border-0 shadow-sm rounded-4 p-4 bg-white ${isBatal ? 'opacity-75' : ''}">
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 border-bottom pb-3 mb-3">
                    <div>
                        <span class="fw-bold text-primary me-2"><i class="bi bi-receipt"></i> ${order.id}</span>
                        <small class="text-muted">&bull; ${order.waktu} &bull; ${order.metode}</small>
                    </div>
                    ${badgeStatus}
                </div>

                <div class="mb-3">${daftarItemHTML}</div>

                <div class="bg-light rounded-3 p-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
                    <div>
                        ${catatanBayar}
                        <div>${tombolBatal}</div>
                    </div>
                    <div class="text-end">
                        <small class="text-muted d-block">Total Pesanan</small>
                        <span class="fw-bold fs-5 ${isBatal ? 'text-muted text-decoration-line-through' : 'text-primary'}">Rp ${Number(order.total).toLocaleString('id-ID')}</span>
                    </div>
                </div>
            </div>`;
    }).join('');
}