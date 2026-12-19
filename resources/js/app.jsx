
import React from 'react';
import { createRoot } from 'react-dom/client';

// ==========================================
// 1. Header Component
// ==========================================

function Header() {
    return (
        <header>
            <div className="container">
                <div className="header-content">

                    <div className="logo">
                        <div className="logo-icon">💚</div>
                        <span>Donation Station</span>
                    </div>

                    <nav className="nav-tabs">
                        <button
                            className="nav-btn active"
                            data-page="home"
                            data-ar="الرئيسية"
                            data-en="Home"
                        >
                            الرئيسية
                        </button>

                        <button
                            className="nav-btn"
                            data-page="cases"
                            data-ar="الحالات"
                            data-en="Cases"
                        >
                            الحالات
                        </button>

                        <button
                            className="nav-btn"
                            data-page="reports"
                            data-ar="التقارير"
                            data-en="Reports"
                        >
                            التقارير
                        </button>
                    </nav>

                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        flexWrap: 'wrap'
                    }}>

                        <button className="lang-toggle" id="langToggle">
                            🌐 EN
                        </button>

                        <div
                            id="guestButtons"
                            style={{ display: 'flex', gap: '8px' }}
                        >
                            <button
                                className="nav-btn"
                                data-page="login"
                                data-ar="تسجيل الدخول"
                                data-en="Login"
                            >
                                تسجيل الدخول
                            </button>

                            <button
                                className="nav-btn"
                                data-page="register"
                                data-ar="إنشاء حساب"
                                data-en="Register"
                                style={{
                                    background: 'rgba(255,255,255,0.35)'
                                }}
                            >
                                إنشاء حساب
                            </button>
                        </div>

                        <div
                            id="userMenuArea"
                            className="user-menu"
                            style={{ display: 'none' }}
                        >
                            <div className="user-avatar" id="userAvatar">
                                U
                            </div>

                            <span
                                className="user-name-display"
                                id="userNameDisplay"
                            ></span>

                            <button
                                className="btn-logout"
                                onClick={() => window.handleLogout?.()}
                                data-ar="خروج"
                                data-en="Logout"
                            >
                                خروج
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </header>
    );
}

// ==========================================
// 2. Hero Component
// ==========================================

function Hero() {
    return (
        <div className="hero">

            <h1
                data-ar="منصة التبرعات الآمنة والموثوقة"
                data-en="Safe & Reliable Donation Platform"
            >
                منصة التبرعات الآمنة والموثوقة
            </h1>

            <p
                data-ar="ربط المتبرعين بالحالات المحتاجة برؤية شفافة وأمان"
                data-en="Connect donors with those in need with transparency and security"
            >
                ربط المتبرعين بالحالات المحتاجة برؤية شفافة وأمان
            </p>

            <button
                className="btn btn-primary"
                onClick={() => window.switchPage?.('cases')}
                data-ar="ابدأ التبرع"
                data-en="Start Donating"
            >
                ابدأ التبرع
            </button>

        </div>
    );
}

// ==========================================
// 3. Stats Component
// ==========================================

function Stats() {
    return (
        <div className="stats-grid">

            <div className="stat-card">
                <div className="stat-number" id="totalDonors">
                    0
                </div>

                <div
                    className="stat-label"
                    data-ar="إجمالي المتبرعين"
                    data-en="Total Donors"
                >
                    إجمالي المتبرعين
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-number" id="totalAmount">
                    0
                </div>

                <div
                    className="stat-label"
                    data-ar="إجمالي التبرعات"
                    data-en="Total Donations"
                >
                    إجمالي التبرعات
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-number" id="activeCases">
                    0
                </div>

                <div
                    className="stat-label"
                    data-ar="الحالات النشطة"
                    data-en="Active Cases"
                >
                    الحالات النشطة
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-number" id="completedCases">
                    0
                </div>

                <div
                    className="stat-label"
                    data-ar="الحالات المكتملة"
                    data-en="Completed Cases"
                >
                    الحالات المكتملة
                </div>
            </div>

        </div>
    );
}

// ==========================================
// 4. Latest Donations Component
// ==========================================

function LatestDonations() {
    return (
        <div className="form-section">

            <h3
                data-ar="آخر التبرعات"
                data-en="Latest Donations"
            >
                آخر التبرعات
            </h3>

            <div id="latestDonations"></div>

        </div>
    );
}
// ==========================================
// 5. Cases Component
// ==========================================

function Cases() {
    return (
        <div className="page" id="cases">

            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    margin: '1.5rem 0',
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}
            >
                <h2
                    data-ar="إدارة الحالات"
                    data-en="Manage Cases"
                >
                    إدارة الحالات
                </h2>

                <button
                    className="btn btn-primary"
                    onClick={() => window.openAddCaseModal?.()}
                    data-ar="➕ إضافة حالة جديدة"
                    data-en="➕ Add New Case"
                >
                    ➕ إضافة حالة جديدة
                </button>
            </div>
            <div
    id="casesList"
    className="cases-list"
    suppressHydrationWarning
></div>
            <div id="emptyCases" className="empty-state hidden">
                <div className="empty-state-icon">📭</div>

                <p
                    data-ar="لا توجد حالات حالياً"
                    data-en="No cases found"
                >
                    لا توجد حالات حالياً
                </p>
            </div>

        </div>
    );
}

// ==========================================
// 5. React Root Management
// ==========================================

const roots = window.__donationStationRoots ??=
    new Map();

function mountComponent(id, Component) {

    const element = document.getElementById(id);

    if (!element) return;

    let root = roots.get(id);

    if (!root) {
        root = createRoot(element);
        roots.set(id, root);
    }

    root.render(<Component />);
}

// ==========================================
// 6. Render All Components
// ==========================================

mountComponent('react-header', Header);

mountComponent('react-hero', Hero);

mountComponent('react-stats', Stats);

mountComponent('react-cases', Cases);

mountComponent('react-latest-donations', LatestDonations);
