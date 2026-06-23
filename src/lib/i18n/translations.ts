/**
 * Bilingual dictionary (English + Modern Standard Arabic).
 *
 * The analysis engine emits stable "codes"; this file maps each code to clear,
 * parent-friendly text in both languages. `ar` is checked against `typeof en`
 * via `satisfies`, so the two languages can never drift out of sync.
 *
 * To add a new language: copy the `en` block, translate it, and add it below.
 */

export const BRAND = "LittleLens";
export const BRAND_AR = "عدسة الطفل";

const en = {
  dir: "ltr",
  langName: "English",
  switchTo: "العربية",

  nav: {
    home: "Home",
    howItWorks: "How it works",
    scoring: "Scoring",
    about: "About",
    analyze: "Analyze a video",
  },

  hero: {
    badge: "AI-powered child safety analysis",
    titleLead: "See content through",
    titleHighlight: "a child's eyes",
    subtitle:
      "Paste a YouTube link and LittleLens checks whether the video is safe, age-appropriate, and worth your child's time — in seconds.",
    trustNote: "No sign-up required • Private • Works on any device",
    feature1: "8 safety scores",
    feature2: "Age recommendation",
    feature3: "Clear parent advice",
  },

  input: {
    label: "YouTube video link",
    placeholder: "https://www.youtube.com/watch?v=...",
    button: "Analyze",
    analyzing: "Analyzing…",
    invalidUrl: "Please paste a valid YouTube video link.",
    helper: "Tip: you can paste a full link, a youtu.be link, or a Shorts link.",
    tryExample: "Try an example",
    serverError: "Something went wrong while analyzing. Please try again.",
  },

  loading: {
    title: "Analyzing the video…",
    subtitle: "LittleLens is reviewing the content for you.",
    steps: [
      "Reading title, description and duration",
      "Checking visuals and pacing",
      "Estimating AI-generated content",
      "Reviewing comments and sentiment",
      "Scoring safety and age suitability",
    ],
  },

  report: {
    demoNotice:
      "Demo mode: this report uses realistic sample data. Add API keys to analyze real videos.",
    liveBadge: "Live analysis",
    notices: {
      liveData: "Metadata loaded from YouTube",
      aiAnalysis: "Analyzed by AI model",
      transcriptUsed: "Transcript analyzed",
      transcriptUnavailable:
        "Transcript unavailable — used title, description, and comments",
      commentsDisabled: "Comments are disabled for this video",
      aiFallback: "AI analysis unavailable — used rule-based estimate",
      youtubeFallback: "Could not reach YouTube — showing demo data",
    },
    newAnalysis: "Analyze another video",
    analyzedVideo: "Analyzed video",
    durationLabel: "Duration",
    channelLabel: "Channel",
    thumbnailAlt: "Video thumbnail",
    reasonsLabel: "Why this score",

    overallTitle: "Overall child safety",
    overallOutOf: "out of 100",
    overallSafe: "This video looks safe overall.",
    overallCaution: "Watch this one with some caution.",
    overallUnsafe: "This video raises safety concerns.",

    ageTitle: "Recommended age",
    ageWhy: "Why this age",

    scoresTitle: "Detailed scores",
    scoresSubtitle: "Each score includes the signals behind it.",

    eduTitle: "Educational value",
    eduIntroStrong: "What your child may gain from this video:",
    eduWeak:
      "This video has little or no clear educational value. It is mostly entertainment.",
    eduTopicsLabel: "Skills this video may support",

    risksTitle: "Potential risks",
    risksEmpty: "No notable risks were detected for this video.",
    severity: { low: "Low", medium: "Medium", high: "High" },

    aiTitle: "AI-generated content",
    aiPercent: "AI-generated content",
    aiLevelLabel: {
      low: "Low AI-generated content",
      moderate: "Moderate AI-generated content",
      high: "High AI-generated content",
    },

    commentsTitle: "Community feedback",
    commentsUnavailable: "Comments are unavailable, so this part could not be analyzed.",
    commentsPositive: "Positive",
    commentsNegative: "Negative",
    commentsNeutral: "Neutral",
    commentsConcernsLabel: "What viewers mention",

    recommendationTitle: "Final recommendation for parents",
  },

  scoreLabels: {
    childSafety: "Child safety",
    ageSuitability: "Age suitability",
    educationalValue: "Educational value",
    overstimulationRisk: "Overstimulation risk",
    addictionRisk: "Addiction risk",
    aiGenerated: "AI-generated content",
    musicNoise: "Music / noise intensity",
    commentSentiment: "Comment sentiment",
  },

  ageRatings: {
    "3+": "Suitable for ages 3+",
    "6+": "Suitable for ages 6+",
    "9+": "Suitable for ages 9+",
    "13+": "Suitable for ages 13+",
    none: "Not recommended for children",
  },

  recommendations: {
    safe: "Safe for children",
    supervision: "Safe with parent supervision",
    notYoung: "Not recommended for young children",
    notRecommended: "Not recommended for children",
  },

  topics: {
    language: "Language",
    numbers: "Numbers",
    colors: "Colors",
    socialSkills: "Social skills",
    creativity: "Creativity",
    problemSolving: "Problem solving",
    positiveBehavior: "Positive behavior",
    emotionalLearning: "Emotional learning",
    none: "No clear learning value",
  },

  concerns: {
    annoying: "Some viewers find it annoying",
    addictive: "Viewers mention it is addictive",
    scary: "Some viewers find parts scary",
    inappropriate: "Some flag it as inappropriate",
    lowQuality: "Viewers mention low quality",
    useful: "Viewers find it useful",
    tooMuchAds: "Viewers complain about too many ads",
  },

  riskLabels: {
    attentionDistraction: "Attention distraction",
    overstimulation: "Overstimulation",
    tooMuchMusic: "Too much music",
    veryLongDuration: "Very long duration",
    repetitiveContent: "Repetitive content",
    noEducationalValue: "No educational value",
    badBehavior: "Bad behavior",
    unsafeActions: "Unsafe actions",
    aggressiveLanguage: "Aggressive language",
    scaryVisuals: "Scary visuals",
    misleadingContent: "Misleading content",
    excessiveAiContent: "Excessive AI-generated content",
    lowQualityAiAnimation: "Low-quality AI animation",
    bingeWatchingStyle: "Binge-watching style",
  },

  riskText: {
    attentionDistraction:
      "This video may increase attention distraction because it has fast visual changes and continuous background music.",
    overstimulation:
      "Fast scene changes combined with loud, continuous music can overstimulate young children.",
    tooMuchMusic:
      "Continuous, loud music throughout the video can be tiring and overstimulating for children.",
    veryLongDuration:
      "This video is very long for young children and may encourage long, passive watching.",
    repetitiveContent:
      "The video repeats similar scenes or songs, which can become hypnotic and hard to stop watching.",
    noEducationalValue:
      "This video offers little learning value and is mostly for entertainment.",
    badBehavior:
      "This video may teach bad behavior because it includes shouting or disrespectful language.",
    unsafeActions:
      "This video shows unsafe actions that children might try to copy.",
    aggressiveLanguage:
      "This video contains aggressive or harsh language that is not suitable for children.",
    scaryVisuals:
      "This video contains scary visuals that may frighten or upset young children.",
    misleadingContent:
      "The title or thumbnail may be misleading compared to the actual content.",
    excessiveAiContent:
      "A large part of this video appears to be AI-generated, which can feel repetitive and low quality.",
    lowQualityAiAnimation:
      "The animation looks like low-quality AI output, with unnatural movement and odd details.",
    bingeWatchingStyle:
      "The format encourages binge-watching, which can lead to too much screen time.",
  },

  reasons: {
    // child safety
    noHarmfulContent: "No harmful or unsafe content was detected.",
    unsafeActions: "Unsafe actions were detected that children might imitate.",
    badBehavior: "Shouting or disrespectful behavior was detected.",
    aggressiveLanguage: "Aggressive or harsh language was detected.",
    scaryVisuals: "Scary or disturbing visuals were detected.",
    misleadingContent: "The content may be misleading.",
    // age suitability
    ageFriendly: "The content is gentle and age-friendly.",
    // educational
    teachesConcepts: "The video teaches one or more clear concepts.",
    noLearningValue: "The video mostly repeats songs or scenes without teaching clear concepts.",
    repeatsWithoutTeaching: "It repeats content without explaining or teaching anything new.",
    // overstimulation
    continuousMusic: "Continuous, loud music runs throughout the video.",
    fastSceneChanges: "Fast scene changes were detected.",
    repetitiveContent: "Repetitive scenes were detected.",
    calmPacing: "The pacing is calm with no overstimulating signals.",
    // addiction
    veryLongDuration: "The video is very long, which encourages long viewing sessions.",
    longDuration: "The video is fairly long for young children.",
    bingeStyle: "Repetitive content encourages binge-watching.",
    fastReward: "Fast, constant visual rewards can be hard to stop watching.",
    lowAddiction: "Nothing strongly encourages binge-watching.",
    // ai content
    syntheticVisuals: "The video appears to contain synthetic, AI-generated visuals.",
    unnaturalMovement: "Character movement looks unnatural, a common AI sign.",
    someAiElements: "Some parts may be AI-assisted or AI-generated.",
    mostlyHumanMade: "The content appears to be mostly human-made.",
    lowQualityAnimation: "The animation quality is low and looks machine-generated.",
    repetitiveAiStyle: "Repetitive, AI-style animation was detected.",
    // music
    music_low: "Music and noise levels are low and comfortable.",
    music_moderate: "Music is present at a moderate, manageable level.",
    music_high: "Loud, continuous music dominates the video.",
    // comments
    commentsUnavailable: "Comments are unavailable, so this part could not be analyzed.",
    mostlyPositiveComments: "Most comments are positive.",
    mixedComments: "Comments are mixed between positive and negative.",
    mostlyNegativeComments: "A large share of comments are negative.",
    // age reasons
    severeUnsafe: "It combines unsafe actions with aggressive or scary content.",
    matureContent: "It contains mature elements (aggressive language or scary visuals).",
    needsMaturity: "It includes behavior or content that needs more maturity to handle.",
    stimulatingForToddlers: "It is a little fast or stimulating for toddlers.",
    gentleContent: "The content is gentle and easy for young children to follow.",
    lowOverallSafety: "The overall safety score is low, so an older age is safer.",
    // recommendation reasons
    seriousConcerns: "Serious safety concerns were detected.",
    notForYoungChildren: "It is not suitable for young children without changes.",
    watchTogether: "It is best enjoyed with a parent watching along.",
    generallySafe: "No serious concerns were detected.",
  },

  howItWorks: {
    title: "How LittleLens works",
    subtitle: "From a link to a clear, parent-friendly safety report in seconds.",
    steps: [
      {
        title: "Paste a link",
        desc: "Drop in any YouTube video, Shorts, or youtu.be link.",
      },
      {
        title: "We read the signals",
        desc: "Title, duration, pacing, music, AI signs, and comments are reviewed.",
      },
      {
        title: "We score the risks",
        desc: "A transparent, rule-based engine turns signals into eight clear scores.",
      },
      {
        title: "You get advice",
        desc: "An age recommendation and one clear recommendation for parents.",
      },
    ],
  },

  scoring: {
    title: "About the scoring system",
    subtitle:
      "LittleLens is transparent on purpose. Scores are not random — each one is built from detected signals, and every score shows its reasons.",
    items: [
      {
        title: "Rule-based, not a black box",
        desc: "Long duration raises addiction risk, continuous music raises overstimulation, unsafe behavior lowers safety, and so on.",
      },
      {
        title: "Every score is explained",
        desc: "We never show a number alone. Each score lists the signals that produced it.",
      },
      {
        title: "Built for real data",
        desc: "The demo uses realistic sample data, but the same engine runs unchanged once real APIs are connected.",
      },
    ],
  },

  about: {
    title: "About LittleLens",
    body: "LittleLens helps parents understand what their children are really watching. We turn a YouTube link into a clear safety report — covering child safety, age suitability, educational value, overstimulation, addiction risk, AI-generated content, and community feedback — so you can make confident decisions in seconds.",
    point1: "Made for parents, not engineers.",
    point2: "Private by design — no account needed.",
    point3: "Transparent scores you can actually understand.",
  },

  footer: {
    tagline: "See content through a child's eyes.",
    disclaimer:
      "LittleLens provides guidance only and is not a substitute for parental judgment. All data shown is real.",
    rights: "All rights reserved.",
    product: "Product",
    resources: "Resources",
  },

  titlePool: [
    "Colorful Animals Song for Kids",
    "Learn Numbers 1 to 10 | Fun Counting",
    "Surprise Eggs Challenge!! 😱",
    "Baby Shark Dance Remix (1 Hour Loop)",
    "ABC Phonics — Learn the Alphabet",
    "Scary Monster Prank Gone Wrong",
    "Rainbow Finger Family Nursery Rhymes",
    "Mega Toy Unboxing Marathon",
  ],

  channelPool: [
    "KidsTime TV",
    "Little Learners",
    "FunZone Toys",
    "Nursery Rhyme World",
    "Mega Surprise Channel",
    "Bright Minds Kids",
  ],
};

const ar = {
  dir: "rtl",
  langName: "العربية",
  switchTo: "English",

  nav: {
    home: "الرئيسية",
    howItWorks: "كيف يعمل",
    scoring: "نظام التقييم",
    about: "حول",
    analyze: "حلّل فيديو",
  },

  hero: {
    badge: "تحليل سلامة الأطفال بالذكاء الاصطناعي",
    titleLead: "انظر إلى المحتوى",
    titleHighlight: "بعين الطفل",
    subtitle:
      "الصق رابط يوتيوب وسيتحقق «عدسة الطفل» مما إذا كان الفيديو آمنًا ومناسبًا لعمر طفلك ويستحق وقته — خلال ثوانٍ.",
    trustNote: "بدون تسجيل • خصوصية تامة • يعمل على أي جهاز",
    feature1: "٨ مؤشرات للسلامة",
    feature2: "توصية بالعمر المناسب",
    feature3: "نصيحة واضحة للوالدين",
  },

  input: {
    label: "رابط فيديو يوتيوب",
    placeholder: "https://www.youtube.com/watch?v=...",
    button: "تحليل",
    analyzing: "جارٍ التحليل…",
    invalidUrl: "الرجاء لصق رابط فيديو يوتيوب صحيح.",
    helper: "ملاحظة: يمكنك لصق رابط كامل أو رابط youtu.be أو رابط Shorts.",
    tryExample: "جرّب مثالًا",
    serverError: "حدث خطأ أثناء التحليل. الرجاء المحاولة مرة أخرى.",
  },

  loading: {
    title: "جارٍ تحليل الفيديو…",
    subtitle: "يقوم «عدسة الطفل» بمراجعة المحتوى نيابةً عنك.",
    steps: [
      "قراءة العنوان والوصف والمدة",
      "فحص المشاهد وسرعة الإيقاع",
      "تقدير نسبة المحتوى المصنوع بالذكاء الاصطناعي",
      "مراجعة التعليقات ومشاعر المشاهدين",
      "احتساب درجات السلامة ومناسبة العمر",
    ],
  },

  report: {
    demoNotice:
      "الوضع التجريبي: يعتمد هذا التقرير على بيانات واقعية تجريبية. أضِف مفاتيح الـ API لتحليل فيديوهات حقيقية.",
    liveBadge: "تحليل مباشر",
    notices: {
      liveData: "تم تحميل البيانات من يوتيوب",
      aiAnalysis: "تم التحليل بواسطة نموذج ذكاء اصطناعي",
      transcriptUsed: "تم تحليل النص المكتوب",
      transcriptUnavailable:
        "النص المكتوب غير متاح — تم الاعتماد على العنوان والوصف والتعليقات",
      commentsDisabled: "التعليقات معطّلة لهذا الفيديو",
      aiFallback: "تحليل الذكاء الاصطناعي غير متاح — تم استخدام تقدير قائم على القواعد",
      youtubeFallback: "تعذّر الوصول إلى يوتيوب — يتم عرض بيانات تجريبية",
    },
    newAnalysis: "حلّل فيديو آخر",
    analyzedVideo: "الفيديو الذي تم تحليله",
    durationLabel: "المدة",
    channelLabel: "القناة",
    thumbnailAlt: "صورة مصغّرة للفيديو",
    reasonsLabel: "سبب هذه الدرجة",

    overallTitle: "السلامة العامة للطفل",
    overallOutOf: "من ١٠٠",
    overallSafe: "يبدو هذا الفيديو آمنًا بشكل عام.",
    overallCaution: "شاهد هذا الفيديو بشيء من الحذر.",
    overallUnsafe: "يثير هذا الفيديو بعض المخاوف على السلامة.",

    ageTitle: "العمر المناسب الموصى به",
    ageWhy: "سبب اختيار هذا العمر",

    scoresTitle: "الدرجات التفصيلية",
    scoresSubtitle: "تتضمن كل درجة المؤشرات التي بُنيت عليها.",

    eduTitle: "القيمة التعليمية",
    eduIntroStrong: "ما الذي قد يكتسبه طفلك من هذا الفيديو:",
    eduWeak:
      "هذا الفيديو ذو قيمة تعليمية ضعيفة أو معدومة، وهو في الغالب للترفيه فقط.",
    eduTopicsLabel: "المهارات التي قد يدعمها هذا الفيديو",

    risksTitle: "المخاطر المحتملة",
    risksEmpty: "لم يتم رصد مخاطر ملحوظة في هذا الفيديو.",
    severity: { low: "منخفض", medium: "متوسط", high: "مرتفع" },

    aiTitle: "المحتوى المصنوع بالذكاء الاصطناعي",
    aiPercent: "نسبة المحتوى المصنوع بالذكاء الاصطناعي",
    aiLevelLabel: {
      low: "نسبة منخفضة من المحتوى المصنوع بالذكاء الاصطناعي",
      moderate: "نسبة متوسطة من المحتوى المصنوع بالذكاء الاصطناعي",
      high: "نسبة مرتفعة من المحتوى المصنوع بالذكاء الاصطناعي",
    },

    commentsTitle: "آراء المشاهدين",
    commentsUnavailable: "التعليقات غير متاحة، لذلك لا يمكن تحليل هذا الجزء.",
    commentsPositive: "إيجابية",
    commentsNegative: "سلبية",
    commentsNeutral: "محايدة",
    commentsConcernsLabel: "ما يذكره المشاهدون",

    recommendationTitle: "التوصية النهائية للوالدين",
  },

  scoreLabels: {
    childSafety: "سلامة الطفل",
    ageSuitability: "مناسبة العمر",
    educationalValue: "القيمة التعليمية",
    overstimulationRisk: "خطر فرط التحفيز",
    addictionRisk: "خطر الإدمان",
    aiGenerated: "محتوى الذكاء الاصطناعي",
    musicNoise: "شدّة الموسيقى والضجيج",
    commentSentiment: "مشاعر التعليقات",
  },

  ageRatings: {
    "3+": "مناسب لعمر ٣ سنوات فأكثر",
    "6+": "مناسب لعمر ٦ سنوات فأكثر",
    "9+": "مناسب لعمر ٩ سنوات فأكثر",
    "13+": "مناسب لعمر ١٣ سنة فأكثر",
    none: "غير مناسب للأطفال",
  },

  recommendations: {
    safe: "آمن للأطفال",
    supervision: "آمن مع إشراف الوالدين",
    notYoung: "غير مناسب للأطفال الصغار",
    notRecommended: "غير مناسب للأطفال",
  },

  topics: {
    language: "اللغة",
    numbers: "الأرقام",
    colors: "الألوان",
    socialSkills: "المهارات الاجتماعية",
    creativity: "الإبداع",
    problemSolving: "حل المشكلات",
    positiveBehavior: "السلوك الإيجابي",
    emotionalLearning: "التعلّم العاطفي",
    none: "لا توجد قيمة تعليمية واضحة",
  },

  concerns: {
    annoying: "يجده بعض المشاهدين مزعجًا",
    addictive: "يذكر المشاهدون أنه يسبب الإدمان",
    scary: "يجد بعض المشاهدين أجزاءً منه مخيفة",
    inappropriate: "يصفه بعضهم بأنه غير مناسب",
    lowQuality: "يذكر المشاهدون أن جودته منخفضة",
    useful: "يجده المشاهدون مفيدًا",
    tooMuchAds: "يشتكي المشاهدون من كثرة الإعلانات",
  },

  riskLabels: {
    attentionDistraction: "تشتّت الانتباه",
    overstimulation: "فرط التحفيز",
    tooMuchMusic: "كثرة الموسيقى",
    veryLongDuration: "مدة طويلة جدًا",
    repetitiveContent: "محتوى متكرر",
    noEducationalValue: "لا قيمة تعليمية",
    badBehavior: "سلوك غير مناسب",
    unsafeActions: "تصرفات غير آمنة",
    aggressiveLanguage: "لغة عدوانية",
    scaryVisuals: "مشاهد مخيفة",
    misleadingContent: "محتوى مضلّل",
    excessiveAiContent: "إفراط في محتوى الذكاء الاصطناعي",
    lowQualityAiAnimation: "رسوم ذكاء اصطناعي منخفضة الجودة",
    bingeWatchingStyle: "نمط المشاهدة المتواصلة",
  },

  riskText: {
    attentionDistraction:
      "قد يزيد هذا الفيديو من تشتت الانتباه لدى الطفل بسبب سرعة تغيّر المشاهد واستمرار الموسيقى.",
    overstimulation:
      "قد يؤدي اجتماع سرعة تغيّر المشاهد والموسيقى المرتفعة المستمرة إلى فرط تحفيز الأطفال الصغار.",
    tooMuchMusic:
      "الموسيقى المرتفعة المستمرة طوال الفيديو قد تكون مُتعِبة ومفرطة في التحفيز للأطفال.",
    veryLongDuration:
      "مدة الفيديو طويلة بالنسبة للأطفال الصغار وقد تشجع على المشاهدة السلبية لفترة طويلة.",
    repetitiveContent:
      "يكرر الفيديو مشاهد أو أغاني متشابهة، ما قد يجعله مُنوِّمًا ويصعب التوقف عن مشاهدته.",
    noEducationalValue:
      "لا يقدّم هذا الفيديو قيمة تعليمية تُذكر، وهو في الغالب للترفيه فقط.",
    badBehavior:
      "قد يعلّم هذا الفيديو سلوكيات غير مناسبة بسبب وجود صراخ أو لغة غير محترمة.",
    unsafeActions:
      "يعرض هذا الفيديو تصرفات غير آمنة قد يحاول الأطفال تقليدها.",
    aggressiveLanguage:
      "يحتوي هذا الفيديو على لغة عدوانية أو قاسية لا تناسب الأطفال.",
    scaryVisuals:
      "يحتوي هذا الفيديو على مشاهد مخيفة قد تُفزِع الأطفال الصغار أو تُزعجهم.",
    misleadingContent:
      "قد يكون العنوان أو الصورة المصغّرة مضلّلاً مقارنةً بالمحتوى الفعلي.",
    excessiveAiContent:
      "يبدو أن جزءًا كبيرًا من هذا الفيديو مصنوع بالذكاء الاصطناعي، ما قد يجعله متكررًا ومنخفض الجودة.",
    lowQualityAiAnimation:
      "تبدو الرسوم وكأنها ناتج ذكاء اصطناعي منخفض الجودة، مع حركة غير طبيعية وتفاصيل غريبة.",
    bingeWatchingStyle:
      "يشجّع هذا التنسيق على المشاهدة المتواصلة، ما قد يؤدي إلى وقت شاشة مفرط.",
  },

  reasons: {
    noHarmfulContent: "لم يتم رصد أي محتوى ضار أو غير آمن.",
    unsafeActions: "تم رصد تصرفات غير آمنة قد يقلّدها الأطفال.",
    badBehavior: "تم رصد صراخ أو سلوك غير محترم.",
    aggressiveLanguage: "تم رصد لغة عدوانية أو قاسية.",
    scaryVisuals: "تم رصد مشاهد مخيفة أو مزعجة.",
    misleadingContent: "قد يكون المحتوى مضلّلاً.",
    ageFriendly: "المحتوى لطيف ومناسب للعمر.",
    teachesConcepts: "يعلّم الفيديو مفهومًا واضحًا أو أكثر.",
    noLearningValue: "يكرّر الفيديو الأغاني أو المشاهد غالبًا دون تعليم مفاهيم واضحة.",
    repeatsWithoutTeaching: "يكرّر المحتوى دون شرح أو تعليم شيء جديد.",
    continuousMusic: "تستمر موسيقى مرتفعة طوال الفيديو.",
    fastSceneChanges: "تم رصد تغيّرات سريعة في المشاهد.",
    repetitiveContent: "تم رصد مشاهد متكررة.",
    calmPacing: "الإيقاع هادئ دون مؤشرات على فرط التحفيز.",
    veryLongDuration: "الفيديو طويل جدًا، ما يشجّع على جلسات مشاهدة طويلة.",
    longDuration: "الفيديو طويل نسبيًا بالنسبة للأطفال الصغار.",
    bingeStyle: "المحتوى المتكرر يشجّع على المشاهدة المتواصلة.",
    fastReward: "المكافآت البصرية السريعة المستمرة يصعب التوقف عن مشاهدتها.",
    lowAddiction: "لا يوجد ما يشجّع بقوة على المشاهدة المتواصلة.",
    syntheticVisuals: "يبدو أن الفيديو يحتوي على مشاهد مولّدة بالذكاء الاصطناعي.",
    unnaturalMovement: "تبدو حركة الشخصيات غير طبيعية، وهي علامة شائعة للذكاء الاصطناعي.",
    someAiElements: "قد تكون بعض الأجزاء مدعومة أو مولّدة بالذكاء الاصطناعي.",
    mostlyHumanMade: "يبدو أن المحتوى من صنع البشر في الغالب.",
    lowQualityAnimation: "جودة الرسوم منخفضة وتبدو مولّدة آليًا.",
    repetitiveAiStyle: "تم رصد رسوم متكررة بأسلوب الذكاء الاصطناعي.",
    music_low: "مستوى الموسيقى والضجيج منخفض ومريح.",
    music_moderate: "توجد موسيقى بمستوى متوسط يمكن التحكم به.",
    music_high: "تسيطر موسيقى مرتفعة ومستمرة على الفيديو.",
    commentsUnavailable: "التعليقات غير متاحة، لذلك لا يمكن تحليل هذا الجزء.",
    mostlyPositiveComments: "معظم التعليقات إيجابية.",
    mixedComments: "التعليقات متفاوتة بين الإيجابية والسلبية.",
    mostlyNegativeComments: "نسبة كبيرة من التعليقات سلبية.",
    severeUnsafe: "يجمع بين تصرفات غير آمنة ومحتوى عدواني أو مخيف.",
    matureContent: "يحتوي على عناصر للكبار (لغة عدوانية أو مشاهد مخيفة).",
    needsMaturity: "يتضمن سلوكًا أو محتوى يحتاج إلى نضج أكبر للتعامل معه.",
    stimulatingForToddlers: "إيقاعه سريع أو محفّز بعض الشيء للأطفال الصغار جدًا.",
    gentleContent: "المحتوى لطيف وسهل المتابعة للأطفال الصغار.",
    lowOverallSafety: "درجة السلامة العامة منخفضة، لذا يكون عمر أكبر أكثر أمانًا.",
    seriousConcerns: "تم رصد مخاوف جدّية على السلامة.",
    notForYoungChildren: "غير مناسب للأطفال الصغار دون تعديلات.",
    watchTogether: "يُفضَّل مشاهدته بصحبة أحد الوالدين.",
    generallySafe: "لم يتم رصد أي مخاوف جدّية.",
  },

  howItWorks: {
    title: "كيف يعمل «عدسة الطفل»",
    subtitle: "من رابط إلى تقرير سلامة واضح للوالدين خلال ثوانٍ.",
    steps: [
      {
        title: "الصق الرابط",
        desc: "ضع أي رابط فيديو يوتيوب أو Shorts أو youtu.be.",
      },
      {
        title: "نقرأ المؤشرات",
        desc: "تتم مراجعة العنوان والمدة والإيقاع والموسيقى وعلامات الذكاء الاصطناعي والتعليقات.",
      },
      {
        title: "نقيّم المخاطر",
        desc: "محرك شفّاف قائم على قواعد يحوّل المؤشرات إلى ثماني درجات واضحة.",
      },
      {
        title: "تحصل على نصيحة",
        desc: "توصية بالعمر المناسب وتوصية واحدة واضحة للوالدين.",
      },
    ],
  },

  scoring: {
    title: "حول نظام التقييم",
    subtitle:
      "«عدسة الطفل» شفّاف عن قصد. الدرجات ليست عشوائية — تُبنى كل درجة من مؤشرات مرصودة، وتُظهر كل درجة أسبابها.",
    items: [
      {
        title: "قائم على قواعد، وليس صندوقًا أسود",
        desc: "المدة الطويلة ترفع خطر الإدمان، والموسيقى المستمرة ترفع فرط التحفيز، والسلوك غير الآمن يخفض السلامة، وهكذا.",
      },
      {
        title: "كل درجة مشروحة",
        desc: "لا نعرض رقمًا بمفرده أبدًا. تُدرج كل درجة المؤشرات التي أنتجتها.",
      },
      {
        title: "مصمَّم للبيانات الحقيقية",
        desc: "يستخدم العرض التجريبي بيانات واقعية، لكن المحرك نفسه يعمل دون تغيير بمجرد ربط الـ APIs الحقيقية.",
      },
    ],
  },

  about: {
    title: "حول «عدسة الطفل»",
    body: "يساعد «عدسة الطفل» الوالدين على فهم ما يشاهده أطفالهم فعلًا. نحوّل رابط يوتيوب إلى تقرير سلامة واضح — يغطّي سلامة الطفل، ومناسبة العمر، والقيمة التعليمية، وفرط التحفيز، وخطر الإدمان، والمحتوى المصنوع بالذكاء الاصطناعي، وآراء المشاهدين — لتتخذ قرارات واثقة خلال ثوانٍ.",
    point1: "مصمَّم للوالدين، لا للمهندسين.",
    point2: "خصوصية بالتصميم — دون الحاجة إلى حساب.",
    point3: "درجات شفّافة يمكنك فهمها فعلًا.",
  },

  footer: {
    tagline: "نرى المحتوى بعين الطفل.",
    disclaimer:
      "يقدّم «عدسة الطفل» إرشادات فقط ولا يُغني عن تقدير الوالدين. جميع البيانات المعروضة حقيقية.",
    rights: "جميع الحقوق محفوظة.",
    product: "المنتج",
    resources: "مصادر",
  },

  titlePool: [
    "أغنية الحيوانات الملوّنة للأطفال",
    "تعلّم الأرقام من ١ إلى ١٠ | عدّ ممتع",
    "تحدّي بيض المفاجآت!! 😱",
    "رقصة بيبي شارك (تكرار لمدة ساعة)",
    "حروف الهجاء — تعلّم الأبجدية",
    "مقلب الوحش المخيف",
    "أناشيد عائلة الأصابع وقوس قزح",
    "ماراثون فتح علب الألعاب",
  ],

  channelPool: [
    "قناة وقت الأطفال",
    "المتعلّمون الصغار",
    "منطقة المرح للألعاب",
    "عالم أناشيد الأطفال",
    "قناة المفاجآت الكبرى",
    "عقول مشرقة للأطفال",
  ],
} satisfies typeof en;

export const translations = { en, ar } as const;

export type Lang = keyof typeof translations;
export type Dictionary = typeof en;
