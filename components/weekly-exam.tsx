'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ClipboardCheck, X } from 'lucide-react'

type ExamQuestion = {
  section: 'اختيار من متعدد' | 'صح / غلط'
  text: string
  options: string[]
  correct: number
  explanation: string
}

const examQuestions: ExamQuestion[] = [
  {
    section: 'اختيار من متعدد',
    text: 'وفقاً للفكرة الرئيسية في الدليل، ما القاعدة العملية لفهم الذكاء الاصطناعي (AI)؟',
    options: [
      'يضيف قدرات ومهارات جديدة تماماً من الصفر',
      'يضاعف ما يمتلكه المستخدم من مهارة وحكم (بما في ذلك أخطاؤه)',
      'يحل محل الإدراك البشري في جميع المهام',
      'يضمن صحة النتائج تلقائياً دون الحاجة لفهم حدوده',
    ],
    correct: 1,
    explanation: 'الذكاء الاصطناعي يضاعف ما يمتلكه المستخدم من مهارة وحكم (بما في ذلك أخطاؤه) أكثر مما يضيف من الصفر، لذا فهم حدوده ونقاط فشله ضروري قبل الاعتماد عليه.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'ما العائلة التي تنتمي إليها النماذج اللغوية الكبيرة مثل ChatGPT وClaude وGemini وفقاً للدليل؟',
    options: [
      'الذكاء الاصطناعي التنبؤي (Predictive AI)',
      'الذكاء الاصطناعي التوليدي (Generative AI)',
      'أنظمة قواعد البيانات الحتمية',
      'الذكاء الاصطناعي التشغيلي فقط',
    ],
    correct: 1,
    explanation: 'النماذج اللغوية الكبيرة مثل ChatGPT وClaude وGemini تنتمي إلى الذكاء الاصطناعي التوليدي (Generative AI) الذي يتعلم البنية الإحصائية للبيانات لإنتاج محتوى جديد.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'كيف يمكن اختبار دقة الذكاء الاصطناعي التنبؤي (Predictive AI) عملياً؟',
    options: [
      'بمقارنة مخرجاته بطلاقة اللغة العربية',
      'بمقارنتها بما حدث فعلاً في الواقع',
      'بقياس عدد الـ Tokens في المدخلات',
      'عبر استخدام أوامر One-shot فقط',
    ],
    correct: 1,
    explanation: 'الذكاء الاصطناعي التنبؤي يتنبأ بنتيجة محددة (رقم أو تصنيف) بناءً على بيانات تاريخية، ويمكن اختبار دقته بمقارنتها بما حدث فعلاً في الواقع.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'ما الذي تفعله النماذج اللغوية الكبيرة عند معالجة النص في آلية التوليد التلقائي المتسلسل (Autoregressive)؟',
    options: [
      'تقرأ الجملة كاملة وتراجعها من النهاية للبداية قبل الرد',
      'تقسم النص إلى مقاطع صغيرة تُسمى Tokens وتتنبأ بأكثر مقطع تالٍ احتمالاً إحصائياً بناءً على ما سبقه',
      'تبحث في قاعدة بيانات موثقة عن الحقيقة قبل كتابة كل كلمة',
      'تتوقف تلقائياً كلما واجهت معلومة غير مؤكدة',
    ],
    correct: 1,
    explanation: 'النموذج يقسم النص إلى مقاطع صغيرة تسمى Tokens ويتنبأ بأكثر مقطع تالٍ احتمالاً إحصائياً بناءً على ما سبقه، ثم يضيفه ويكرر العملية.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'أي مما يلي يُعد من أسباب حدوث الهلوسة (الخطأ الواثق) في النماذج اللغوية الكبيرة؟',
    options: [
      'أنها مُدرَّبة على إنتاج تكملات محتملة لغوياً وإحصائياً لا حقائق موثقة',
      'أنها تستطيع التوقف في منتصف الجملة للتحقق من المصادر الخارجية',
      'أنها لا تتأثر بحدود بيانات التدريب أو نافذة السياق',
      'أنها تفصل تماماً بين الطلاقة اللغوية ودقة الأسلوب',
    ],
    correct: 0,
    explanation: 'الهلوسة تحدث لأن النموذج مُدرّب على إنتاج تكملات محتملة لغوياً وإحصائياً لا حقائق موثقة، ولا يتوقف في منتصف الجملة للتحقق أو التراجع.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'لماذا يمثل الاعتماد على الطلاقة اللغوية كدليل على الخبرة مخاطرة؟',
    options: [
      'لأن النماذج التوليدية لا تستطيع كتابة نصوص متماسكة',
      'لأن جودة الأسلوب اللغوي لا تعني بالضرورة صحة المحتوى',
      'لأن الطلاقة لا تحدث إلا عند وجود مصادر موثقة',
      'لأن النماذج تتوقف عند مواجهة حالات جديدة',
    ],
    correct: 1,
    explanation: 'الطلاقة اللغوية وحسن الصياغة لا تعنيان صحة المعلومات، فقد يكتب النموذج خطأً بلغة واثقة واحترافية عالية.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'في أي من المهام التالية يبرع الذكاء الاصطناعي التوليدي وفقاً للدليل؟',
    options: [
      'تحمل التبعة القانونية والمالية للقرار النهائي',
      'معرفة المستقبل وما هو مسعر بالفعل في الأسواق',
      'قراءة كميات ضخمة من النصوص وتلخيصها، واستخراج البيانات المنظمة، وتقديم نقد معاكس',
      'إدراك قدرتك الحقيقية على تحمل الخسارة',
    ],
    correct: 2,
    explanation: 'يبرع الذكاء الاصطناعي التوليدي في العمل الميكانيكي والبحثي مثل قراءة وتلخيص النصوص الضخمة، استخراج البيانات المنظمة، وتقديم نقد معاكس.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'أي طبقة من الطبقات البشرية الأربع تعني أن الذكاء الاصطناعي لا يعرف المستقبل ولا ما هو مسعر بالفعل في الأسواق؟',
    options: ['التنبؤ', 'الحكم والتقييم', 'الدليل', 'المسؤولية'],
    correct: 0,
    explanation: 'طبقة التنبؤ حكراً على الإنسان؛ فالذكاء الاصطناعي لا يعرف المستقبل ولا ما هو مسعر بالفعل في الأسواق ولا يتعامل بكفاءة مع الأحداث غير المسبوقة.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'ما الذي يميز الأمر الاحترافي (Prompt Specification) عن الأمر العادي؟',
    options: [
      'يعتمد على جملة قصيرة عامة لملء الفراغات من الذاكرة',
      'يبدأ بوضوح السؤال ومعيار فشل واضح ويطبق مبادئ التلقين المنظمة',
      'يتجنب تحديد التنسيق أو تقديم أمثلة لتجنب تقييد النموذج',
      'يكتفي بإعطاء النموذج دوراً شكلياً مثل «أنت خبير»',
    ],
    correct: 1,
    explanation: 'الأمر الاحترافي يبدأ بوضوح السؤال ومعيار فشل واضح قبل الكتابة، ويبنى كملف مواصفات يطبق مبادئ التلقين الخمسة.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'أي مبدأ من المبادئ الخمسة للتلقين يركز على إلزام النموذج بهيكل ثابت (مثل جدول أو JSON) بحقول محددة؟',
    options: [
      'تحديد الاتجاه (Give Direction)',
      'تحديد التنسيق (Specify Format)',
      'تقديم أمثلة (Provide Examples)',
      'تقسيم العمل (Divide Labor)',
    ],
    correct: 1,
    explanation: 'مبدأ تحديد التنسيق (Specify Format) يلزم النموذج بهيكل ثابت مثل جدول أو JSON بحقول محددة لتجنب إخفاء الأرقام الناقصة أو الفترات الملتبسة.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'لماذا يُنصح بوضع القواعد في البداية وإعادة التذكير بالسؤال في النهاية، وإعطاء النموذج الجزء المطلوب فقط من المستند؟',
    options: [
      'لتقليل حجم ملف PDF الأصلي فقط',
      'لتجنب ضعف الانتباه في منتصف النصوص الطويلة ومنع ربط معلومات غير متصلة ببعضها',
      'لزيادة احتمالية تخمين النموذج من ذاكرته العامة',
      'لأن النموذج لا يستطيع قراءة العناوين أو التواريخ',
    ],
    correct: 1,
    explanation: 'ترتيب السياق وتضييقه يتجنب ضعف الانتباه في منتصف النصوص الطويلة ويمنع النموذج من ربط معلومات غير متصلة ببعضها.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'وفقاً لشجرة القرار، متى يكون الخيار الصحيح هو «غيّر الأداة»؟',
    options: [
      'عندما تكون المهمة تتطلب حكماً أو تحمل مسؤولية قانونية',
      'عندما تكون البيانات سرية ولا يجوز رفعها للأداة',
      'عندما تحتاج المهمة حسابات رقمية دقيقة (كود/معادلات) أو تتبعاً مباشراً للمصادر والصفحات',
      'عندما لا توجد ميزة مقارنة بطريقة أبسط مثل البحث بالكلمات المفتاحية',
    ],
    correct: 2,
    explanation: 'نختار «غيّر الأداة» عندما تحتاج المهمة حسابات رقمية دقيقة عبر معادلات أو كود قابل للمراجعة أو تتبعاً مباشراً للمصادر والصفحات.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'وفقاً لشجرة القرار، متى يجب «تعديل الـ Prompt»؟',
    options: [
      'عندما تكون المهمة مناسبة لكن الإجابة عامة، متداخلة، منحازة، أو غير منضبطة التنسيق',
      'عندما تكون هناك أداة حسابية آمنة تؤدي المهمة بدقة أعلى',
      'عندما تكون تكلفة الخطأ عالية ولا توجد وسيلة تحقق مستقلة',
      'عندما تكون المعلومة تتطلب توقيعاً ومسؤولية مالية مباشرة',
    ],
    correct: 0,
    explanation: 'نعدّل الـ Prompt عندما تكون المهمة مناسبة لكن الإجابة عامة أو متداخلة أو منحازة أو غير منضبطة التنسيق.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'ما التنبيه الوارد في الدليل بخصوص تعديل الـ Prompt أثناء مرحلة اختبار رسمي على بيانات محجوزة؟',
    options: [
      'عدّله فوراً واعتبره نفس الاختبار',
      'لا تعدّل الـ Prompt وتعتبره نفس الاختبار؛ بل سجّل نسخة جديدة وأعد الاختبار من البداية',
      'احذف معيار الفشل لتمرير الاختبار',
      'استبدل البيانات المحجوزة ببيانات عشوائية',
    ],
    correct: 1,
    explanation: 'في مرحلة الاختبار الرسمي على بيانات محجوزة لا يُعدّل الـ Prompt ويُعتبر نفس الاختبار، بل تُسجّل نسخة جديدة ويُعاد الاختبار من البداية.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'ما القاعدة العملية التي يطرحها الدليل للحسابات والبيانات الرقمية بدلاً من حساب النموذج في رأسه؟',
    options: [
      '«اطلب من الشات بوت التقدير التقريبي دائماً»',
      '«دع الآلات الحاسبة تحسب» عبر معادلات أو كود قابل للمراجعة مثل Excel أو Google Sheets أو Julius AI',
      '«اعتمد على الطلاقة اللغوية لتأكيد الرقم»',
      '«تجاهل الوحدات والفترات الزمنية»',
    ],
    correct: 1,
    explanation: 'قاعدة «دع الآلات الحاسبة تحسب» تعني الانتقال إلى أداة تكتب وتنفذ معادلات أو كوداً قابلاً للمراجعة مثل Excel أو Google Sheets أو Julius AI.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'ما الخطوة الأولى الموصى بها في الدليل للحفاظ على أسلوبك ونبرة صوتك في الكتابة؟',
    options: [
      'تسليم التفكير والصياغة بالكامل للأداة منذ البداية',
      'اكتب مسودتك الأولى بنفسك أولاً، ثم اجعل الذكاء الاصطناعي للنقد أو التنظيم أو التنقيح',
      'الاعتماد على لقب «أنت خبير» كبديل للمراجعة',
      'نشر مخرج الذكاء الاصطناعي كما هو دون تعديل',
    ],
    correct: 1,
    explanation: 'ابدأ بكتابة مسودتك الأولى بنفسك أولاً لتجنب «الطلاقة الفارغة»، ثم استخدم الذكاء الاصطناعي للنقد أو التنظيم أو التنقيح.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'أي أداة من الأدوات التالية مخصصة للأوراق العلمية والأكاديمية وفقاً للدليل (وليس للأخبار أو القوائم المالية)؟',
    options: ['Elicit', 'Excel', 'Julius AI', 'أداة حسابية تقليدية'],
    correct: 0,
    explanation: 'أداة Elicit مخصصة للأوراق العلمية والأكاديمية وليست للأخبار أو القوائم المالية.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'ما الضابط الأساسي الذي يوصي به الدليل حتى عند العمل على ملفاتك الخاصة (التأصيل / Grounding)؟',
    options: [
      'الاعتماد على ذاكرة النموذج العامة دون مراجعة الملف',
      'طلب اقتباس حرفي (Evidence quote) ورقم الصفحة لكل معلومة',
      'لصق الملف كاملاً مهما كان حجمه لتجنب حذف أي سطر',
      'السماح للنموذج بتخمين المعلومة إذا لم يجدها',
    ],
    correct: 1,
    explanation: 'الضابط الأساسي في التأصيل هو طلب اقتباس حرفي (Evidence quote) ورقم الصفحة لكل معلومة لأن أنظمة الاسترجاع قد تجلب مقطعاً خاطئاً أو تفصل الجدول عن عنوانه.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'أي مستوى من مستويات التأصيل الأربع يُستخدم عندما تكون ملفات الشغل سرية ولا يجوز رفعها لخدمات سحابية؟',
    options: [
      'لصق جزء بسيط في شات عام',
      'التشغيل الداخلي (نماذج مفتوحة الأوزان Open-weight محلياً داخل الشركة أو تخصيصها عبر Fine-tuning مثل LoRA)',
      'استخدام نسخة Custom GPT عامة غير مصنوعة داخلياً',
      'البحث الحي في الويب العام',
    ],
    correct: 1,
    explanation: 'عند التعامل مع بيانات سرية لا يجوز رفعها لخدمات سحابية، يُستخدم التشغيل الداخلي عبر نماذج مفتوحة الأوزان (Open-weight) محلياً أو تخصيصها مثل LoRA.',
  },
  {
    section: 'اختيار من متعدد',
    text: 'كيف يتغير دور الإنسان في العمل مع الذكاء الاصطناعي وفقاً للدليل؟',
    options: [
      'ينتقل من القيادة والتقييم إلى التنفيذ الميكانيكي فقط',
      'يضغط الذكاء الاصطناعي الجهد الميكانيكي، بينما تبقى الطبقات الأربع للإنسان فينتقل من التنفيذ الروتيني (Apply) إلى القيادة والتقييم (Lead)',
      'يختفي دور الإنسان في مراجعة الأدلة واتخاذ القرار',
      'يصبح الذكاء الاصطناعي مسؤولاً عن جودة الخدمة دون حاجة للبشر',
    ],
    correct: 1,
    explanation: 'يضغط الذكاء الاصطناعي الجهد الميكانيكي بينما تبقى الطبقات الأربع للإنسان، مما ينقل قيمة الإنسان من التنفيذ الروتيني (Apply) إلى القيادة والتقييم (Lead).',
  },
  {
    section: 'صح / غلط',
    text: 'الذكاء الاصطناعي التوليدي يتعلم البنية الإحصائية للبيانات لينتج محتوى جديداً يشبه أنماط تدريبه.',
    options: ['صح', 'خطأ'],
    correct: 0,
    explanation: 'صحيح؛ الذكاء الاصطناعي التوليدي يتعلم البنية الإحصائية للبيانات لإنتاج محتوى جديد (نصوص، صور، أو أكواد) يشبه أنماط تدريبه.',
  },
  {
    section: 'صح / غلط',
    text: 'يستطيع النموذج اللغوي الكبير التوقف في منتصف الجملة للتحقق من مصدر أو التراجع عما كتبه أثناء التوليد المتسلسل.',
    options: ['صح', 'خطأ'],
    correct: 1,
    explanation: 'خطأ؛ النموذج لا يستطيع التوقف في منتصف الجملة للتحقق من مصدر ولا التراجع عما كتبه، ويكمل التوليد بشكل متسلسل.',
  },
  {
    section: 'صح / غلط',
    text: 'من مهام الذكاء الاصطناعي التوليدي التي يبرع فيها: قراءة النصوص وتلخيصها، كتابة الأكواد، واقتراح الفرضيات.',
    options: ['صح', 'خطأ'],
    correct: 0,
    explanation: 'صحيح؛ هذه من المهام البحثية والميكانيكية التي يبرع فيها الذكاء الاصطناعي التوليدي وفقاً للدليل.',
  },
  {
    section: 'صح / غلط',
    text: 'طبقة «المسؤولية» يمكن تفويضها للذكاء الاصطناعي إذا كانت الصياغة تبدو منطقية ومقنعة.',
    options: ['صح', 'خطأ'],
    correct: 1,
    explanation: 'خطأ؛ الذكاء الاصطناعي لا يتحمل أي تبعة قانونية أو مالية، والقرار النهائي والتوقيع عليه مسؤولية بشرية خالصة.',
  },
  {
    section: 'صح / غلط',
    text: 'في مبدأ «تقديم أمثلة (Provide Examples)»، يُنصح بوضع مثال للشكل المطلوب بما في ذلك حالة غياب المعلومة مثل كتابة not_stated بدلاً من التخمين.',
    options: ['صح', 'خطأ'],
    correct: 0,
    explanation: 'صحيح؛ تقديم أمثلة يشمل توضيح الشكل المطلوب وحالة غياب المعلومة مثل كتابة not_stated بدلاً من التخمين.',
  },
  {
    section: 'صح / غلط',
    text: 'إعطاء النموذج دوراً شكلياً مثل «أنت خبير...» يرفع دقته الواقعية أكثر مما يغير نبرة الكلام وثقته.',
    options: ['صح', 'خطأ'],
    correct: 1,
    explanation: 'خطأ؛ إعطاء النموذج دوراً شكلياً مثل «أنت خبير...» يغيّر نبرة الكلام وثقته أكثر مما يرفع دقته.',
  },
  {
    section: 'صح / غلط',
    text: 'يُمنع الاعتماد على الشات بوت العام بمفرده في الحقائق التي تحتاج تاريخاً أو مصدراً، أو في الحسابات الرقمية داخل رأسه.',
    options: ['صح', 'خطأ'],
    correct: 0,
    explanation: 'صحيح؛ يُمنع الاعتماد على الشات بوت العام بمفرده في الحقائق التي تحتاج تاريخاً أو مصدراً أو في الحسابات الرقمية داخل رأسه.',
  },
  {
    section: 'صح / غلط',
    text: 'في مستوى «لصق الجزء المطلوب (Pasted Excerpt)»، يُنصح بلصق الملف كاملاً دائماً حتى لا يفوت النموذج أي شيء.',
    options: ['صح', 'خطأ'],
    correct: 1,
    explanation: 'خطأ؛ يُنصح بنسخ القسم المعني فقط مع العناوين والوحدات والتاريخ وليس الملف كاملاً حتى لا يربط النموذج معلومات غير متصلة ببعضها.',
  },
  {
    section: 'صح / غلط',
    text: 'وفقاً لقاعدة البيانات العامة، يُمنع رفع بيانات شخصية أو سرية أو ملفات عملاء أو محافظ استثمارية أو كلمات مرور إلى أدوات عامة.',
    options: ['صح', 'خطأ'],
    correct: 0,
    explanation: 'صحيح؛ يُمنع منعاً باتاً رفع أي بيانات شخصية أو سرية أو ملفات عملاء أو محافظ استثمارية أو كلمات مرور إلى أدوات عامة أو نسخ Custom GPTs غير مصنوعة بنفسك.',
  },
  {
    section: 'صح / غلط',
    text: 'أشار الدليل إلى أن شركة Klarna عادت لتوظيف البشر لضمان جودة الخدمة بعد استبدال جزء كبير من الدعم بالذكاء الاصطناعي.',
    options: ['صح', 'خطأ'],
    correct: 0,
    explanation: 'صحيح؛ ذكر الدليل عودة Klarna لتوظيف البشر لضمان جودة الخدمة ضمن الدروس العملية لتحول الدور المهني.',
  },
]

const choiceLabels = ['A', 'B', 'C', 'D']

export default function WeeklyExam() {
  const [answers, setAnswers] = useState<(number | null)[]>(Array(examQuestions.length).fill(null))
  const [current, setCurrent] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const answeredCount = answers.filter((answer) => answer !== null).length
  const correctTotal = answers.reduce<number>((total, answer, index) => total + (answer === examQuestions[index].correct ? 1 : 0), 0)
  const multipleChoiceScore = answers.slice(0, 20).reduce<number>((total, answer, index) => total + (answer === examQuestions[index].correct ? 1 : 0), 0)
  const trueFalseScore = answers.slice(20).reduce<number>((total, answer, index) => total + (answer === examQuestions[index + 20].correct ? 1 : 0), 0)
  const activeQuestion = examQuestions[current]
  const progress = (answeredCount / examQuestions.length) * 100

  function selectAnswer(answerIndex: number) {
    setAnswers((previous) => previous.map((answer, index) => index === current ? answerIndex : answer))
  }

  if (submitted) {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-132px)] max-w-3xl flex-col px-4 pb-12 pt-8 sm:px-6 sm:pt-12">
        <section aria-labelledby="weekly-results-title" className="my-auto">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground"><ClipboardCheck className="size-5" aria-hidden="true" /></div>
                <p className="text-sm font-semibold text-muted-foreground">اكتمل الامتحان الأسبوعي</p>
                <h1 id="weekly-results-title" className="mt-1 text-2xl font-bold">نتيجتك الخاصة</h1>
              </div>
              <span className="rounded-full bg-accent px-3 py-2 text-sm font-bold text-accent-foreground">{correctTotal >= 24 ? 'ممتاز' : correctTotal >= 18 ? 'جيد جداً' : 'راجع المفاهيم'}</span>
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-border p-4 text-center"><p className="font-mono text-lg font-bold tabular-nums" dir="ltr">Score: {correctTotal} / 30</p><p className="mt-1 text-xs text-muted-foreground">النتيجة الكلية</p></div>
              <div className="rounded-xl border border-border p-4 text-center"><p className="font-mono text-xl font-bold tabular-nums" dir="ltr">{multipleChoiceScore} / 20</p><p className="mt-1 text-xs text-muted-foreground">اختيار من متعدد</p></div>
              <div className="rounded-xl border border-border p-4 text-center"><p className="font-mono text-xl font-bold tabular-nums" dir="ltr">{trueFalseScore} / 10</p><p className="mt-1 text-xs text-muted-foreground">صح / غلط</p></div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-bold">مراجعة إجاباتك</h2><span className="text-sm text-muted-foreground">30 سؤالاً · نتيجتك فقط</span></div>
          <div className="mt-4 flex flex-col gap-4">
            {examQuestions.map((question, index) => {
              const answer = answers[index]
              const isCorrect = answer === question.correct
              const givenAnswer = answer === null ? 'لم تتم الإجابة' : question.options[answer]
              const rightAnswer = question.options[question.correct]
              return (
                <article key={question.text} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">السؤال {index + 1} · {question.section}</span>
                    <span className={`inline-flex items-center gap-1.5 text-sm font-bold ${isCorrect ? 'text-success' : 'text-danger'}`}>
                      {isCorrect ? <CheckCircle2 className="size-4" aria-hidden="true" /> : <X className="size-4" aria-hidden="true" />}
                      {isCorrect ? 'Correct · إجابة صحيحة' : 'Incorrect · إجابة غير صحيحة'}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold leading-7">{question.text}</h3>
                  <p className="mt-3 text-sm leading-7"><span className="font-bold text-muted-foreground">إجابتك: </span><span className={isCorrect ? 'font-semibold text-success' : 'font-semibold text-danger'}>{givenAnswer}</span></p>
                  <p className="mt-2 text-sm leading-7"><span className="font-bold text-muted-foreground">الإجابة الصحيحة: </span><span className="font-semibold text-success">{rightAnswer}</span></p>
                  <div className="mt-4 rounded-xl bg-secondary/70 p-4"><p className="text-xs font-bold text-foreground">التفسير والتغذية الراجعة</p><p className="mt-1 text-sm leading-7 text-muted-foreground">{question.explanation}</p></div>
                </article>
              )
            })}
          </div>
        </section>
        <footer className="mt-10 border-t border-border pt-5 text-center text-xs text-muted-foreground">Krenin LXP <span className="mx-1">·</span> نتيجة خاصة بك</footer>
      </div>
    )
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-132px)] max-w-3xl flex-col px-4 pb-12 pt-8 sm:px-6 sm:pt-12">
      <section className="my-auto" aria-live="polite">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-accent px-3 py-1.5 text-sm font-bold text-accent-foreground">{activeQuestion.section}</span>
          <span className="text-sm font-semibold text-muted-foreground">السؤال {current + 1} من {examQuestions.length}</span>
        </div>
        <article className="rounded-2xl border border-border bg-card p-5 sm:p-8">
          <h1 className="text-pretty text-xl font-bold leading-[1.8] sm:text-2xl">{activeQuestion.text}</h1>
          <fieldset className="mt-6 flex flex-col gap-3">
            <legend className="sr-only">اختر إجابتك للسؤال {current + 1}</legend>
            <div role="radiogroup" aria-label="الخيارات المتاحة" className="flex flex-col gap-3">
              {activeQuestion.options.map((option, index) => {
                const selected = answers[current] === index
                return (
                  <button key={option} type="button" role="radio" aria-checked={selected} onClick={() => selectAnswer(index)} className={`flex min-h-12 w-full items-start gap-3 rounded-xl border p-4 text-right leading-7 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${selected ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-border hover:border-primary/50 hover:bg-secondary/60'}`}>
                    <span className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${selected ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-muted-foreground'}`}>
                      {activeQuestion.section === 'اختيار من متعدد' ? choiceLabels[index] : index === 0 ? '✓' : '×'}
                    </span>
                    <span className="text-sm font-semibold sm:text-base">{option}</span>
                  </button>
                )
              })}
            </div>
          </fieldset>
        </article>

        <nav className="mt-5 rounded-2xl border border-border bg-card p-4" aria-label="التنقل بين أسئلة الامتحان الأسبوعي">
          <div dir="ltr" className="flex flex-wrap items-center justify-center gap-2">
            {examQuestions.map((_, index) => <button key={index} type="button" onClick={() => setCurrent(index)} aria-label={`انتقل إلى السؤال ${index + 1}${answers[index] !== null ? '، تمت الإجابة' : '، لم تتم الإجابة'}`} aria-current={current === index ? 'step' : undefined} className={`flex size-10 min-h-12 min-w-12 items-center justify-center rounded-xl border text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${current === index ? 'border-primary bg-primary text-primary-foreground' : answers[index] !== null ? 'border-success/30 bg-success/10 text-success' : 'border-border text-muted-foreground hover:border-primary'}`}>
              {answers[index] !== null && current !== index ? <Check className="size-4" aria-hidden="true" /> : index + 1}
            </button>)}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-primary" />السؤال الحالي</span>
            <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-success" />تمت الإجابة</span>
            <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full border border-border" />لم تتم الإجابة</span>
          </div>
        </nav>

        <div className="mt-5 rounded-xl border border-border bg-card px-4 py-3">
          <div className="flex items-center justify-between gap-3 text-sm"><span className="font-semibold">التقدم</span><span dir="ltr" className="font-mono font-bold tabular-nums">{answeredCount} / 30</span></div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary" role="progressbar" aria-label="عدد الأسئلة المجابة" aria-valuemin={0} aria-valuemax={30} aria-valuenow={answeredCount}><div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} /></div>
          {answeredCount < examQuestions.length && <p className="mt-2 text-xs leading-5 text-muted-foreground" aria-live="polite">أجب عن جميع الأسئلة قبل تسليم الامتحان. المتبقي: {examQuestions.length - answeredCount}</p>}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={() => setCurrent((index) => Math.max(0, index - 1))} disabled={current === 0} className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-border px-4 font-bold transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-45">
            <ArrowRight className="size-4" aria-hidden="true" /> السابق
          </button>
          {current < examQuestions.length - 1 && <button type="button" onClick={() => setCurrent((index) => Math.min(examQuestions.length - 1, index + 1))} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 font-bold text-primary-foreground transition-colors hover:bg-primary/90">
            التالي <ArrowLeft className="size-4" aria-hidden="true" />
          </button>}
          <button type="button" disabled={answeredCount !== examQuestions.length} onClick={() => setSubmitted(true)} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-45">
            Submit Exam <CheckCircle2 className="size-4" aria-hidden="true" />
          </button>
        </div>
      </section>
      <footer className="mt-10 border-t border-border pt-5 text-center text-xs text-muted-foreground">Krenin LXP <span className="mx-1">·</span> AI in Financial Markets — Week 1</footer>
    </div>
  )
}
