/* =============================================
   ELITEFINISH — Main JavaScript
   ============================================= */

'use strict';

/* ── 1. Language Toggle ── */
const translations = {
  en: {
    // Nav
    'nav.about':       'About',
    'nav.services':    'Services',
    'nav.projects':    'Projects',
    'nav.whyus':       'Why Us',
    'nav.process':     'Process',
    'nav.contact':     'Contact',
    'nav.wa':          'WhatsApp',
    'nav.lang':        'عربي',

    // Hero
    'hero.eyebrow':    'Premium Interior Finishing',
    'hero.h1a':        'Where Spaces Become',
    'hero.h1b':        'Masterpieces',
    'hero.sub':        'Architecture & Interior Contracting',
    'hero.desc':       'We transform residential and commercial spaces into refined environments that reflect your unique vision — crafted with the finest materials and uncompromising attention to detail.',
    'hero.cta1':       'Request a Free Consultation',
    'hero.cta2':       'View Our Projects',
    'hero.scroll':     'Scroll',

    // Stats
    'stat.projects':   'Completed Projects',
    'stat.clients':    'Satisfied Clients',
    'stat.years':      'Years of Experience',
    'stat.partners':   'Premium Partners',

    // About
    'about.eyebrow':   'Our Story',
    'about.h2':        'Redefining Interior Excellence in Egypt',
    'about.p1':        'EliteFinish was founded on a singular belief: that every space deserves to be extraordinary. With deep roots in Egyptian craftsmanship and a vision shaped by international design standards, we bring together skilled artisans, trusted contractors, and innovative materials.',
    'about.p2':        'From luxury villas in New Cairo to premium commercial fit-outs in the heart of Cairo, our portfolio spans the full spectrum of interior finishing — delivered on time, within budget, and beyond expectation.',
    'about.v1title':   'Premium Materials',
    'about.v1desc':    'Sourced from leading global suppliers',
    'about.v2title':   'Expert Team',
    'about.v2desc':    '50+ skilled craftsmen & engineers',
    'about.v3title':   'On-Time Delivery',
    'about.v3desc':    '98% of projects delivered on schedule',
    'about.v4title':   'Full Turnkey',
    'about.v4desc':    'Design through final handover',
    'about.badge':     'Years\nExperience',
    'about.cta':       'Learn More About Us',

    // Services
    'services.eyebrow':'What We Offer',
    'services.h2':     'Our Specialist Services',
    'services.sub':    'From concept to completion, we deliver end-to-end interior finishing solutions for residential and commercial projects of any scale.',
    's1.badge':        'Most Popular',
    's1.title':        'Full Interior Finishing',
    's1.desc':         'Complete turnkey finishing from bare shell to fully furnished space, managing every trade and material to the highest standard.',
    's2.title':        'Gypsum & False Ceilings',
    's2.desc':         'Architectural gypsum, coffered ceilings, integrated lighting designs and custom molding that elevate every room.',
    's3.title':        'Flooring & Tiling',
    's3.desc':         'Marble, porcelain, parquet, and engineered stone — expert installation with flawless grout and precision leveling.',
    's4.title':        'Painting & Finishes',
    's4.desc':         'Decorative painting, Venetian plaster, textured walls, and specialty coatings — applied with master-level technique.',
    's5.badge':        'Premium',
    's5.title':        'Custom Joinery & Millwork',
    's5.desc':         'Bespoke kitchens, wardrobes, built-in units and decorative woodwork crafted to your exact specifications.',
    's6.title':        'MEP & Technical Works',
    's6.desc':         'Electrical, plumbing, HVAC, and smart-home integration — coordinated seamlessly within your finishing project.',
    's.link':          'Learn More',

    // Gallery
    'gallery.eyebrow': 'Portfolio',
    'gallery.h2':      'Selected Completed Projects',
    'gallery.sub':     'A glimpse into the spaces we have brought to life across Cairo, Giza, and the North Coast.',
    'gallery.g1':      'Living Room', 'gallery.c1': 'New Cairo Villa',
    'gallery.g2':      'Master Bedroom', 'gallery.c2': 'Zamalek Apartment',
    'gallery.g3':      'Open Kitchen', 'gallery.c3': 'Sheikh Zayed Duplex',
    'gallery.g4':      'Office Lobby', 'gallery.c4': 'Corporate HQ',
    'gallery.g5':      'Marble Bathroom', 'gallery.c5': 'Fifth Settlement',
    'gallery.g6':      'Restaurant', 'gallery.c6': 'Maadi Commercial',

    // Before & After
    'ba.eyebrow':      'Transformation',
    'ba.h2':           'The Power of Precision',
    'ba.p':            'Every project we touch undergoes a complete metamorphosis. Drag the slider to see the before and after results of a recent villa transformation in New Cairo.',
    'ba.l1':           'Reinforced concrete structure handed over by the developer — raw, unfinished',
    'ba.l2':           'Full marble flooring, custom gypsum ceilings, integrated LED, bespoke joinery',
    'ba.l3':           'Complete electrical, plumbing and HVAC systems installed and commissioned',
    'ba.l4':           'Fully furnished and accessorized to the client\'s lifestyle brief',
    'ba.before':       'Before',
    'ba.after':        'After',
    'ba.cta':          'Start Your Project',

    // Why Us
    'why.eyebrow':     'Our Advantages',
    'why.h2':          'Why Leading Clients Choose EliteFinish',
    'why.sub':         'We combine Egyptian craftsmanship with international quality standards to deliver interiors that exceed expectations on every dimension.',
    'w1.title':        'Single-Point Responsibility',
    'w1.desc':         'One contract, one project manager, zero confusion. We coordinate every trade so you don\'t have to.',
    'w2.title':        'Transparent Pricing',
    'w2.desc':         'Detailed BOQ pricing upfront — no hidden costs, no surprise invoices mid-project.',
    'w3.title':        'Certified Materials',
    'w3.desc':         'All materials come with manufacturer certificates and are sourced from verified, premium-grade suppliers.',
    'w4.title':        'Written Warranty',
    'w4.desc':         'Two-year workmanship warranty on all our finishing work, plus manufacturer warranties on materials.',
    'w5.title':        'Real-Time Updates',
    'w5.desc':         'Weekly progress reports with photos and a dedicated WhatsApp line for every active project.',
    'w6.title':        'Eco-Conscious Practices',
    'w6.desc':         'Low-VOC paints, responsibly sourced timber, and waste-reduction practices on every site.',

    // Process
    'process.eyebrow': 'How We Work',
    'process.h2':      'Our Proven 6-Step Process',
    'process.sub':     'A structured methodology that ensures quality, transparency, and on-time delivery from day one.',
    'p1.title':        'Consultation',
    'p1.desc':         'Free initial meeting to understand your vision, timeline, and budget requirements.',
    'p2.title':        'Design & BOQ',
    'p2.desc':         'Detailed 2D/3D design proposals with a full bill of quantities and clear pricing.',
    'p3.title':        'Contract & Schedule',
    'p3.desc':         'Signed agreement, milestone payment plan, and a precise project timeline.',
    'p4.title':        'Execution',
    'p4.desc':         'Expert on-site teams execute every trade to specification, supervised daily.',
    'p5.title':        'Quality Control',
    'p5.desc':         'Rigorous multi-stage inspections before, during, and after every phase.',
    'p6.title':        'Handover',
    'p6.desc':         'Final walkthrough, punch-list resolution, warranty documentation, and keys.',

    // Testimonials
    'testi.eyebrow':   'Client Stories',
    'testi.h2':        'What Our Clients Say',
    'testi.sub':       'We let the work speak first — and then our clients speak for the experience.',
    't1.text':         '"EliteFinish transformed our New Cairo villa beyond what we imagined. The gypsum ceilings alone became a talking point for every guest. Professional team, zero delays, immaculate finish."',
    't1.name':         'Ahmed Al-Rashidi',
    't1.role':         'Villa Owner, New Cairo',
    't2.text':         '"We contracted EliteFinish for our company headquarters fit-out in Maadi. They managed the full scope — from raised flooring to boardroom millwork — in 10 weeks, exactly as promised."',
    't2.name':         'Nadia Fouad',
    't2.role':         'CEO, NF Consulting',
    't3.text':         '"The marble installation in our Zamalek apartment is simply flawless. The attention to pattern matching and grout width is a level of craftsmanship you rarely see in Egypt today."',
    't3.name':         'Dr. Khaled Ibrahim',
    't3.role':         'Apartment Owner, Zamalek',
    't4.text':         '"From the first consultation to the handover keys, the communication was always clear and professional. The 3D renders matched the final result almost perfectly."',
    't4.name':         'Sara Mansour',
    't4.role':         'Homeowner, Sheikh Zayed',

    // Contact
    'contact.eyebrow': 'Get in Touch',
    'contact.h2':      'Let\'s Build Something Remarkable',
    'contact.p':       'Tell us about your project and we\'ll arrange a free, no-obligation consultation at your property.',
    'cd.phone.lbl':    'Phone',
    'cd.phone.val':    '+20 100 000 0000',
    'cd.email.lbl':    'Email',
    'cd.email.val':    'info@elitefinish.eg',
    'cd.addr.lbl':     'Office',
    'cd.addr.val':     '90th Street, New Cairo, Cairo, Egypt',
    'cd.hours.lbl':    'Working Hours',
    'cd.hours.val':    'Sunday – Thursday, 9:00 AM – 6:00 PM',
    'wa.box.h':        'Prefer WhatsApp?',
    'wa.box.p':        'Chat directly with our project team for a faster response.',
    'wa.box.btn':      'Chat on WhatsApp',
    'form.h3':         'Send Us a Message',
    'form.p':          'We respond to all enquiries within one business day.',
    'form.fname':      'First Name',
    'form.lname':      'Last Name',
    'form.phone':      'Phone Number',
    'form.email':      'Email Address',
    'form.type':       'Project Type',
    'form.type.p':     '— Select Type —',
    'form.type.1':     'Villa / House',
    'form.type.2':     'Apartment',
    'form.type.3':     'Commercial / Office',
    'form.type.4':     'Restaurant / Retail',
    'form.type.5':     'Other',
    'form.area':       'Area (m²)',
    'form.msg':        'Tell us about your project',
    'form.btn1':       'Send Message',
    'form.btn2':       'WhatsApp Instead',
    'form.note':       'Your information is never shared with third parties.',
    'form.ok.h':       'Message Received!',
    'form.ok.p':       'Thank you for reaching out. Our team will contact you within 24 hours.',

    // Footer
    'footer.desc':     'Cairo\'s premier interior finishing and contracting company, delivering luxury residential and commercial spaces since 2010.',
    'footer.nav':      'Navigation',
    'footer.services': 'Services',
    'footer.contact':  'Contact',
    'footer.phone':    '+20 100 000 0000',
    'footer.email':    'info@elitefinish.eg',
    'footer.addr':     '90th Street, New Cairo, Cairo, Egypt',
    'footer.rights':   '© 2025 EliteFinish. All rights reserved.',
    'footer.privacy':  'Privacy Policy',
    'footer.terms':    'Terms of Use',
  },

  ar: {
    'nav.about':       'من نحن',
    'nav.services':    'خدماتنا',
    'nav.projects':    'مشاريعنا',
    'nav.whyus':       'لماذا نحن',
    'nav.process':     'طريقة عملنا',
    'nav.contact':     'تواصل معنا',
    'nav.wa':          'واتساب',
    'nav.lang':        'EN',

    'hero.eyebrow':    'تشطيبات داخلية فاخرة',
    'hero.h1a':        'نحوّل الفراغات إلى',
    'hero.h1b':        'تحف معمارية',
    'hero.sub':        'المقاولات الداخلية والتصميم المعماري',
    'hero.desc':       'نحوّل المساحات السكنية والتجارية إلى بيئات راقية تعكس رؤيتك الفريدة — مصنوعة بأجود المواد واهتمام لا يتساهل بالتفاصيل.',
    'hero.cta1':       'احجز استشارة مجانية',
    'hero.cta2':       'تصفح مشاريعنا',
    'hero.scroll':     'مرر',

    'stat.projects':   'مشروع منجز',
    'stat.clients':    'عميل راضٍ',
    'stat.years':      'سنوات خبرة',
    'stat.partners':   'شريك متميز',

    'about.eyebrow':   'قصتنا',
    'about.h2':        'نُعيد تعريف التميز الداخلي في مصر',
    'about.p1':        'تأسست إليت فينيش على قناعة راسخة: أن كل فراغ يستحق أن يكون استثنائياً. بجذور عميقة في الحرفية المصرية ورؤية مشكّلة وفق معايير التصميم الدولية، نجمع بين الحرفيين المهرة والمقاولين الموثوقين والمواد المبتكرة.',
    'about.p2':        'من الفيلات الفاخرة في القاهرة الجديدة إلى التجهيزات التجارية الراقية في قلب القاهرة، تمتد محفظتنا لتشمل الطيف الكامل من التشطيبات الداخلية — مُسلَّمة في الموعد، ضمن الميزانية، وفوق التوقعات.',
    'about.v1title':   'مواد فاخرة',
    'about.v1desc':    'مصدرها كبرى الموردين العالميين',
    'about.v2title':   'فريق متخصص',
    'about.v2desc':    '+50 حرفي ومهندس متمرس',
    'about.v3title':   'التسليم في الموعد',
    'about.v3desc':    '98% من المشاريع تُسلَّم بالجدول الزمني',
    'about.v4title':   'مشروع متكامل',
    'about.v4desc':    'من التصميم حتى التسليم النهائي',
    'about.badge':     'سنة\nخبرة',
    'about.cta':       'اعرف أكثر عنا',

    'services.eyebrow':'ما نقدمه',
    'services.h2':     'خدماتنا المتخصصة',
    'services.sub':    'من الفكرة إلى التسليم، نقدم حلول تشطيب متكاملة للمشاريع السكنية والتجارية بكل الأحجام.',
    's1.badge':        'الأكثر طلباً',
    's1.title':        'تشطيب داخلي متكامل',
    's1.desc':         'تشطيب شامل من الهيكل الخام حتى الفراغ المؤثث بالكامل، مع إدارة كل حرفة ومادة بأعلى معايير الجودة.',
    's2.title':        'جبس وأسقف مستعارة',
    's2.desc':         'جبس معماري وأسقف مكيّفة وتصميمات إضاءة متكاملة وقولبة مخصصة ترفع مستوى كل غرفة.',
    's3.title':        'أرضيات وبلاط',
    's3.desc':         'رخام، بورسلين، باركيه وحجر مهندَس — تركيب احترافي بأخاديد مثالية وتسوية دقيقة.',
    's4.title':        'دهانات وطلاء',
    's4.desc':         'دهانات ديكورية، جص البندقية، جدران مُنسَّجة وطلاءات خاصة بأسلوب حرفي راقٍ.',
    's5.badge':        'بريميوم',
    's5.title':        'نجارة ومليمريات مخصصة',
    's5.desc':         'مطابخ وخزائن ووحدات مدمجة وأعمال خشب ديكورية مصنوعة وفق مواصفاتك الدقيقة.',
    's6.title':        'أعمال كهروميكانيكية',
    's6.desc':         'كهرباء وسباكة وتكييف وتكامل المنزل الذكي — منسَّق بسلاسة ضمن مشروع التشطيب.',
    's.link':          'اعرف أكثر',

    'gallery.eyebrow': 'ملف الأعمال',
    'gallery.h2':      'مشاريع منجزة مختارة',
    'gallery.sub':     'لمحة من الفراغات التي أحييناها في القاهرة والجيزة والساحل الشمالي.',
    'gallery.g1':      'غرفة معيشة',    'gallery.c1': 'فيلا القاهرة الجديدة',
    'gallery.g2':      'غرفة نوم رئيسية','gallery.c2': 'شقة الزمالك',
    'gallery.g3':      'مطبخ مفتوح',    'gallery.c3': 'دوبليكس الشيخ زايد',
    'gallery.g4':      'ردهة مكتب',     'gallery.c4': 'مقر الشركة',
    'gallery.g5':      'حمام رخامي',    'gallery.c5': 'التجمع الخامس',
    'gallery.g6':      'مطعم',          'gallery.c6': 'تجاري المعادي',

    'ba.eyebrow':      'قبل وبعد',
    'ba.h2':           'قوة الدقة والاحتراف',
    'ba.p':            'كل مشروع نلمسه يمر بتحول شامل. اسحب المنزلق لترى نتائج قبل وبعد لتحويل فيلا حديثة في القاهرة الجديدة.',
    'ba.l1':           'هيكل خرساني مسلّم من المطوّر — خام غير مشطّب',
    'ba.l2':           'أرضية رخام كاملة، أسقف جبس مخصصة، LED متكاملة، نجارة حسب الطلب',
    'ba.l3':           'أنظمة كهربائية وسباكة وتكييف مركزية مركّبة ومشغّلة',
    'ba.l4':           'مجهز ومؤثث بالكامل وفق ملف نمط حياة العميل',
    'ba.before':       'قبل',
    'ba.after':        'بعد',
    'ba.cta':          'ابدأ مشروعك',

    'why.eyebrow':     'مزاياك معنا',
    'why.h2':          'لماذا يختار كبار العملاء إليت فينيش',
    'why.sub':         'نجمع بين الحرفية المصرية ومعايير الجودة الدولية لنقدم تشطيبات تتجاوز التوقعات في كل بُعد.',
    'w1.title':        'مسؤولية موحدة',
    'w1.desc':         'عقد واحد، مدير مشروع واحد، صفر ارتباك. ننسق كل حرفة حتى لا تضطر للقيام بذلك.',
    'w2.title':        'تسعير شفاف',
    'w2.desc':         'تسعير تفصيلي بجداول الكميات مسبقاً — بلا تكاليف مخفية ولا فواتير مفاجئة.',
    'w3.title':        'مواد معتمدة',
    'w3.desc':         'جميع المواد مرفقة بشهادات الجهة الصانعة ومصدرها موردون موثوقون من الدرجة الأولى.',
    'w4.title':        'ضمان مكتوب',
    'w4.desc':         'ضمان صناعي لمدة سنتين على كل أعمال التشطيب، إضافة إلى ضمانات الشركات الصانعة للمواد.',
    'w5.title':        'تحديثات فورية',
    'w5.desc':         'تقارير تقدم أسبوعية بالصور وخط واتساب مخصص لكل مشروع نشط.',
    'w6.title':        'ممارسات صديقة للبيئة',
    'w6.desc':         'دهانات منخفضة المركبات العضوية وأخشاب مستدامة المصدر وتقليل النفايات في كل موقع.',

    'process.eyebrow': 'آلية عملنا',
    'process.h2':      'منهجيتنا المجربة في 6 خطوات',
    'process.sub':     'منهجية منظمة تضمن الجودة والشفافية والتسليم في الوقت المحدد منذ اليوم الأول.',
    'p1.title':        'الاستشارة',
    'p1.desc':         'لقاء أولي مجاني لفهم رؤيتك والجدول الزمني ومتطلبات الميزانية.',
    'p2.title':        'التصميم والجداول',
    'p2.desc':         'مقترحات تصميمية 2D/3D مفصّلة مع جداول كميات كاملة وتسعير واضح.',
    'p3.title':        'العقد والجدول الزمني',
    'p3.desc':         'اتفاقية موقّعة وخطة دفع بالمراحل وجدول زمني دقيق للمشروع.',
    'p4.title':        'التنفيذ',
    'p4.desc':         'فرق متخصصة تنفذ كل حرفة وفق المواصفات تحت إشراف يومي.',
    'p5.title':        'ضبط الجودة',
    'p5.desc':         'فحوصات متعددة المراحل قبل وأثناء وبعد كل مرحلة.',
    'p6.title':        'التسليم',
    'p6.desc':         'جولة ختامية، وحل ملاحظات الاستلام، ووثائق الضمان، والمفاتيح.',

    'testi.eyebrow':   'آراء عملائنا',
    'testi.h2':        'ما يقوله عملاؤنا',
    'testi.sub':       'نترك العمل يتكلم أولاً — ثم يتكلم عملاؤنا عن التجربة.',
    't1.text':         '"حوّل إليت فينيش فيلتنا في القاهرة الجديدة بما يتجاوز ما تخيلناه. أسقف الجبس وحدها أصبحت محور حديث كل زائر. فريق احترافي، لا تأخيرات، تشطيب لا تشوبه شائبة."',
    't1.name':         'أحمد الرشيدي',
    't1.role':         'مالك فيلا، القاهرة الجديدة',
    't2.text':         '"تعاقدنا مع إليت فينيش لتجهيز مقر شركتنا في المعادي. أدار الفريق الحزمة الكاملة — من الأرضيات المرفوعة إلى نجارة قاعة الاجتماعات — في 10 أسابيع تماماً كما وُعدنا."',
    't2.name':         'نادية فؤاد',
    't2.role':         'رئيسة تنفيذية، NF للاستشارات',
    't3.text':         '"تركيب الرخام في شقتنا بالزمالك لا مثيل له ببساطة. الاهتمام بمطابقة الأنماط وعرض اللحامات هو مستوى من الحرفية نادراً ما تراه في مصر اليوم."',
    't3.name':         'د. خالد إبراهيم',
    't3.role':         'مالك شقة، الزمالك',
    't4.text':         '"من الاستشارة الأولى حتى مفاتيح التسليم، كان التواصل دائماً واضحاً واحترافياً. المجسمات ثلاثية الأبعاد طابقت النتيجة النهائية بشكل شبه تام."',
    't4.name':         'سارة منصور',
    't4.role':         'مالكة منزل، الشيخ زايد',

    'contact.eyebrow': 'تواصل معنا',
    'contact.h2':      'لنبني شيئاً استثنائياً معاً',
    'contact.p':       'أخبرنا عن مشروعك وسنرتب استشارة مجانية بلا التزام في موقعك.',
    'cd.phone.lbl':    'الهاتف',
    'cd.phone.val':    '+20 100 000 0000',
    'cd.email.lbl':    'البريد الإلكتروني',
    'cd.email.val':    'info@elitefinish.eg',
    'cd.addr.lbl':     'المكتب',
    'cd.addr.val':     'شارع 90، القاهرة الجديدة، القاهرة، مصر',
    'cd.hours.lbl':    'ساعات العمل',
    'cd.hours.val':    'الأحد – الخميس، 9:00 ص – 6:00 م',
    'wa.box.h':        'تفضل واتساب؟',
    'wa.box.p':        'تواصل مباشرة مع فريق المشاريع لرد أسرع.',
    'wa.box.btn':      'ابدأ المحادثة على واتساب',
    'form.h3':         'أرسل لنا رسالة',
    'form.p':          'نرد على جميع الاستفسارات خلال يوم عمل واحد.',
    'form.fname':      'الاسم الأول',
    'form.lname':      'اسم العائلة',
    'form.phone':      'رقم الهاتف',
    'form.email':      'البريد الإلكتروني',
    'form.type':       'نوع المشروع',
    'form.type.p':     '— اختر النوع —',
    'form.type.1':     'فيلا / منزل',
    'form.type.2':     'شقة',
    'form.type.3':     'تجاري / مكتب',
    'form.type.4':     'مطعم / تجزئة',
    'form.type.5':     'أخرى',
    'form.area':       'المساحة (م²)',
    'form.msg':        'أخبرنا عن مشروعك',
    'form.btn1':       'إرسال الرسالة',
    'form.btn2':       'تواصل عبر واتساب',
    'form.note':       'بياناتك لن تُشارَك مع أي طرف ثالث.',
    'form.ok.h':       'تم استلام رسالتك!',
    'form.ok.p':       'شكراً للتواصل. سيتصل بك فريقنا خلال 24 ساعة.',

    'footer.desc':     'الشركة الرائدة في التشطيبات الداخلية والمقاولات بالقاهرة، نقدم فراغات سكنية وتجارية فاخرة منذ 2010.',
    'footer.nav':      'روابط سريعة',
    'footer.services': 'خدماتنا',
    'footer.contact':  'تواصل معنا',
    'footer.phone':    '+20 100 000 0000',
    'footer.email':    'info@elitefinish.eg',
    'footer.addr':     'شارع 90، القاهرة الجديدة، القاهرة، مصر',
    'footer.rights':   '© 2025 إليت فينيش. جميع الحقوق محفوظة.',
    'footer.privacy':  'سياسة الخصوصية',
    'footer.terms':    'شروط الاستخدام',
  }
};

let currentLang = localStorage.getItem('ef-lang') || 'en';

function t(key) {
  return translations[currentLang][key] || translations['en'][key] || key;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = val;
    } else {
      el.textContent = val;
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    el.innerHTML = t(key);
  });

  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    const data = el.getAttribute('data-i18n-attr').split(',');
    data.forEach(pair => {
      const [attr, key] = pair.trim().split(':');
      el.setAttribute(attr, t(key));
    });
  });
}

function switchLang(lang) {
  currentLang = lang;
  localStorage.setItem('ef-lang', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir  = lang === 'ar' ? 'rtl' : 'ltr';

  if (lang === 'ar') {
    document.body.classList.add('lang-ar');
  } else {
    document.body.classList.remove('lang-ar');
  }

  applyTranslations();

  // Update heading fonts after lang switch
  document.querySelectorAll('h1,h2,h3,h4').forEach(h => {
    h.style.fontFamily = lang === 'ar'
      ? "'Scheherazade New', 'Noto Naskh Arabic', serif"
      : "'Playfair Display', Georgia, serif";
  });
}

/* ── 2. Navigation ── */
const nav = document.getElementById('mainNav');
const hamburger = document.getElementById('navHamburger');
const drawer = document.getElementById('navDrawer');
const drawerOverlay = document.getElementById('drawerOverlay');
const drawerClose = document.getElementById('drawerClose');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}, { passive: true });

function openDrawer() {
  drawer.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  drawer.classList.remove('open');
  document.body.style.overflow = '';
}

if (hamburger) hamburger.addEventListener('click', openDrawer);
if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);
if (drawerClose) drawerClose.addEventListener('click', closeDrawer);

// Close drawer on nav link click
document.querySelectorAll('.nav__drawer-links a').forEach(link => {
  link.addEventListener('click', closeDrawer);
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__links a[href^="#"], .nav__drawer-links a[href^="#"]');

function updateActiveNav() {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ── 3. Scroll-triggered Reveals ── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

/* ── 4. Counter Animation ── */
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const isDecimal = target % 1 !== 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = isDecimal ? start.toFixed(1) : Math.floor(start);
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-item__number[data-count]');
      nums.forEach(num => {
        const target = parseFloat(num.getAttribute('data-count'));
        animateCounter(num, target);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const statsStrip = document.getElementById('statsStrip');
if (statsStrip) counterObserver.observe(statsStrip);

/* ── 5. Before & After Slider ── */
function initBASlider() {
  const wrap   = document.getElementById('baSlider');
  if (!wrap) return;

  const beforeImg  = wrap.querySelector('.ba__before-img');
  const divider    = wrap.querySelector('.ba__divider');
  let isDragging   = false;
  let pos          = 50; // percent

  function setPosition(pct) {
    pos = Math.max(5, Math.min(95, pct));
    divider.style.left           = pos + '%';
    beforeImg.style.clipPath     = `inset(0 ${100 - pos}% 0 0)`;
  }

  function getPercent(clientX) {
    const rect = wrap.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * 100;
  }

  divider.addEventListener('mousedown', e => {
    isDragging = true;
    e.preventDefault();
  });

  document.addEventListener('mousemove', e => {
    if (!isDragging) return;
    setPosition(getPercent(e.clientX));
  });

  document.addEventListener('mouseup', () => { isDragging = false; });

  divider.addEventListener('touchstart', e => {
    isDragging = true;
    e.preventDefault();
  }, { passive: false });

  document.addEventListener('touchmove', e => {
    if (!isDragging) return;
    setPosition(getPercent(e.touches[0].clientX));
  }, { passive: true });

  document.addEventListener('touchend', () => { isDragging = false; });

  // Animate on enter
  const baObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      let pct = 50;
      const ani = setInterval(() => {
        pct = pct + (30 - pct) * 0.08;
        setPosition(pct);
        if (Math.abs(pct - 30) < 0.5) clearInterval(ani);
      }, 30);
      baObserver.unobserve(wrap);
    }
  }, { threshold: 0.4 });

  baObserver.observe(wrap);
  setPosition(50);
}

initBASlider();

/* ── 6. Testimonials Slider ── */
function initTestiSlider() {
  const track  = document.getElementById('testiTrack');
  const dotsWrap = document.getElementById('testiDots');
  if (!track) return;

  const cards  = track.querySelectorAll('.testimonial-card');
  let current  = 0;
  let perView  = getPerView();
  let maxIndex = Math.max(0, cards.length - perView);
  let autoTimer;

  function getPerView() {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    const count = Math.ceil(cards.length / perView);
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('button');
      dot.className = 'testimonials__dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => goTo(i * perView));
      dotsWrap.appendChild(dot);
    }
  }

  function updateDots() {
    if (!dotsWrap) return;
    const dots = dotsWrap.querySelectorAll('.testimonials__dot');
    const activeIdx = Math.floor(current / perView);
    dots.forEach((d, i) => d.classList.toggle('active', i === activeIdx));
  }

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, maxIndex));
    const cardW = cards[0].offsetWidth;
    const gap = 24; // 1.5rem
    track.style.transform = `translateX(-${current * (cardW + gap)}px)`;
    if (currentLang === 'ar') {
      track.style.transform = `translateX(${current * (cardW + gap)}px)`;
    }
    updateDots();
  }

  function next() { goTo(current + perView < cards.length ? current + 1 : 0); }
  function prev() { goTo(current > 0 ? current - 1 : maxIndex); }

  function startAuto() {
    autoTimer = setInterval(next, 5000);
  }

  function stopAuto() {
    clearInterval(autoTimer);
  }

  document.getElementById('testiPrev')?.addEventListener('click', () => { stopAuto(); prev(); startAuto(); });
  document.getElementById('testiNext')?.addEventListener('click', () => { stopAuto(); next(); startAuto(); });

  window.addEventListener('resize', () => {
    perView  = getPerView();
    maxIndex = Math.max(0, cards.length - perView);
    buildDots();
    goTo(0);
  });

  buildDots();
  startAuto();
}

initTestiSlider();

/* ── 7. Lightbox ── */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lightboxImg');
  const lbClose  = document.getElementById('lightboxClose');
  if (!lightbox) return;

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  lbClose?.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });
}

initLightbox();

/* ── 8. Contact Form ── */
function initForm() {
  const form       = document.getElementById('contactForm');
  const formWrap   = document.getElementById('formContent');
  const successMsg = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    // Basic validation
    let valid = true;
    form.querySelectorAll('[required]').forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = '#c0392b';
        valid = false;
        input.addEventListener('input', () => { input.style.borderColor = ''; }, { once: true });
      }
    });

    if (!valid) return;

    // Simulate submission
    const btn = form.querySelector('[type="submit"]');
    btn.textContent = currentLang === 'ar' ? 'جارٍ الإرسال...' : 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      formWrap.style.display = 'none';
      successMsg.style.display = 'block';
    }, 1200);
  });
}

initForm();

/* ── 9. Lang Toggle ── */
document.querySelectorAll('.lang-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    switchLang(currentLang === 'en' ? 'ar' : 'en');
  });
});

/* ── 10. Init ── */
document.addEventListener('DOMContentLoaded', () => {
  switchLang(currentLang);

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
});
