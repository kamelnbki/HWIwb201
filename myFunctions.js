// ════════════════════════════════════════════
// myFunctions.js — مطعم الشام (صفحة الوجبات)
// ════════════════════════════════════════════
//   ملاحظة:
//   - jQuery يُستخدم لإظهار/إخفاء التفاصيل والنموذج والنافذة المنبثقة.
//   - باقي البرمجة بـ JavaScript عادي.
// ════════════════════════════════════════════


// ──────────────────────────────────────────
// 1) إظهار/إخفاء تفاصيل الوجبة عند الضغط على زر "عرض التفاصيل"
//    - عند الضغط مرة أخرى تختفي التفاصيل.
//    - يمكن إظهار تفاصيل عدة وجبات في نفس الوقت.
// ──────────────────────────────────────────
function showDetails(button) {
  var detailsRow = $(button).closest('tr').next('.details-row');

  if (detailsRow.is(':visible')) {
    detailsRow.hide();
    button.innerText = 'عرض التفاصيل';
  } else {
    detailsRow.show();
    button.innerText = 'إخفاء التفاصيل';
  }
}


// ──────────────────────────────────────────
// 2) زر "متابعة": إظهار النموذج بعد التأكد من اختيار وجبة
// ──────────────────────────────────────────
function continueOrder() {
  var checkboxes = document.getElementsByClassName('meal-check');
  var count = 0;

  for (var i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].checked) {
      count = count + 1;
    }
  }

  if (count === 0) {
    alert('يرجى اختيار وجبة واحدة على الأقل.');
    return;
  }

  $('#formSection').show();
}


// ──────────────────────────────────────────
// 3) إغلاق النموذج (زر إلغاء)
// ──────────────────────────────────────────
function closeForm() {
  $('#formSection').hide();
}


// ──────────────────────────────────────────
// 4) إغلاق نافذة النجاح
// ──────────────────────────────────────────
function closeModal() {
  $('#successModal').hide();
}


// ──────────────────────────────────────────
// 5) إرسال النموذج: التحقق من المدخلات وحساب الفاتورة
// ──────────────────────────────────────────
function submitOrder() {
  // قراءة قيم الحقول
  var name       = document.getElementById('fullName').value.trim();
  var nationalId = document.getElementById('nationalId').value.trim();
  var birthDate  = document.getElementById('birthDate').value.trim();
  var mobile     = document.getElementById('mobile').value.trim();
  var email      = document.getElementById('email').value.trim();

  var valid = true;

  // إخفاء كل رسائل الخطأ قبل البدء
  document.getElementById('fullNameError').style.display    = 'none';
  document.getElementById('nationalIdError').style.display  = 'none';
  document.getElementById('birthDateError').style.display   = 'none';
  document.getElementById('mobileError').style.display      = 'none';
  document.getElementById('emailError').style.display       = 'none';


  // ── (أ) الاسم الكامل (اختياري) — أحرف هجائية عربية فقط مع فراغات ──
  if (name !== '' && !/^[ء-ي\s]+$/.test(name)) {
    document.getElementById('fullNameError').style.display = 'inline';
    valid = false;
  }


  // ── (ب) الرقم الوطني (إلزامي) — 11 خانة، أول خانتين بين 01 و 14 ──
  if (nationalId === '' || !/^[0-9]{11}$/.test(nationalId)) {
    document.getElementById('nationalIdError').style.display = 'inline';
    valid = false;
  } else {
    var prefix = parseInt(nationalId.substring(0, 2), 10);
    if (prefix < 1 || prefix > 14) {
      document.getElementById('nationalIdError').style.display = 'inline';
      valid = false;
    }
  }


  // ── (ج) تاريخ الولادة (اختياري) — صيغة yyyy-mm-dd ──
  if (birthDate !== '') {
    if (!/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/.test(birthDate)) {
      document.getElementById('birthDateError').style.display = 'inline';
      valid = false;
    }
  }


  // ── (د) رقم الموبايل (اختياري) — Syriatel أو MTN ──
  // Syriatel: 093, 098, 099  | MTN: 094, 095, 096
  if (mobile !== '' && !/^09[3456789][0-9]{7}$/.test(mobile)) {
    document.getElementById('mobileError').style.display = 'inline';
    valid = false;
  }


  // ── (هـ) البريد الإلكتروني (اختياري) ──
  if (email !== '' && !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) {
    document.getElementById('emailError').style.display = 'inline';
    valid = false;
  }


  // إذا يوجد خطأ في أي حقل، نوقف العملية
  if (!valid) {
    return false;
  }


  // ──────────────────────────────────────────
  // حساب الفاتورة (ضريبة 5%)
  // ──────────────────────────────────────────
  var subtotal  = 0;
  var mealsHTML = '';
  var rows      = document.getElementsByClassName('meal-row');

  for (var j = 0; j < rows.length; j++) {
    var row = rows[j];

    if (!row.getElementsByClassName('meal-check')[0].checked) continue;

    var code     = row.getElementsByClassName('col-code')[0].innerText;
    var mealName = row.getElementsByClassName('col-name')[0].innerText;
    var price    = parseInt(row.getElementsByClassName('col-price')[0].dataset.price, 10);

    subtotal += price;
    mealsHTML += '<li>' + code + ' — ' + mealName + ' — ' + price + ' ل.س</li>';
  }

  var tax = subtotal * 0.05;   // الضريبة 5%
  var net = subtotal + tax;    // الصافي = الإجمالي + الضريبة


  // ──────────────────────────────────────────
  // ملء نافذة النجاح بالمعلومات
  // ──────────────────────────────────────────
  document.getElementById('modalMealsList').innerHTML = mealsHTML;
  document.getElementById('modalSubtotal').innerText  = subtotal + ' ل.س';
  document.getElementById('modalTax').innerText       = tax      + ' ل.س';
  document.getElementById('modalNet').innerText       = net      + ' ل.س';

  document.getElementById('modalName').innerText        = (name      === '') ? '—' : name;
  document.getElementById('modalNationalId').innerText  = nationalId;
  document.getElementById('modalBirthDate').innerText   = (birthDate === '') ? '—' : birthDate;
  document.getElementById('modalMobile').innerText      = (mobile    === '') ? '—' : mobile;
  document.getElementById('modalEmail').innerText       = (email     === '') ? '—' : email;


  // إظهار نافذة النجاح (jQuery)
  $('#successModal').show();

  // منع إعادة تحميل الصفحة بعد الإرسال
  return false;
}
