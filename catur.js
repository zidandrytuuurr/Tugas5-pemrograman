console.log("=== SOAL 2: CEK SKAK RAJA DI CATUR ===\n");

const papanCatur = [
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", "R", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", "K", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."]
];

let posisiRaja = { baris: -1, kolom: -1 };
let posisiBenteng = { baris: -1, kolom: -1 };

for (let i = 0; i < 8; i++) {
  for (let j = 0; j < 8; j++) {
    if (papanCatur[i][j] === "K") {
      posisiRaja.baris = i;
      posisiRaja.kolom = j;
    }
    if (papanCatur[i][j] === "R") {
      posisiBenteng.baris = i;
      posisiBenteng.kolom = j;
    }
  }
}

console.log("Posisi Raja: Baris " + posisiRaja.baris + ", Kolom " + posisiRaja.kolom);
console.log("Posisi Benteng: Baris " + posisiBenteng.baris + ", Kolom " + posisiBenteng.kolom);
console.log("");


let terkenaSkak = false;


if (posisiRaja.baris === posisiBenteng.baris) {
  let adaHalangan = false;
  let kolomKecil = Math.min(posisiRaja.kolom, posisiBenteng.kolom);
  let kolomBesar = Math.max(posisiRaja.kolom, posisiBenteng.kolom);
  
  for (let j = kolomKecil + 1; j < kolomBesar; j++) {
    if (papanCatur[posisiRaja.baris][j] !== ".") {
      adaHalangan = true;
    }
  }
  
  if (!adaHalangan) {
    terkenaSkak = true;
  }
}


if (posisiRaja.kolom === posisiBenteng.kolom) {
  let adaHalangan = false;
  let barisKecil = Math.min(posisiRaja.baris, posisiBenteng.baris);
  let barisBesar = Math.max(posisiRaja.baris, posisiBenteng.baris);
  

  for (let i = barisKecil + 1; i < barisBesar; i++) {
    if (papanCatur[i][posisiRaja.kolom] !== ".") {
      adaHalangan = true;
    }
  }
  
  if (!adaHalangan) {
    terkenaSkak = true;
  }
}

if (terkenaSkak) {
  console.log("SKAK!");
} else {
  console.log("Aman");
}