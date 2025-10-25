// بيانات المنتجات
const products = {
    'savings': {
        name: 'حساب التوفير',
        interest: '5%',
        description: 'حساب توفير بفائدة سنوية 5%'
    },
    'educational': {
        name: 'القرض التعليمي',
        interest: '5%',
        description: 'قرض مخصص للطلاب بفائدة منخفضة'
    },
    'housing': {
        name: 'القرض السكني',
        interest: '10%',
        description: 'قرض لشراء أو بناء المساكن'
    },
    'commercial': {
        name: 'القرض التجاري',
        interest: '11%',
        description: 'قرض لدعم المشاريع التجارية'
    },
    'agricultural': {
        name: 'القرض الزراعي',
        interest: '12%',
        description: 'قرض لدعم المزارعين والأنشطة الزراعية'
    },
    'transport': {
        name: 'قرض النقل',
        interest: '14%',
        description: 'قرض لشراء وسائل النقل'
    },
    'workshops': {
        name: 'قرض الورشات',
        interest: '14%',
        description: 'قرض لدعم ورشات العمل'
    }
};

// توليد الكابتشا
function generateCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
        captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return captcha;
}

// عرض الكابتشا
function displayCaptcha() {
    const captchaElement = document.getElementById('captchaCode');
    if (captchaElement) {
        const captcha = generateCaptcha();
        captchaElement.textContent = captcha;
        sessionStorage.setItem('currentCaptcha', captcha);
    }
}

// التحقق من الكابتشا
function validateCaptcha(input) {
    const currentCaptcha = sessionStorage.getItem('currentCaptcha');
    return input === currentCaptcha;
}

// التحقق من الرقم الوطني
function validateNationalId(id) {
    if (id.length !== 14) return false;
    
    const governorate = id.substring(0, 2);
    const validGovernorates = ['01', '02', '03', '04', '05', '06', '07', '08'];
    
    return validGovernorates.includes(governorate);
}

// التحقق من رقم الموبايل
function validateMobile(mobile) {
    const syriatelRegex = /^(093|094)\d{6}$/;
    const mtnRegex = /^(095|096)\d{6}$/;
    return syriatelRegex.test(mobile) || mtnRegex.test(mobile);
}

// التحقق من الاسم
function validateName(name) {
    const nameRegex = /^[\u0600-\u06FF\s]+$/;
    return nameRegex.test(name);
}

// التحقق من الإيميل
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// التحقق من تاريخ الميلاد
function validateBirthDate(date) {
    const dateRegex = /^\d{2}-\d{2}-\d{4}$/;
    if (!dateRegex.test(date)) return false;
    
    const [day, month, year] = date.split('-').map(Number);
    const inputDate = new Date(year, month - 1, day);
    const today = new Date();
    const minDate = new Date(today.getFullYear() - 70, today.getMonth(), today.getDate());
    const maxDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
    
    return inputDate >= minDate && inputDate <= maxDate;
}

// عرض معلومات المنتج
function showProductInfo(productId) {
    const product = products[productId];
    if (product) {
        const message = 
            ${product.name}
            الفائدة السنوية: ${product.interest}
            الوصف: ${product.description}
        ;
        alert(message);
    }
}

// التحقق من النموذج
function validateLoanForm(event) {
    event.preventDefault();
    
    // جمع البيانات من النموذج
    const formData = {
        fullName: document.getElementById('fullName').value,
        nationalId: document.getElementById('nationalId').value,
        birthDate: document.getElementById('birthDate').value,
        mobile: document.getElementById('mobile').value,
        email: document.getElementById('email').value,
        loanAmount: document.getElementById('loanAmount').value,
        loanType: document.getElementById('loanType').value,
        loanYears: document.getElementById('loanYears').value,
        paymentMethod: document.getElementById('paymentMethod').value,
        captcha: document.getElementById('captchaInput').value
    };
    
    // التحقق من جميع الحقول
    let isValid = true;
    let errorMessage = '';
    
    if (!validateName(formData.fullName)) {
        isValid = false;
        errorMessage += 'الاسم يجب أن يحتوي على أحرف عربية فقط\n';
    }
    
    if (!validateNationalId(formData.nationalId)) {
        isValid = false;
        errorMessage += 'الرقم الوطني غير صحيح\n';
    }
    
    if (!validateBirthDate(formData.birthDate)) {
        isValid = false;
        errorMessage += 'تاريخ الميلاد غير صحيح\n';
    }
    
    if (!validateMobile(formData.mobile)) {
        isValid = false;
        errorMessage += 'رقم الموبايل غير صحيح\n';
    }
    
    if (!validateEmail(formData.email)) {
        isValid = false;
        errorMessage += 'الإيميل غير صحيح\n';
    }
    
    if (!validateCaptcha(formData.captcha)) {
        isValid = false;
        errorMessage += 'رمز التحقق غير صحيح\n';
    }
    
    if (isValid) {
        // حفظ البيانات في sessionStorage
        sessionStorage.setItem('loanApplication', JSON.stringify(formData));
        // الانتقال إلى صفحة النتائج
        window.location.href = 'result.html';
    } else {
        alert(errorMessage);
        displayCaptcha(); // إعادة توليد الكابتشا
    }
}

// حساب قيمة الدفعة
function calculateInstallment(loanAmount, interestRate, years, paymentMethod) {
    const monthlyRate = interestRate / 100 / 12;
    const totalMonths = years * 12;
    
    let payment;
    if (paymentMethod === 'شهرية') {
        payment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
                 (Math.pow(1 + monthlyRate, totalMonths) - 1);
    } else if (paymentMethod === 'ربعية') {
        const quarterlyRate = interestRate / 100 / 4;
        const totalQuarters = years * 4;
        payment = (loanAmount * quarterlyRate * Math.pow(1 + quarterlyRate, totalQuarters)) / 
                 (Math.pow(1 + quarterlyRate, totalQuarters) - 1);
    } else { // سنوية
        const annualRate = interestRate / 100;
        payment = (loanAmount * annualRate * Math.pow(1 + annualRate, years)) / 
                 (Math.pow(1 + annualRate, years) - 1);
    }
    
    return Math.round(payment);
}

// تهيئة الصفحات
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة الكابتشا في صفحة طلب القرض
    if (document.getElementById('captchaCode')) {
        displayCaptcha();
    }
    
    // تهيئة صفحة النتائج
    if (document.getElementById('resultDetails')) {
        displayResults();
    }
    
    // إضافة event listeners للمنتجات
    const productItems = document.querySelectorAll('.product-item');
    productItems.forEach(item => {
        item.addEventListener('click', function() {
            const productId = this.getAttribute('data-product');
            showProductInfo(productId);
        });
    });
});

// عرض النتائج
function displayResults() {
    const storedData = sessionStorage.getItem('loanApplication');
    if (!storedData) {
        document.getElementById('resultDetails').innerHTML = '<p>لا توجد بيانات لعرضها</p>';
        return;
    }
    
    const formData = JSON.parse(storedData);
    const product = products[formData.loanType];
    const interestRate = parseFloat(product.interest);
    const loanAmount = parseInt(formData.loanAmount) * 1000000; // تحويل إلى ليرة سورية
    
    const installment = calculateInstallment(
        loanAmount, 
        interestRate, 
        parseInt(formData.loanYears), 
        formData.paymentMethod
    );
    
    const resultHTML = `
        <div class="result-item">
        <h3>معلومات مقدم الطلب:</h3>
            <p><strong>الاسم:</strong> ${formData.fullName}</p>
            <p><strong>الرقم الوطني:</strong> ${formData.nationalId}</p>
            <p><strong>تاريخ الميلاد:</strong> ${formData.birthDate}</p>
            <p><strong>رقم الموبايل:</strong> ${formData.mobile}</p>
            <p><strong>الإيميل:</strong> ${formData.email}</p>
        </div>
        
        <div class="result-item">
            <h3>معلومات القرض:</h3>
            <p><strong>نوع القرض:</strong> ${product.name}</p>
            <p><strong>قيمة القرض:</strong> ${formData.loanAmount} مليون ليرة سورية</p>
            <p><strong>الفائدة السنوية:</strong> ${product.interest}</p>
            <p><strong>عدد السنوات:</strong> ${formData.loanYears} سنة</p>
            <p><strong>طريقة التسديد:</strong> ${formData.paymentMethod}</p>
            <p><strong>قيمة الدفعة:</strong> ${installment.toLocaleString()} ليرة سورية</p>
        </div>
    `;
    
    document.getElementById('resultDetails').innerHTML = resultHTML;
    
}
// إضافة دوال إدارة الطلبات إلى ملف myFunctions.js

// بيانات الطلبات (سيتم تخزينها في localStorage)
function getLoanRequests() {
    return JSON.parse(localStorage.getItem('loanRequests')) || [];
}

function saveLoanRequest(request) {
    const requests = getLoanRequests();
    request.id = Date.now().toString(); // إنشاء معرف فريد
    request.submissionDate = new Date().toLocaleDateString('ar-EG');
    request.status = 'pending'; // قيد المراجعة
    requests.push(request);
    localStorage.setItem('loanRequests', JSON.stringify(requests));
    return request.id;
}

function updateLoanRequestStatus(requestId, status) {
    const requests = getLoanRequests();
    const request = requests.find(req => req.id === requestId);
    if (request) {
        request.status = status;
        localStorage.setItem('loanRequests', JSON.stringify(requests));
    }
}

function deleteLoanRequest(requestId) {
    const requests = getLoanRequests().filter(req => req.id !== requestId);
    localStorage.setItem('loanRequests', JSON.stringify(requests));
}

// تعديل دالة التحقق من النموذج لحفظ الطلب
function validateLoanForm(event) {
    event.preventDefault();
    
    // جمع البيانات من النموذج
    const formData = {
        fullName: document.getElementById('fullName').value,
        nationalId: document.getElementById('nationalId').value,
        birthDate: document.getElementById('birthDate').value,
        mobile: document.getElementById('mobile').value,
        email: document.getElementById('email').value,
        loanAmount: document.getElementById('loanAmount').value,
        loanType: document.getElementById('loanType').value,
        loanYears: document.getElementById('loanYears').value,
        paymentMethod: document.getElementById('paymentMethod').value,
        captcha: document.getElementById('captchaInput').value
    };
    
    // التحقق من جميع الحقول
    let isValid = true;
    let errorMessage = '';
    
    if (!validateName(formData.fullName)) {
        isValid = false;
        errorMessage += 'الاسم يجب أن يحتوي على أحرف عربية فقط\n';
    }
    
    if (!validateNationalId(formData.nationalId)) {
        isValid = false;
        errorMessage += 'الرقم الوطني غير صحيح\n';
    }
    
    if (!validateBirthDate(formData.birthDate)) {
        isValid = false;
        errorMessage += 'تاريخ الميلاد غير صحيح\n';
    }
    
    if (!validateMobile(formData.mobile)) {
        isValid = false;
        errorMessage += 'رقم الموبايل غير صحيح\n';
    }
    
    if (!validateEmail(formData.email)) {
        isValid = false;
        errorMessage += 'الإيميل غير صحيح\n';
    }
    
    if (!validateCaptcha(formData.captcha)) {
        isValid = false;
        errorMessage += 'رمز التحقق غير صحيح\n';
    }
    
    if (isValid) {
        // حفظ الطلب في localStorage
        const requestId = saveLoanRequest(formData);
        
        // حفظ البيانات في sessionStorage للنتيجة الفورية
        sessionStorage.setItem('loanApplication', JSON.stringify(formData));
        
        // الانتقال إلى صفحة النتائج
        window.location.href = 'result.html';
    } else {
        alert(errorMessage);
        displayCaptcha(); // إعادة توليد الكابتشا
    }
}

// عرض الطلبات في صفحة الإدارة
function displayLoanRequests() {
    const requests = getLoanRequests();
    const tableBody = document.getElementById('requestsTableBody');
    const statusFilter = document.getElementById('statusFilter').value;
    const typeFilter = document.getElementById('typeFilter').value;
    
    // تطبيق التصفية
    let filteredRequests = requests;
    if (statusFilter !== 'all') {
        filteredRequests = filteredRequests.filter(req => req.status === statusFilter);
    }
    if (typeFilter !== 'all') {
        filteredRequests = filteredRequests.filter(req => req.loanType === typeFilter);

}
    
    tableBody.innerHTML = '';
    
    if (filteredRequests.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="7" style="text-align: center;">لا توجد طلبات لعرضها</td></tr>';
    } else {
        filteredRequests.forEach(request => {
            const product = products[request.loanType];
            const row = document.createElement('tr');
            
            row.innerHTML = 
                <td>${request.id.substring(0, 8)}</td>
                <td>${request.fullName}</td>
                <td>${product ? product.name : request.loanType}</td>
                <td>${request.loanAmount} مليون ل.س</td>
                <td>${request.submissionDate}</td>
                <td><span class="status-badge status-${request.status}">${getStatusText(request.status)}</span></td>
                <td class="action-buttons">
                    <button class="btn btn-view" onclick="viewRequestDetails('${request.id}')">عرض</button>
                    ${request.status === 'pending' ? 
                        <button class="btn btn-approve" onclick="updateRequestStatus('${request.id}', 'approved')">قبول</button>
                        <button class="btn btn-reject" onclick="updateRequestStatus('${request.id}', 'rejected')">رفض</button>
                     : ''}
                    <button class="btn btn-delete" onclick="deleteRequest('${request.id}')">حذف</button>
                </td>
            ;
            
            tableBody.appendChild(row);
        });
    }
    
    // تحديث الإحصائيات
    updateStatistics(requests);
}

// تحديث الإحصائيات
function updateStatistics(requests) {
    document.getElementById('totalRequests').textContent = requests.length;
    document.getElementById('pendingRequests').textContent = requests.filter(req => req.status === 'pending').length;
    document.getElementById('approvedRequests').textContent = requests.filter(req => req.status === 'approved').length;
    document.getElementById('rejectedRequests').textContent = requests.filter(req => req.status === 'rejected').length;
}

// الحصول على نص الحالة
function getStatusText(status) {
    const statusMap = {
        'pending': 'قيد المراجعة',
        'approved': 'مقبولة',
        'rejected': 'مرفوضة'
    };
    return statusMap[status] || status;
}

// عرض تفاصيل الطلب
function viewRequestDetails(requestId) {
    const requests = getLoanRequests();
    const request = requests.find(req => req.id === requestId);
    const product = products[request.loanType];
    
    if (request) {
        const modal = document.getElementById('requestDetailsModal');
        const content = document.getElementById('requestDetailsContent');
        
        content.innerHTML = `
            <div class="detail-item">
                <strong>رقم الطلب:</strong> ${request.id}
            </div>
            <div class="detail-item">
                <strong>الاسم الكامل:</strong> ${request.fullName}
            </div>
            <div class="detail-item">
                <strong>الرقم الوطني:</strong> ${request.nationalId}
            </div>
            <div class="detail-item">
                <strong>تاريخ الميلاد:</strong> ${request.birthDate}
            </div>
            <div class="detail-item">
                <strong>رقم الموبايل:</strong> ${request.mobile}
            </div>
            <div class="detail-item">
                <strong>الإيميل:</strong> ${request.email}
            </div>
            <div class="detail-item">
                <strong>نوع القرض:</strong> ${product ? product.name : request.loanType}
            </div>
            <div class="detail-item">
                <strong>قيمة القرض:</strong> ${request.loanAmount} مليون ليرة سورية
            </div>
            <div class="detail-item">
                <strong>عدد السنوات:</strong> ${request.loanYears} سنة
                </div>
            <div class="detail-item">
                <strong>طريقة التسديد:</strong> ${request.paymentMethod}
            </div>
            <div class="detail-item">
                <strong>تاريخ التقديم:</strong> ${request.submissionDate}
            </div>
            <div class="detail-item">
                <strong>الحالة:</strong> <span class="status-badge status-${request.status}">${getStatusText(request.status)}</span>
            </div>
        `;
        
        modal.style.display = 'block';
    }
}

// تحديث حالة الطلب
function updateRequestStatus(requestId, status) {
    if (confirm('هل أنت متأكد من تغيير حالة الطلب؟')) {
        updateLoanRequestStatus(requestId, status);
        displayLoanRequests();
    }
}

// حذف الطلب
function deleteRequest(requestId) {
    if (confirm('هل أنت متأكد من حذف هذا الطلب؟')) {
        deleteLoanRequest(requestId);
        displayLoanRequests();
    }
}

// تصفية الطلبات
function filterRequests() {
    displayLoanRequests();
}

// مسح التصفية
function clearFilters() {
    document.getElementById('statusFilter').value = 'all';
    document.getElementById('typeFilter').value = 'all';
    displayLoanRequests();
}

// إضافة هذه الدوال لتهيئة الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة صفحة إدارة الطلبات
    if (document.getElementById('requestsTable')) {
        displayLoanRequests();
        
        // إضافة event listener لإغلاق المودال
        const modal = document.getElementById('requestDetailsModal');
        const closeBtn = document.querySelector('.close');
        
        closeBtn.onclick = function() {
            modal.style.display = 'none';
        }
        
        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = 'none';
            }
        }
    }
    
    // بقية الكود السابق...
});