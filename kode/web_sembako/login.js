function prosesLoginSatuPintu(e) {
    e.preventDefault();
    const user = document.getElementById('login-username').value.trim().toLowerCase();
    const pass = document.getElementById('login-password').value;
    const alertBox = document.getElementById('alert-login');
    const suksesBox = document.getElementById('alert-sukses');

    alertBox.classList.add('d-none');
    suksesBox.classList.add('d-none');

    // 1. Akun Internal Toko (Pemilik, Kasir, Admin)
    const akunInternal = {
        'pemilik': { nama: 'Pak Rezeki', password: '123', role: 'Pemilik' },
        'kasir': { nama: 'Siti Kasir', password: '123', role: 'Kasir' },
        'admin': { nama: 'Rizka Admin', password: '123', role: 'Admin' }
    };

    if (akunInternal[user]) {
        if (akunInternal[user].password === pass) {
            const roleUser = akunInternal[user].role;
            localStorage.setItem('user_login', JSON.stringify({
                username: user,
                nama: akunInternal[user].nama,
                role: roleUser
            }));

            // Arahkan langsung ke ruang kerja masing-masing role
            if (roleUser === 'Kasir') {
                window.location.href = 'kasir.html';
            } else if (roleUser === 'Admin') {
                window.location.href = 'admin.html';
            } else if (roleUser === 'Pemilik') {
                window.location.href = 'pemilik.html';
            }
        } else {
            alertBox.innerText = 'Password salah!';
            alertBox.classList.remove('d-none');
        }
        return;
    }

    // 2. Akun Pelanggan
    const pelangganDefault = [
        { username: 'andi', password: '123', nama: 'Andi Setiawan', hp: '08123456789', alamat: '' }
    ];
    const pelangganTersimpan = JSON.parse(localStorage.getItem('akun_pelanggan')) || [];
    const semuaPelanggan = [...pelangganTersimpan, ...pelangganDefault];

    const cocokPelanggan = semuaPelanggan.find(p => p.username === user && p.password === pass);

    if (cocokPelanggan) {
        localStorage.setItem('user_login', JSON.stringify({
            username: cocokPelanggan.username,
            nama: cocokPelanggan.nama,
            hp: cocokPelanggan.hp,
            alamat: cocokPelanggan.alamat || '',
            role: 'Pelanggan'
        }));

        const redirectUrl = localStorage.getItem('redirect_after_login') || 'katalog.html';
        localStorage.removeItem('redirect_after_login');
        window.location.href = redirectUrl;
        return;
    }

    alertBox.innerText = 'Username atau password tidak ditemukan! Silakan daftar jika belum punya akun.';
    alertBox.classList.remove('d-none');
}

function daftarPelangganBaru(e) {
    e.preventDefault();
    const nama = document.getElementById('reg-nama').value.trim();
    const hp = document.getElementById('reg-hp').value.trim();
    const username = document.getElementById('reg-username').value.trim().toLowerCase();
    const password = document.getElementById('reg-password').value;

    if (['pemilik', 'kasir', 'admin', 'andi'].includes(username)) {
        alert('Username sudah digunakan, silakan pilih username lain.');
        return;
    }

    const pelangganTersimpan = JSON.parse(localStorage.getItem('akun_pelanggan')) || [];
    if (pelangganTersimpan.some(p => p.username === username)) {
        alert('Username sudah terdaftar, silakan pilih username lain.');
        return;
    }

    pelangganTersimpan.push({ nama, hp, username, password, alamat: '' });
    localStorage.setItem('akun_pelanggan', JSON.stringify(pelangganTersimpan));

    const modalEl = document.getElementById('modalDaftarPelanggan');
    const modalInstance = bootstrap.Modal.getInstance(modalEl);
    if (modalInstance) modalInstance.hide();

    document.getElementById('login-username').value = username;
    document.getElementById('login-password').value = password;

    const suksesBox = document.getElementById('alert-sukses');
    suksesBox.innerText = `Pendaftaran berhasil atas nama ${nama}! Silakan klik tombol Masuk.`;
    suksesBox.classList.remove('d-none');
    e.target.reset();
}

function isiCepat(user, pass) {
    document.getElementById('login-username').value = user;
    document.getElementById('login-password').value = pass;
}

function togglePassword() {
    const inputPass = document.getElementById('login-password');
    const iconEye = document.getElementById('icon-eye');
    if (!inputPass || !iconEye) return;

    if (inputPass.type === 'password') {
        inputPass.type = 'text';
        iconEye.classList.replace('bi-eye', 'bi-eye-slash');
    } else {
        inputPass.type = 'password';
        iconEye.classList.replace('bi-eye-slash', 'bi-eye');
    }
}