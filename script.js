// 1) قائمة منسدلة: عند الضغط على الزر نضيف/نشيل الكلاس open
var menuBtn = document.getElementById("menuBtn"); // نجيب الزر من الصفحة
var menu = document.getElementById("menu");       // نجيب القائمة
menuBtn.addEventListener("click", function () {   // عند الضغط على الزر
  menu.classList.toggle("open");                  // إذا موجود open نشيله، وإذا مو موجود نضيفه
});

// 2) معرض صور: الضغط على صورة صغيرة يغيّر الصورة الكبيرة
var bigImg = document.getElementById("bigImg");   // الصورة الكبيرة
var thumbs = document.querySelectorAll(".thumbs img"); // كل الصور الصغيرة
for (var i = 0; i < thumbs.length; i++) {         // نمر على كل صورة صغيرة
  thumbs[i].addEventListener("click", function () { // عند الضغط عليها
    bigImg.src = this.src;                        // نخلي مصدر الكبيرة نفس مصدرها
    bigImg.alt = this.alt;                        // ونغيّر النص البديل أيضاً
  });
}

// 3) التحقق من النموذج (صفحة Contact فقط)
var form = document.getElementById("contactForm"); // نبحث عن النموذج
if (form) {                                        // إذا النموذج موجود بهذي الصفحة
  form.addEventListener("submit", function (e) {   // عند الضغط على إرسال
    e.preventDefault();                            // نمنع إعادة تحميل الصفحة
    var name = document.getElementById("name").value.trim();       // قيمة الاسم
    var email = document.getElementById("email").value.trim();     // قيمة البريد
    var subject = document.getElementById("subject").value.trim(); // قيمة الموضوع
    var message = document.getElementById("message").value.trim(); // قيمة الرسالة
    var msg = document.getElementById("formMsg");  // مكان عرض الرسالة

    if (name === "" || email === "" || subject === "" || message === "") { // إذا حقل فاضي
      msg.textContent = "يرجى ملء جميع الحقول";
    } else if (email.indexOf("@") === -1) {        // إذا البريد ما فيه @
      msg.textContent = "البريد الإلكتروني غير صحيح";
    } else {                                       // كل شي تمام
      msg.textContent = "تم إرسال رسالتك بنجاح، شكراً لك";
      form.reset();                                // نفرّغ الحقول
    }
  });
}
// 4) التحقق من نموذج الحجز (صفحة booking فقط)
var bookForm = document.getElementById("bookingForm");
if (bookForm) {
  bookForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var n = document.getElementById("bname").value.trim();
    var p = document.getElementById("bphone").value.trim();
    var ci = document.getElementById("checkin").value;
    var co = document.getElementById("checkout").value;
    var rt = document.getElementById("roomType").value;
    var g = document.getElementById("guests").value;
    var bm = document.getElementById("bookMsg");
    if (n === ""||  p === "" || ci === "" || co === "" || rt === "" || g === "") {
      bm.textContent = "يرجى ملء جميع الحقول";
    } else if (new Date(co) <=new Date(ci)){
      bm.textContent = "تاريخ المغادرة يجب أن يكون بعد تاريخ الوصول";
    } else {
      bm.textContent = "تم استلام طلب الحجز، سنتواصل معك قريباً";
      bookForm.reset();
    }
  });
}