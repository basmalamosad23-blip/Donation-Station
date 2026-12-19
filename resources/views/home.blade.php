<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Donation Station</title>
@viteReactRefresh
@vite(['resources/css/app.css', 'resources/js/app.js', 'resources/js/app.jsx'])
</head>
<body>  
    <div class="loading-overlay hidden" id="loadingOverlay">
        <div class="spinner"></div>
        <p id="loadingText">جاري تحميل البيانات...</p>
    </div>
    <div id="react-header"></div>


    <div class="container">
        <div class="page active" id="home">
            <div id="react-hero"></div>
            <div id="react-stats"></div>
            <div id="react-latest-donations"></div>
        </div>

        <div id="react-cases"></div>
        <div class="page" id="reports">
            <h2 data-ar="التقارير والإحصائيات" data-en="Reports & Statistics">التقارير والإحصائيات</h2>
            <div class="form-section">
                <h3 data-ar="ملخص التبرعات" data-en="Donations Summary">ملخص التبرعات</h3>
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-number" id="reportTotalAmount">0</div>
                        <div class="stat-label" data-ar="إجمالي المبلغ" data-en="Total Amount">إجمالي المبلغ</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number" id="reportDonationCount">0</div>
                        <div class="stat-label" data-ar="عدد التبرعات" data-en="Donation Count">عدد التبرعات</div>
                    </div>
                </div>
            </div>
            <div class="form-section">
                <h3 data-ar="تقرير الحالات" data-en="Cases Report">تقرير الحالات</h3>
                <div id="casesReport"></div>
            </div>
            <div class="form-section">
                <h3 data-ar="سجل التبرعات" data-en="Donations Record">سجل التبرعات</h3>
                <table class="donations-table">
                    <thead>
                        <tr>
                            <th data-ar="المتبرع" data-en="Donor">المتبرع</th>
                            <th data-ar="الحالة" data-en="Case">الحالة</th>
                            <th data-ar="المبلغ" data-en="Amount">المبلغ</th>
                            <th data-ar="التاريخ" data-en="Date">التاريخ</th>
                            <th data-ar="الحالة" data-en="Status">الحالة</th>
                        </tr>
                    </thead>
                    <tbody id="donationsTable"></tbody>
                </table>
                <div id="emptyDonations" class="text-center empty-state hidden">
                    <p data-ar="لا توجد تبرعات حتى الآن" data-en="No donations yet">لا توجد تبرعات حتى الآن</p>
                </div>
            </div>
        </div>

        <div class="page" id="login">
            <div class="auth-page">
                <div class="auth-card">
                    <div class="auth-logo">
                        <span class="logo-icon">💚</span>
                        <h2 data-ar="مرحباً بعودتك" data-en="Welcome Back">مرحباً بعودتك</h2>
                        <p data-ar="سجّل دخولك للمتابعة" data-en="Sign in to continue">سجّل دخولك للمتابعة</p>
                    </div>
                    <div class="auth-alert" id="loginAlert"></div>
                    <div class="form-group">
                        <label data-ar="البريد الإلكتروني" data-en="Email">البريد الإلكتروني</label>
                        <div class="input-icon-wrap"><span class="input-icon"></span><input type="email" id="loginEmail"
                                placeholder=""></div>
                    </div>
                    <div class="form-group">
                        <label data-ar="كلمة المرور" data-en="Password">كلمة المرور</label>
                        <div class="input-icon-wrap"><span class="input-icon">🔒</span><input type="password"
                                id="loginPassword" placeholder="••••••••"><button type="button" class="password-toggle"
                                onclick="togglePwd('loginPassword',this)">👁️</button></div>
                    </div>
                    <button class="btn-auth" onclick="handleLogin()" data-ar="تسجيل الدخول" data-en="Sign In">تسجيل
                        الدخول</button>
                    <div class="auth-switch">
                        <span data-ar="ليس لديك حساب؟" data-en="No account?">ليس لديك حساب؟</span>
                        <a class="nav-btn" data-page="register"
                            style="background:none;color:var(--primary);padding:0;font-weight:bold;"
                            data-ar=" إنشاء حساب" data-en=" Register"> إنشاء حساب</a>
                    </div>
                </div>
            </div>
        </div>

        <div class="page" id="register">
            <div class="auth-page">
                <div class="auth-card">
                    <div class="auth-logo">
                        <span class="logo-icon">💚</span>
                        <h2 data-ar="إنشاء حساب جديد" data-en="Create Account">إنشاء حساب جديد</h2>
                        <p data-ar="انضم إلينا وابدأ رحلة العطاء" data-en="Join us and start giving">انضم إلينا وابدأ
                            رحلة العطاء</p>
                    </div>
                    <div class="auth-alert" id="registerAlert"></div>
                    <div class="form-grid">
                        <div class="form-group"><label data-ar="الاسم الأول" data-en="First Name">الاسم الأول</label>
                            <div class="input-icon-wrap"><span class="input-icon"></span><input type="text"
                                    id="regFirstName" placeholder=""></div>
                        </div>
                        <div class="form-group"><label data-ar="اسم العائلة" data-en="Last Name">اسم العائلة</label>
                            <div class="input-icon-wrap"><span class="input-icon"></span><input type="text"
                                    id="regLastName" placeholder=""></div>
                        </div>
                    </div>
                    <div class="form-group"><label data-ar="البريد الإلكتروني" data-en="Email">البريد الإلكتروني</label>
                        <div class="input-icon-wrap"><span class="input-icon"></span><input type="email" id="regEmail"
                                placeholder=""></div>
                    </div>
                    <div class="form-group"><label data-ar="رقم الهاتف" data-en="Phone">رقم الهاتف</label>
                        <div class="input-icon-wrap"><span class="input-icon"></span><input type="tel" id="regPhone"
                                placeholder=""></div>
                    </div>
                    <div class="form-group"><label data-ar="كلمة المرور" data-en="Password">كلمة المرور</label>
                        <div class="input-icon-wrap"><span class="input-icon">🔒</span><input type="password"
                                id="regPassword" placeholder="••••••••"><button type="button" class="password-toggle"
                                onclick="togglePwd('regPassword',this)">👁️</button></div>
                    </div>
                    <div class="form-group"><label data-ar="تأكيد كلمة المرور" data-en="Confirm Password">تأكيد كلمة
                            المرور</label>
                        <div class="input-icon-wrap"><span class="input-icon">🔒</span><input type="password"
                                id="regConfirmPassword" placeholder="••••••••"><button type="button"
                                class="password-toggle" onclick="togglePwd('regConfirmPassword',this)">👁️</button>
                        </div>
                    </div>
                    <label class="form-check" style="margin-bottom:1rem;"><input type="checkbox" id="agreeTerms"><span
                            data-ar="أوافق على الشروط والأحكام" data-en="I agree to Terms & Conditions">أوافق على الشروط
                            والأحكام</span></label>
                    <button class="btn-auth" onclick="handleRegister()" data-ar="إنشاء الحساب"
                        data-en="Create Account">إنشاء الحساب</button>
                    <div class="auth-switch">
                        <span data-ar="لديك حساب بالفعل؟" data-en="Have an account?">لديك حساب بالفعل؟</span>
                        <a class="nav-btn" data-page="login"
                            style="background:none;color:var(--primary);padding:0;font-weight:bold;"
                            data-ar=" تسجيل الدخول" data-en=" Sign in"> تسجيل الدخول</a>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="modal" id="addCaseModal">
        <div class="modal-content">
            <div class="modal-header">
                <h2 data-ar="إضافة حالة جديدة" data-en="Add New Case">إضافة حالة جديدة</h2><button class="close-btn"
                    onclick="closeAddCaseModal()">✕</button>
            </div>
            <form id="addCaseForm" onsubmit="handleAddCase(event)">
                <div class="form-group"><label data-ar="عنوان الحالة" data-en="Title">عنوان الحالة</label><input
                        type="text" id="caseTitle" required></div>
                <div class="form-group"><label data-ar="الوصف" data-en="Description">الوصف</label><textarea
                        id="caseDesc" required></textarea></div>
                <div class="form-grid">
                    <div class="form-group"><label data-ar="المبلغ المطلوب (ج.م)" data-en="Amount (EGP)">المبلغ
                            المطلوب</label><input type="number" id="caseAmount" min="100" step="100" required></div>
                    <div class="form-group"><label data-ar="الفئة" data-en="Category">الفئة</label>
                        <select id="caseCategory" required>
                            <option value="food" data-ar="غذاء" data-en="Food">غذاء</option>
                            <option value="education" data-ar="تعليم" data-en="Education">تعليم</option>
                            <option value="health" data-ar="صحة" data-en="Health">صحة</option>
                            <option value="housing" data-ar="سكن" data-en="Housing">سكن</option>
                            <option value="other" data-ar="أخرى" data-en="Other">أخرى</option>
                        </select>
                    </div>
                </div>
                <div class="form-group"><label data-ar="الموقع" data-en="Location">الموقع</label><input type="text"
                        id="caseLocation" required></div>
                <div class="form-group"><label data-ar="الرمز التعبيري" data-en="Emoji">الرمز</label><input type="text"
                        id="caseEmoji" value="❤️" maxlength="2"></div>
                <div class="button-group">
                    <button type="submit" class="btn btn-primary" data-ar="حفظ الحالة" data-en="Save">حفظ
                        الحالة</button>
                    <button type="button" class="btn" style="background:#e5e7eb;" onclick="closeAddCaseModal()"
                        data-ar="إلغاء" data-en="Cancel">إلغاء</button>
                </div>
            </form>
        </div>
    </div>

    <div class="modal" id="donateModal">
        <div class="modal-content">
            <div class="modal-header">
                <h2 id="donateTitle" data-ar="تبرع الآن" data-en="Donate Now">تبرع الآن</h2><button class="close-btn"
                    onclick="closeDonateModal()">✕</button>
            </div>
            <form id="donateForm" onsubmit="handleDonate(event)">
                <div class="form-group"><label data-ar="اسمك" data-en="Your Name">اسمك</label><input type="text"
                        id="donorName" required></div>
                <div class="form-group"><label data-ar="البريد الإلكتروني" data-en="Email">البريد
                        الإلكتروني</label><input type="email" id="donorEmail" required></div>
                <div class="form-group"><label data-ar="رقم الهاتف" data-en="Phone">رقم الهاتف</label><input type="tel"
                        id="donorPhone" required></div>
                <div class="form-group"><label data-ar="مبلغ التبرع (ج.م)" data-en="Amount (EGP)">مبلغ
                        التبرع</label><input type="number" id="donationAmount" min="1" step="1" required></div>
                <div class="form-group"><label data-ar="طريقة الدفع" data-en="Payment Method">طريقة الدفع</label>
                    <select id="paymentMethod" required>
                        <option value="card" data-ar="بطاقة ائتمان" data-en="Credit Card">بطاقة ائتمان</option>
                        <option value="bank" data-ar="تحويل بنكي" data-en="Bank Transfer">تحويل بنكي</option>
                        <option value="wallet" data-ar="محفظة رقمية" data-en="Digital Wallet">محفظة رقمية</option>
                        <option value="mobile" data-ar="تحويل موبايل" data-en="Mobile Transfer">تحويل موبايل</option>
                    </select>
                </div>
                <div class="form-group"><label data-ar="رسالة (اختياري)"
                        data-en="Message (Optional)">رسالة</label><textarea id="donationMessage"></textarea></div>
                <div class="button-group">
                    <button type="submit" class="btn btn-primary" data-ar="تأكيد التبرع" data-en="Confirm">تأكيد
                        التبرع</button>
                    <button type="button" class="btn" style="background:#e5e7eb;" onclick="closeDonateModal()"
                        data-ar="إلغاء" data-en="Cancel">إلغاء</button>
                </div>
            </form>
        </div>
    </div>
    <div id="react-root"></div>

    <footer>
        <p><strong data-ar="💚 منصة التبرعات الآمنة والموثوقة" data-en="💚 Safe & Reliable Donation Platform">💚 منصة
                التبرعات الآمنة والموثوقة</strong></p>
        <p data-ar="ربط المتبرعين بالحالات المحتاجة برؤية شفافة وأمان" data-en="Connecting donors with those in need">
            ربط المتبرعين بالحالات المحتاجة برؤية شفافة وأمان</p>
    </footer>
<script>
    window.initialCases = @json($cases);
</script>
</body>
</html>