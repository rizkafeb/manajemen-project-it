document.addEventListener('DOMContentLoaded', () => {
    if (!userAktif || userAktif.role !== 'Pelanggan') {
        alert('Silakan login sebagai pelanggan untuk mengakses halaman profil.');
        window.location.href = 'login.html';
        return;
    }

    document.getElementById('profil-header-nama').innerText = userAktif.nama;
    document.getElementById('profil-username').value = userAktif.username;
    document.getElementById('profil-nama').value = userAktif.nama || '';
    document.getElementById('profil-hp').value = userAktif.hp || '';
    document.getElementById('profil-alamat').value = userAktif.alamat || '';
});

// ==================== 1. SIMPAN INFORMASI PRIBADI ====================
function simpanProfil(e) {
    e.preventDefault();

    const namaBaru = document.getElementById('profil-nama').value.trim();
    const hpBaru = document.getElementById('profil-hp').value.trim();
    const alamatBaru = document.getElementById('profil-alamat').value.trim();

    userAktif.nama = namaBaru;
    userAktif.hp = hpBaru;
    userAktif.alamat = alamatBaru;
    localStorage.setItem('user_login', JSON.stringify(userAktif));

    const daftarAkun = JSON.parse(localStorage.getItem('akun_pelanggan')) || [];
    const idx = daftarAkun.findIndex(a => a.username === userAktif.username);
    if (idx !== -1) {
        daftarAkun[idx].nama = namaBaru;
        daftarAkun[idx].hp = hpBaru;
        daftarAkun[idx].alamat = alamatBaru;
        localStorage.setItem('akun_pelanggan', JSON.stringify(daftarAkun));
    }

    document.getElementById('profil-header-nama').innerText = namaBaru;

    const alertSukses = document.getElementById('alert-profil-sukses');
    alertSukses.classList.remove('d-none');
    setTimeout(() => alertSukses.classList.add('d-none'), 3000);
}

// ==================== 2. SIMPAN PASSWORD BARU ====================
function gantiPassword(e) {
    e.preventDefault();

    const passLama = document.getElementById('profil-pass-lama').value;
    const passBaru = document.getElementById('profil-pass-baru').value;
    const passKonfirmasi = document.getElementById('profil-pass-konfirmasi').value;

    const alertSukses = document.getElementById('alert-pass-sukses');
    const alertError = document.getElementById('alert-pass-error');
    alertSukses.classList.add('d-none');
    alertError.classList.add('d-none');

    if (userAktif.username === 'andi') {
        alertError.innerText = 'Password akun demo bawaan (andi) tidak dapat diubah.';
        alertError.classList.remove('d-none');
        return;
    }

    const daftarAkun = JSON.parse(localStorage.getItem('akun_pelanggan')) || [];
    const idx = daftarAkun.findIndex(a => a.username === userAktif.username);
    const passwordSekarang = idx !== -1 ? daftarAkun[idx].password : '';

    if (passLama !== passwordSekarang) {
        alertError.innerText = 'Password lama yang Anda masukkan salah!';
        alertError.classList.remove('d-none');
        return;
    }

    if (passBaru.length < 3) {
        alertError.innerText = 'Password baru minimal 3 karakter!';
        alertError.classList.remove('d-none');
        return;
    }

    if (passBaru !== passKonfirmasi) {
        alertError.innerText = 'Konfirmasi password baru tidak cocok!';
        alertError.classList.remove('d-none');
        return;
    }

    if (idx !== -1) {
        daftarAkun[idx].password = passBaru;
        localStorage.setItem('akun_pelanggan', JSON.stringify(daftarAkun));
    }

    e.target.reset();
    alertSukses.classList.remove('d-none');
    setTimeout(() => alertSukses.classList.add('d-none'), 3000);
}

// ==================== 3. HAPUS AKUN PERMANEN ====================
function hapusAkunPelanggan() {
    if (!userAktif || userAktif.role !== 'Pelanggan') return;

    if (userAktif.username === 'andi') {
        alert('Akun demo bawaan (andi) tidak dapat dihapus agar tetap bisa digunakan untuk simulasi pengujian.');
        return;
    }

    const yakin = confirm(`Apakah Anda yakin ingin menghapus akun "${userAktif.nama}" (@${userAktif.username}) secara permanen?`);
    if (!yakin) return;

    const daftarAkun = JSON.parse(localStorage.getItem('akun_pelanggan')) || [];
    const akunTersisa = daftarAkun.filter(a => a.username !== userAktif.username);
    localStorage.setItem('akun_pelanggan', JSON.stringify(akunTersisa));

    localStorage.removeItem('user_login');
    alert('Akun Anda berhasil dihapus.');
    window.location.href = 'index.html';
}