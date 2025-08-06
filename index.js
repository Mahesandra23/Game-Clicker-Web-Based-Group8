let uang = 100000000000;
let burger = 7000;//harga per 1 burger sebelum di upgrade apa2
let cabang = 1;//untuk cabang
let n = 0; let q = 0;
let l = 0; let w = 0;
let r = 0; let e = 0 ;
let s = 0;

//q,w,e,s itu counter level upgrade
//n, l, r, s untuk pengkali harga setelah di upgrade

function tambahUang() {
    var gambar1 = document.getElementById("toko");
    var uang1 = document.getElementById("uang1");
    n = 0, l = 0, r = 0;
    if (q < 4 && w < 4 && e < 4 ) {
        n = q * 5000;//daging. level daging. setiap nambah level, harga bertambah 5.0000
        l = w * 3000;//roti. setiap nambah level, harga bertambah 3.0000
        r = e *2000;//sayuran. setiap nambah level, harga bertambah 2.0000
        if (gambar1.src.match("burger/foodtruck.png")) {
            uang = uang + (cabang * ((burger*3) + n + l + r));
        } else if(gambar1.src.match("burger/gerobak.png")){
            uang = uang + (cabang * ((burger*6) + n + l + r));
        } else{
            uang = uang + (cabang * ((burger*8) + n + l + r));
        }
    }
    uang1.innerHTML = uang;
    var audio = document.getElementById("sound");
    audio.play();
}

function perbesarDaging() {
    var uang1 = document.getElementById("uang1");
    if(q<3){
        if (uang >= 500000) {
            uang = uang - 500000;
            uang1.innerHTML = uang;
            q++;
        } else {
            alert("Maaf, uang Anda tidak cukup untuk memperbesar daging");
        }
        document.getElementById("levelDaging").innerHTML = "Perbesar Daging Level   " + q;
    }
    else {
        alert("Anda sudah menyentuh level maksimal (3)")
    }
}

function perbesarRoti() {
    var uang1 = document.getElementById("uang1");
    if(w<3){
        if (uang >= 300000) {
            uang = uang - 300000;
            uang1.innerHTML = uang;
            w++;
        } else {
            alert("Maaf, uang Anda tidak cukup untuk memperbesar roti");
        }
        document.getElementById("levelRoti").innerHTML = "Pertebal Roti Level " + w;
    }
    else {
        alert("Anda sudah menyentuh level maksimal (3)")
    }
}

function perbanyakSayuran() {
    var uang1 = document.getElementById("uang1");
    if(e<3){    
        if (uang >= 200000) {
            uang = uang - 200000;
            uang1.innerHTML = uang;
            e++;
        } else {
            alert("Maaf, uang Anda tidak cukup untuk memperbanyak sayuran");
        }
        document.getElementById("levelSayuran").innerHTML = "Perbanyak Sayuran Level " + e;
    }
    else {
        alert("Anda sudah menyentuh level maksimal (3)")
    }
}

function nambahCabang() {
    if (uang >= 12000000) {
        uang = uang - 12000000;
        var uang1 = document.getElementById("uang1");
        uang1.innerHTML = uang;
        cabang++;
    } else {
        alert("Maaf, uang Anda tidak cukup untuk membeli cabang");
    }
}

function autoclicker() {
    if (uang >= 5000000) {
        uang = uang - 5000000;
        var count = 0;
        var interval = setInterval(function() {
            tambahUang();
            count++;
            if (count >= 60) {
                clearInterval(interval);
            }
        }, 1000);
    }
    else{
        alert("Maaf, uang Anda tidak cukup untuk membeli autoclicker")
    }
}

function showPelanggan() {
    pelanggan();
    document.getElementById("pelanggan").style.display = "block";
    setTimeout(function() {
    document.getElementById("pelanggan").style.display = "none";
    }, 1000);
}

function pelanggan() {
    var gambar1 = document.getElementById("toko");
    var gambar = document.getElementById("pelanggan");
        if (gambar1.src.match("burger/foodtruck.png")) {
            gambar.src = "pelanggan/3.png";
        } else if(gambar1.src.match("burger/gerobak.png")){
            gambar.src = "pelanggan/6(1).png";
        } else{
            gambar.src = "pelanggan/8(1).png";
    }
}

function ubahToko() {
    var uang1 = document.getElementById("uang1");
    var gambar = document.getElementById("toko");
    if (uang >= 10000000) {
        uang = uang - 10000000;
        uang1.innerHTML = uang;
        if (gambar.src.match("burger/foodtruck.png")) {
            gambar.src = "burger/gerobak.png";
            s=1;
        } else {
            gambar.src = "burger/resto.png";
            s=2;
        }
        document.getElementById("levelToko").innerHTML = "Upgrade Toko Level " + s;
    } else {
        alert("Maaf, uang Anda tidak cukup untuk mengupgrade Toko");
    }
}      