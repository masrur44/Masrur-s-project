// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const views = document.querySelectorAll('.view-section');
const pageTitle = document.getElementById('page-title');
const themeToggle = document.getElementById('theme-toggle');

// Titles mapping
const titles = {
    'dashboard': "Umumiy Ko'rinish",
    'members': "A'zolar Ro'yxati",
    'tariffs': "Tariflar Rejasi",
    'bank': "Bank va Moliya",
    'settings': "Sozlamalar",
    'coaches': "Murabbiylar Jamoasi"
};

// Navigation Logic
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        const targetView = link.getAttribute('data-view');

        // Update Active Nav
        navLinks.forEach(nav => nav.classList.remove('active'));
        link.classList.add('active');

        // Update View
        views.forEach(view => {
            view.classList.remove('active');
            if (view.id === targetView) {
                view.classList.add('active');
            }
        });

        // Update Title
        pageTitle.textContent = titles[targetView];
    });
});

// Theme Logic
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});


// Mock Data - Tariffs
let tariffs = [
    { id: 1, name: "Standart Oylik", price: "350,000", period: "30 kun" },
    { id: 2, name: "Student (O'quvchi)", price: "250,000", period: "30 kun" },
    { id: 3, name: "VIP Yillik", price: "3,500,000", period: "365 kun" }
];

// Mock Data - Coaches
const coaches = [
    { id: 1, name: "Javlonbek Olimov", role: "Bosh Murabbiy", exp: "8 yil", img: "https://loremflickr.com/400/600/fitness,man,gym/all?lock=1" },
    { id: 2, name: "Sitora Rahimova", role: "Yoga & Pilates", exp: "5 yil", img: "https://loremflickr.com/400/600/fitness,girl,beautiful,yoga/all?lock=12" },
    { id: 3, name: "Davron Kadirov", role: "Crossfit & Kuch", exp: "6 yil", img: "https://loremflickr.com/400/600/muscles,man,workout/all?lock=3" },
    { id: 4, name: "Elena Kim", role: "Zumba & Raqs", exp: "4 yil", img: "https://loremflickr.com/400/600/fitness,woman,model/all?lock=4" }
];

// Mock Data - Members
let members = [
    { id: 1, name: "Azizbek Tursunov", phone: "+998 90 123 45 67", tariff: "Standart Oylik", status: "Active" },
    { id: 2, name: "Malika Karimova", phone: "+998 90 987 65 43", tariff: "VIP Yillik", status: "Active" },
    { id: 3, name: "Javohir Aliyev", phone: "+998 93 111 22 33", tariff: "Student", status: "Active" },
    { id: 4, name: "Sardor Rahimov", phone: "+998 91 222 33 44", tariff: "Standart Oylik", status: "Active" },
    { id: 5, name: "Dildora Usmonova", phone: "+998 90 333 44 55", tariff: "Student", status: "Active" },
    { id: 6, name: "Bekzod Abdullayev", phone: "+998 93 444 55 66", tariff: "VIP Yillik", status: "Active" },
    { id: 7, name: "Nigora Saidova", phone: "+998 99 555 66 77", tariff: "Standart Oylik", status: "Active" },
    { id: 8, name: "Temur Xolmurodov", phone: "+998 97 666 77 88", tariff: "Student", status: "Active" },
    { id: 9, name: "Oydin Yusupova", phone: "+998 90 777 88 99", tariff: "Standart Oylik", status: "Active" },
    { id: 10, name: "Sherzod Norov", phone: "+998 91 888 99 00", tariff: "VIP Yillik", status: "Active" },
    { id: 11, name: "Gulnoza Ahmedova", phone: "+998 93 121 21 21", tariff: "Standart Oylik", status: "Expired" },
    { id: 12, name: "Farhod Sobirov", phone: "+998 99 343 43 43", tariff: "Student", status: "Active" },
    { id: 13, name: "Dilshod Karimov", phone: "+998 97 565 65 65", tariff: "Standart Oylik", status: "Active" },
    { id: 14, name: "Sevara Alimova", phone: "+998 90 787 87 87", tariff: "VIP Yillik", status: "Active" },
    { id: 15, name: "Bobur Tursunov", phone: "+998 91 909 09 09", tariff: "Student", status: "Expired" },
    { id: 16, name: "Shahnoza Olimova", phone: "+998 93 112 23 34", tariff: "Standart Oylik", status: "Active" },
    { id: 17, name: "Jamshid Qodirov", phone: "+998 99 223 34 45", tariff: "Standart Oylik", status: "Active" },
    { id: 18, name: "Lola Ergasheva", phone: "+998 97 334 45 56", tariff: "VIP Yillik", status: "Active" },
    { id: 19, name: "Sanjar Mirzayev", phone: "+998 90 445 56 67", tariff: "Student", status: "Active" },
    { id: 20, name: "Madina Umarova", phone: "+998 91 556 67 78", tariff: "Standart Oylik", status: "Active" },
    { id: 21, name: "Rustam Soliyev", phone: "+998 93 667 78 89", tariff: "Standart Oylik", status: "Expired" },
    { id: 22, name: "Zuhra Akramova", phone: "+998 99 778 89 90", tariff: "Student", status: "Active" },
    { id: 23, name: "Hasan Boltayev", phone: "+998 97 889 90 01", tariff: "VIP Yillik", status: "Active" },
    { id: 24, name: "Fotima Rahmatova", phone: "+998 90 990 01 12", tariff: "Standart Oylik", status: "Active" },
    { id: 25, name: "Abror Ismoilov", phone: "+998 91 101 12 23", tariff: "Student", status: "Active" },
    { id: 26, name: "Kamola Azizova", phone: "+998 93 212 23 34", tariff: "Standart Oylik", status: "Active" },
    { id: 27, name: "Mansur To'rayev", phone: "+998 99 323 34 45", tariff: "VIP Yillik", status: "Active" },
    { id: 28, name: "Barno Jalilova", phone: "+998 97 434 45 56", tariff: "Standart Oylik", status: "Active" },
    { id: 29, name: "Odil Xudoyberdiyev", phone: "+998 90 545 56 67", tariff: "Student", status: "Active" },
    { id: 30, name: "Saida Yo'ldosheva", phone: "+998 91 656 67 78", tariff: "Standart Oylik", status: "Active" }
];

// DOM Elements for Features
const membersList = document.getElementById('members-list');
const memberSearchInput = document.getElementById('member-search');
const tariffsList = document.getElementById('tariffs-list');
const dashboardStatMembers = document.querySelector('#dashboard .stat-card:nth-child(1) .stat-value');
const dashboardStatRevenue = document.querySelector('#dashboard .stat-card:nth-child(3) .stat-value');

// --- MEMBERS FUNCTIONS ---
function renderMembers(filter = "") {
    membersList.innerHTML = '';
    const filteredMembers = members.filter(m => m.name.toLowerCase().includes(filter.toLowerCase()));

    filteredMembers.forEach(member => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${member.name}</td>
            <td>${member.phone}</td>
            <td>${member.tariff}</td>
            <td><span style="color: var(--success-color);">${member.status}</span></td>
            <td>
                <button onclick="deleteMember(${member.id})" class="btn btn-outline" style="padding: 0.25rem 0.5rem; color: var(--danger-color); border-color: var(--danger-color);"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;
        membersList.appendChild(row);
    });
}

function addMemberMock() {
    const name = prompt("F.I.SH:");
    if (!name) return;
    const phone = prompt("Telefon raqami:");
    const tariff = prompt("Tarifi (nomi):");

    const newId = members.length > 0 ? Math.max(...members.map(m => m.id)) + 1 : 1;
    members.push({ id: newId, name, phone, tariff, status: "Active" });
    renderMembers();
    updateDashboard(); // Update stats
}

function deleteMember(id) {
    if (confirm("Ushbu a'zoni o'chirmoqchimisiz?")) {
        members = members.filter(m => m.id !== id);
        renderMembers();
        updateDashboard();
    }
}

// Search Listener
if (memberSearchInput) {
    memberSearchInput.addEventListener('input', (e) => {
        renderMembers(e.target.value);
    });
}

// --- TARIFFS FUNCTIONS ---

function renderTariffs() {
    tariffsList.innerHTML = '';
    tariffs.forEach(tariff => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${tariff.name}</td>
            <td>${tariff.price} UZS</td>
            <td>${tariff.period}</td>
            <td>
                <button onclick="editTariff(${tariff.id})" class="btn btn-outline" style="padding: 0.25rem 0.5rem;"><i class="fa-solid fa-pen"></i></button>
                <button onclick="deleteTariff(${tariff.id})" class="btn btn-outline" style="padding: 0.25rem 0.5rem; color: var(--danger-color); border-color: var(--danger-color);"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;
        tariffsList.appendChild(row);
    });
}

function deleteTariff(id) {
    if (confirm('Rostdan ham ushbu tarifni o\'chirmoqchimisiz?')) {
        tariffs = tariffs.filter(t => t.id !== id);
        renderTariffs();
    }
}

function addTariffMock() {
    const name = prompt("Tarif nomi:");
    if (!name) return;
    const price = prompt("Narxi (UZS):");
    const period = prompt("Muddat (kun):");

    const newId = tariffs.length > 0 ? Math.max(...tariffs.map(t => t.id)) + 1 : 1;
    tariffs.push({ id: newId, name, price, period });
    renderTariffs();
}

// Bind "Yangi Tarif" button
document.querySelector('#tariffs .btn-primary').addEventListener('click', addTariffMock);

// --- DASHBOARD FUNCTIONS ---
function updateDashboard() {
    // Just a conceptual function to show how we might update stats
    dashboardStatMembers.textContent = members.length.toLocaleString();
    dashboardStatRevenue.textContent = balance.toLocaleString() + " UZS";
}

// --- BANK FUNCTIONS ---
let balance = 128450000;
const balanceEl = document.getElementById('bank-balance');

function topUpBalance() {
    const amountStr = prompt("Summani kiriting (so'm):");
    if (!amountStr) return;

    const amount = parseFloat(amountStr);
    if (isNaN(amount) || amount <= 0) {
        alert("Noto'g'ri summa kiritildi!");
        return;
    }

    balance += amount;
    balanceEl.textContent = balance.toLocaleString() + " UZS";
    alert(`Hisobingiz muvaffaqiyatli to'ldirildi! Yangi balans: ${balance.toLocaleString()} UZS`);
}

window.topUpBalance = topUpBalance;

function withdrawMoney() {
    const amountStr = prompt("Chiqim summasini kiriting (so'm):");
    if (!amountStr) return;

    const amount = parseFloat(amountStr);
    if (isNaN(amount) || amount <= 0) {
        alert("Noto'g'ri summa kiritildi!");
        return;
    }

    if (amount > balance) {
        alert("Hisobda yetarli mablag' mavjud emas!");
        return;
    }

    balance -= amount;
    balanceEl.textContent = balance.toLocaleString() + " UZS";
    alert(`Chiqim amalga oshirildi! Qoldiq: ${balance.toLocaleString()} UZS`);
    updateDashboard(); // Update revenue stat
}

window.withdrawMoney = withdrawMoney;

// --- COACHES FUNCTIONS ---
function renderCoaches() {
    const grid = document.getElementById('coaches-grid');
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
            <div style="display: flex; gap: 10px; justify-content: center;">
                <button class="btn btn-outline" style="padding: 0.5rem;"><i class="fa-solid fa-pen"></i></button>
                <button class="btn btn-outline" style="padding: 0.5rem; color: var(--danger-color); border-color: var(--danger-color);"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Initialize Views
renderTariffs();
renderMembers();
renderCoaches();
updateDashboard();

window.deleteTariff = deleteTariff;
window.deleteMember = deleteMember;
window.addMemberMock = addMemberMock;
window.editTariff = (id) => alert("Tahrirlash funksiyasi hozircha mavjud emas. (Demo)");

// --- HELPER FUNCTIONS ---
function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// --- SETTINGS LOGIC ---
const resetBtn = document.getElementById('reset-data');
if (resetBtn) {
    resetBtn.addEventListener('click', () => {
        if (confirm("Barcha ma'lumotlarni o'chirib yubormoqchimisiz?")) {
            localStorage.clear();
            location.reload();
        }
    });
}

// --- TARIFF REQUESTS LOGIC (NEW) ---
const requestsCard = document.getElementById('requests-card');
const requestsList = document.getElementById('requests-list');

function checkRequests() {
    const requests = JSON.parse(localStorage.getItem('tariffRequests')) || [];
    const pending = requests.filter(r => r.status === 'pending');

    if (pending.length > 0 && requestsCard) {
        requestsCard.style.display = 'block';
        requestsList.innerHTML = '';

        pending.forEach(req => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${req.client}</td>
                <td>${req.tariff}</td>
                <td>${req.price}</td>
                <td>
                    <button onclick="approveRequest(${req.id})" class="btn btn-primary" style="padding: 0.25rem 0.5rem; background-color: var(--success-color);"><i class="fa-solid fa-check"></i></button>
                    <button onclick="rejectRequest(${req.id})" class="btn btn-primary" style="padding: 0.25rem 0.5rem; background-color: var(--danger-color);"><i class="fa-solid fa-xmark"></i></button>
                </td>
            `;
            requestsList.appendChild(row);
        });
    } else if (requestsCard) {
        requestsCard.style.display = 'none';
    }
}

function approveRequest(id) {
    if (!confirm("So'rovni tasdiqlaysizmi?")) return;

    let requests = JSON.parse(localStorage.getItem('tariffRequests')) || [];
    const reqIndex = requests.findIndex(r => r.id === id);

    if (reqIndex !== -1) {
        const req = requests[reqIndex];

        // 1. Add money
        const priceClean = parseFloat(req.price.replace(/[^\d]/g, ''));
        balance += priceClean;
        balanceEl.textContent = balance.toLocaleString() + " UZS";

        // 2. Add Member (Mock)
        if (confirm("Mijozni a'zolar ro'yxatiga qo'shasizmi?")) {
            const newId = members.length > 0 ? Math.max(...members.map(m => m.id)) + 1 : 1;
            members.unshift({ id: newId, name: req.client, phone: "+998 -- --- -- --", tariff: req.tariff, status: "Active" });
            renderMembers();
            updateDashboard();
        }

        // 3. Remove request
        requests.splice(reqIndex, 1);
        localStorage.setItem('tariffRequests', JSON.stringify(requests));
        checkRequests();

        alert("Tasdiqlandi!");
    }
}

function rejectRequest(id) {
    if (!confirm("Rad etasizmi?")) return;

    let requests = JSON.parse(localStorage.getItem('tariffRequests')) || [];
    requests = requests.filter(r => r.id !== id);
    localStorage.setItem('tariffRequests', JSON.stringify(requests));
    checkRequests();
}

window.approveRequest = approveRequest;
window.rejectRequest = rejectRequest;

// Check every 2 seconds
setInterval(checkRequests, 2000);
checkRequests();


