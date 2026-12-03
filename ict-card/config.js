// =====================================================================
//  EDIT THIS FILE ONLY.  Link format:  index.html?c=<key>
//  No ?c= (or an unknown key) opens the "general" variant.
// =====================================================================

// ---- VARIANT TABLE ---------------------------------------------------
// key      : the value after ?c=
// label    : page heading shown to the student (Arabic)
// layout   : "card" (4:5 social card) or "cert" (A4 portrait certificate)
// title    : big headline on the card / certificate title
// line     : the encouraging line next to the photo   <-- PLACEHOLDERS, wording not confirmed
// award    : (cert only) what it is awarded for        <-- PLACEHOLDER; a link can override it with &for=text
window.VARIANTS = {
  general: { label: "كارت ICT Academy", layout: "card",
             title: "أنا جزء من أسرة ICT Academy",                       // <-- general caption (placeholder)
             line:  "" },
  club:    { label: "أبطال ICT في النادي", layout: "card",
             title: "أبطال ICT في النادي",
             line:  "نفخر بك وبمجهودك كل يوم" },                          // <-- PLACEHOLDER encouraging line
  online:  { label: "أبطال ICT أونلاين مع المستر تامر", layout: "card",
             title: "أبطال ICT أونلاين مع المستر تامر",
             line:  "استمر في التقدم، أنت قدها" },                         // <-- PLACEHOLDER encouraging line
  "club-champion": { label: "بطل من أبطال النادي", layout: "card",
             title: "بطل من أبطال النادي",
             line:  "مجهودك يصنع الفرق، كمل بنفس الحماس" },                // <-- PLACEHOLDER encouraging line
  cert:    { label: "شهادة تقدير", layout: "cert",
             title: "شهادة تقدير",
             award: "تقديراً لتميزه والتزامه ومجهوده المتواصل",            // <-- PLACEHOLDER award text
             line:  "دمت متميزاً، ونتمنى لك دوام النجاح" }                  // <-- PLACEHOLDER encouraging line
};
// ---------------------------------------------------------------------

// Identity block (footer / signature). Change only if needed.
window.CARD_BRAND = {
  academy: "ICT Academy",
  teacher: "Tamer Elnaggar",
  page: "facebook.com/ictacademy.tamer"
};
