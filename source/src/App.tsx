import { useEffect, useRef } from 'react';
import portrait from './photos/portrait.jpg';
import calm from './photos/calm.jpg';
import logo from './photos/logo.png';

const WA = 'https://wa.me/201111876876?text=' + encodeURIComponent('السلام عليكم، أرغب في حجز موعد مع د. بهاء الشيخ.');
const MAP_ZAYED = 'https://maps.app.goo.gl/avRAiNDgR4Fm3ouVA';
const MAP_OCT = 'https://maps.app.goo.gl/vuZeQp61mLJxxtjXA';

const services = [
    { ar: 'استشارة طبية', en: 'Medical consultation' },
    { ar: 'جلسة علاجية', en: 'Therapy session' },
    { ar: 'كشف بالعيادة', en: 'Clinic visit' },
    { ar: 'جلسات أونلاين', en: 'Online sessions' },
];

function Orb() {
    const ref = useRef<HTMLCanvasElement | null>(null);
    useEffect(() => {
        const cv = ref.current;
        if (!cv) return;
        const ctx = cv.getContext('2d');
        if (!ctx) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        let w = 0;
        let h = 0;
        let raf = 0;
        const N = 640;
        const pts: { x: number; y: number; z: number }[] = [];
        for (let i = 0; i < N; i++) {
            const y = 1 - (i / (N - 1)) * 2;
            const r = Math.sqrt(Math.max(0, 1 - y * y));
            const th = i * 2.399963;
            pts.push({ x: Math.cos(th) * r, y, z: Math.sin(th) * r });
        }
        const ring: { x: number; y: number; z: number }[] = [];
        for (let i = 0; i < 96; i++) {
            const a = (i / 96) * Math.PI * 2;
            ring.push({ x: Math.cos(a), y: 0, z: Math.sin(a) });
        }
        const resize = () => {
            const rect = cv.getBoundingClientRect();
            w = rect.width;
            h = rect.height;
            cv.width = Math.round(w * dpr);
            cv.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        window.addEventListener('resize', resize);
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const project = (p: { x: number; y: number; z: number }, a: number, b: number, cx: number, cy: number, R: number) => {
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const cb = Math.cos(b);
            const sb = Math.sin(b);
            const x1 = p.x * ca - p.z * sa;
            const z1 = p.x * sa + p.z * ca;
            const y1 = p.y * cb - z1 * sb;
            const z2 = p.y * sb + z1 * cb;
            const k = 1 / (1.75 - z2 * 0.62);
            return { sx: cx + x1 * R * k * 1.72, sy: cy + y1 * R * k * 1.72, z: z2, k };
        };
        const draw = (t: number) => {
            const a = reduce ? 0.7 : t / 11000;
            const b = reduce ? 0.22 : 0.26 + Math.sin(t / 9000) * 0.3;
            ctx.clearRect(0, 0, w, h);
            const cx = w / 2;
            const cy = h / 2;
            const R = Math.min(w, h) * 0.47;
            for (let ring_i = 0; ring_i < 3; ring_i++) {
                const tilt = 0.5 + ring_i * 0.55;
                ctx.beginPath();
                ring.forEach((p, i) => {
                    const p2 = { x: p.x, y: p.y * Math.cos(tilt) - p.z * Math.sin(tilt), z: p.y * Math.sin(tilt) + p.z * Math.cos(tilt) };
                    const q = project(p2, a * 0.6, b, cx, cy, R * 1.06);
                    if (i === 0) ctx.moveTo(q.sx, q.sy);
                    else ctx.lineTo(q.sx, q.sy);
                });
                ctx.closePath();
                ctx.strokeStyle = ring_i === 1 ? 'rgba(232,96,84,0.34)' : 'rgba(160,196,255,0.26)';
                ctx.lineWidth = 1;
                ctx.stroke();
            }
            const proj = pts.map((p) => project(p, a, b, cx, cy, R));
            proj.sort((p, q) => p.z - q.z);
            proj.forEach((p, i) => {
                const depth = (p.z + 1) / 2;
                const rr = 0.9 + depth * 2.5;
                ctx.beginPath();
                ctx.arc(p.sx, p.sy, rr, 0, Math.PI * 2);
                ctx.fillStyle =
                    i % 19 === 0
                        ? 'rgba(238,104,90,' + (0.4 + depth * 0.6).toFixed(3) + ')'
                        : 'rgba(186,212,255,' + (0.2 + depth * 0.62).toFixed(3) + ')';
                ctx.fill();
            });
            if (!reduce) raf = requestAnimationFrame(draw);
        };
        if (reduce) draw(0);
        else raf = requestAnimationFrame(draw);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('resize', resize);
        };
    }, []);
    return <canvas className="bh-orb" ref={ref} aria-hidden="true" />;
}

export function App() {
    return (
        <div className="bh-page">
            <div className="bh-grain" aria-hidden="true" />

            <header className="bh-top">
                <div className="bh-top__inner">
                    <a className="bh-brand" href="#top">
                        <img className="bh-brand__logo" src={logo} alt="شعار عيادة د. بهاء الشيخ" />
                        <span className="bh-brand__txt">
                            <strong>د. بهاء الشيخ</strong>
                            <em>مخ وأعصاب وطب نفسي</em>
                        </span>
                    </a>
                    <nav className="bh-nav">
                        <a href="#services">الخدمات</a>
                        <a href="#branches">العيادات</a>
                        <a href="#hours">المواعيد</a>
                        <a href="#contact">التواصل</a>
                    </nav>
                    <a className="bh-call" href={'tel:' + '01111876876'}>
                        <span className="bh-num">0111 187 6876</span>
                    </a>
                </div>
            </header>

            <main id="top">
                <section className="bh-hero">
                    <div className="bh-hero__glow" aria-hidden="true" />
                    <div className="bh-hero__inner">
                        <div className="bh-hero__text">
                            <p className="bh-eyebrow">عيادة الطب النفسي — الشيخ زايد و٦ أكتوبر</p>
                            <h1 className="bh-h1">
                                <span className="bh-h1__line">عيادة</span>
                                <span className="bh-h1__line bh-h1__line--big">د. بهاء الشيخ</span>
                            </h1>
                            <p className="bh-role">أخصائي المخ والأعصاب والطب النفسي</p>
                            <p className="bh-cred">عضو الجمعية الأمريكية للطب النفسي</p>
                            <p className="bh-lede">
                                استشارة طبية وجلسات علاجية، في العيادة أو أونلاين. الحجز والاستفسار عبر سكرتارية
                                العيادة على الرقم الموضح بالأسفل.
                            </p>
                            <div className="bh-cta">
                                <a className="bh-btn bh-btn--solid" href={WA}>
                                    احجز على واتساب
                                </a>
                                <a className="bh-btn bh-btn--ghost" href="tel:01111876876">
                                    اتصل: <span className="bh-num">0111 187 6876</span>
                                </a>
                            </div>
                            <p className="bh-fine">صفحة تعريفية غير رسمية — لا تُجمع أي بيانات ولا يتم حجز مواعيد من هنا.</p>
                        </div>

                        <div className="bh-hero__stage">
                            <Orb />
                            <figure className="bh-arch">
                                <img src={portrait} alt="صورة د. بهاء الشيخ من صفحة العيادة الرسمية" />
                                <figcaption>
                                    <strong>د. بهاء الشيخ</strong>
                                    <span>أخصائي المخ والأعصاب والطب النفسي</span>
                                </figcaption>
                            </figure>
                        </div>
                    </div>
                    <div className="bh-ticker" aria-hidden="true">
                        <div className="bh-ticker__track">
                            <span>استشارة طبية</span><i />
                            <span>جلسة علاجية</span><i />
                            <span>كشف بالعيادة</span><i />
                            <span>جلسات أونلاين</span><i />
                            <span>الشيخ زايد</span><i />
                            <span>٦ أكتوبر</span><i />
                            <span>استشارة طبية</span><i />
                            <span>جلسة علاجية</span><i />
                            <span>كشف بالعيادة</span><i />
                            <span>جلسات أونلاين</span><i />
                            <span>الشيخ زايد</span><i />
                            <span>٦ أكتوبر</span><i />
                        </div>
                    </div>
                </section>

                <section className="bh-services" id="services">
                    <div className="bh-wrap">
                        <div className="bh-sec-head">
                            <p className="bh-kicker">الخدمات</p>
                            <h2 className="bh-h2">أربع طرق للبدء</h2>
                            <p className="bh-sec-note">
                                الخدمات الأربع كما هي منشورة على صفحة العيادة. التفاصيل والمدة والسعر تُحدد مع
                                السكرتارية عند الحجز.
                            </p>
                        </div>
                        <ul className="bh-cards">
                            {services.map((s, i) => (
                                <li className="bh-card" key={s.ar}>
                                    <span className="bh-card__num">{String(i + 1).padStart(2, '0')}</span>
                                    <h3 className="bh-card__ar">{s.ar}</h3>
                                    <p className="bh-card__en">{s.en}</p>
                                    <span className="bh-card__rule" aria-hidden="true" />
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="bh-quiet" aria-label="صورة من صفحة العيادة">
                    <div className="bh-quiet__img">
                        <img src={calm} alt="صورة زهرة الهندباء من صفحة العيادة الرسمية" />
                    </div>
                    <div className="bh-quiet__txt">
                        <p className="bh-kicker">خطوة أولى</p>
                        <h2 className="bh-h2 bh-h2--light">الحجز يبدأ بمكالمة واحدة</h2>
                        <p>
                            سكرتارية العيادة هي المسؤولة عن المواعيد في الفرعين، وعن تحديد ما إذا كان الموعد
                            بالعيادة أو أونلاين.
                        </p>
                        <a className="bh-btn bh-btn--light" href={WA}>
                            راسل العيادة على واتساب
                        </a>
                    </div>
                </section>

                <section className="bh-branches" id="branches">
                    <div className="bh-wrap">
                        <div className="bh-sec-head">
                            <p className="bh-kicker">العيادات</p>
                            <h2 className="bh-h2">فرعان</h2>
                        </div>
                        <div className="bh-branch-grid">
                            <article className="bh-branch">
                                <h3>الشيخ زايد</h3>
                                <p className="bh-branch__addr">
                                    المحور المركزي — توين تاور، مبنى C، الدور الثالث، رقم N
                                    <br />
                                    (المصري ميديكال سنتر)
                                </p>
                                <a className="bh-link" href={MAP_ZAYED} target="_blank" rel="noreferrer">
                                    الموقع على خرائط جوجل
                                </a>
                            </article>
                            <article className="bh-branch">
                                <h3>٦ أكتوبر</h3>
                                <p className="bh-branch__addr">
                                    المحور المركزي — برج الأطباء (١)، الدور الثاني
                                    <br />
                                    (بروكير كلينك)
                                </p>
                                <a className="bh-link" href={MAP_OCT} target="_blank" rel="noreferrer">
                                    الموقع على خرائط جوجل
                                </a>
                            </article>
                        </div>
                    </div>
                </section>

                <section className="bh-hours" id="hours">
                    <div className="bh-wrap bh-hours__inner">
                        <div>
                            <p className="bh-kicker">المواعيد</p>
                            <h2 className="bh-h2">مفتوح طوال أيام الأسبوع</h2>
                        </div>
                        <div className="bh-hours__card">
                            <p className="bh-hours__big">عدا الجمعة</p>
                            <p className="bh-hours__note">
                                هذا كل ما تنشره صفحة العيادة عن المواعيد. يُفضّل تأكيد اليوم والساعة هاتفيًا
                                قبل الحضور.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="bh-contact" id="contact">
                    <div className="bh-wrap">
                        <div className="bh-sec-head">
                            <p className="bh-kicker">التواصل</p>
                            <h2 className="bh-h2">الحجز والاستفسار</h2>
                        </div>
                        <div className="bh-contact__grid">
                            <a className="bh-tile" href={WA}>
                                <span className="bh-tile__k">واتساب — الحجز</span>
                                <strong>0111 187 6876</strong>
                                <em>سكرتارية العيادة</em>
                            </a>
                            <a className="bh-tile" href="tel:01111876876">
                                <span className="bh-tile__k">اتصال</span>
                                <strong>0111 187 6876</strong>
                                <em>سكرتارية العيادة</em>
                            </a>
                            <a className="bh-tile" href="tel:01011269078">
                                <span className="bh-tile__k">الشيخ زايد — الاثنين والخميس</span>
                                <strong>0101 126 9078</strong>
                                <em>الرقم المنشور مع عنوان الفرع</em>
                            </a>
                            <a className="bh-tile" href="mailto:drbahaa2020@outlook.com">
                                <span className="bh-tile__k">البريد الإلكتروني</span>
                                <strong className="bh-tile__mail">drbahaa2020@outlook.com</strong>
                                <em>من صفحة العيادة</em>
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="bh-foot">
                <p>صفحة تعريفية غير رسمية — الصور والشعار من صفحة العيادة الرسمية.</p>
            </footer>
        </div>
    );
}
