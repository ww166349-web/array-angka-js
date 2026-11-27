
// 1. Membuat array awal
let angka = [97, 36, 47, 62, 1, 31, 28, 70, 63, 63];

console.log("Array awal:", angka);

// 2. Urutkan dari terbesar ke terkecil
let terbesar = [...angka].sort((a, b) => b - a);
console.log("Terbesar ke terkecil:", terbesar);

// 3. Urutkan dari terkecil ke terbesar
let terkecil = [...angka].sort((a, b) => a - b);
console.log("Terkecil ke terbesar:", terkecil);

// 4. Jumlahkan semua nilai dalam array
let total = angka.reduce((a, b) => a + b, 0);
console.log("Jumlah semua angka:", total);
