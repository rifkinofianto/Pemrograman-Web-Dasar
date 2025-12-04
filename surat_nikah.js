// Ambil elemen form dan div hasil
const form = document.querySelector("form");
const hasil = document.getElementById("hasil");

// Event submit form
form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Ambil data dari input form
  const nama = document.getElementById("nama").value;
  const ttl = document.getElementById("ttl").value;
  const nik = document.getElementById("nik").value;
  const agama = document.getElementById("agama").value;
  const status = document.getElementById("status").value;
  const jenisKelamin = document.getElementById("jenis_kelamin").value;
  const pekerjaan = document.getElementById("pekerjaan").value;
  const alamat = document.getElementById("alamat").value;
  const namaOrtu = document.getElementById("nama_ortu").value;

  // Tampilkan hasil di bawah form
  hasil.innerHTML = `
    <h2>Hasil Pengisian Surat Pengantar Nikah</h2>
    <p><strong>Nama:</strong> ${nama}</p>
    <p><strong>Tempat, Tanggal Lahir:</strong> ${ttl}</p>
    <p><strong>NIK:</strong> ${nik}</p>
    <p><strong>Agama:</strong> ${agama}</p>
    <p><strong>Status Perkawinan:</strong> ${status}</p>
    <p><strong>Jenis Kelamin:</strong> ${jenisKelamin}</p>
    <p><strong>Pekerjaan:</strong> ${pekerjaan}</p>
    <p><strong>Alamat:</strong> ${alamat}</p>
    <p><strong>Nama Orang Tua:</strong> ${namaOrtu}</p>
  `;

  hasil.style.display = "block";
});
