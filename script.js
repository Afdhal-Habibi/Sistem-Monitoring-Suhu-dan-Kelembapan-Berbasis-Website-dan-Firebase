import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, onValue, set } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

// KONFIGURASI FIREBASE ANDA
const firebaseConfig = {
    apiKey: "CONTOH_API_KEY_ANDA",
    authDomain: "proyek-anda.firebaseapp.com",
    databaseURL: "https://proyek-anda-default-rtdb.firebaseio.com",
    projectId: "proyek-anda",
    storageBucket: "proyek-anda.appspot.com",
    messagingSenderId: "1234567890",
    appId: "1:123456:web:abcdef"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// DOM Elements
const suhuNilai = document.getElementById('suhu-nilai');
const statusKipas = document.getElementById('status-kipas');
const btnKipas = document.getElementById('btn-kipas');
const ikonKipas = document.getElementById('ikon-kipas');

let kondisiKipasSekarang = 0;

// 1. MONITORING SUHU
onValue(ref(database, 'iot/suhu'), (snapshot) => {
    const data = snapshot.val();
    suhuNilai.innerText = data !== null ? data : "--";
});

// 2. KONTROL KIPAS + ANIMASI BERPUTAR
onValue(ref(database, 'iot/kipas'), (snapshot) => {
    const data = snapshot.val();
    if (data !== null) {
        kondisiKipasSekarang = data;
        if (kondisiKipasSekarang === 1) {
            statusKipas.innerText = "HIDUP";
            statusKipas.className = "status-on";
            ikonKipas.classList.add('spin'); 
        } else {
            statusKipas.innerText = "MATI";
            statusKipas.className = "status-off";
            ikonKipas.classList.remove('spin'); 
        }
    }
});

btnKipas.addEventListener('click', () => {
    const statusBaru = kondisiKipasSekarang === 1 ? 0 : 1;
    set(ref(database, 'iot/kipas'), statusBaru);
});