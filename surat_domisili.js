// Ambil elemen form dan elemen hasil
const form = document.querySelector("form");
const hasil = document.getElementById("hasil");

// Event ketika form dikirim
form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Ambil data dari input
  const nama = document.getElementById("nama").value;
  const nik = document.getElementById("nik").value;
  const ttl = document.getElementById("ttl").value;
  const jenisKelamin = document.getElementById("jenis_kelamin").value;
  const pekerjaan = document.getElementById("pekerjaan").value;
  const agama = document.getElementById("agama").value;
  const status = document.getElementById("status").value;
  const kewarganegaraan = document.getElementById("kewarganegaraan").value;

  // Tampilkan hasil di bawah form
  hasil.innerHTML = `
    <h2>Hasil Pengisian Surat Domisili</h2>
    <p><strong>Nama:</strong> ${nama}</p>
    <p><strong>NIK:</strong> ${nik}</p>
    <p><strong>Tempat, Tanggal Lahir:</strong> ${ttl}</p>
    <p><strong>Jenis Kelamin:</strong> ${jenisKelamin}</p>
    <p><strong>Pekerjaan:</strong> ${pekerjaan}</p>
    <p><strong>Agama:</strong> ${agama}</p>
    <p><strong>Status Pernikahan:</strong> ${status}</p>
    <p><strong>Kewarganegaraan:</strong> ${kewarganegaraan}</p>
  `;

  // Biar kotak hasil muncul (kalau mau dikasih style)
  hasil.style.display = "block";
});
