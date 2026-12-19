import './app.jsx';
const STATIC_CASES = [
    {
        id: "static_case_1",
        title: 'عائلة سيدة مسنة تحتاج مساعدة',
        desc: 'امرأة عمرها 75 سنة تعيش بمفردها وتحتاج للطعام والعلاج والدواء بشكل شهري منتظم.',
        amount: 6000, collected: 2500, status: 'active',
        emoji: '👵', category: 'food', location: 'القاهرة',
        createdAt: "2026-06-01T10:00:00.000Z"
    },
    {
        id: "static_case_2",
        title: 'تجهيز حقائب مدرسية للأيتام',
        desc: 'نستهدف توفير حقائب وأدوات ومستلزمات مدرسية كاملة لـ 50 طفلاً يتيماً قبل بداية العام الدراسي الجديد.',
        amount: 15000, collected: 4500, status: 'active',
        emoji: '🎒', category: 'education', location: 'الإسكندرية',
        createdAt: "2026-06-02T11:00:00.000Z"
    },
    {
        id: "static_case_3",
        title: 'ترميم سقف منزل متهالك',
        desc: 'أسرة تتكون من 6 أفراد تعيش في منزل ذو سقف خشبي متهالك يحتاج للترميم العاجل والبناء لحمايتهم من مياه الأمطار.',
        amount: 30000, collected: 12000, status: 'active',
        emoji: '🏠', category: 'housing', location: 'أسيوط',
        createdAt: "2026-06-03T12:00:00.000Z"
    },
    {
        id: "static_case_4",
        title: 'عملية جراحية دقيقة لزراعة قوقعة',
        desc: 'طفل يبلغ من العمر 4 سنوات يعاني من فقدان سمع تام ويحتاج إلى عملية زراعة قوقعة بشكل عاجل لاستعادة حاسة السمع.',
        amount: 80000, collected: 35000, status: 'active',
        emoji: '🩺', category: 'health', location: 'المنصورة',
        createdAt: "2026-06-04T13:00:00.000Z"
    },
    {
        id: "static_case_5",
        title: 'توفير كراسي متحركة لذوي الهمم',
        desc: 'حملة لتوزيع كراسي متحركة كهربائية وعادية لمساعدة مجموعة من الطلاب ذوي الهمم على الانتقال لجامعاتهم ومدارسهم.',
        amount: 20000, collected: 20000, status: 'completed',
        emoji: '🦽', category: 'health', location: 'طنطا',
        createdAt: "2026-06-05T14:00:00.000Z"
    }
];

const JSONBIN_KEY = '$2a$10$placeholder_will_be_replaced';
let cases = [];
let donations = [];
let users = [];
let BIN_ID = localStorage.getItem('ds_bin_id') || null;
let currentUser = JSON.parse(localStorage.getItem('ds_current_user') || 'null');
let selectedCaseId = null;
let currentLang = localStorage.getItem('lang') || 'ar';
let syncInterval = null;

const API = 'https://api.jsonbin.io/v3';

async function createBin(data) {
    const res = await fetch(`${API}/b`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Bin-Name': 'donation-station', 'X-Bin-Private': 'false' },
        body: JSON.stringify(data)
    });
    const json = await res.json();
    return json.metadata?.id || null;
}

async function readBin() {
    if (!BIN_ID) return null;
    const res = await fetch(`${API}/${BIN_ID}/latest`, {
        headers: { 'X-Master-Key': JSONBIN_KEY }
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.record;
}

async function updateBin(data) {
    if (!BIN_ID) return;
    await fetch(`${API}/b/${BIN_ID}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
}

function getLocalData() {
    return {
        cases: JSON.parse(localStorage.getItem('ds_cases') || '[]'),
        donations: JSON.parse(localStorage.getItem('ds_donations') || '[]'),
        users: JSON.parse(localStorage.getItem('ds_users') || '[]')
    };
}

function saveLocal() {
    localStorage.setItem('ds_cases', JSON.stringify(cases));
    localStorage.setItem('ds_donations', JSON.stringify(donations));
    localStorage.setItem('ds_users', JSON.stringify(users));
}

async function syncToCloud() {
    saveLocal();
    try { await updateBin({ cases, donations, users }); } catch (e) { }
}

async function loadData() {
    showLoading(true);

    try {
        cases = window.initialCases || [];

        cases = cases.map(c => ({
            ...c,
            desc: c.description
        }));

        renderAll();
        console.log('Cases:', cases);
        console.log('Cases count:', cases.length);

    } catch (error) {
        console.error('Error loading cases:', error);
    }

    showLoading(false);
}

function startAutoSync() {
    if (syncInterval) clearInterval(syncInterval);
    syncInterval = setInterval(async () => {
        try {
            const data = await readBin();
            if (data) {
                let incomingCases = data.cases || [];
                donations = data.donations || [];
                users = data.users || [];

                STATIC_CASES.forEach(sc => {
                    if (!incomingCases.some(c => c.id === sc.id)) {
                        incomingCases.push(sc);
                    }
                });
                cases = incomingCases;

                saveLocal();
                renderAll();
            }
        } catch (e) { }
    }, 5000);
}

function showLoading(show, text) {
    const overlay = document.getElementById('loadingOverlay');
    if (text) document.getElementById('loadingText').textContent = text;
    overlay.classList.toggle('hidden', !show);
}

// ============================================================
//  RENDERING
// ============================================================
const translations = {
    ar: { food: 'غذاء', education: 'تعليم', health: 'صحة', housing: 'سكن', other: 'أخرى', active: 'نشطة', completed: 'مكتملة' },
    en: { food: 'Food', education: 'Education', health: 'Health', housing: 'Housing', other: 'Other', active: 'Active', completed: 'Completed' }
};

function renderAll() {
    renderCases();

    if (currentUser) {
        updateStats();

        if (document.getElementById('reports').classList.contains('active')) {
            updateReports();
        }
    }
}


function renderCases() {
    const list = document.getElementById('casesList');
    const empty = document.getElementById('emptyCases');

    // Make sure React elements are available
    if (!list || !empty) return;

    if (!cases.length) {
        list.innerHTML = '';
        empty.classList.remove('hidden');
        return;
    }

    empty.classList.add('hidden');

    const t = translations[currentLang];

    list.innerHTML = cases.map(c => {
        const progress = Math.min(
            (c.collected / c.amount) * 100,
            100
        );

        const cat = t[c.category] || c.category;
        const status = c.status === 'active'
            ? t.active
            : t.completed;

        return `
            <div class="case-card">

                <div class="case-header">
                    <div class="case-icon">${c.emoji}</div>

                    <div>
                        <div class="case-title">${c.title}</div>
                        <span class="badge badge-primary">${cat}</span>
                    </div>
                </div>

                <div class="case-body">

                    <p class="case-desc">${c.desc}</p>

                    <div class="case-meta">
                        <span>📍 ${c.location}</span>

                        <span class="badge ${
                            c.status === 'active'
                                ? 'badge-primary'
                                : 'badge-success'
                        }">
                            ${status}
                        </span>
                    </div>

                    <div class="progress-bar">
                        <div
                            class="progress-fill"
                            style="--progress-value:${progress}%;width:${progress}%"
                        ></div>
                    </div>

                    <div class="progress-text">
                        <span>
                            ${c.collected.toLocaleString()} /
                            ${c.amount.toLocaleString()}
                            ${currentLang === 'ar' ? 'ج.م' : 'EGP'}
                        </span>

                        <span>${Math.round(progress)}%</span>
                    </div>

                    <div class="case-actions">

                        ${
                            c.status === 'active'
                                ? `<button class="btn btn-success"
                                    onclick="openDonateModal('${c.id}')">
                                    ${currentLang === 'ar' ? '❤️ تبرع الآن' : '❤️ Donate'}
                                </button>`
                                : ''
                        }

                        ${
                            c.status === 'active'
                                ? `<button class="btn btn-info"
                                    onclick="completeCase('${c.id}')">
                                    ${currentLang === 'ar' ? '✓ أكمل' : '✓ Complete'}
                                </button>`
                                : ''
                        }

                        <button class="btn btn-danger"
                            onclick="deleteCase('${c.id}')">
                            ${currentLang === 'ar' ? '🗑️ حذف' : '🗑️ Delete'}
                        </button>

                    </div>
                </div>
            </div>
        `;
    }).join('');
}
async function updateStats() {
    const donorsElement = document.getElementById('totalDonors');
    const amountElement = document.getElementById('totalAmount');
    const activeElement = document.getElementById('activeCases');
    const completedElement = document.getElementById('completedCases');

    try {
        const response = await fetch('/stats', {
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Failed to load statistics');
        }

        const stats = await response.json();
        renderLatestDonations(stats.latestDonations || []);

        if (donorsElement) {
            donorsElement.textContent = stats.totalDonors;
        }

        if (amountElement) {
            amountElement.textContent =
                Number(stats.totalAmount).toLocaleString();
        }

        if (activeElement) {
            activeElement.textContent = stats.activeCases;
        }

        if (completedElement) {
            completedElement.textContent = stats.completedCases;
        }

    } catch (error) {
        console.error('Statistics Error:', error);
    }

}

function renderLatestDonations(latestDonations = []) {
    const container = document.getElementById('latestDonations');

    if (!container) return;

    if (latestDonations.length === 0) {
        container.innerHTML = `
            <p class="text-center">لا توجد تبرعات حتى الآن</p>
        `;
        return;
    }

    container.innerHTML = latestDonations.map(d => {
        const date = new Date(d.date).toLocaleDateString(
            currentLang === 'ar' ? 'ar-EG' : 'en-US'
        );

        return `
            <div class="donation-item">
                <div class="donation-info">
                    <div>
                        <p>${d.caseTitle || '—'}</p>
                        <p>${d.donor} • ${date}</p>
                    </div>
                    <p>${Number(d.amount).toLocaleString()} جنيه</p>
                </div>
            </div>
        `;
    }).join('');
}

// ============================================================
//  CASE MANAGEMENT
// ============================================================
function openAddCaseModal() { document.getElementById('addCaseModal').classList.add('active'); } window.openAddCaseModal = openAddCaseModal;
function closeAddCaseModal() {
    document.getElementById('addCaseModal').classList.remove('active');
    document.getElementById('addCaseForm').reset();
}

async function handleAddCase(e) {
    e.preventDefault();

    const caseData = {
        title: document.getElementById('caseTitle').value.trim(),
        description: document.getElementById('caseDesc').value.trim(),
        amount: document.getElementById('caseAmount').value,
        category: document.getElementById('caseCategory').value,
        location: document.getElementById('caseLocation').value.trim(),
        emoji: document.getElementById('caseEmoji').value.trim() || '❤️'
    };

    const csrfToken = document.querySelector(
        'meta[name="csrf-token"]'
    ).content;

    showLoading(true);

    try {
        const response = await fetch('/cases', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-TOKEN': csrfToken
            },
            body: JSON.stringify(caseData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message ||
                Object.values(result.errors || {}).flat()[0] ||
                'حدث خطأ أثناء إضافة الحالة'
            );
        }

        alert('تمت إضافة الحالة بنجاح ❤️');
        closeAddCaseModal();
        window.location.reload();

    } catch (error) {
        alert(error.message);
        console.error('Add Case Error:', error);
    } finally {
        showLoading(false);
    }
}

window.handleAddCase = handleAddCase;

async function handleDonate(e) {
    e.preventDefault();

    if (!selectedCaseId) {
        alert('من فضلك اختاري حالة للتبرع.');
        return;
    }

    showLoading(true);

    const donationData = {
        case_id: selectedCaseId,
        donor: document.getElementById('donorName').value,
        email: document.getElementById('donorEmail').value,
        phone: document.getElementById('donorPhone').value,
        amount: document.getElementById('donationAmount').value,
        method: document.getElementById('paymentMethod').value,
        message: document.getElementById('donationMessage').value
    };

    try {
        const response = await fetch('/donate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-TOKEN': document.querySelector(
                    'meta[name="csrf-token"]'
                ).content
            },
            body: JSON.stringify(donationData)
        });

        const result = await response.json();

        if (!response.ok) {
            const errorMessage = result.message ||
                Object.values(result.errors || {}).flat()[0] ||
                'حدث خطأ أثناء تسجيل التبرع.';

            throw new Error(errorMessage);
        }

        alert('تم تسجيل التبرع بنجاح ❤️');

        closeDonateModal();

        window.location.reload();

    } catch (error) {
        alert(error.message);
        console.error('Donation Error:', error);

    } finally {
        showLoading(false);
    }
}
window.handleDonate = handleDonate;

async function deleteCase(id) {
    const isAr = currentLang === 'ar';

    if (!confirm(isAr ? 'هل أنت متأكد من حذف الحالة؟' : 'Are you sure?')) {
        return;
    }

    showLoading(true);

    try {
        const response = await fetch(`/cases/${id}`, {
            method: 'DELETE',
            headers: {
                'Accept': 'application/json',
                'X-CSRF-TOKEN': document.querySelector(
                    'meta[name="csrf-token"]'
                ).content
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'حدث خطأ أثناء الحذف');
        }

        alert(isAr ? 'تم حذف الحالة بنجاح 💚' : 'Case deleted successfully');
        window.location.reload();

    } catch (error) {
        alert(error.message);
        console.error('Delete Case Error:', error);
    } finally {
        showLoading(false);
    }
}

window.deleteCase = deleteCase;


async function completeCase(id) {
    if (!confirm('هل أنت متأكد من إكمال الحالة؟')) {
        return;
    }

    showLoading(true);

    try {
        const response = await fetch(`/cases/${id}/complete`, {
            method: 'PATCH',
            headers: {
                'Accept': 'application/json',
                'X-CSRF-TOKEN': document.querySelector(
                    'meta[name="csrf-token"]'
                ).content
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'حدث خطأ أثناء إكمال الحالة');
        }

        alert('تم إكمال الحالة بنجاح ❤️');
        window.location.reload();

    } catch (error) {
        alert(error.message);
        console.error('Complete Case Error:', error);
    } finally {
        showLoading(false);
    }
}

window.completeCase = completeCase;

// ============================================================
//  DONATION MANAGEMENT
// ============================================================
function openDonateModal(caseId) {
    selectedCaseId = caseId;
    const c = cases.find(x => x.id === caseId);
    document.getElementById('donateTitle').textContent = currentLang === 'ar' ? `تبرع ل ${c.title}` : `Donate to: ${c.title}`;
    document.getElementById('donationAmount').max = c.amount - c.collected;
    document.getElementById('donateModal').classList.add('active');
}
window.openDonateModal = openDonateModal;
function closeDonateModal() { document.getElementById('donateModal').classList.remove('active'); document.getElementById('donateForm').reset(); selectedCaseId = null; }


// ============================================================
//  AUTH
// ============================================================
function updateAuthUI() {
    const guest = document.getElementById('guestButtons');
    const menu = document.getElementById('userMenuArea');
    const nameDisplay = document.getElementById('userNameDisplay');
    const avatar = document.getElementById('userAvatar');

    if (!guest || !menu) return;

    if (currentUser) {
        guest.style.display = 'none';
        menu.style.display = 'flex';

        const name = currentUser.firstName + ' ' + currentUser.lastName;

        if (nameDisplay) nameDisplay.textContent = name;

        if (avatar) {
            avatar.textContent =
                (currentUser.firstName[0] + currentUser.lastName[0]).toUpperCase();
        }
    } else {
        guest.style.display = 'flex';
        menu.style.display = 'none';
    }
}

function showAuthAlert(id, msg, type) {
    const el = document.getElementById(id);
    el.textContent = msg; el.className = 'auth-alert ' + type;
}

function togglePwd(id, btn) {
    const inp = document.getElementById(id);
    inp.type = inp.type === 'password' ? 'text' : 'password';
    btn.textContent = inp.type === 'password' ? '👁️' : '🔒';
}


async function handleLogin() {
    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPassword').value;
    const isAr = currentLang === 'ar';

    if (!email || !pass) {
        showAuthAlert(
            'loginAlert',
            isAr ? 'يرجى ملء جميع الحقول' : 'Please fill all fields',
            'error'
        );
        return;
    }

    const csrfToken = document.querySelector(
        'meta[name="csrf-token"]'
    ).content;

    showLoading(true, isAr ? 'جاري تسجيل الدخول...' : 'Logging in...');

    try {
        const response = await fetch('/login', {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-TOKEN': csrfToken
            },
            body: JSON.stringify({
                email: email,
                password: pass
            })
        });

        const data = await response.json();

        if (!response.ok) {
            showAuthAlert(
                'loginAlert',
                data.message || (
                    isAr
                        ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة'
                        : 'Incorrect email or password'
                ),
                'error'
            );
            return;
        }

        currentUser = {
            id: data.user.id,
            firstName: data.user.first_name,
            lastName: data.user.last_name,
            email: data.user.email,
            phone: data.user.phone
        };

        updateAuthUI();

        showAuthAlert(
            'loginAlert',
            isAr ? '✅ تم تسجيل الدخول!' : '✅ Logged in!',
            'success'
        );

        await updateStats();

        setTimeout(() => switchPage('home'), 800);

    } catch (error) {
        console.error('Login Error:', error);

        showAuthAlert(
            'loginAlert',
            isAr ? 'تعذر الاتصال بالسيرفر' : 'Server connection failed',
            'error'
        );

    } finally {
        showLoading(false);
    }
}

window.handleLogin = handleLogin;




async function handleRegister() {
    const firstName = document.getElementById('regFirstName').value.trim();
    const lastName = document.getElementById('regLastName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const pass = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirmPassword').value;
    const agreed = document.getElementById('agreeTerms').checked;
    const isAr = currentLang === 'ar';

    if (!firstName || !lastName || !email || !pass || !confirm) {
        showAuthAlert('registerAlert', isAr ? 'يرجى ملء جميع الحقول' : 'Fill all fields', 'error');
        return;
    }

    if (pass.length < 6) {
        showAuthAlert('registerAlert', isAr ? 'كلمة المرور 6 أحرف على الأقل' : 'Password min 6 chars', 'error');
        return;
    }

    if (pass !== confirm) {
        showAuthAlert('registerAlert', isAr ? 'كلمتا المرور غير متطابقتين' : 'Passwords do not match', 'error');
        return;
    }

    if (!agreed) {
        showAuthAlert('registerAlert', isAr ? 'يجب الموافقة على الشروط' : 'Accept terms first', 'error');
        return;
    }

    const csrfToken = document.querySelector('meta[name="csrf-token"]').content;

    showLoading(true, isAr ? 'جاري إنشاء الحساب...' : 'Creating account...');

    try {
        const response = await fetch('/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-TOKEN': csrfToken
            },
            body: JSON.stringify({
                first_name: firstName,
                last_name: lastName,
                email: email,
                phone: phone,
                password: pass
            })
        });

        const data = await response.json();

        if (!response.ok) {
            const message = response.status === 422
                ? (isAr ? 'البريد الإلكتروني مستخدم أو البيانات غير صحيحة' : 'Email already used or invalid data')
                : (data.message || (isAr ? 'حدث خطأ أثناء التسجيل' : 'Registration failed'));

            showAuthAlert('registerAlert', message, 'error');
            return;
        }

        showAuthAlert('registerAlert', isAr ? '✅ تم إنشاء الحساب بنجاح!' : '✅ Account created successfully!', 'success');

        setTimeout(() => switchPage('login'), 1000);

    } catch (error) {
        showAuthAlert('registerAlert', isAr ? 'تعذر الاتصال بالسيرفر' : 'Server connection failed', 'error');
    } finally {
        showLoading(false);
    }
}



async function handleLogout() {
    const isAr = currentLang === 'ar';
    const csrfToken = document.querySelector('meta[name="csrf-token"]').content;

    try {
        const response = await fetch('/logout', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'X-CSRF-TOKEN': csrfToken
            }
        });

        if (!response.ok) {
            throw new Error('Logout failed');
        }

        currentUser = null;

        localStorage.removeItem('ds_current_user');

        updateAuthUI();

        showAuthAlert(
            'loginAlert',
            isAr ? 'تم تسجيل الخروج بنجاح' : 'Logged out successfully',
            'success'
        );

        switchPage('home');

    } catch (error) {
        alert(isAr ? 'حدث خطأ أثناء تسجيل الخروج' : 'Logout failed');
    }
}

window.handleLogout = handleLogout;


// ============================================================
//  NAVIGATION & LANGUAGE
// ============================================================
function switchPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(page).classList.add('active');
    document.querySelectorAll('.nav-btn[data-page]').forEach(b => b.classList.remove('active'));
    const match = document.querySelector(`.nav-btn[data-page="${page}"]`);
    if (match) match.classList.add('active');
    if (page === 'reports') updateReports();
    ['loginAlert', 'registerAlert'].forEach(id => { const el = document.getElementById(id); if (el) { el.className = 'auth-alert'; el.textContent = ''; } });
} window.switchPage = switchPage;

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.textContent = lang === 'ar' ? '🌐 EN' : '🌐 AR';
    }
    document.querySelectorAll('[data-ar][data-en]').forEach(el => {
        const val = lang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
        if (['INPUT', 'TEXTAREA'].includes(el.tagName)) el.placeholder = val;
        else el.textContent = val;
    });
    document.querySelectorAll('select option[data-ar]').forEach(o => {
        o.textContent = lang === 'ar' ? o.getAttribute('data-ar') : o.getAttribute('data-en');
    });
    renderAll();
}

// ============================================================
//  INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('click', e => {
        const btn = e.target.closest('.nav-btn[data-page]');
        if (btn) switchPage(btn.getAttribute('data-page'));
    });
    document.addEventListener('click', e => {
        if (e.target.closest('#langToggle')) {
            setLanguage(currentLang === 'ar' ? 'en' : 'ar');
        }
    });

    setLanguage(currentLang);
    updateAuthUI();
    loadData();
});
async function updateReports() {
    try {
        const response = await fetch('/reports', {
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Failed to load reports');
        }

        const data = await response.json();

        // إجمالي التبرعات
        document.getElementById('reportTotalAmount').textContent =
            Number(data.totalAmount).toLocaleString();

        // عدد التبرعات
        document.getElementById('reportDonationCount').textContent =
            data.donationCount;

        // تقرير الحالات
        const casesReport = document.getElementById('casesReport');

        if (casesReport) {
            casesReport.innerHTML = data.casesReport.map(c => `
                <div class="stat-card">
                    <h4>${c.title}</h4>
                    <p>المبلغ المطلوب: ${Number(c.amount).toLocaleString()} جنيه</p>
                    <p>المبلغ المُجمّع: ${Number(c.collected).toLocaleString()} جنيه</p>
                    <p>عدد التبرعات: ${c.donationsCount}</p>
                    <p>الحالة: ${c.status}</p>
                </div>
            `).join('');
        }

        // سجل التبرعات
        const donationsTable = document.getElementById('donationsTable');
        const emptyDonations = document.getElementById('emptyDonations');

        if (donationsTable) {
            if (data.donations && data.donations.length > 0) {

                donationsTable.innerHTML = data.donations.map(d => `
                    <tr>
                        <td>${d.donor || '—'}</td>
                        <td>${d.caseTitle || '—'}</td>
                        <td>${Number(d.amount).toLocaleString()} جنيه</td>
                        <td>${d.date ? new Date(d.date).toLocaleDateString('ar-EG') : '—'}</td>
                        <td>${d.status || '—'}</td>
                    </tr>
                `).join('');

                if (emptyDonations) {
                    emptyDonations.style.display = 'none';
                }

            } else {
                donationsTable.innerHTML = '';

                if (emptyDonations) {
                    emptyDonations.style.display = 'block';
                }
            }
        }

    } catch (error) {
        console.error('Reports Error:', error);
    }
}

window.updateReports = updateReports;
window.handleRegister = handleRegister;
window.handleLogin = handleLogin;
window.handleDonate = handleDonate;
window.openDonateModal = openDonateModal;
