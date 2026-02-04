// --- VARIABEL GLOBAL ---
let reminderTimeout; // Untuk menyimpan timer

// Fungsi Membuat Bintang Jatuh (Halaman 1)
function createStars() {
    const container = document.getElementById('page1');
    const count = 30;
    
    for(let i=0; i<count; i++) {
        let star = document.createElement('div');
        star.className = 'star';
        let xy = Math.random() * 100; 
        let duration = Math.random() * 2 + 2;
        let size = Math.random() * 5 + 2;
        
        star.style.left = Math.random() * 100 + '%';
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.animationDuration = duration + 's';
        star.style.animationDelay = Math.random() * 2 + 's';
        
        container.appendChild(star);
    }
}

// Fungsi Membuat Kue Jatuh (Halaman 2)
function createFallingCakes() {
    const container = document.getElementById('page2');
    const count = 20;

    for(let i=0; i<count; i++) {
        let cake = document.createElement('img');
        cake.src = 'kue.png'; 
        cake.className = 'falling-cake';
        
        let left = Math.random() * 90;
        let duration = Math.random() * 5 + 5; 
        let delay = Math.random() * 5; 
        let size = Math.random() * 40 + 30; 

        cake.style.left = left + '%';
        cake.style.width = size + 'px';
        cake.style.animation = `cakeFall ${duration}s linear infinite`;
        cake.style.animationDelay = `${delay}s`;

        container.appendChild(cake);
    }
}



// --- LOGIKA REMINDER (BUBBLE CHAT) ---

function showReminder() {
    const bubble = document.getElementById('reminderBubble');
    if(bubble) {
        bubble.style.display = 'block';
    }
}

function hideReminder() {
    const bubble = document.getElementById('reminderBubble');
    if(bubble) {
        bubble.style.display = 'none';
    }
}

function startReminderTimer() {
    reminderTimeout = setTimeout(() => {
        showReminder();
    }, 10000); 
}

// --- EVENT LISTENER UTAMA (PERBAIKAN DI SINI) ---
document.addEventListener('click', function(event) {
    const page1 = document.getElementById('page1');
    const envelopeContainer = document.querySelector('.envelope-container');
    const music1 = document.getElementById('musicPage1');
    
    // Cek apakah user mengklik tombol amplop/buka
    const isClickingEnvelope = envelopeContainer.contains(event.target);

    // LOGIKA MUSIK 1 (Backsound Awal):
    // Hanya nyalakan musik 1 jika:
    // 1. Musik sedang mati (paused)
    // 2. Halaman 1 masih tampil
    // 3. DAN YANG DIKLIK BUKAN TOMBOL BUKA (Penting! Agar tidak bentrok)
    if (music1.paused && page1.style.display !== 'none' && !isClickingEnvelope) {
        music1.play().catch(e => console.log("Menunggu interaksi user agar musik bunyi"));
    }

    // LOGIKA REMINDER BUBBLE:
    // Hanya jalankan logika ini jika Page 1 masih terlihat
    if (page1.style.display !== 'none') {
        // Jika klik dilakukan DI LUAR amplop, munculkan reminder
        if (!isClickingEnvelope) {
            showReminder();
        }
    }
});

// --- FUNGSI UTAMA (MEMBUKA SURAT) ---

function openLetter() {
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');
    
    // Ambil elemen audio
    const music1 = document.getElementById('musicPage1');
    const music2 = document.getElementById('musicPage2');

    // 1. Matikan Timer dan Sembunyikan Bubble
    clearTimeout(reminderTimeout);
    hideReminder();

    // 2. --- TRANSISI MUSIK ---
    // PAUSE musik halaman 1 secara paksa
    music1.pause();
    music1.currentTime = 0; // Reset ke awal

    // PLAY musik halaman 2
    music2.volume = 0.6; 
    music2.play().catch(error => {
        console.log("Gagal memutar musik 2 secara otomatis");
    });
    // -------------------------

    // 3. Animasi Transisi Amplop
    page1.classList.add('fade-out');

    // 4. Mulai Animasi Kue Jatuh
    createFallingCakes();

    // 5. Tampilkan Halaman 2
    setTimeout(() => {
        page1.style.display = 'none';
        page2.style.display = 'flex';
        
        setTimeout(() => {
            page2.style.opacity = '1';
        }, 50);
        
    }, 800);
}

// Inisialisasi saat halaman dimuat
window.onload = function() {
    createStars();        
    startReminderTimer(); 
    
    // Coba nyalakan musik 1 (bs.mp3) saat loading
    const music1 = document.getElementById('musicPage1');
    music1.volume = 0.5;
    music1.play().catch(error => {
        console.log("Autoplay diblokir browser, menunggu klik user.");
    });
};