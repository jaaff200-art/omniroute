/* =====================================================================
   ملف بيانات موقع سمارت برنت
   كل محتوى الموقع هنا: معلومات الشركة، الأقسام والخدمات، معرض الأعمال،
   العروض، الأسئلة، وقواعد حاسبة الأمتار. تعدّل هنا بدون ما تلمس باقي الكود.
   (لاحقاً تنتقل هالبيانات لقاعدة البيانات ولوحة الإدارة.)

   قواعد:
   - الصور لازم تكون ملفات داخل الموقع مثل '/images/work-1.webp'.
   - الموقع ما يعرض أي سعر أو مبلغ. الاستفسارات كلها تروح على واتساب.
   - لا تحط عرض أو تقييم أو تفاصيل مشروع إلا إذا معتمدة.
   - أي قيمة فارغة '' أو قائمة فارغة [] تختفي من الموقع تلقائياً.
   ===================================================================== */
window.SITE = {

  brand: {
    nameAr: 'سمارت برنت',
    nameEn: 'Smart Print',
    slogan: 'واجهتك هي عنوان نجاحك.',
    city: 'النجف الأشرف',
    address: 'العراق، النجف الأشرف، حي ميسان، شارع الشريط',
    phoneDisplay: '0780 805 0588',
    whatsapp: '9647808050588',
    hours: 'من 9 صباحاً إلى 9 مساءً',
    dayOff: 'الجمعة',
    coverage: 'جميع محافظات العراق',
    social: { facebook: 'https://www.facebook.com/557100177496769', instagram: 'https://www.instagram.com/smartprint.sa/', tiktok: 'https://www.tiktok.com/@smartp.1' },
    mapUrl: 'https://maps.google.com/maps?q=32.05550003051758%2C44.356201171875&z=17&hl=ar',
    mapQuery: 'النجف الأشرف حي ميسان شارع الشريط'
  },

  // ===== صورة الواجهة الرئيسية (Hero) =====
  // صورة عمل حقيقي منفّذ. hero-almumal.webp مقصوصة من صورة «واجهة مكتبة المؤمل» بدون الإطار والكتابات.
  // إذا تنمسح الصورة، الرئيسية ترجع تعرض الأعمال المميزة.
  hero: { image: '/images/hero-almumal.webp', alt: 'واجهة محل بحروف ضوئية، من تنفيذ سمارت برنت', caption: 'من أعمالنا: واجهة محل مع حروف ضوئية، بغداد' },

  // ===== الأقسام الرئيسية للخدمات =====
  // visible: false يخفي القسم من الموقع.
  // الحقول الفارغة (materials, sizes, options, duration, warranty) ما تظهر.
  // features: ['...'] مميزات خاصة بالخدمة. إذا فارغة، تظهر مميزات الشركة العامة (من features تحت).
  // form: 'content' / 'marketing' / 'social' يعطي نموذج القسم حقول تناسب خدمته بدل القياسات.
  // group: 'digital' يحط القسم بمجموعة «التصوير والتسويق الرقمي» بالرئيسية وصفحة الخدمات.
  // form: 'ads' يخلي نموذج القسم بحقول الإعلانات الممولة (المنصة، الهدف، المنطقة، الميزانية المقترحة) بدل القياسات.
  // معرض كل قسم يظهر تلقائياً أول ما تنضاف له أعمال حقيقية بقائمة projects، ويختفي إذا ما بيه أعمال.
  sections: [
    { id: 'facades', short: 'الواجهات', num: '01', name: 'الواجهات التجارية', icon: 'store', visible: true,
      desc: 'تصميم وتنفيذ واجهات المحلات والشركات بخامات متعددة، من الفكرة حتى التركيب.',
      subs: ['واجهات البوردكس', 'واجهات البورسلين', 'واجهات الحديد المشطب', 'واجهات الحديد النقشة', 'تصميم وتنفيذ الواجهات المتكاملة', 'تجديد وصيانة الواجهات'],
      image: '/images/sec-facades.webp', materials: [], sizes: '', options: [], duration: '', warranty: '' },
    { id: 'lit-signs', short: 'الحروف الضوئية', num: '02', name: 'الحروف والإعلانات الضوئية', icon: 'bulb', visible: true,
      desc: 'حروف وشعارات وبوكسات ضوئية بأنواع إضاءة مختلفة، تبيّن اسمك ليلاً ونهاراً.',
      subs: ['حروف ضوئية طبقة واحدة', 'حروف ضوئية طبقتين', 'حروف ضوئية مثقبة', 'حروف ضوئية كرستال', 'حروف بإضاءة خلفية', 'نيون فليكس', 'شعارات ضوئية', 'بوكسات ضوئية', 'إعلانات جانبية وجهين'],
      image: '/images/sec-lit-signs.webp', materials: [], sizes: '', options: [], duration: '', warranty: '', calculator: true },
    { id: 'wall-letters', num: '03', name: 'الحروف والديكورات الجدارية', icon: 'type', visible: true,
      desc: 'حروف وشعارات وعبارات جدارية للمكاتب والمحلات بخامات الأكريليك والفوم.',
      subs: ['حروف أكريليك', 'حروف فوم', 'حروف بارزة 3D', 'شعارات جدارية', 'عبارات وزخارف حسب الطلب', 'ديكورات المكاتب والمحلات'],
      image: '/images/sec-wall-letters.webp', materials: [], sizes: '', options: [], duration: '', warranty: '' },
    { id: 'murals', num: '04', name: 'الجداريات والديكور الداخلي', icon: 'brush', visible: true,
      desc: 'جداريات حسب الطلب للمنازل والمطاعم والمدارس، وستائر مطبوعة.',
      subs: ['جداريات حسب الطلب', 'جداريات غرف الأطفال', 'جداريات المنازل والصالات', 'جداريات المطاعم والكافيهات', 'جداريات المدارس والمؤسسات', 'ستائر مطبوعة'],
      image: '/images/sec-murals.webp', materials: [], sizes: '', options: [], duration: '', warranty: '' },
    { id: 'large-print', short: 'الطباعة', num: '05', name: 'الطباعة الإعلانية', icon: 'printer', visible: true,
      desc: 'طباعة الفلكس والبنر والفينيل والستيكر وUV بالمقاسات اللي تحتاجها.',
      subs: ['طباعة الفلكس', 'طباعة البنر', 'طباعة الفينيل', 'طباعة الستيكر', 'طباعة UV', 'طباعة البوسترات', 'طباعة الخلفيات والمسارح'],
      image: '', materials: [], sizes: '', options: [], duration: '', warranty: '' },
    { id: 'glass-stickers', short: 'ستيكرات الزجاج', num: '06', name: 'ستيكرات الزجاج', icon: 'window', visible: true,
      desc: 'ستيكرات للواجهات الزجاجية: أسماء وشعارات وأوقات الدوام وQR Code.',
      subs: ['ستيكر أبيض مقصوص', 'ستيكر ملون', 'ستيكر شفاف', 'ستيكر رملي', 'أسماء وشعارات المحلات', 'أوقات الدوام وQR Code'],
      image: '', materials: [], sizes: '', options: [], duration: '', warranty: '' },
    { id: 'paper-print', num: '07', name: 'المطبوعات الورقية', icon: 'layers', visible: true,
      desc: 'كارتات وفلايرات ومنيو ودفاتر وصولات ومطبوعات الشركات والمناسبات.',
      subs: ['كارتات شخصية', 'فلايرات وبروشورات', 'منيو المطاعم', 'دفاتر وصولات وفواتير', 'مطبوعات الشركات', 'بطاقات الدعوات والمناسبات'],
      image: '', materials: [], sizes: '', options: [], duration: '', warranty: '' },
    { id: 'signage', num: '08', name: 'اللوحات التعريفية والإرشادية', icon: 'house', visible: true,
      desc: 'لوحات ترقيم وأسماء ولوحات إرشادية وتحذيرية للمنازل والمكاتب والمجمعات.',
      subs: ['لوحات ترقيم المنازل والمجمعات السكنية', 'لوحات المكاتب والعيادات', 'لوحات الأسماء', 'اللوحات الإرشادية', 'لوحات السلامة والتحذير', 'لوحات العقارات والبيع والإيجار'],
      image: '/images/sec-signage.webp', materials: [], sizes: '', options: [], duration: '', warranty: '' },
    { id: 'awards', num: '09', name: 'الدروع والهدايا', icon: 'award', visible: true,
      desc: 'دروع تكريمية وهدايا تذكارية ودعائية بخامات الأكريليك والخشب.',
      subs: ['دروع تكريمية', 'دروع أكريليك', 'دروع خشبية', 'هدايا تذكارية', 'ميداليات حسب الطلب', 'هدايا دعائية للشركات'],
      image: '', materials: [], sizes: '', options: [], duration: '', warranty: '' },
    { id: 'exhibitions', num: '10', name: 'تجهيزات المعارض والمناسبات', icon: 'flag', visible: true,
      desc: 'رول أب وإكس ستاند وأعلام وخلفيات وتجهيز المسارح وأجنحة المعارض.',
      subs: ['رول أب ستاند', 'إكس ستاند', 'أعلام دعائية', 'خلفيات التصوير', 'تجهيز المسارح', 'ستاندات عرض المنتجات', 'تجهيز أجنحة المعارض'],
      image: '', materials: [], sizes: '', options: [], duration: '', warranty: '' },
    { id: 'cutting', num: '11', name: 'خدمات القص والحفر', icon: 'laser', visible: true,
      desc: 'قص وحفر بالليزر وCNC للأكريليك والخشب وMDF والفوم والفينيل.',
      subs: ['قص وحفر الليزر', 'قص CNC', 'قص الأكريليك', 'قص الخشب وMDF', 'قص الفوم', 'قص الفينيل بالبلوتر'],
      image: '', materials: [], sizes: '', options: [], duration: '', warranty: '' },
    { id: 'design', short: 'التصميم', num: '12', name: 'التصميم والهوية البصرية', icon: 'palette', visible: true,
      desc: 'تصميم الشعارات والهويات والواجهات ثلاثية الأبعاد والإعلانات والمطبوعات.',
      subs: ['تصميم الشعارات', 'تصميم الهوية البصرية', 'تصميم الواجهات ثلاثية الأبعاد', 'تصميم الإعلانات', 'تصميم منشورات السوشيال ميديا', 'تصميم المطبوعات'],
      image: '', materials: [], sizes: '', options: [], duration: '', warranty: '' },
    // الأقسام 13 إلى 16 أضافها جعفر يوم 14 كانون الأول 2026.
    // الخدمات الفرعية لهذي الأقسام اعتمدها جعفر يوم 2026-12-14.
    { id: 'content', num: '13', name: 'التصوير وصناعة المحتوى', icon: 'camera', visible: true,
      desc: 'تصوير محلك ومنتجاتك وأعمالك، وتجهيز محتوى مرئي يعرض نشاطك بأفضل شكل.',
      subs: ['تصوير المنتجات', 'تصوير المحلات والواجهات', 'تصوير الأعمال المنفذة', 'فيديوهات قصيرة (ريلز)', 'مونتاج الفيديو'],
      image: '', materials: [], sizes: '', options: [], duration: '', warranty: '', form: 'content', group: 'digital' },
    { id: 'digital-marketing', num: '14', name: 'التسويق الإلكتروني', icon: 'trend', visible: true,
      desc: 'تسويق رقمي يوصل نشاطك للزبائن المناسبين على الإنترنت.',
      subs: ['خطة تسويق رقمية', 'تجهيز وتحسين صفحات النشاط', 'الظهور على خرائط Google', 'دراسة المنافسين'],
      image: '', materials: [], sizes: '', options: [], duration: '', warranty: '', form: 'marketing', group: 'digital' },
    { id: 'social-media', num: '15', name: 'إدارة السوشيال ميديا', icon: 'share', visible: true,
      desc: 'إدارة صفحاتك على مواقع التواصل بنشر منتظم وتصاميم تناسب هويتك.',
      subs: ['إدارة صفحات فيسبوك وإنستغرام وتيك توك', 'تصاميم المنشورات', 'كتابة المحتوى', 'جدولة النشر'],
      image: '', materials: [], sizes: '', options: [], duration: '', warranty: '', form: 'social', group: 'digital' },
    { id: 'paid-ads', short: 'الإعلانات الممولة', num: '16', name: 'الترويج والإعلانات الممولة', icon: 'target', visible: true,
      desc: 'إعلانات ممولة توصل لجمهورك بمنطقتك على فيسبوك وإنستغرام وتيك توك.',
      subs: ['حملات فيسبوك وإنستغرام', 'إعلانات تيك توك', 'استهداف حسب المحافظة', 'تقارير أداء الحملات'],
      image: '', materials: [], sizes: '', options: [], duration: '', warranty: '', form: 'ads', group: 'digital' }
  ],

  // ===== أزرار الوصول السريع تحت الواجهة الرئيسية =====
  // معرّفات الأقسام بالترتيب. short اسم مختصر للزر (إذا ما موجود ينكتب اسم القسم كامل).
  quickServices: ['facades', 'lit-signs', 'large-print', 'glass-stickers', 'design', 'paid-ads'],

  // ===== تصنيفات الأنشطة التجارية (للفلترة) =====
  businessTypes: ['المطاعم والكافيهات', 'الصيدليات والعيادات', 'محلات الملابس', 'محلات الموبايل', 'الأسواق والمولات', 'صالونات الحلاقة والتجميل', 'الشركات والمكاتب', 'المدارس والمؤسسات', 'المجمعات السكنية', 'محلات الذهب والمجوهرات', 'الورش والمعارض', 'المشاريع الأخرى'],

  governorates: ['بغداد', 'البصرة', 'نينوى', 'أربيل', 'النجف الأشرف', 'كربلاء المقدسة', 'بابل', 'ذي قار', 'الديوانية', 'واسط', 'ميسان', 'المثنى', 'الأنبار', 'صلاح الدين', 'ديالى', 'كركوك', 'السليمانية', 'دهوك', 'حلبجة'],

  // ===== صفحات المحافظات =====
  // صفحة مستقلة بس للمحافظة اللي عدنا بيها أعمال مؤكدة (governorate مكتوبة بالمشروع). لا تضيف محافظة بلا أعمال:
  // الصفحات المتكررة بلا محتوى حقيقي تضر ظهور الموقع بمحرك Google.
  areas: [
    { id: 'najaf', gov: 'النجف الأشرف', name: 'النجف', text: 'مقرنا بالنجف الأشرف، حي ميسان، شارع الشريط. تگدر تزورنا بأوقات الدوام، أو ترسل صورة المكان والقياسات على واتساب.' },
    { id: 'baghdad', gov: 'بغداد', name: 'بغداد', text: 'ننفّذ لزبائننا ببغداد من مقرنا بالنجف الأشرف. أرسل موقع المحل وصورة المكان والقياسات التقريبية على واتساب، ونتفق على التفاصيل.' }
  ],

  // ===== جرّب اسم محلك (معاينة تقريبية للحروف الضوئية) =====
  // types لازم تكون من أنواع الحروف المعتمدة بقسم الحروف الضوئية. look: طريقة الرسم (front وجه مضيء، halo إضاءة خلفية، neon خط نيون).
  preview: {
    types: [{ name: 'حروف ضوئية طبقة واحدة', look: 'front' }, { name: 'حروف بإضاءة خلفية', look: 'halo' }, { name: 'نيون فليكس', look: 'neon' }],
    colors: [['أبيض دافئ', '#ffd59a'], ['أبيض', '#ffffff'], ['أحمر', '#ff2a35'], ['أصفر', '#ffc21a'], ['أزرق', '#35a7ff'], ['أخضر', '#3be07f']],
    fonts: [['حديث', 'Cairo', 900], ['عريض', 'Lalezar', 400], ['كوفي', 'Reem Kufi', 700], ['رقعة', 'Aref Ruqaa', 700]],
    walls: [['أسود', 'black'], ['خشبي', 'wood'], ['رمادي', 'grey']]
  },

  // ===== معرض الأعمال =====
  // كل مشروع إله صفحة تفاصيل: #/work/slug (slug بالإنجليزي، حروف صغيرة وأرقام وشرطة، وما يتكرر).
  // section: معرّف القسم من فوق. date: تاريخ النشر (للترتيب حسب الأحدث). featured: true يظهر بأبرز الأعمال بالرئيسية.
  // الحقول التالية اختيارية، وأي حقل فارغ يختفي من صفحة المشروع. اكتبها بس إذا المعلومة مؤكدة:
  //   governorate المحافظة، material المواد المستخدمة، size القياسات (مثال: '6 م × 1.2 م').
  //   images: [مسارات صور داخل مجلد images] صور إضافية للمشروع (زوايا ثانية)، تنعرض ويا صورة الغلاف.
  //   dayImage و nightImage: صورة بالنهار وصورة بالليل، يظهر قسم «بالنهار وبالليل» لما تتوفر الثنتين.
  //   stages: [{ image: مسار صورة, caption: 'تجهيز الهيكل' }] مراحل التنفيذ بالترتيب.
  // نماذج تصاميم بهوية سمارت برنت (أفكار ننفذ مثلها، مو أعمال منفذة). art: اسم الرسم بملف main.js
  ideas: [
    { section: 'paper-print', title: 'كارتات شخصية بوجهين', art: 'cards' },
    { section: 'paper-print', title: 'ورق رسمي وظرف بهوية الشركة', art: 'letterhead' },
    { section: 'paper-print', title: 'فلاير إعلاني', art: 'flyer' },
    { section: 'wall-letters', title: 'حروف جدارية بارزة لاستقبال الشركات', art: 'reception' },
    { section: 'large-print', title: 'لوحة فلكس لواجهة البناية', art: 'banner' },
    { section: 'glass-stickers', title: 'ستيكر زجاج بالشعار وأوقات الدوام', art: 'glass' },
    { section: 'signage', title: 'لوحة ترقيم دار على مدخل البيت', art: 'housenum' },
    { section: 'awards', title: 'درع أكريليك تكريمي', art: 'shield' },
    { section: 'exhibitions', title: 'رول أب للمعارض والمناسبات', art: 'rollup' },
    { section: 'cutting', title: 'قص شعار أكريليك بالليزر', art: 'laser' },
    { section: 'design', title: 'دليل هوية بصرية', art: 'identity' },
    { section: 'content', title: 'تصوير واجهة المحل', art: 'content' },
    { section: 'digital-marketing', title: 'متابعة نتائج التسويق', art: 'marketing' },
    { section: 'social-media', title: 'منشورات بهوية موحّدة', art: 'social' },
    { section: 'paid-ads', title: 'إعلان ممول يوصل لواتساب', art: 'ad' }
  ],
  projects: [
    { slug: 'wall-phrases', title: 'عبارات جدارية سوداء حسب الطلب', section: 'murals', business: 'المشاريع الأخرى', governorate: '', material: '', size: '',
      description: 'تنفيذ عبارات جدارية باللون الأسود حسب الطلب. ترسل العبارة والقياس، وإحنا نكمل الباقي.', cover: '/images/work-murals-1.webp', date: '2026-10-24',
      images: ['/images/work-murals-2.webp', '/images/work-murals-3.webp', '/images/work-murals-4.webp', '/images/work-murals-5.webp', '/images/work-murals-6.webp', '/images/work-murals-7.webp', '/images/work-murals-8.webp', '/images/work-murals-9.webp', '/images/work-murals-10.webp', '/images/work-murals-11.webp', '/images/work-murals-12.webp'], dayImage: '', nightImage: '', stages: [] },
    { slug: 'almasa', title: 'تصميم وتنفيذ حروف ضوئية لمحل حلويات', section: 'lit-signs', business: 'المشاريع الأخرى', also: [], governorate: '', material: '', size: '',
      description: 'تصميم وتنفيذ إعلان بحروف ضوئية.', cover: '/images/work-almasa-c.webp', date: '2026-12-13', featured: true,
      images: ['/images/work-almasa-d1.webp', '/images/work-almasa-d2.webp'], dayImage: '', nightImage: '', stages: [] },
    { slug: 'almumal', title: 'تصميم وتنفيذ واجهة محل مع حروف ضوئية', section: 'facades', business: 'المشاريع الأخرى', also: ['lit-signs'], governorate: 'بغداد', material: '', size: '',
      description: 'تصميم وتنفيذ واجهة كاملة مع إعلان بحروف ضوئية.', cover: '/images/work-almumal-c.webp', date: '2026-12-12', featured: true,
      images: [], dayImage: '', nightImage: '', stages: [] },
    { slug: 'ahmed-khalil', title: 'تصميم وتنفيذ واجهة صالون رجالي بحروف ضوئية', section: 'facades', business: 'صالونات الحلاقة والتجميل', also: ['lit-signs'], governorate: 'النجف الأشرف', material: '', size: '',
      description: 'تصميم وتنفيذ واجهة بحروف ضوئية.', cover: '/images/work-ahmed-khalil-c.webp', date: '2026-12-12', featured: true,
      images: ['/images/work-ahmed-khalil-d.webp'], dayImage: '', nightImage: '', stages: [] },
    { slug: 'jar-alamir', title: 'تصميم وتنفيذ واجهة محل بحروف ضوئية', section: 'facades', business: 'المشاريع الأخرى', also: ['lit-signs'], governorate: 'النجف الأشرف', material: '', size: '',
      description: 'تصميم وتنفيذ واجهة بحروف ضوئية مع شعار مضيء. وبالصور لقطة قريبة للحروف بعد التركيب.', cover: '/images/work-jar-alamir-c.webp', date: '2026-12-12',
      images: ['/images/work-jar-alamir-d.webp'], dayImage: '', nightImage: '', stages: [] },
    { slug: 'alayham', title: 'تنفيذ حروف ضوئية لواجهة شركة', section: 'lit-signs', business: 'الشركات والمكاتب', also: [], governorate: '', material: '', size: '',
      description: 'تصميم وتنفيذ حروف ضوئية مع الشعار.', cover: '/images/work-alayham-c.webp', date: '2026-12-12',
      images: [], dayImage: '', nightImage: '', stages: [] },
    { slug: 'shanasheel', title: 'تنفيذ حروف ضوئية لواجهة مطعم', section: 'lit-signs', business: 'المطاعم والكافيهات', also: [], governorate: '', material: '', size: '',
      description: 'تنفيذ إعلان بحروف ضوئية.', cover: '/images/work-shanasheel-c.webp', date: '2026-12-12',
      images: ['/images/work-shanasheel-d.webp'], dayImage: '', nightImage: '', stages: [] },
    { slug: 'bun-box', title: 'تنفيذ إعلانات ضوئية لمطعم', section: 'lit-signs', business: 'المطاعم والكافيهات', also: [], governorate: '', material: '', size: '',
      description: 'تنفيذ إعلانات ضوئية بشعار المطعم.', cover: '/images/work-bun-box-c.webp', date: '2026-12-12',
      images: ['/images/work-bun-box-d.webp'], dayImage: '', nightImage: '', stages: [] },
    { slug: 'noor-alkhaleej', title: 'تنفيذ إعلان ضوئي لمحل موبايلات', section: 'lit-signs', business: 'محلات الموبايل', also: [], governorate: '', material: '', size: '',
      description: 'تنفيذ إعلان ضوئي ولوحات خدمات مضيئة.', cover: '/images/work-noor-alkhaleej-c.webp', date: '2026-12-12',
      images: ['/images/work-noor-alkhaleej-d.webp'], dayImage: '', nightImage: '', stages: [] },
    { slug: 'makwa-altamayoz', title: 'تنفيذ حروف ضوئية لواجهة محل', section: 'lit-signs', business: 'المشاريع الأخرى', also: [], governorate: '', material: '', size: '',
      description: 'تنفيذ إعلان بحروف ضوئية.', cover: '/images/work-makwa-altamayoz-c.webp', date: '2026-12-12',
      images: [], dayImage: '', nightImage: '', stages: [] },
    { slug: 'mustafa', title: 'تنفيذ حروف ضوئية لمحل أراكيل', section: 'lit-signs', business: 'المشاريع الأخرى', also: [], governorate: '', material: '', size: '',
      description: 'تنفيذ إعلان بحروف ضوئية مع الشعار.', cover: '/images/work-mustafa-c.webp', date: '2026-12-12',
      images: ['/images/work-mustafa-d.webp'], dayImage: '', nightImage: '', stages: [] },
    { slug: 'qusay-alasadi', title: 'تنفيذ حروف ضوئية لمحل عطور', section: 'lit-signs', business: 'المشاريع الأخرى', also: [], governorate: '', material: '', size: '',
      description: 'تنفيذ إعلان بحروف ضوئية مع الشعار.', cover: '/images/work-qusay-alasadi-c.webp', date: '2026-12-12',
      images: ['/images/work-qusay-alasadi-d.webp'], dayImage: '', nightImage: '', stages: [] },
    { slug: 'fan-wa-tasmeem', title: 'تنفيذ حروف ضوئية مع الشعار لواجهة محل', section: 'lit-signs', business: 'المشاريع الأخرى', also: [], governorate: '', material: '', size: '',
      description: 'تنفيذ إعلان بحروف ضوئية مع الشعار.', cover: '/images/work-fan-wa-tasmeem-c.webp', date: '2026-12-12',
      images: ['/images/work-fan-wa-tasmeem-d.webp'], dayImage: '', nightImage: '', stages: [] },
    { slug: 'rewaq', title: 'تصميم وتنفيذ واجهة محل أراكيل بحروف ضوئية', section: 'facades', business: 'المشاريع الأخرى', also: ['lit-signs'], governorate: 'النجف الأشرف', material: '', size: '',
      description: 'تصميم وتنفيذ واجهة بحروف ضوئية.', cover: '/images/work-rewaq-c.webp', date: '2026-12-07',
      images: [], dayImage: '', nightImage: '', stages: [] },
    { slug: 'kahramana', title: 'تنفيذ واجهة مطعم بحروف ضوئية 3D', section: 'facades', business: 'المطاعم والكافيهات', also: ['lit-signs'], governorate: '', material: '', size: '',
      description: 'تنفيذ واجهة بحروف ضوئية 3D. الصورة من أثناء العمل والتركيب.', cover: '/images/work-kahramana.webp', date: '2026-11-29',
      images: [], dayImage: '', nightImage: '', stages: [] },
    { slug: 'alameen-wall', title: 'تنفيذ حروف جدارية لاستقبال شركة', section: 'wall-letters', business: 'الشركات والمكاتب', also: [], governorate: '', material: '', size: '',
      description: 'تنفيذ حروف جدارية بدقة عالية وتشطيب احترافي.', cover: '/images/work-alameen-wall.webp', date: '2026-08-21',
      images: [], dayImage: '', nightImage: '', stages: [] },
    { slug: 'steel-letters', title: 'حروف ستيل', section: 'wall-letters', business: 'المشاريع الأخرى', governorate: '', material: '', size: '',
      description: 'حروف ستيل بجودة عالية ولمعان يدوم.', cover: '/images/work-steel-letters.webp', date: '2026-07-15',
      images: [], dayImage: '', nightImage: '', stages: [] },
    { slug: 'notat', title: 'تنفيذ إعلان ضوئي لمحل عطور', section: 'lit-signs', business: 'المشاريع الأخرى', also: [], governorate: '', material: '', size: '',
      description: 'إعلان ضوئي من تنفيذنا.', cover: '/images/work-notat.webp', date: '2026-04-28',
      images: [], dayImage: '', nightImage: '', stages: [] },
    { slug: 'alraqeem', title: 'تنفيذ إعلان ضوئي لصيدلية', section: 'lit-signs', business: 'الصيدليات والعيادات', also: [], governorate: '', material: '', size: '',
      description: 'إعلان ضوئي من تنفيذنا.', cover: '/images/work-alraqeem.webp', date: '2026-04-28',
      images: [], dayImage: '', nightImage: '', stages: [] },
    { slug: 'dr-wajdi', title: 'تنفيذ إعلانات ضوئية لعيادات طبية', section: 'lit-signs', business: 'الصيدليات والعيادات', also: [], governorate: '', material: '', size: '',
      description: 'إعلانات ضوئية من تنفيذنا.', cover: '/images/work-dr-wajdi-1.webp', date: '2026-04-28',
      images: ['/images/work-dr-wajdi-2.webp'], dayImage: '', nightImage: '', stages: [] },
    { slug: 'alzi-almalaki', title: 'تنفيذ إعلان ضوئي لمحل ألبسة رجالية', section: 'lit-signs', business: 'محلات الملابس', also: [], governorate: '', material: '', size: '',
      description: 'إعلان ضوئي من تنفيذنا.', cover: '/images/work-alzi-almalaki.webp', date: '2026-04-28',
      images: [], dayImage: '', nightImage: '', stages: [] },
    { slug: 'dukhani', title: 'تنفيذ إعلان ضوئي لمحلين متجاورين', section: 'lit-signs', business: 'المشاريع الأخرى', also: [], governorate: '', material: '', size: '',
      description: 'إعلان ضوئي من تنفيذنا.', cover: '/images/work-dukhani.webp', date: '2026-04-28',
      images: [], dayImage: '', nightImage: '', stages: [] },
    { slug: 'saqf-alsamaa', title: 'تنفيذ إعلان ضوئي لمدخل شركة', section: 'lit-signs', business: 'الشركات والمكاتب', also: [], governorate: '', material: '', size: '',
      description: 'إعلان ضوئي من تنفيذنا.', cover: '/images/work-saqf-alsamaa.webp', date: '2026-04-28',
      images: [], dayImage: '', nightImage: '', stages: [] },
    { slug: 'mall-alhurriya', title: 'تنفيذ إعلان ضوئي لمول تجاري', section: 'lit-signs', business: 'الأسواق والمولات', also: [], governorate: '', material: '', size: '',
      description: 'إعلان ضوئي من تنفيذنا.', cover: '/images/work-mall-alhurriya.webp', date: '2026-04-28',
      images: [], dayImage: '', nightImage: '', stages: [] },
    { slug: 'alnajm', title: 'تنفيذ إعلان ضوئي لصالون رجالي', section: 'lit-signs', business: 'صالونات الحلاقة والتجميل', also: [], governorate: '', material: '', size: '',
      description: 'إعلان ضوئي من تنفيذنا.', cover: '/images/work-alnajm.webp', date: '2026-04-28',
      images: [], dayImage: '', nightImage: '', stages: [] },
    { slug: 'acrylic-plaque', title: 'لوحة أكريليك بعبارة حسب الطلب', section: 'signage', business: 'المشاريع الأخرى', governorate: 'النجف الأشرف', material: '', size: '',
      description: 'لوحة أكريليك، والعبارات تنفذ حسب الطلب.', cover: '/images/work-acrylic-plaque.webp', date: '2026-07-11',
      images: [], dayImage: '', nightImage: '', stages: [] }
  ],

  // ===== العروض (تظهر فقط إذا القائمة بيها عروض معتمدة، وبدون أسعار) =====
  // مثال: { title: 'خصم على الستيكرات', text: '...', until: '2027-01-31', section: 'glass-stickers' }
  offers: [],

  // ===== الجودة والمواد والضمان (تظهر بالرئيسية فقط إذا بيها نصوص معتمدة) =====
  // مثال: { title: 'الضمان', text: '...' }. لا تكتب ضمان أو مواصفات إلا إذا معتمدة.
  quality: [],

  // ===== تقييمات الزبائن (حقيقية فقط، وبموافقة صاحبها) =====
  // مثال: { name: 'اسم الزبون', business: 'اسم المحل', text: '...' }
  reviews: [],

  // ===== لماذا نحن (بدون أرقام أو ادعاءات غير معتمدة) =====
  features: [
    { title: 'تصميم وتنفيذ', text: 'من الفكرة والتصميم حتى التصنيع والتركيب عندنا.' },
    { title: 'استشارة مجانية', text: 'نسمع فكرتك ونقترح الأنسب لمحلك قبل ما تبدي.' },
    { title: 'خدمة كل العراق', text: 'ننفّذ لزبائننا بجميع محافظات العراق.' },
    { title: 'تواصل سريع', text: 'رد مباشر على واتساب بأوقات الدوام.' }
  ],

  steps: [
    { title: 'التواصل والاستشارة', text: 'نسمع فكرتك ونفهم احتياج مشروعك.' },
    { title: 'التصميم والاعتماد', text: 'نجهّز التصميم ونعدّله حتى توافق عليه.' },
    { title: 'التصنيع', text: 'ننفّذ العمل بالخامات المتفق عليها.' },
    { title: 'التركيب والتسليم', text: 'نركّب العمل في موقعك ونسلّمه جاهز.' }
  ],

  faq: [
    { q: 'كيف أبدي بطلب مشروعي؟', a: 'راسلنا على واتساب مع صورة المكان والقياسات التقريبية، أو املأ نموذج الاستفسار. للحروف الضوئية تگدر تحسب الأمتار المحتسبة بالحاسبة وترسلها ويا رسالتك، ونرد عليك بكل التفاصيل.' },
    { q: 'كم يستغرق تنفيذ العمل؟', a: 'تختلف المدة حسب نوع العمل وحجمه، ونحدد لك موعد التسليم بوضوح عند الاتفاق.' },
    { q: 'هل تصممون أيضاً أم تنفذون فقط؟', a: 'نقدّم الخدمتين: نصمّم لك من الصفر، أو ننفّذ تصميمك الجاهز.' },
    { q: 'هل التركيب ضمن الخدمة؟', a: 'فريقنا يتولى تركيب الواجهات واللوحات والحروف في موقعك.' },
    { q: 'هل تنفذون خارج النجف؟', a: 'نعم، ننفّذ لزبائننا بجميع محافظات العراق. أخبرنا بموقع مشروعك.' }
  ],

  // ===== حاسبة الأمتار للحروف الضوئية =====
  // الحاسبة تحسب الأمتار المحتسبة بس، وما تعرض أي سعر أو مبلغ.
  // جدول معامل الارتفاع (الارتفاع بالسانتيمتر). أي ارتفاع خارج هالقواعد يتحدد بعد مراجعة الطلب.
  letterHeightRules: [
    { min: 60, max: 60, factor: 1 },
    { min: 70, max: 75, factor: 1.25 },
    { min: 80, max: 85, factor: 1.5 },
    { min: 90, max: 100, factor: 2 },
    { min: 120, max: 120, factor: 2.5 },
    { min: 150, max: 150, factor: 3 }
  ],
  // أنواع الحروف اللي تظهر بالحاسبة
  letterTypes: ['حروف ضوئية طبقة واحدة', 'حروف ضوئية طبقتين', 'حروف ضوئية مثقبة', 'حروف ضوئية كرستال', 'حروف بإضاءة خلفية'],

  // ===== التتبع والتسويق =====
  // ضع المعرّفات لما تجهز الحسابات. ما يشتغل أي تتبع إلا بعد موافقة الزائر.
  tracking: { ga4: '', metaPixel: '', tiktokPixel: '' },

  // ===== لوحة الإدارة وقاعدة البيانات =====
  // تنربط بعد تجهيز قاعدة البيانات. لحد ذاك الوقت ما تظهر روابطها.
  backend: { url: '', anonKey: '' }
};
