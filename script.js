
// Menyimpan akun
function daftar() {
    let akun = {
        nama: document.getElementById("nama").value,
        user: document.getElementById("user").value,
        pass: document.getElementById("pass").value
    };

    if (!akun.nama || !akun.user || !akun.pass) {
        alert("Isi semua data!");
        return;
    }

    localStorage.setItem("akun", JSON.stringify(akun));
    alert("Pendaftaran berhasil!");
}

// Fungsi login
function login() {
    let akun = JSON.parse(localStorage.getItem("akun"));

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (akun && user === akun.user && pass === akun.pass) {
        daftarPage();
        document.getElementById("salam").innerHTML =
            "Selamat datang " + akun.nama;
    } else {
        alert("Login gagal!");
    }
}

// Menampilkan halaman utama
function daftarPage() {
    document.getElementById("daftar").classList.add("hidden");
    document.getElementById("login").classList.add("hidden");
    document.getElementById("home").classList.remove("hidden");
}

// Memesan furniture
function pesan(nama) {
    localStorage.setItem("pesanan", nama);
    document.getElementById("hasil").innerHTML =
        "Pesanan: " + nama;
}

// Logout
function logout() {
    document.getElementById("home").classList.add("hidden");
    document.getElementById("login").classList.remove("hidden");
}
