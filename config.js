/* ============================================================
   إعدادات المنصة — عدّل هنا فقط
   ------------------------------------------------------------
   firebase.apiKey / databaseURL / projectId: تتحط من Firebase Console
   (Project settings → Your apps → Web app config).
   لو القيم فاضية، التطبيق يشتغل محليًا على الجهاز فقط (offline) بدون أي مشاكل.
   ============================================================ */
window.ICT_CONFIG = {
  // رابط لوجو/اسم المدرس اللي يظهر في التطبيقات
  teacherName: 'أ. تامر النجار',

  firebase: {
    apiKey: 'AIzaSyBjYIuIWjQDxdCsQdg0yky29t2N4NiBHjk',
    authDomain: 'ict-review-omar.firebaseapp.com',
    databaseURL: 'https://ict-review-omar-default-rtdb.firebaseio.com',  // مثال: https://ict-review-default-rtdb.firebaseio.com
    projectId: 'ict-review-omar'
  }
};
