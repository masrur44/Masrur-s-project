// DOM Elements
const navBtns = document.querySelectorAll('.nav-btn[data-target]');
const sections = document.querySelectorAll('.view-section');

// Navigation Logic
navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');

        // Update Active Button
        navBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update View
        sections.forEach(section => {
            section.classList.remove('active');
            if (section.id === targetId) {
                section.classList.add('active');
                // Animation reset
                section.style.animation = 'none';
                section.offsetHeight; /* trigger reflow */
                section.style.animation = 'fadeIn 0.4s ease-out';
            }
        });
    });
});

// Load Theme from LocalStorage (Sync with Admin)
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

// Buy Button Logic (Mock)
// Buy Button Logic (Mock)
document.querySelectorAll('.tariff-card .btn-primary').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const tariffName = e.target.parentElement.querySelector('h3').textContent;
        const tariffPrice = e.target.parentElement.querySelector('.tariff-price').textContent;

        if (confirm(`"${tariffName}" tarifini sotib olishga so'rov yuborasizmi?`)) {
            const request = {
                id: Date.now(),
                client: "Azizbek Tursunov", // Mock User
                tariff: tariffName,
                price: tariffPrice,
                date: new Date().toLocaleDateString(),
                status: 'pending'
            };

            let requests = JSON.parse(localStorage.getItem('tariffRequests')) || [];
            requests.push(request);
            localStorage.setItem('tariffRequests', JSON.stringify(requests));

            alert("So'rov yuborildi! Admin tasdiqlashini kuting.");
        }
    });
});

// --- COACHES LOGIC ---
const coaches = [
    { id: 1, name: "Javlonbek Olimov", role: "Bosh Murabbiy", exp: "8 yil", img: "https://loremflickr.com/400/600/fitness,man,gym/all?lock=1" },
    { id: 2, name: "Sitora Rahimova", role: "Yoga & Pilates", exp: "5 yil", img: "https://loremflickr.com/400/600/fitness,girl,beautiful,yoga/all?lock=12" },
    { id: 3, name: "Davron Kadirov", role: "Crossfit & Kuch", exp: "6 yil", img: "https://loremflickr.com/400/600/muscles,man,workout/all?lock=3" },
    { id: 4, name: "Elena Kim", role: "Zumba & Raqs", exp: "4 yil", img: "https://loremflickr.com/400/600/fitness,woman,model/all?lock=4" }
];

function renderClientCoaches() {
    const grid = document.getElementById('client-coaches-grid');
    if (!grid) return;

    grid.innerHTML = '';
    coaches.forEach(coach => {
        const card = document.createElement('div');
        card.className = 'coach-card';
        card.innerHTML = `
            <img src="${coach.img}" alt="${coach.name}" class="coach-avatar">
            <div class="coach-name">${coach.name}</div>
            <div class="coach-specialty">${coach.role}</div>
            <div class="coach-exp">Tajriba: ${coach.exp}</div>
            <button class="btn btn-primary" onclick="alert('Murabbiy bilan bog\\'lanish so\\'rovi yuborildi!')" style="width: 100%; margin-top: 0.5rem;">Bog'lanish</button>
        `;
        grid.appendChild(card);
    });
}

// Initialize
renderClientCoaches();
