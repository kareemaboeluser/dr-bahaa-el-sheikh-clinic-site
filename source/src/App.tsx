import React, { useEffect } from "react";
import portrait from "./assets/portrait.jpg";
import logo from "./assets/logo.png";

const DEMO_CHIP = false;

const PHONE_DISPLAY = "0111 187 6876";
const PHONE_HREF = "tel:+201111876876";
const WA_HREF = "https://wa.me/201111876876";
const MAIL = "drbahaa2020@outlook.com";

const SERVICES = [
  { n: "01", ar: "استشارة طبية", en: "Medical consultation" },
  { n: "02", ar: "جلسة علاجية", en: "Therapy session" },
  { n: "03", ar: "كشف بالعيادة", en: "Clinic visit" },
  { n: "04", ar: "جلسات أونلاين", en: "Online sessions" },
];

const BRANCHES = [
  {
    city: "الشيخ زايد",
    lines: ["المحور المركزي — توين تاور، مبنى C، الدور الثالث، رقم N", "المصري ميديكال سنتر"],
    note: "خط مباشر أيام الاثنين والخميس",
    phone: "0101 126 9078",
  },
  {
    city: "٦ أكتوبر",
    lines: ["المحور المركزي — برج الأطباء (١)، الدور الثاني", "بروكير كلينك"],
    note: "الحجز الموحّد عبر سكرتارية العيادة",
    phone: "",
  },
];

export function App() {
  useEffect(() => {
    document.documentElement.classList.add("anim");
  }, []);

  return (
    <div className="b" dir="rtl">
      <svg className="b-grain" aria-hidden="true" focusable="false">
        <filter id="b-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#b-noise)" />
      </svg>

      <a className="b-skip" href="#main">
        تخطَّ إلى المحتوى
      </a>

      <header className="b-top">
        <div className="b-wrap b-top__in">
          <div className="b-top__brand">
            <img className="b-top__logo" src={logo} alt="" width={40} height={40} />
            <span className="b-top__name">د. بهاء الشيخ</span>
            <span className="b-top__role">مخ وأعصاب وطب نفسي</span>
          </div>
          <div className="b-top__act">
            {DEMO_CHIP && <span className="b-chip">نسخة تجريبية</span>}
            <a className="b-link" href="#contact">
              الحجز والاستفسار
            </a>
            <a className="b-tel" href={PHONE_HREF} dir="ltr">
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
        <div className="b-wrap">
          <div className="b-rule" />
        </div>
      </header>

      <main id="main">
        {/* ---------- hero: asymmetric, type-led, two blocks that close together ---------- */}
        <section className="b-hero">
          <div className="b-wrap">
            <p className="b-kicker">عيادة الطب النفسي · الشيخ زايد و٦ أكتوبر</p>
            <h1 className="b-h1">
              <span className="b-mask">
                <span>د. بهاء</span>
              </span>
              <span className="b-mask">
                <span>الشيخ</span>
              </span>
            </h1>
            <div className="b-hero__row">
              <div className="b-hero__lead">
                <p className="b-role-line">أخصائي المخ والأعصاب والطب النفسي</p>
                <p className="b-lead">
                  استشارة طبية وجلسات علاجية، في العيادة أو أونلاين. الحجز والاستفسار عبر سكرتارية العيادة على الرقم
                  الموضح بالأسفل.
                </p>
                <div className="b-hero__act">
                  <a className="b-btn" href={WA_HREF} rel="noopener">
                    احجز على واتساب
                  </a>
                  <a className="b-btn b-btn--ghost" href={PHONE_HREF}>
                    اتصل: <span dir="ltr">{PHONE_DISPLAY}</span>
                  </a>
                </div>
              </div>
              <div className="b-hero__aside">
              <figure className="b-portrait">
                <img
                  src={portrait}
                  alt="د. بهاء الشيخ — صورة من صفحة العيادة"
                  width={1181}
                  height={1654}
                  loading="eager"
                  decoding="async"
                />
                <figcaption>الصورة من صفحة العيادة، كما هي.</figcaption>
              </figure>
              </div>
            </div>

              <dl className="b-facts">
                <div className="b-facts__row">
                  <dt>التخصص</dt>
                  <dd>المخ والأعصاب والطب النفسي</dd>
                </div>
                <div className="b-facts__row">
                  <dt>العضوية</dt>
                  <dd>عضو الجمعية الأمريكية للطب النفسي</dd>
                </div>
                <div className="b-facts__row">
                  <dt>الفرعان</dt>
                  <dd>الشيخ زايد — ٦ أكتوبر</dd>
                </div>
                <div className="b-facts__row">
                  <dt>المواعيد</dt>
                  <dd>طوال أيام الأسبوع عدا الجمعة</dd>
                </div>
              </dl>
          </div>
        </section>

        {/* ---------- 01 · about: sticky margin note against a prose column ---------- */}
        <section className="b-chapter" id="about">
          <div className="b-wrap b-chapter__in">
            <aside className="b-note">
              <span className="b-note__num" dir="ltr">
                01
              </span>
              <span className="b-note__label">عن العيادة</span>
              <span className="b-note__line">صفحة تعريفية</span>
            </aside>
            <div className="b-body">
              <h2 className="b-h2">
                <span className="b-mask">
                  <span>عيادة تجمع المخ والأعصاب والطب النفسي في مكان واحد.</span>
                </span>
              </h2>
              <div className="b-prose">
                <p>
                  يعمل د. بهاء الشيخ في تخصص المخ والأعصاب والطب النفسي، ويستقبل المرضى في فرعين على المحور المركزي: فرع
                  الشيخ زايد وفرع ٦ أكتوبر. الحجز في الفرعين يمرّ عبر سكرتارية العيادة، وهي التي تحدد ما إذا كان الموعد
                  بالعيادة أو أونلاين.
                </p>
                <p>
                  الصفحة تعرض الخدمات الأربع كما تنشرها العيادة، وأرقام التواصل وعناوين الفرعين. أما تفاصيل الجلسة ومدتها
                  وتكلفتها فتُحدَّد مع السكرتارية عند الحجز، وليست منشورة هنا.
                </p>
              </div>
              <div className="b-rule b-rule--body" />
              <p className="b-fine">
                هذه صفحة تعريفية غير رسمية، أُعدّت للعرض فقط. لا تُجمع أي بيانات، ولا يتم حجز مواعيد من هنا.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- 02 · services as four typographic blocks ---------- */}
        <section className="b-chapter b-chapter--services" id="services">
          <div className="b-wrap b-chapter__in">
            <aside className="b-note">
              <span className="b-note__num" dir="ltr">
                02
              </span>
              <span className="b-note__label">الخدمات</span>
              <span className="b-note__line">أربع طرق للبدء</span>
            </aside>
            <div className="b-body">
              <h2 className="b-h2">
                <span className="b-mask">
                  <span>الخدمات الأربع كما هي منشورة.</span>
                </span>
              </h2>
              <div className="b-grid">
                {SERVICES.map((s) => (
                  <article className="b-svc" key={s.n}>
                    <span className="b-svc__num" dir="ltr">
                      {s.n}
                    </span>
                    <h3 className="b-svc__ar">{s.ar}</h3>
                    <span className="b-svc__en" dir="ltr">
                      {s.en}
                    </span>
                  </article>
                ))}
              </div>
              <p className="b-fine">
                المدة والسعر لا تنشرهما صفحة العيادة، وليس في هذه الصفحة أي رقم من عندها.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- pull quote: one published sentence, set large ---------- */}
        <section className="b-pull" aria-label="من صفحة العيادة">
          <div className="b-wrap">
            <blockquote className="b-pull__q">
              <span className="b-pull__mark" aria-hidden="true">
                «
              </span>
              الحجز يبدأ بمكالمة واحدة، وسكرتارية العيادة هي المسؤولة عن المواعيد في الفرعين.
            </blockquote>
            <p className="b-pull__src">من صفحة العيادة</p>
          </div>
        </section>

        {/* ---------- 03 · branches as a ledger ---------- */}
        <section className="b-chapter" id="clinics">
          <div className="b-wrap b-chapter__in">
            <aside className="b-note">
              <span className="b-note__num" dir="ltr">
                03
              </span>
              <span className="b-note__label">العيادات</span>
              <span className="b-note__line">فرعان</span>
            </aside>
            <div className="b-body">
              <h2 className="b-h2">
                <span className="b-mask">
                  <span>فرعان على المحور المركزي.</span>
                </span>
              </h2>
              <div className="b-branches">
                {BRANCHES.map((br) => (
                  <div className="b-branch" key={br.city}>
                    <h3 className="b-branch__city">{br.city}</h3>
                    {br.lines.map((l) => (
                      <p className="b-branch__line" key={l}>
                        {l}
                      </p>
                    ))}
                    <p className="b-branch__note">
                      {br.note}
                      {br.phone ? (
                        <>
                          {" "}
                          <a className="b-branch__tel" href="tel:+201011269078" dir="ltr">
                            {br.phone}
                          </a>
                        </>
                      ) : null}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 04 · hours ---------- */}
        <section className="b-chapter" id="hours">
          <div className="b-wrap b-chapter__in">
            <aside className="b-note">
              <span className="b-note__num" dir="ltr">
                04
              </span>
              <span className="b-note__label">المواعيد</span>
              <span className="b-note__line">كما هي منشورة</span>
            </aside>
            <div className="b-body">
              <p className="b-hours">مفتوح طوال أيام الأسبوع — عدا الجمعة</p>
              <p className="b-fine">
                هذا كل ما تنشره صفحة العيادة عن المواعيد. يُفضَّل تأكيد اليوم والساعة هاتفيًا قبل الحضور.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- 05 · contact ---------- */}
        <section className="b-chapter b-chapter--contact" id="contact">
          <div className="b-wrap b-chapter__in">
            <aside className="b-note">
              <span className="b-note__num" dir="ltr">
                05
              </span>
              <span className="b-note__label">التواصل</span>
              <span className="b-note__line">الحجز والاستفسار</span>
            </aside>
            <div className="b-body">
              <h2 className="b-h2">
                <span className="b-mask">
                  <span>سكرتارية العيادة.</span>
                </span>
              </h2>
              <ul className="b-contact">
                <li>
                  <span className="b-contact__k">واتساب — الحجز</span>
                  <a className="b-contact__v" href={WA_HREF} rel="noopener" dir="ltr">
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <span className="b-contact__k">اتصال</span>
                  <a className="b-contact__v" href={PHONE_HREF} dir="ltr">
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <span className="b-contact__k">الشيخ زايد — الاثنين والخميس</span>
                  <a className="b-contact__v" href="tel:+201011269078" dir="ltr">
                    0101 126 9078
                  </a>
                </li>
                <li>
                  <span className="b-contact__k">البريد الإلكتروني</span>
                  <a className="b-contact__v" href={`mailto:${MAIL}`} dir="ltr">
                    {MAIL}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="b-foot">
        <div className="b-wrap">
          <div className="b-rule" />
          <div className="b-foot__in">
            <p>د. بهاء الشيخ — مخ وأعصاب وطب نفسي · الشيخ زايد و٦ أكتوبر</p>
            <p className="b-fine">
              صفحة تعريفية غير رسمية، غير تابعة للعيادة. المحتوى مأخوذ من صفحة العيادة المنشورة، ولا تُستخدم هنا صور أو
              شعار من عندها.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
