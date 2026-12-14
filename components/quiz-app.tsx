'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, Clock3, Sparkles, X } from 'lucide-react'
import WeeklyExam from '@/components/weekly-exam'

type Question = {
  type: 'اختيار من متعدد' | 'صح / غلط'
  text: string
  options: string[]
  correct: number
  explanation: string
}

const questions: Question[] = [
  {
    type: 'اختيار من متعدد',
    text: 'ما القاعدة العملية الأساسية لفهم دور الذكاء الاصطناعي وفق محتوى المحاضرة؟',
    options: [
      'يضيف معرفة جديدة بالكامل من الصفر ويعوّض نقص الخبرة السابقة.',
      'يضاعف ما يمتلكه المستخدم من مهارة وحكم—بما في ذلك أخطاؤه—أكثر مما يضيف من الصفر.',
      'يحل محل الحكم البشري في تقييم المخاطر واتخاذ القرارات النهائية.',
      'يضمن صحة المعلومة تلقائياً متى كانت صياغة الإجابة لغوية وسلسة.',
    ],
    correct: 1,
    explanation: 'الذكاء الاصطناعي يسرّع ويوسّع قدرات المستخدم الحالية (ومعه أخطاؤه إذا لم يُضبط)، لذا يبدأ الاستخدام الآمن بفهم حدوده ونقاط فشله.',
  },
  {
    type: 'اختيار من متعدد',
    text: 'ما السبب الرئيسي لظهور «الهلوسة» (تقديم معلومة غير صحيحة بثقة) في النماذج اللغوية الكبيرة؟',
    options: [
      'تعمّد النموذج اختلاق إجابات بديلة عند غياب الاتصال بالإنترنت.',
      'عمله بتوليد المقطع (Token) الأكثر احتمالاً إحصائياً بناءً على ما سبقه، دون توقف للتحقق من الحقيقة أو مصدر موثق.',
      'محدودية حجم الخط أو طول الجملة داخل واجهة المحادثة.',
      'استخدامه نماذج تنبؤية مخصصة للأرقام بدلاً من النصوص.',
    ],
    correct: 1,
    explanation: 'النموذج يتنبأ بالتكملة الأكثر احتمالاً لغوياً وإحصائياً ولا يمتلك آلية توقف في منتصف الجملة للتحقق من صحة المعلومة أو مصدرها.',
  },
  {
    type: 'اختيار من متعدد',
    text: 'ما الأداة الأنسب لإجراء حسابات رقمية وتحليلات على ملفات جداول البيانات مثل CSV أو Excel بدقة قابلة للمراجعة؟',
    options: [
      'الاعتماد على شات بوت عام ليحسب المجموع في ذهنه من نص منسوخ.',
      'استخدام أداة أو بيئة تكتب وتنفّذ كوداً أو معادلات قابلة للمراجعة (مثل Excel أو Google Sheets أو Julius AI).',
      'إضافة عبارة «أنت خبير مالي» في بداية الأمر النصي داخل شات بوت عام.',
      'الاكتفاء بطلب تلخيص سريع للنص دون أي أرقام أو مراجع.',
    ],
    correct: 1,
    explanation: 'القاعدة العملية في المحاضرة هي «دع الآلات الحاسبة تحسب» عبر معادلات أو كود قابل للمراجعة لا عبر الحساب الذهني داخل النموذج.',
  },
  {
    type: 'اختيار من متعدد',
    text: 'ما الإجراء الأكثر ملاءمة عند العمل على مستند أو ملف خاص بك وتريد من النموذج الاعتماد عليه فقط دون تخمين؟',
    options: [
      'إلزامه بالاعتماد على النص المرفق فقط مع تحديد قاعدة صريحة لكتابة علامة غياب المعلومة (مثل not_stated أو «غير مذكور») وطلب اقتباس حرفي ورقم الصفحة.',
      'تركه يدمج معلوماته العامة مع الملف دون قيود حتى تكون الإجابة أطول.',
      'رفع ملفات سرية أو كلمات مرور إلى أدوات عامة أو نسخ غير موثوقة لتسريع النتيجة.',
      'دمج جميع المهام (الاستخراج، والتحقق، والتفسير، والقرار النهائي) في أمر واحد ضخم.',
    ],
    correct: 0,
    explanation: 'التأصيل (Grounding) يتطلب حصر المصدر، وتحديد ما يُكتب عند غياب المعلومة، والتحقق من الاقتباس وموضعه.',
  },
  {
    type: 'صح / غلط',
    text: 'تُعد «المسؤولية» القانونية أو المالية عن القرار النهائي والتوقيع عليه من الطبقات التي تظل حكراً على الإنسان ولا يتحملها الذكاء الاصطناعي.',
    options: ['صح', 'غلط'],
    correct: 0,
    explanation: 'الطبقات الأربع التي تظل حكراً على الإنسان هي: التنبؤ، والحكم والتقييم، والدليل، والمسؤولية.',
  },
  {
    type: 'صح / غلط',
    text: 'إذا كنت في مرحلة اختبار رسمي على بيانات محجوزة، فمن الممارسات الصحيحة تعديل الـ Prompt واعتبار النتيجة جزءاً من نفس الاختبار السابق دون تسجيل نسخة جديدة.',
    options: ['صح', 'غلط'],
    correct: 1,
    explanation: 'عند تعديل الـ Prompt في مرحلة اختبار رسمي يجب تسجيل نسخة جديدة وإعادة الاختبار من البداية، وليس اعتباره نفس الاختبار.',
  },
  {
    type: 'صح / غلط',
    text: 'كتابة مسودتك الأولى بنفسك أولاً ثم الاستعانة بالذكاء الاصطناعي للنقد أو التنظيم أو التنقيح تساعد في الحفاظ على أسلوبك ونبرة صوتك وتجنب الكلام العام «المحفوظ».',
    options: ['صح', 'غلط'],
    correct: 0,
    explanation: 'البدء بالصياغة البشرية للمسودة ثم استخدام الذكاء الاصطناعي كأداة مساعدة للمراجعة أو الهيكلة يحدّ من «الطلاقة الفارغة» ويحافظ على صوت الكاتب.',
  },
]

const letters = ['أ', 'ب', 'ج', 'د']
const formatTime = (seconds: number) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
const demoClassmates = [
  { name: 'ليان يوسف', score: 7, elapsed: 74 },
  { name: 'عمر خالد', score: 7, elapsed: 95 },
  { name: 'نورة فيصل', score: 6, elapsed: 110 },
  { name: 'راكان أحمد', score: 6, elapsed: 148 },
  { name: 'جود محمد', score: 5, elapsed: 180 },
  { name: 'سارة عبدالله', score: 5, elapsed: 205 },
  { name: 'فيصل ناصر', score: 4, elapsed: 240 },
  { name: 'دانة علي', score: 3, elapsed: 275 },
]

export default function QuizApp() {
  const [screen, setScreen] = useState<'intro' | 'quiz' | 'results'>('intro')
  const [activeTab, setActiveTab] = useState<'quiz' | 'weekly-exam'>('quiz')
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null))
  const [current, setCurrent] = useState(0)
  const [remaining, setRemaining] = useState(600)
  const [elapsed, setElapsed] = useState(0)

  const score = answers.reduce<number>((total, answer, index) => total + (answer === questions[index].correct ? 1 : 0), 0)
  const demoRanking = [...demoClassmates, { name: 'أنت', score, elapsed }].sort((first, second) => second.score - first.score || first.elapsed - second.elapsed)
  const learnerRank = demoRanking.findIndex((participant) => participant.name === 'أنت') + 1

  function startQuiz() {
    setAnswers(Array(questions.length).fill(null))
    setCurrent(0)
    setRemaining(600)
    setElapsed(0)
    setScreen('quiz')
  }

  function submitQuiz() {
    setElapsed(600 - remaining)
    setScreen('results')
  }

  useEffect(() => {
    if (screen !== 'quiz') return
    if (remaining <= 0) {
      submitQuiz()
      return
    }
    const timer = window.setInterval(() => setRemaining((time) => Math.max(0, time - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [screen, remaining])

  const timeTone = remaining < 30 ? 'timer-danger' : remaining < 120 ? 'timer-warning' : ''
  const activeQuestion = questions[current]

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/95">
        <div className="mx-auto flex min-h-[76px] max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <img className="size-10 rounded-xl border border-border object-cover" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/kreninLogo-T5MVmDvSullL0xBd22FitQM7vrBwyn.png" alt="شعار Krenin" />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-muted-foreground sm:text-sm"><span className="font-jakarta" dir="ltr">Krenin</span> <span className="mx-1 text-border">/</span> مساحة التعلّم</p>
              <p className="mt-0.5 truncate text-sm font-bold sm:text-base">اختبار أساسيات الذكاء الاصطناعي</p>
            </div>
          </div>
          {activeTab === 'quiz' && <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div dir="ltr" className="rounded-full bg-accent px-3 py-1.5 text-sm font-bold text-accent-foreground" aria-live="polite">
              {screen === 'intro' ? '1 / 7' : `${current + 1} / 7`}
            </div>
            <div className={`flex min-h-10 items-center gap-2 rounded-xl border border-border bg-card px-3 ${timeTone}`} aria-label={`الوقت المتبقي ${formatTime(remaining)}`}>
              <Clock3 className="size-4" aria-hidden="true" />
              <span className="font-mono text-sm font-bold tabular-nums" dir="ltr">{formatTime(remaining)}</span>
            </div>
          </div>}
        </div>
        <nav className="mx-auto flex max-w-5xl gap-2 px-4 pb-3 sm:px-6" role="tablist" aria-label="اختيار الاختبار">
          <button id="quiz-tab" type="button" role="tab" aria-selected={activeTab === 'quiz'} aria-controls="quiz-panel" onClick={() => setActiveTab('quiz')} className={`min-h-11 rounded-xl px-5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${activeTab === 'quiz' ? 'bg-primary text-primary-foreground' : 'border border-border bg-card text-muted-foreground hover:bg-secondary'}`}>Quiz</button>
          <button id="weekly-exam-tab" type="button" role="tab" aria-selected={activeTab === 'weekly-exam'} aria-controls="weekly-exam-panel" onClick={() => setActiveTab('weekly-exam')} className={`min-h-11 rounded-xl px-5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${activeTab === 'weekly-exam' ? 'bg-primary text-primary-foreground' : 'border border-border bg-card text-muted-foreground hover:bg-secondary'}`}>Weekly Exam</button>
        </nav>
        {activeTab === 'quiz' && screen === 'quiz' && <div className="h-1 w-full bg-secondary" aria-label={`اكتمل ${Math.round(((current + 1) / questions.length) * 100)} بالمئة`}><div className="h-full bg-primary transition-all duration-300" style={{ width: `${((current + 1) / questions.length) * 100}%` }} /></div>}
      </header>

      <div id="quiz-panel" role="tabpanel" aria-labelledby="quiz-tab" className={`mx-auto flex min-h-[calc(100vh-77px)] max-w-3xl flex-col px-4 pb-12 pt-8 sm:px-6 sm:pt-12 ${activeTab === 'quiz' ? '' : 'hidden'}`}>
        {screen === 'intro' && <section className="my-auto rounded-2xl border border-border bg-card p-6 sm:p-10">
          <div className="mb-7 flex size-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground"><BookOpen className="size-6" aria-hidden="true" /></div>
          <p className="mb-3 text-sm font-bold text-muted-foreground">مسار الذكاء الاصطناعي · المحاضرة الأولى</p>
          <h1 className="text-balance text-2xl font-bold leading-relaxed sm:text-3xl">اختبار المحاضرة الأولى: أساسيات الذكاء الاصطناعي وهندسة التلقين</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">اختبر فهمك للمفاهيم الأساسية، ثم راجع إجاباتك والتفسيرات التعليمية بعد التسليم.</p>
          <div className="mt-7 flex flex-wrap gap-2" aria-label="تفاصيل الاختبار">
            <span className="rounded-full border border-border px-3 py-2 text-sm font-semibold">٧ أسئلة</span>
            <span className="rounded-full border border-border px-3 py-2 text-sm font-semibold">المدة: ١٠ دقائق</span>
            <span className="rounded-full border border-border px-3 py-2 text-sm font-semibold">اختيار من متعدد وصح/خطأ</span>
          </div>
          <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-muted-foreground">يبدأ احتساب الوقت عند بدء الاختبار.</p>
            <button onClick={startQuiz} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              ابدأ الاختبار <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
          </div>
        </section>}

        {screen === 'quiz' && <section className="my-auto" aria-live="polite">
          <div className="mb-5 flex items-center justify-between gap-3">
            <span className="rounded-full bg-accent px-3 py-1.5 text-sm font-bold text-accent-foreground">{activeQuestion.type}</span>
            <span className="text-sm font-semibold text-muted-foreground">السؤال {current + 1} من {questions.length}</span>
          </div>
          <article className="rounded-2xl border border-border bg-card p-5 sm:p-8">
            <h1 className="text-pretty text-xl font-bold leading-[1.8] sm:text-2xl">{activeQuestion.text}</h1>
            <fieldset className="mt-6 flex flex-col gap-3">
              <legend className="sr-only">اختر إجابتك</legend>
              {activeQuestion.options.map((option, index) => {
                const selected = answers[current] === index
                return <button key={option} type="button" role="radio" aria-checked={selected} onClick={() => setAnswers((previous) => previous.map((answer, answerIndex) => answerIndex === current ? index : answer))} className={`flex min-h-12 w-full items-start gap-3 rounded-xl border p-4 text-right leading-7 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${selected ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-border hover:border-primary/50 hover:bg-secondary/60'}`}>
                  <span className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${selected ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-muted-foreground'}`}>{activeQuestion.options.length > 2 ? letters[index] : index === 0 ? '✓' : '×'}</span>
                  <span className="text-sm font-semibold sm:text-base">{option}</span>
                </button>
              })}
            </fieldset>
          </article>
          <nav className="mt-5 rounded-2xl border border-border bg-card p-4" aria-label="التنقل بين الأسئلة">
            <div dir="ltr" className="flex flex-wrap items-center justify-center gap-2">
              {questions.map((_, index) => <button key={index} type="button" onClick={() => setCurrent(index)} aria-label={`انتقل إلى السؤال ${index + 1}${answers[index] !== null ? '، تمت الإجابة' : '، لم تتم الإجابة'}`} aria-current={current === index ? 'step' : undefined} className={`flex size-10 min-h-12 min-w-12 items-center justify-center rounded-xl border text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${current === index ? 'border-primary bg-primary text-primary-foreground' : answers[index] !== null ? 'border-success/30 bg-success/10 text-success' : 'border-border text-muted-foreground hover:border-primary'}`}>
                {answers[index] !== null && current !== index ? <Check className="size-4" aria-hidden="true" /> : index + 1}
              </button>)}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-primary" />السؤال الحالي</span>
              <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-success" />تمت الإجابة</span>
              <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full border border-border" />لم تتم الإجابة</span>
            </div>
          </nav>
          <div className="mt-5 flex items-center justify-between gap-3">
            <button type="button" onClick={() => setCurrent((index) => Math.max(0, index - 1))} disabled={current === 0} className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-border px-4 font-bold transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-45">
              <ArrowRight className="size-4" aria-hidden="true" /> السابق
            </button>
            {current === questions.length - 1 ? <button type="button" onClick={submitQuiz} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 font-bold text-primary-foreground transition-colors hover:bg-primary/90">
              تسليم الاختبار <CheckCircle2 className="size-4" aria-hidden="true" />
            </button> : <button type="button" onClick={() => setCurrent((index) => Math.min(questions.length - 1, index + 1))} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 font-bold text-primary-foreground transition-colors hover:bg-primary/90">
              التالي <ArrowLeft className="size-4" aria-hidden="true" />
            </button>}
          </div>
        </section>}

        {screen === 'results' && <section className="my-auto">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div><div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground"><Sparkles className="size-5" aria-hidden="true" /></div><p className="text-sm font-semibold text-muted-foreground">اكتمل الاختبار</p><h1 className="mt-1 text-2xl font-bold">نتيجتك</h1></div>
              <span className="rounded-full bg-accent px-3 py-2 text-sm font-bold text-accent-foreground">{score >= 6 ? 'ممتاز' : score >= 4 ? 'جيد جداً' : 'يحتاج مراجعة'}</span>
            </div>
            <div className="mt-7 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-border p-4 text-center"><p className="font-mono text-2xl font-bold tabular-nums" dir="ltr">{score} / {questions.length}</p><p className="mt-1 text-xs text-muted-foreground">النتيجة</p></div>
              <div className="rounded-xl border border-border p-4 text-center"><p className="font-mono text-2xl font-bold tabular-nums" dir="ltr">{Math.round((score / questions.length) * 100)}%</p><p className="mt-1 text-xs text-muted-foreground">النسبة</p></div>
              <div className="rounded-xl border border-border p-4 text-center"><p className="font-mono text-2xl font-bold tabular-nums" dir="ltr">{formatTime(elapsed)}</p><p className="mt-1 text-xs text-muted-foreground">الوقت المستغرق</p></div>
            </div>
          </div>

          <section className="mt-5 scroll-mt-24 rounded-2xl border border-border bg-card p-4 sm:p-6" aria-labelledby="class-ranking-title">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 id="class-ranking-title" className="text-lg font-bold">ترتيبك في الفصل</h2>
                <p className="mt-1 text-sm text-muted-foreground">مقارنة نتيجتك بنتائج زملاء تجريبية</p>
              </div>
              <span className="rounded-full bg-accent px-3 py-2 text-sm font-bold text-accent-foreground">بيانات تجريبية</span>
            </div>
            <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-4">
              <p className="text-sm font-semibold text-muted-foreground">مركزك في هذا الترتيب التجريبي</p>
              <p className="mt-1 text-2xl font-bold tabular-nums" dir="rtl">{learnerRank} من {demoRanking.length}</p>
            </div>
            <h3 className="mt-5 text-base font-bold">المراكز الخمسة الأولى</h3>
            <div className="mt-3 grid grid-cols-[1.5rem_minmax(0,1fr)_3rem_3rem] items-center gap-2 border-b border-border px-2 pb-2 text-sm font-semibold text-muted-foreground">
              <span>#</span><span>المتعلم</span><span className="text-center">النتيجة</span><span className="text-left">الوقت</span>
            </div>
            <ol className="flex flex-col">
              {demoRanking.slice(0, 5).map((participant, index) => {
                const isLearner = participant.name === 'أنت'
                return <li key={`${participant.name}-${index}`} className={`grid min-h-12 grid-cols-[1.5rem_minmax(0,1fr)_3rem_3rem] items-center gap-2 border-b border-border/70 px-2 text-sm last:border-b-0 ${isLearner ? 'bg-primary/5 font-bold text-foreground' : ''}`}>
                  <span className="font-mono tabular-nums">{index + 1}</span>
                  <span className="truncate">{participant.name}{isLearner ? ' (نتيجتك)' : ''}</span>
                  <span className="text-center font-mono tabular-nums" dir="ltr">{participant.score}/{questions.length}</span>
                  <time className="text-left font-mono tabular-nums" dir="ltr">{formatTime(participant.elapsed)}</time>
                </li>
              })}
            </ol>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">الأسماء والنتائج المعروضة للزملاء افتراضية للتوضيح فقط، ولا تمثل نتائج الفصل الفعلية.</p>
          </section>

          <div className="mt-8 flex items-center justify-between gap-3"><h2 className="text-xl font-bold">مراجعة الإجابات</h2><span className="text-sm text-muted-foreground">{score} إجابات صحيحة من ٧</span></div>
          <div className="mt-4 flex flex-col gap-4">
            {questions.map((question, index) => {
              const answer = answers[index]
              const isCorrect = answer === question.correct
              return <article key={question.text} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3"><span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">السؤال {index + 1}</span><span className={`inline-flex items-center gap-1.5 text-sm font-bold ${isCorrect ? 'text-success' : 'text-danger'}`}>{isCorrect ? <CheckCircle2 className="size-4" aria-hidden="true" /> : <X className="size-4" aria-hidden="true" />}{isCorrect ? 'إجابة صحيحة' : 'إجابة غير صحيحة'}</span></div>
                <h3 className="mt-4 text-base font-bold leading-7">{question.text}</h3>
                <p className="mt-3 text-sm leading-7"><span className="font-bold text-muted-foreground">إجابتك: </span><span className={answer === null ? 'text-muted-foreground' : isCorrect ? 'font-semibold text-success' : 'font-semibold text-danger'}>{answer === null ? 'لم تتم الإجابة' : question.options[answer]}</span></p>
                {!isCorrect && <p className="mt-2 text-sm leading-7"><span className="font-bold text-muted-foreground">الإجابة الصحيحة: </span><span className="font-semibold text-success">{question.options[question.correct]}</span></p>}
                <div className="mt-4 rounded-xl bg-secondary/70 p-4"><p className="text-xs font-bold text-foreground">التفسير التعليمي</p><p className="mt-1 text-sm leading-7 text-muted-foreground">{question.explanation}</p></div>
              </article>
            })}
          </div>
        </section>}
        <footer className="mt-10 border-t border-border pt-5 text-center text-xs text-muted-foreground">Krenin LXP <span className="mx-1">·</span> تعلّم بوعي، وراجع بإتقان</footer>
      </div>
      <div id="weekly-exam-panel" role="tabpanel" aria-labelledby="weekly-exam-tab" className={activeTab === 'weekly-exam' ? '' : 'hidden'}><WeeklyExam /></div>
    </main>
  )
}
