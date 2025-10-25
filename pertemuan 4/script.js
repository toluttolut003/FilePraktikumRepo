// alert("HELLO WORLD")
// //code . di cmd untuk membuka vscode di folder tersebut
// //sama seperti css, css menggunakan link, js menggunakan script
// //alert adalah fungsi bawaan js untuk menampilkan pesan dalam bentuk popup

// //variable java script
// //ada 3 cara mendeklarasikan variable di js
// //1. menggunakan var
// //2. menggunakan let
// //3. menggunakan const

// // var nama = "Arion"; //string
// // var nama = 'Aarion';

// //var bisa di deklarasi ulang dan bersifat global
// //sedangkan let hanya bisa di deklarasi sekali dan bersifat lokal
// //const adalah variable yang nilainya tetap/tidak bisa diubah

// // let nama = "Arion";
// // let nama = 'satria'; //akan error karena let tidak bisa di deklarasi ulang

// //contoh const
// const phi = 3.14;
// // phi = 2 //akan error karena const nilainya tidak bisa diubah

// //contoh boolean
// let benar = true;
// let salah = false;

// //array
// let array = [1,2,3,4];
// //object = menyimpan banyak nilai dalam satu variable dengan properti dan nilainya
// // let object = {nama: "Arion", umur: 20}

// //ada null dan undefined
// //null = tidak ada nilai
// //undefined = belum di definisikan nilainya

// let nama; //undefined
// //hasilnya akan undefined karena belum di definisikan nilainya
// console.log(nama); //undefined

//gunakan confirm untuk menghasilkan konfirmasi ya atau tidak 
//akan menghasilkan popup dengan tombol ok dan cancel
// if (confirm("apakah anda yakin ingin keluar aplikasi?")) {
//     console.log("data akan disimpan");
// } else {
//     console.log("anda menekan cancel");
// }

//prompt untuk menghasilkan input dari user
// let nama = prompt("masukkan nama anda: ");
// console.log("halo " + nama);

// let nama = //gunakan variable untuk menyimpan hasil
// prompt("masukan nama anda:");
// console.log("halo " + nama); 
// alert(nama); //bisa menggunakan menampilkan popup dengan isi nama yang diinput user

// //array methods
// let array = [1,2,3];
// console.log(array);
// document.write("<h3>Array Methods</h3>"); //menampilkan di halaman web 
// //kalau tadi console.log menampilkan di console browser
// //jadi seperti pada html, document.write menampilkan di halaman web

// //push = menambahkan elemen di akhir array 
// //pop = menghapus elemen di akhir array
// //unshift = menambahkan elemen di awal array
// //shift = menghapus elemen di awal array

// let array arr = [1,2,3];
// document.write(array.join(_));//menggabungkan elemen array menjadi string dengan pemisah _

//DOM (Document Object Model)
//DOM adalah representasi struktur dokumen html dalam bentuk objek yang dapat dimanipulasi menggunakan js

let lampuNyala = false; //state awal lampu mati

function stopKontak() {
    const lampu = document.getElementById("Lampu");
    const tombol = document.getElementById("tombol");
    if (!lampuNyala){
        lampu.src = "on.png"; //ganti gambar lampu nyala
        tombol.innerText = "Matikan Lampu"; //ganti teks tombol
        tombol.classList.add("off"); //tambah class off ke tombol
        lampuNyala = true; //ubah state lampu nyala karena
        //awalnya mati
    } else {
        lampu.src = "off.png"; //ganti gambar lampu nyala
        tombol.innerText = "Nyalakan Lampu";
        tombol.classList.remove("off");
        lampuNyala = false;
    }
}