import { useEffect, useState } from "react";

type Screen = 1 | 2 | 3 | 4 | 5;

const roles = [
  "مصمم واجهات وتجربة مستخدم (UI/UX Designer)",
  "باحث تجربة مستخدم (UX Researcher)",
  "مصمم منتجات رقمية (Product Designer)",
  "مصمم واجهات مستخدم (UI Designer)",
];

const answers = [
  "بعد ما يخلص المبرمجون بناء التطبيق بالكامل",
  "قبل إطلاق التطبيق بيوم واحد للتأكد من خلوه من الأخطاء",
  "من مرحلة النماذج الأولية البسيطة (Wireframes)",
  "فقط إذا اشتكى العملاء من صعوبة الاستخدام",
];

const skills = [
  { label: "تصميم الواجهات والأنظمة", value: 80, color: "#16A34A" },
  { label: "أبحاث المستخدم", value: 75, color: "#2563EB" },
  { label: "بناء النماذج الأولية", value: 65, color: "#3B82F6" },
  { label: "اختبار قابلية الاستخدام", value: 35, color: "#EA580C" },
];

function ArrowBack() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function Check({ small = false }: { small?: boolean }) {
  return (
    <span className={small ? "check check--small" : "check"} aria-hidden="true">
      <svg viewBox="0 0 20 20">
        <path d="m5 10 3.2 3.2L15 6.8" />
      </svg>
    </span>
  );
}

function Brand() {
  return (
    <div className="brand">
      <img src="/assets/wudooh-wordmark.svg" alt="وضوح" />
    </div>
  );
}

function AppHeader({
  onBack,
  action,
}: {
  onBack?: () => void;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <header className="app-header">
      <Brand />
      {onBack && (
        <button className="icon-button" onClick={onBack} aria-label="رجوع">
          <ArrowBack />
        </button>
      )}
      {action && (
        <button className="quiet-action" onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </header>
  );
}

function Journey({ stage }: { stage: 1 | 2 | 3 }) {
  const items = ["١. بياناتك", "٢. التقييم", "٣. نتيجتك"];
  return (
    <div className="journey" aria-label="مراحل الرحلة">
      {items.map((item, index) => (
        <div className="journey-item" key={item}>
          <span
            className={`${index + 1 === stage ? "is-current" : ""} ${
              index + 1 < stage ? "is-done" : ""
            }`}
          >
            {index + 1 < stage && <Check small />}
            {item}
          </span>
          {index < items.length - 1 && <i>←</i>}
        </div>
      ))}
    </div>
  );
}

function PrimaryButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button className="primary-button" onClick={onClick}>
      {children}
    </button>
  );
}

function Welcome({ next }: { next: () => void }) {
  return (
    <section className="screen welcome-screen">
      <div className="welcome-brand">
        <Brand />
      </div>

      <main className="welcome-main">
        <div className="mark-orbit" aria-hidden="true">
          <span className="welcome-icon-clip">
            <img src="/assets/wudooh-mark.svg" alt="" />
          </span>
        </div>
        <p className="eyebrow">خطوتك الأولى نحو وظيفة أوضح</p>
        <h1>أهلاً فيك في وضوح</h1>
        <p className="welcome-copy">
          اعرف جاهزيتك الحقيقية لوظيفة <bdi>UX/UI</bdi>، وش المهارات اللي ناقصتك، وكيف تكملها قبل ما
          تقدم.
        </p>
        <div className="mini-benefits">
          <span>
            <Check small /> خطة واضحة
          </span>
          <i />
          <span>بدون كتابة</span>
          <i />
          <span>نتيجة فورية</span>
        </div>
      </main>

      <footer className="screen-footer welcome-footer">
        <PrimaryButton onClick={next}>ابدأ التقييم</PrimaryButton>
        <p>يستغرق دقيقتين فقط • ٥ أسئلة سريعة</p>
      </footer>
    </section>
  );
}

function RoleSetup({ next, back }: { next: () => void; back: () => void }) {
  const [tab, setTab] = useState<"role" | "job">("role");
  const [role, setRole] = useState(0);
  const [fileChanged, setFileChanged] = useState(false);

  return (
    <section className="screen setup-screen">
      <AppHeader onBack={back} />
      <Journey stage={1} />
      <div className="content-scroll setup-content">
        <div className="section-heading">
          <p className="eyebrow">خلّنا نحدد نقطة البداية</p>
          <h1>حدد هدفك الوظيفي</h1>
          <p>اختر الدور الأقرب لك، وبنخصص التقييم عليه.</p>
        </div>

        <div className="tabs" role="tablist">
          <button
            className={tab === "role" ? "active" : ""}
            onClick={() => setTab("role")}
            role="tab"
            aria-selected={tab === "role"}
          >
            اختر مسمى وظيفي
          </button>
          <button
            className={tab === "job" ? "active" : ""}
            onClick={() => setTab("job")}
            role="tab"
            aria-selected={tab === "job"}
          >
            الصق إعلان الوظيفة
          </button>
        </div>

        {tab === "role" ? (
          <div className="options" aria-label="المسميات الوظيفية">
            {roles.map((item, index) => (
              <button
                key={item}
                className={`option ${role === index ? "selected" : ""}`}
                onClick={() => setRole(index)}
              >
                <span className="radio">{role === index && <Check small />}</span>
                <span>{item}</span>
              </button>
            ))}
          </div>
        ) : (
          <textarea
            className="job-textarea"
            placeholder="الصق نص إعلان الوظيفة هنا..."
            aria-label="إعلان الوظيفة"
          />
        )}

        <div className="upload-section">
          <div className="field-title">
            <h2>
              السيرة الذاتية <bdi>(PDF)</bdi>
            </h2>
            <span>مرفق مطلوب</span>
          </div>
          <div className="upload-box">
            <span className="file-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
                <path d="M14 3v5h5" />
              </svg>
            </span>
            <span>
              <strong>{fileChanged ? "سيرة_وضوح_محدثة.pdf" : "سيرة_خريج_UX.pdf"}</strong>
              <small>تم التحميل بنجاح · 420 KB</small>
            </span>
            <button onClick={() => setFileChanged((value) => !value)}>تغيير</button>
          </div>
        </div>
      </div>
      <footer className="screen-footer">
        <PrimaryButton onClick={next}>التالي ←</PrimaryButton>
      </footer>
    </section>
  );
}

function Quiz({ next, back }: { next: () => void; back: () => void }) {
  const [answer, setAnswer] = useState(0);
  return (
    <section className="screen quiz-screen">
      <AppHeader onBack={back} />
      <Journey stage={2} />
      <div className="content-scroll quiz-content">
        <div className="progress-meta">
          <span>اختبار الجاهزية العملي</span>
          <strong>٣ من ٥</strong>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={60}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span style={{ width: "60%" }} />
        </div>
        <p className="question-number">السؤال الثالث</p>
        <h1>
          متى يعتبر الوقت المثالي لبدء اختبار قابلية الاستخدام <bdi>(Usability Testing)</bdi>؟
        </h1>
        <div className="options answer-options">
          {answers.map((item, index) => (
            <button
              key={item}
              className={`option ${answer === index ? "selected" : ""}`}
              onClick={() => setAnswer(index)}
            >
              <span className="radio">{answer === index && <Check small />}</span>
              <span>{item}</span>
            </button>
          ))}
        </div>
      </div>
      <footer className="screen-footer">
        <PrimaryButton onClick={next}>التالي ←</PrimaryButton>
      </footer>
    </section>
  );
}

function Analysis({ done }: { done: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(done, 2500);
    return () => window.clearTimeout(timer);
  }, [done]);

  return (
    <section className="screen analysis-screen">
      <Brand />
      <div className="analysis-card surface-card">
        <div className="loader" aria-label="جاري التحليل">
          <img src="/assets/wudooh-glyph.svg" alt="" />
        </div>
        <h1>جاري تحليل جاهزيتك...</h1>
        <p>
          نطابق سيرتك الذاتية وإجاباتك مع متطلبات سوق العمل السعودي لوظيفة <bdi>UI/UX Designer</bdi>
          .
        </p>
        <div className="loading-line">
          <span />
        </div>
        <small>نبني لك خطة واضحة ومخصصة</small>
      </div>
    </section>
  );
}

function ScoreRing() {
  return (
    <div className="score-ring">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="50" />
        <circle className="score-value" cx="60" cy="60" r="50" pathLength="100" />
      </svg>
      <div>
        <strong>٦٨٪</strong>
        <span>نسبة الجاهزية</span>
      </div>
    </div>
  );
}

function Results({ restart }: { restart: () => void }) {
  const [open, setOpen] = useState<"priority" | "prototype" | null>("priority");

  return (
    <section className="screen results-screen">
      <AppHeader action={{ label: "فحص وظيفة جديدة", onClick: restart }} />
      <Journey stage={3} />
      <main className="results-scroll">
        <div className="surface-card result-summary">
          <ScoreRing />
          <span className="status-badge">جاهزيتك: جيدة</span>
          <h1>أنت قريب من الجاهزية</h1>
          <p>
            مستواك ممتاز في الأساسيات، لكن تحتاج تقوية في اختبار قابلية الاستخدام قبل التقديم على
            الوظيفة.
          </p>
        </div>

        <div className="surface-card skills-card">
          <div className="card-heading">
            <span className="heading-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 20V10m6 10V4m6 16v-7m4 7H2" />
              </svg>
            </span>
            <div>
              <h2>تفصيل مهاراتك للوظيفة</h2>
              <p>مقارنة بمتطلبات الدور المستهدف</p>
            </div>
          </div>
          <div className="skill-list">
            {skills.map((skill) => (
              <div className="skill" key={skill.label}>
                <div>
                  <span>{skill.label}</span>
                  <strong style={{ color: skill.color }}>{skill.value}٪</strong>
                </div>
                <i>
                  <span
                    style={{
                      width: `${skill.value}%`,
                      backgroundColor: skill.color,
                    }}
                  />
                </i>
              </div>
            ))}
          </div>
        </div>

        <div className="gaps-heading">
          <p className="eyebrow">خطة مخصصة لك</p>
          <h2>خطة سد الفجوات</h2>
          <p>ابدأ بالأولوية القصوى، ثم انتقل للمهارة التالية.</p>
        </div>

        <div className={`accordion ${open === "priority" ? "open" : ""}`}>
          <button
            className="accordion-trigger"
            onClick={() => setOpen(open === "priority" ? null : "priority")}
            aria-expanded={open === "priority"}
          >
            <span className="priority-number">١</span>
            <span>
              <small>الأولوية القصوى</small>
              <strong>اختبار قابلية الاستخدام</strong>
            </span>
            <i>⌄</i>
          </button>
          <div className="accordion-content">
            <div className="plan-block warning-block">
              <Check />
              <div>
                <h3>سبب الفجوة</h3>
                <p>
                  اخترت بدء الاختبار بعد اكتمال البرمجة، بينما الأفضل البدء من النماذج الأولية{" "}
                  <bdi>(Wireframes)</bdi> لتكتشف المشاكل بدري.
                </p>
              </div>
            </div>
            <div className="plan-block">
              <Check />
              <div>
                <h3>خطوات التطوير</h3>
                <div className="steps">
                  <span>
                    <b>١</b> تعلّم
                  </span>
                  <i>←</i>
                  <span>
                    <b>٢</b> طبّق
                  </span>
                  <i>←</i>
                  <span>
                    <b>٣</b> أثبت
                  </span>
                </div>
              </div>
            </div>
            <div className="plan-block">
              <Check />
              <div>
                <h3>مصادر التطوير</h3>
                <p>دليل مبادئ الاختبار · قالب جلسة بحث · تمرين عملي قصير</p>
              </div>
            </div>
          </div>
        </div>

        <div className={`accordion compact ${open === "prototype" ? "open" : ""}`}>
          <button
            className="accordion-trigger"
            onClick={() => setOpen(open === "prototype" ? null : "prototype")}
            aria-expanded={open === "prototype"}
          >
            <span className="priority-number secondary">٢</span>
            <span>
              <small>الأولوية التالية</small>
              <strong>
                بناء النماذج التفاعلية <bdi>(Prototyping)</bdi>
              </strong>
            </span>
            <i>⌄</i>
          </button>
          <div className="accordion-content">
            <div className="plan-block">
              <Check />
              <div>
                <h3>هدف التطوير</h3>
                <p>حوّل تدفقاتك الأساسية إلى نموذج قابل للنقر والاختبار.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="result-actions">
          <PrimaryButton onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            أعد القياس بعد التطوير
          </PrimaryButton>
          <button className="secondary-button" onClick={() => window.print()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" />
            </svg>
            حفظ الخطة كـ <bdi>PDF</bdi>
          </button>
        </div>
      </main>
    </section>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>(1);
  const go = (target: Screen) => setScreen(target);

  return (
    <div className="prototype-stage">
      <div className="phone-shell">
        <div className="phone-speaker" aria-hidden="true" />
        <div className="screen-transition" key={screen} dir="rtl">
          {screen === 1 && <Welcome next={() => go(2)} />}
          {screen === 2 && <RoleSetup next={() => go(3)} back={() => go(1)} />}
          {screen === 3 && <Quiz next={() => go(4)} back={() => go(2)} />}
          {screen === 4 && <Analysis done={() => go(5)} />}
          {screen === 5 && <Results restart={() => go(2)} />}
        </div>
      </div>
      <p className="prototype-note">نموذج وضوح التفاعلي · 393 × 852</p>
    </div>
  );
}
