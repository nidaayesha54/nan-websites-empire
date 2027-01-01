/* NAN School Admission Age Calculator — EN/Urdu, runs fully in browser */
var STR = {
  en: {
    nav_calc: "Calculator", nav_guide: "Admission Guide",
    h1: "School Admission Age Calculator Pakistan",
    lede: "Enter your child's <strong>date of birth</strong> and the school session, and this free calculator shows the child's <strong>exact age on the school cut-off date</strong>, the <strong>typical class</strong> for that age (Playgroup, Nursery, Prep/KG, Class 1 and above) and the <strong>birth-date window</strong> for Class 1. <strong>No signup.</strong> Everything runs in your browser; your child's date of birth never leaves your device.",
    calc_h: "🎒 Check Your Child's Admission Class",
    dob_l: "Child's date of birth",
    year_l: "Admission session year",
    cutoff_l: "School cut-off date (ask your school — these are the common ones)",
    cutoff_note: "Most government schools measure age on 31 March. Many private schools with an August session use 31 July, and some March-session schools use 28 February. Always confirm the exact date and minimum age with the school in writing.",
    calc_btn: "Check Admission Class →",
    priv_h: "Private by design:",
    priv_d: "All calculations run locally in your browser with JavaScript. Nothing you enter is ever sent to any server or stored anywhere.",
    guides: "Learn More",
    guide_l: "School Admission Age in Pakistan 2027: Complete Parent Guide",
    guides_d: "Class-by-class age chart, 2027 birth-date windows, cut-off dates explained, documents checklist and worked examples.",
    faq: "FAQs",
    q1: "What is the minimum age for Class 1 in Pakistan?",
    a1: "The commonly applied minimum is 5 completed years on the school's cut-off date (often 31 March). Some private schools set Class 1 at about 6 years instead. There is no single nationwide rule for private schools, so the admission notice of your chosen school is the binding document.",
    q2: "What age is Nursery and Prep/KG?",
    a2: "The usual ladder is Playgroup from about 2.5 years, Nursery at 3 years, Prep/KG at 4 years and Class 1 at 5 years, all measured on the cut-off date. Each higher class adds one year: Class 2 at 6, Class 3 at 7, and so on.",
    q3: "Why does the cut-off date matter more than age today?",
    a3: "Schools do not measure age on the day you apply. They measure it on one fixed date for the whole session. A child who is 4 years 11 months today may be a full 5 years on 31 March and eligible for Class 1 — or may miss it by a few days and belong in Prep. That is why this calculator asks for the session and cut-off, not just today's age.",
    q4: "My child misses Class 1 by a few days. What happens?",
    a4: "The school will normally place the child in Prep/KG for that session, or ask you to apply next session. Some schools allow a small overlap or decide by assessment, but that is the school's choice, not a right. Never change a date of birth on documents — schools verify it against the NADRA B-Form (Child Registration Certificate).",
    q5: "Which documents do schools ask for?",
    a5: "Typically the child's B-Form (Child Registration Certificate) from NADRA, copies of both parents' CNICs, recent photographs, and — for Class 2 and above — a school leaving certificate and last result card. Confirm the exact list with the school office.",
    q6: "Is being the youngest in class a problem?",
    a6: "It can be. A child who just meets the minimum may be almost a year younger than classmates, which can show in reading readiness, confidence and sports. Many parents deliberately wait a session so the child starts older and more ready. The calculator shows the typical class; the final decision is yours and the school's assessment.",
    foot: "Free school admission age calculator for Pakistan — date of birth in, age on cut-off date and typical class out. Private, fast, no signup.",
    tools_h: "Tools",
    r_age: "Age on cut-off date",
    r_class: "Typical class for this age",
    r_window: "Class 1 birth-date window (this session & cut-off)",
    r_next: "If you wait one session",
    r_err: "Please enter a valid date of birth and session year.",
    r_wait: "Too young for Playgroup this session — try next session",
    r_years: "years", r_months: "months", r_days: "days",
    r_note: "Typical practice only — schools vary. Confirm the minimum age, cut-off date and assessment with your school before applying."
  },
  ur: {
    nav_calc: "کیلکولیٹر", nav_guide: "داخلہ گائیڈ",
    h1: "اسکول داخلہ عمر کیلکولیٹر پاکستان",
    lede: "اپنے بچے کی <strong>تاریخ پیدائش</strong> اور داخلہ سیشن درج کریں — یہ مفت کیلکولیٹر بچے کی <strong>اسکول کی کٹ آف تاریخ پر درست عمر</strong>، اس عمر کے لیے <strong>عام کلاس</strong> (پلے گروپ، نرسری، پریپ/کے جی، کلاس 1 اور اوپر) اور کلاس 1 کے لیے <strong>تاریخ پیدائش کی حد</strong> بتا دے گا۔ <strong>کوئی رجسٹریشن نہیں۔</strong> تمام حساب آپ کے براؤزر میں ہوتا ہے۔",
    calc_h: "🎒 اپنے بچے کی داخلہ کلاس چیک کریں",
    dob_l: "بچے کی تاریخ پیدائش",
    year_l: "داخلہ سیشن کا سال",
    cutoff_l: "اسکول کی کٹ آف تاریخ (اپنے اسکول سے پوچھیں — یہ عام تاریخیں ہیں)",
    cutoff_note: "زیادہ تر سرکاری اسکول 31 مارچ کو عمر ناپتے ہیں۔ اگست سیشن والے بہت سے نجی اسکول 31 جولائی استعمال کرتے ہیں، اور کچھ مارچ سیشن والے اسکول 28 فروری۔ درست تاریخ اور کم از کم عمر ہمیشہ اسکول سے تحریری طور پر تصدیق کریں۔",
    calc_btn: "داخلہ کلاس چیک کریں ←",
    priv_h: "پرائیویسی:",
    priv_d: "تمام حساب جاوا اسکرپٹ سے آپ کے براؤزر میں مقامی طور پر ہوتا ہے۔ آپ جو درج کرتے ہیں وہ کبھی کسی سرور کو نہیں بھیجا جاتا۔",
    guides: "مزید سیکھیں",
    guide_l: "پاکستان میں اسکول داخلہ عمر 2027: والدین کے لیے مکمل گائیڈ",
    guides_d: "کلاس بہ کلاس عمر چارٹ، 2027 کی تاریخ پیدائش کی حدیں، کٹ آف تاریخوں کی وضاحت، دستاویزات کی فہرست اور عملی مثالیں۔",
    faq: "سوالات",
    q1: "پاکستان میں کلاس 1 کے لیے کم از کم عمر کیا ہے؟",
    a1: "عام طور پر اسکول کی کٹ آف تاریخ (اکثر 31 مارچ) پر 5 مکمل سال کم از کم عمر ہے۔ کچھ نجی اسکول کلاس 1 تقریباً 6 سال پر رکھتے ہیں۔ نجی اسکولوں کے لیے کوئی ایک قومی اصول نہیں، اس لیے آپ کے منتخب اسکول کا داخلہ نوٹس ہی حتمی دستاویز ہے۔",
    q2: "نرسری اور پریپ/کے جی کی عمر کیا ہے؟",
    a2: "عام ترتیب یہ ہے: پلے گروپ تقریباً 2.5 سال سے، نرسری 3 سال، پریپ/کے جی 4 سال اور کلاس 1 پانچ سال — سب کٹ آف تاریخ پر ناپی جاتی ہیں۔ ہر اونچی کلاس میں ایک سال بڑھ جاتا ہے: کلاس 2 چھ سال، کلاس 3 سات سال، وغیرہ۔",
    q3: "کٹ آف تاریخ آج کی عمر سے زیادہ اہم کیوں ہے؟",
    a3: "اسکول درخواست والے دن عمر نہیں ناپتے۔ وہ پورے سیشن کے لیے ایک مقررہ تاریخ پر عمر ناپتے ہیں۔ جو بچہ آج 4 سال 11 ماہ کا ہے وہ 31 مارچ کو پورا 5 سال کا ہو کر کلاس 1 کا اہل ہو سکتا ہے — یا چند دن سے رہ کر پریپ میں جا سکتا ہے۔ اسی لیے یہ کیلکولیٹر سیشن اور کٹ آف پوچھتا ہے۔",
    q4: "میرا بچہ چند دن سے کلاس 1 سے رہ گیا ہے۔ اب کیا ہوگا؟",
    a4: "اسکول عام طور پر بچے کو اس سیشن میں پریپ/کے جی میں رکھے گا یا اگلے سیشن میں درخواست کہے گا۔ کچھ اسکول معمولی رعایت یا ٹیسٹ کی بنیاد پر فیصلہ کرتے ہیں، لیکن یہ اسکول کی مرضی ہے، حق نہیں۔ دستاویزات میں تاریخ پیدائش کبھی نہ بدلیں — اسکول نادرا کے ب فارم سے تصدیق کرتے ہیں۔",
    q5: "اسکول کون سی دستاویزات مانگتے ہیں؟",
    a5: "عام طور پر نادرا کا ب فارم (چائلڈ رجسٹریشن سرٹیفکیٹ)، والدین دونوں کے شناختی کارڈ کی کاپیاں، حالیہ تصاویر، اور کلاس 2 یا اوپر کے لیے اسکول چھوڑنے کا سرٹیفکیٹ اور آخری رزلٹ کارڈ۔ درست فہرست اسکول دفتر سے تصدیق کریں۔",
    q6: "کیا کلاس میں سب سے چھوٹا ہونا مسئلہ ہے؟",
    a6: "ہو سکتا ہے۔ جو بچہ بمشکل کم از کم عمر پوری کرتا ہے وہ ہم جماعتوں سے تقریباً ایک سال چھوٹا ہو سکتا ہے، جو پڑھنے کی تیاری، اعتماد اور کھیل میں نظر آ سکتا ہے۔ بہت سے والدین جان بوجھ کر ایک سیشن انتظار کرتے ہیں تاکہ بچہ بڑا اور زیادہ تیار ہو کر شروع کرے۔ کیلکولیٹر عام کلاس بتاتا ہے؛ حتمی فیصلہ آپ کا اور اسکول کے ٹیسٹ کا ہے۔",
    foot: "پاکستان کے لیے مفت اسکول داخلہ عمر کیلکولیٹر — تاریخ پیدائش درج کریں، کٹ آف تاریخ پر عمر اور عام کلاس معلوم کریں۔ پرائیویٹ، تیز، کوئی رجسٹریشن نہیں۔",
    tools_h: "ٹولز",
    r_age: "کٹ آف تاریخ پر عمر",
    r_class: "اس عمر کے لیے عام کلاس",
    r_window: "کلاس 1 تاریخ پیدائش کی حد (یہ سیشن و کٹ آف)",
    r_next: "اگر ایک سیشن انتظار کریں",
    r_err: "براہ کرم درست تاریخ پیدائش اور سیشن سال درج کریں۔",
    r_wait: "اس سیشن میں پلے گروپ کے لیے ابھی چھوٹا ہے — اگلا سیشن آزمائیں",
    r_years: "سال", r_months: "ماہ", r_days: "دن",
    r_note: "یہ صرف عام رواج ہے — اسکول مختلف ہو سکتے ہیں۔ درخواست سے پہلے اپنے اسکول سے کم از کم عمر، کٹ آف تاریخ اور ٹیسٹ کی تصدیق کریں۔"
  }
};
var lang = "en";
function toggleLang() {
  lang = (lang === "en" ? "ur" : "en");
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === "ur" ? "rtl" : "ltr");
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var k = el.getAttribute("data-i18n");
    if (STR[lang][k]) el.innerHTML = STR[lang][k];
  });
  document.getElementById("langToggle").textContent = (lang === "en" ? "اردو" : "English");
}
function ageOn(dob, on) {
  var y = on.getFullYear() - dob.getFullYear();
  var m = on.getMonth() - dob.getMonth();
  var d = on.getDate() - dob.getDate();
  if (d < 0) {
    m -= 1;
    var prev = new Date(on.getFullYear(), on.getMonth(), 0).getDate();
    d += prev;
  }
  if (m < 0) { y -= 1; m += 12; }
  return { y: y, m: m, d: d, totalMonths: y * 12 + m };
}
function classForMonths(totalMonths) {
  if (totalMonths < 30) return null;
  if (totalMonths < 36) return "Playgroup";
  if (totalMonths < 48) return "Nursery";
  if (totalMonths < 60) return "Prep / KG";
  var cls = 1 + Math.floor((totalMonths - 60) / 12);
  if (cls > 12) return "Class 12+ (college)";
  return "Class " + cls;
}
function fmtDate(dt) {
  var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return dt.getDate() + " " + months[dt.getMonth()] + " " + dt.getFullYear();
}
function calculate() {
  var t = STR[lang];
  var dobVal = document.getElementById("dob").value;
  var year = parseInt(document.getElementById("sessionYear").value, 10);
  var cutoff = document.getElementById("cutoff").value; /* MM-DD */
  var box = document.getElementById("result");
  box.style.display = "block";
  if (!dobVal || isNaN(year) || year < 2024 || year > 2040) {
    box.innerHTML = "<p><strong>" + t.r_err + "</strong></p>";
    return;
  }
  var parts = dobVal.split("-");
  var dob = new Date(parseInt(parts[0],10), parseInt(parts[1],10) - 1, parseInt(parts[2],10));
  var cp = cutoff.split("-");
  var on = new Date(year, parseInt(cp[0],10) - 1, parseInt(cp[1],10));
  if (dob > on) {
    box.innerHTML = "<p><strong>" + t.r_err + "</strong></p>";
    return;
  }
  var a = ageOn(dob, on);
  var cls = classForMonths(a.totalMonths);
  var nextCls = classForMonths(a.totalMonths + 12);
  /* Class 1 window: age 5 completed but under 6 on cut-off */
  var winEnd = new Date(year - 5, on.getMonth(), on.getDate());
  var winStart = new Date(year - 6, on.getMonth(), on.getDate() + 1);
  var ageStr = a.y + " " + t.r_years + ", " + a.m + " " + t.r_months + ", " + a.d + " " + t.r_days;
  var html = "";
  html += "<p class=\"big\">" + (cls ? cls : t.r_wait) + "</p>";
  html += "<table>";
  html += "<tr><td>" + t.r_age + " (" + fmtDate(on) + ")</td><td>" + ageStr + "</td></tr>";
  html += "<tr><td>" + t.r_class + "</td><td>" + (cls || "—") + "</td></tr>";
  html += "<tr><td>" + t.r_window + "</td><td>" + fmtDate(winStart) + " – " + fmtDate(winEnd) + "</td></tr>";
  html += "<tr><td>" + t.r_next + " (" + (year + 1) + ")</td><td>" + (nextCls || "—") + "</td></tr>";
  html += "</table>";
  html += "<p style=\"font-size:.92rem\">" + t.r_note + "</p>";
  box.innerHTML = html;
}
