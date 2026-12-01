// --- UI Translations ---
const translations = {
    fr: {
        skip_content: 'Aller au contenu',
        tour_launch: 'Visite guidée',
        tour_launch_aria: 'Lancer la visite guidée avec le personnage',
        back_to_top_aria: 'Retourner en haut',
        command_open: 'Ouvrir les raccourcis',
        command_search: 'Que veux-tu faire ?',
        command_navigation: 'Raccourcis du portfolio',
        command_projects: 'Voir les projets',
        command_about: 'À propos',
        command_contact: 'Contacter Mohamed',
        command_french: 'Afficher en français',
        command_english: 'Afficher en anglais',
        command_arabic: 'Afficher en arabe',
        command_theme: 'Changer le thème',
        command_theme_auto: 'Thème automatique (système)',
        command_zikr: 'Découvrir Zikr',
        command_kinto: 'Découvrir Kinto',
        command_clipglot: 'Découvrir Clipglot',
        command_yumii: 'Découvrir Yumii',
        command_nilou: 'Découvrir Nilou',
        command_copy_email: 'Copier l’adresse e-mail',
        command_top: 'Retourner en haut',
        command_copied: 'Adresse copiée',
        command_no_results: 'Aucune action trouvée',
        gallery_dialog_label: 'Aperçu des captures d’écran',
        gallery_close: 'Fermer l’aperçu',
        gallery_previous: 'Écran précédent',
        gallery_next: 'Écran suivant',
        gallery_open: 'Agrandir cette capture',
        gallery_counter: 'Écran {current} sur {total}',
        theme_to_light: 'Passer au thème clair',
        theme_to_dark: 'Passer au thème sombre',
        nav_projects: 'Projets',
        nav_about: 'À propos',
        nav_contact: 'Contact',
        ribbon_apps: 'Applications',
        ribbon_saas: 'SaaS & outils',
        ribbon_web: 'Sites web',
        ribbon_design: 'Design',
        ribbon_code: 'Développement',
        visual_caption: 'Tape sur le M ✦',
        logo_game_hint: 'Faire jaillir les étoiles',
        visual_chip_apps: 'APPS',
        visual_chip_web: 'WEB',
        hero_eyebrow: 'Développeur indépendant · Ouvert aux nouveaux projets',
        hero_desc: 'Je conçois et lance des produits utiles, de l’idée à l’App Store et à Google Play.',
        hero_cta_apps: 'Voir mes projets',
        hero_scroll: 'En savoir plus',
        link_appstore: 'App Store',
        link_googleplay: 'Google Play',
        link_website: 'Visiter le site',
        link_privacy: 'Confidentialité',
        link_terms: 'Conditions',
        link_delete: 'Suppression du compte',
        link_back: 'Accueil',
        screens_kicker: 'Aperçu de l’application',
        screens_kicker_web: 'Aperçu du projet',
        screens_title: 'Pensée dans chaque détail.',
        project_open: 'Découvrir le projet',
        status_live: 'Disponible',
        status_soon: 'Bientôt',
        hero_stat_apps: 'apps',
        hero_stat_stores: 'stores',
        hero_stat_langs: 'langues',
        portfolio_kicker: 'Sélection · 2026',
        portfolio_title: 'Des idées transformées en produits.',
        portfolio_intro: 'Applications, plateformes et sites web conçus avec soin, de l’idée à leur mise en ligne.',
        about_title: 'Indépendant par choix. Attentif à chaque détail.',
        about_cta: 'Parlons de ton idée',
        about_p1: 'Je m’appelle Mohamed Sayed, développeur indépendant basé à Paris et étudiant en première année de licence d’informatique. Je conçois et je développe des applications mobiles, des plateformes et des sites web, de la première idée à la mise en ligne.',
        contact_title: 'Contact',
        tour_hi: 'Salut',
        contact_subtitle: 'Une question, une idée ou un projet ? Écrivez-moi.',
        contact_cta: 'M’écrire',
        contact_copy: 'Copier l’adresse e-mail',
        contact_copy_done: 'Adresse e-mail copiée.',
        contact_copy_failed: 'Copie impossible. Écris à contact@mohameds.net.',
        footer_role: 'Développeur indépendant',
        footer_note: 'Applications, plateformes et sites web conçus avec soin.',
        footer_contact: 'Me contacter',
        footer_404: 'Page 404 : joue à Bug Runner',
        footer_top: 'Retour en haut',
        nav_journey: 'Parcours',
        command_journey: 'Voir le parcours',
        visual_chip_design: 'DESIGN',
        hero_hello: 'Bonjour, je suis',
        hero_role: 'Développeur d’applications mobiles, de plateformes et de sites web.',
        about_p2: 'En 2026, j’ai lancé Zikr, une application spirituelle disponible sur l’App Store et Google Play, puis Kinto, une application de budget, Clipglot, un clavier pour iPhone, et Yumii, une application de calories par photo. Nilou, pour suivre son cycle, arrive bientôt.',
        about_p3: 'Je soigne les détails : des interfaces claires, des produits disponibles en plusieurs langues, dont l’arabe avec lecture de droite à gauche.',
        fact_location: 'Basé à Paris',
        fact_status: 'Développeur indépendant',
        fact_stores: 'App Store & Google Play',
        skills_kicker: 'Compétences',
        skills_title: 'Ce que je maîtrise.',
        skills_intro: 'De l’idée au produit en ligne, sans intermédiaire.',
        skill_1_title: 'Conception produit',
        skill_1_text: 'Transformer une idée en parcours clair : le besoin, les écrans, les détails qui comptent.',
        skill_1_tag1: 'Cadrage',
        skill_1_tag2: 'Parcours',
        skill_1_tag3: 'Interface',
        skill_2_title: 'Applications iOS & Android',
        skill_2_text: 'Des applications rapides et soignées, publiées sur l’App Store et Google Play.',
        skill_2_tag3: 'Publication',
        skill_3_title: 'Plateformes & sites web',
        skill_3_text: 'Sites, comptes utilisateurs, abonnements et paiements en ligne.',
        skill_3_tag1: 'Sites web',
        skill_3_tag2: 'Comptes',
        skill_3_tag3: 'Paiements',
        skill_4_title: 'Produits multilingues',
        skill_4_text: 'Interfaces en français, anglais, arabe (de droite à gauche), espagnol et allemand.',
        journey_kicker: 'Parcours',
        journey_title: 'Du premier lancement à aujourd’hui.',
        journey_apr: 'Avril 2026',
        journey_mar: 'Mars 2026',
        journey_kinto_text: 'Application de budget avec scan de reçus, disponible sur l’App Store.',
        journey_nov: 'Novembre 2026',
        journey_soon: 'Bientôt',
        journey_yumii_text: 'Application iPhone qui estime calories et macros d’un plat à partir d’une photo, disponible sur l’App Store.',
        journey_nilou_text: 'Application pour suivre son cycle, sans compte : les données restent sur le téléphone. Bientôt sur iPhone et Android.',
        journey_clipglot_text: 'Clavier iPhone avec historique du presse-papier et traduction, disponible sur l’App Store.',
        journey_zikr_text: 'Application spirituelle — Coran, Adhkar, horaires de prière — disponible sur l’App Store et Google Play.',
        fact_study: 'Étudiant en licence 1 d’informatique',
        fact_spoken: 'Arabe et français courants · Anglais (bases)',
        journey_study_date: 'En cours',
        journey_study_title: 'Licence 1 Informatique',
        journey_study_text: 'Première année de licence d’informatique, en parallèle du développement de mes produits.'
    },
    en: {
        skip_content: 'Skip to content',
        tour_launch: 'Guided tour',
        tour_launch_aria: 'Start the guided tour with the character',
        back_to_top_aria: 'Back to top',
        command_open: 'Open shortcuts',
        command_search: 'What would you like to do?',
        command_navigation: 'Portfolio shortcuts',
        command_projects: 'View projects',
        command_about: 'About',
        command_contact: 'Contact Mohamed',
        command_french: 'Switch to French',
        command_english: 'Switch to English',
        command_arabic: 'Switch to Arabic',
        command_theme: 'Switch theme',
        command_theme_auto: 'Automatic theme (system)',
        command_zikr: 'Explore Zikr',
        command_kinto: 'Explore Kinto',
        command_clipglot: 'Explore Clipglot',
        command_yumii: 'Explore Yumii',
        command_nilou: 'Explore Nilou',
        command_copy_email: 'Copy email address',
        command_top: 'Back to top',
        command_copied: 'Email address copied',
        command_no_results: 'No actions found',
        gallery_dialog_label: 'Screenshot preview',
        gallery_close: 'Close preview',
        gallery_previous: 'Previous screenshot',
        gallery_next: 'Next screenshot',
        gallery_open: 'Enlarge this screenshot',
        gallery_counter: 'Screen {current} of {total}',
        theme_to_light: 'Switch to light theme',
        theme_to_dark: 'Switch to dark theme',
        nav_projects: 'Projects',
        nav_about: 'About',
        nav_contact: 'Contact',
        ribbon_apps: 'Applications',
        ribbon_saas: 'SaaS & tools',
        ribbon_web: 'Websites',
        ribbon_design: 'Design',
        ribbon_code: 'Development',
        visual_caption: 'Tap the M ✦',
        logo_game_hint: 'Make the stars burst',
        visual_chip_apps: 'APPS',
        visual_chip_web: 'WEB',
        hero_eyebrow: 'Independent developer · Open to new projects',
        hero_desc: 'I design and launch useful products, from the first idea to the App Store and Google Play.',
        hero_cta_apps: 'View my projects',
        hero_scroll: 'Learn more',
        link_appstore: 'App Store',
        link_googleplay: 'Google Play',
        link_website: 'Visit the website',
        link_privacy: 'Privacy',
        link_terms: 'Terms',
        link_delete: 'Account deletion',
        link_back: 'Home',
        screens_kicker: 'App preview',
        screens_kicker_web: 'Project preview',
        screens_title: 'Considered in every detail.',
        project_open: 'Explore the project',
        status_live: 'Available',
        status_soon: 'Coming soon',
        hero_stat_apps: 'apps',
        hero_stat_stores: 'stores',
        hero_stat_langs: 'languages',
        portfolio_kicker: 'Selected work · 2026',
        portfolio_title: 'Ideas, shaped into products.',
        portfolio_intro: 'Apps, platforms and websites, thoughtfully built from the first idea to launch.',
        about_title: 'Independent by choice. Careful with every detail.',
        about_cta: 'Let’s talk about your idea',
        about_p1: 'I’m Mohamed Sayed, an independent developer based in Paris and a first-year computer science student. I design and build mobile apps, platforms and websites, from the first idea to launch.',
        contact_title: 'Contact',
        tour_hi: 'Hi',
        contact_subtitle: 'A question, an idea or a project? Get in touch.',
        contact_cta: 'Email me',
        contact_copy: 'Copy email address',
        contact_copy_done: 'Email address copied.',
        contact_copy_failed: 'Could not copy. Email contact@mohameds.net.',
        footer_role: 'Independent developer',
        footer_note: 'Apps, platforms and websites, thoughtfully made.',
        footer_contact: 'Get in touch',
        footer_404: '404 page: play Bug Runner',
        footer_top: 'Back to top',
        nav_journey: 'Journey',
        command_journey: 'View journey',
        visual_chip_design: 'DESIGN',
        hero_hello: 'Hi, I’m',
        hero_role: 'Mobile app, platform and website developer.',
        about_p2: 'In 2026 I launched Zikr, a spiritual app available on the App Store and Google Play, then Kinto, a budgeting app, Clipglot, an iPhone keyboard, and Yumii, a calorie-by-photo app. Nilou, a cycle tracker, is coming soon.',
        about_p3: 'I care about the details: clear interfaces and products available in several languages, including Arabic with right-to-left reading.',
        fact_location: 'Based in Paris',
        fact_status: 'Independent developer',
        fact_stores: 'App Store & Google Play',
        skills_kicker: 'Skills',
        skills_title: 'What I do best.',
        skills_intro: 'From idea to live product, with no middleman.',
        skill_1_title: 'Product design',
        skill_1_text: 'Turning an idea into a clear experience: the need, the screens, the details that matter.',
        skill_1_tag1: 'Scoping',
        skill_1_tag2: 'User flows',
        skill_1_tag3: 'Interface',
        skill_2_title: 'iOS & Android apps',
        skill_2_text: 'Fast, polished apps published on the App Store and Google Play.',
        skill_2_tag3: 'Publishing',
        skill_3_title: 'Platforms & websites',
        skill_3_text: 'Websites, user accounts, subscriptions and online payments.',
        skill_3_tag1: 'Websites',
        skill_3_tag2: 'Accounts',
        skill_3_tag3: 'Payments',
        skill_4_title: 'Multilingual products',
        skill_4_text: 'Interfaces in French, English, Arabic (right-to-left), Spanish and German.',
        journey_kicker: 'Journey',
        journey_title: 'From the first launch to today.',
        journey_apr: 'April 2026',
        journey_mar: 'March 2026',
        journey_kinto_text: 'Budgeting app with receipt scanning, available on the App Store.',
        journey_nov: 'November 2026',
        journey_soon: 'Soon',
        journey_yumii_text: 'iPhone app that estimates a meal’s calories and macros from a photo, available on the App Store.',
        journey_nilou_text: 'App to track your cycle, with no account: your data stays on your phone. Coming soon on iPhone and Android.',
        journey_clipglot_text: 'iPhone keyboard with clipboard history and translation, available on the App Store.',
        journey_zikr_text: 'Spiritual app — Quran, Adhkar, prayer times — available on the App Store and Google Play.',
        fact_study: 'First-year computer science student',
        fact_spoken: 'Fluent in Arabic and French · English (basic)',
        journey_study_date: 'Ongoing',
        journey_study_title: 'Bachelor’s in Computer Science, year 1',
        journey_study_text: 'First year of a computer science degree, alongside building my products.'
    },
    ar: {
        skip_content: 'انتقل إلى المحتوى',
        tour_launch: 'جولة إرشادية',
        tour_launch_aria: 'ابدأ الجولة الإرشادية مع الشخصية',
        back_to_top_aria: 'العودة إلى الأعلى',
        command_open: 'فتح الاختصارات',
        command_search: 'ماذا تريد أن تفعل؟',
        command_navigation: 'اختصارات الموقع',
        command_projects: 'عرض المشاريع',
        command_about: 'نبذة عني',
        command_contact: 'التواصل مع محمد',
        command_french: 'التبديل إلى الفرنسية',
        command_english: 'التبديل إلى الإنجليزية',
        command_arabic: 'عرض العربية',
        command_theme: 'تغيير المظهر',
        command_theme_auto: 'مظهر تلقائي (النظام)',
        command_zikr: 'اكتشف ذكر',
        command_kinto: 'اكتشف كينتو',
        command_clipglot: 'اكتشف Clipglot',
        command_yumii: 'اكتشف Yumii',
        command_nilou: 'اكتشف نيلو',
        command_copy_email: 'نسخ البريد الإلكتروني',
        command_top: 'العودة إلى الأعلى',
        command_copied: 'تم نسخ البريد الإلكتروني',
        command_no_results: 'لم يتم العثور على إجراء',
        gallery_dialog_label: 'معاينة لقطات الشاشة',
        gallery_close: 'إغلاق المعاينة',
        gallery_previous: 'الصورة السابقة',
        gallery_next: 'الصورة التالية',
        gallery_open: 'تكبير هذه الصورة',
        gallery_counter: 'الصورة {current} من {total}',
        theme_to_light: 'التبديل إلى الوضع الفاتح',
        theme_to_dark: 'التبديل إلى الوضع الداكن',
        nav_projects: 'المشاريع',
        nav_about: 'عني',
        nav_contact: 'تواصل',
        ribbon_apps: 'تطبيقات',
        ribbon_saas: 'منصات وأدوات',
        ribbon_web: 'مواقع ويب',
        ribbon_design: 'تصميم',
        ribbon_code: 'تطوير',
        visual_caption: 'اضغط على M ✦',
        logo_game_hint: 'أطلق النجوم',
        visual_chip_apps: 'تطبيقات',
        visual_chip_web: 'ويب',
        hero_eyebrow: 'مطوّر مستقل · متاح لمشاريع جديدة',
        hero_desc: 'أصمم وأطلق منتجات مفيدة، من الفكرة الأولى حتى App Store وGoogle Play.',
        hero_cta_apps: 'مشاهدة مشاريعي',
        hero_scroll: 'اعرف المزيد',
        link_appstore: 'App Store',
        link_googleplay: 'Google Play',
        link_website: 'زيارة الموقع',
        link_privacy: 'سياسة الخصوصية',
        link_terms: 'الشروط',
        link_delete: 'حذف الحساب',
        link_back: 'الرئيسية',
        screens_kicker: 'نظرة على التطبيق',
        screens_kicker_web: 'نظرة على المشروع',
        screens_title: 'عناية في كل تفصيل.',
        project_open: 'اكتشف المشروع',
        status_live: 'متاح',
        status_soon: 'قريباً',
        hero_stat_apps: 'تطبيقات',
        hero_stat_stores: 'متجران',
        hero_stat_langs: 'لغات',
        portfolio_kicker: 'مشاريع مختارة · 2026',
        portfolio_title: 'أفكار تتحول إلى منتجات.',
        portfolio_intro: 'تطبيقات ومنصات ومواقع صُمّمت بعناية من الفكرة إلى الإطلاق.',
        about_title: 'أعمل بشكل مستقل، وأهتم بكل تفصيل.',
        about_cta: 'لنتحدث عن فكرتك',
        about_p1: 'أنا محمد سيد، مطوّر مستقل مقيم في باريس وطالب في السنة الأولى من الإجازة في علوم الحاسوب. أصمم وأطوّر تطبيقات الهاتف والمنصات ومواقع الويب، من الفكرة الأولى حتى الإطلاق.',
        contact_title: 'تواصل',
        tour_hi: 'مرحباً',
        contact_subtitle: 'سؤال أو فكرة أو مشروع؟ راسلني.',
        contact_cta: 'راسلني',
        contact_copy: 'نسخ البريد الإلكتروني',
        contact_copy_done: 'تم نسخ البريد الإلكتروني.',
        contact_copy_failed: 'تعذر النسخ. راسل contact@mohameds.net.',
        footer_role: 'مطوّر مستقل',
        footer_note: 'تطبيقات ومنصات ومواقع ويب مصممة بعناية.',
        footer_contact: 'تواصل معي',
        footer_404: 'صفحة 404: العب Bug Runner',
        footer_top: 'العودة إلى الأعلى',
        nav_journey: 'المسار',
        command_journey: 'عرض المسار',
        visual_chip_design: 'تصميم',
        hero_hello: 'مرحباً، أنا',
        hero_role: 'مطوّر تطبيقات هاتف ومنصات ومواقع ويب.',
        about_p2: 'في عام 2026 أطلقت «ذكر»، تطبيقاً روحياً متاحاً على App Store وGoogle Play، ثم Kinto لإدارة الميزانية، وClipglot لوحة مفاتيح للآيفون، وYumii لحساب السعرات بالصورة. وقريباً نيلو لمتابعة الدورة.',
        about_p3: 'أهتم بالتفاصيل: واجهات واضحة ومنتجات متاحة بعدة لغات، منها العربية مع القراءة من اليمين إلى اليسار.',
        fact_location: 'مقيم في باريس',
        fact_status: 'مطوّر مستقل',
        fact_stores: 'App Store وGoogle Play',
        skills_kicker: 'المهارات',
        skills_title: 'ما أتقنه.',
        skills_intro: 'من الفكرة إلى المنتج المنشور، دون وسيط.',
        skill_1_title: 'تصميم المنتجات',
        skill_1_text: 'تحويل الفكرة إلى تجربة واضحة: الحاجة والشاشات والتفاصيل المهمة.',
        skill_1_tag1: 'التخطيط',
        skill_1_tag2: 'مسار المستخدم',
        skill_1_tag3: 'الواجهة',
        skill_2_title: 'تطبيقات iOS وAndroid',
        skill_2_text: 'تطبيقات سريعة ومتقنة منشورة على App Store وGoogle Play.',
        skill_2_tag3: 'النشر',
        skill_3_title: 'منصات ومواقع ويب',
        skill_3_text: 'مواقع وحسابات مستخدمين واشتراكات ودفع إلكتروني.',
        skill_3_tag1: 'مواقع',
        skill_3_tag2: 'حسابات',
        skill_3_tag3: 'مدفوعات',
        skill_4_title: 'منتجات متعددة اللغات',
        skill_4_text: 'واجهات بالفرنسية والإنجليزية والعربية (من اليمين إلى اليسار) والإسبانية والألمانية.',
        journey_kicker: 'المسار',
        journey_title: 'من الإطلاق الأول إلى اليوم.',
        journey_apr: 'أبريل 2026',
        journey_mar: 'مارس 2026',
        journey_kinto_text: 'تطبيق للميزانية مع مسح الفواتير، متاح على App Store.',
        journey_nov: 'نوفمبر 2026',
        journey_soon: 'قريباً',
        journey_yumii_text: 'تطبيق للآيفون يقدّر سعرات الوجبة وعناصرها الغذائية من صورة، متاح على App Store.',
        journey_nilou_text: 'تطبيق لمتابعة الدورة بلا حساب: بياناتكِ تبقى على هاتفكِ. قريباً على آيفون وأندرويد.',
        journey_clipglot_text: 'لوحة مفاتيح للآيفون مع سجل الحافظة والترجمة، متاحة على App Store.',
        journey_zikr_text: 'تطبيق روحي — القرآن الكريم والأذكار وأوقات الصلاة — متاح على App Store وGoogle Play.',
        fact_study: 'طالب في السنة الأولى – علوم الحاسوب',
        fact_spoken: 'العربية والفرنسية بطلاقة · الإنجليزية (أساسية)',
        journey_study_date: 'قيد الدراسة',
        journey_study_title: 'السنة الأولى – علوم الحاسوب',
        journey_study_text: 'السنة الأولى من الدراسة الجامعية في علوم الحاسوب، بالتوازي مع تطوير منتجاتي.'
    }
};

// --- Apps data (used on the home cards and on each app's dedicated page) ---
const appsData = {
    zikr: {
        name: 'Zikr',
        color: '#1fb86a',
        kind: 'app',
        category: { fr: 'Application mobile', en: 'Mobile app', ar: 'تطبيق للهواتف' },
        icon: 'assets/images/zikr-icon.png',
        screenshot: 'assets/images/zikr-screen1.jpg',
        screenshots: ['assets/images/zikr-screen1.jpg', 'assets/images/zikr-screen2.jpg', 'assets/images/zikr-screen3.jpg'],
        features: { fr: ['Coran', 'Adhkar', 'Horaires de prière'], en: ['Quran', 'Adhkar', 'Prayer times'], ar: ['القرآن الكريم', 'الأذكار', 'مواقيت الصلاة'] },
        appStore: 'https://apps.apple.com/fr/app/zikr/id6759991511',
        googlePlay: 'https://play.google.com/store/apps/details?id=com.mohamed.zikr',
        privacy: 'zikr-privacy.html',
        terms: 'zikr-terms.html',
        deleteAccount: 'zikr-delete-account.html',
        tagline: { fr: 'Votre compagnon spirituel quotidien.', en: 'Your daily spiritual companion.', ar: 'رفيقك الروحي اليومي.' },
        description: {
            fr: 'Zikr vous accompagne au quotidien avec le Coran, les Adhkar et des horaires de prière précis selon votre position. Une interface simple pour garder le lien avec vos routines spirituelles, où que vous soyez.',
            en: 'Zikr accompanies you every day with the Quran, Adhkar and accurate prayer times based on your location. A simple interface to keep up with your spiritual routines, wherever you are.',
            ar: 'يرافقك Zikr يومياً بالقرآن الكريم والأذكار وأوقات صلاة دقيقة حسب موقعك. واجهة بسيطة تساعدك على المداومة على عاداتك الروحية أينما كنت.'
        }
    },
    kinto: {
        name: 'Kinto',
        color: '#5b63ff',
        kind: 'app',
        category: { fr: 'Application mobile', en: 'Mobile app', ar: 'تطبيق للهواتف' },
        icon: 'assets/images/kinto-icon.png',
        screenshot: 'assets/images/kinto-screen1.jpg',
        screenshots: ['assets/images/kinto-screen1.jpg', 'assets/images/kinto-screen2.jpg', 'assets/images/kinto-screen3.jpg'],
        features: { fr: ['Scan des reçus', 'Dépenses par catégorie', 'Revenus & économies'], en: ['Receipt scanning', 'Spending by category', 'Income & savings'], ar: ['مسح الإيصالات', 'المصروفات حسب الفئة', 'الدخل والادخار'] },
        appStore: 'https://apps.apple.com/fr/app/kinto/id6761582723',
        googlePlay: null,
        privacy: 'kinto-privacy.html',
        terms: 'kinto-terms.html',
        tagline: { fr: 'Votre budget, sans effort.', en: 'Your budget, effortlessly.', ar: 'ميزانيتك، بسهولة.' },
        description: {
            fr: 'Kinto simplifie la gestion de votre budget : scannez vos reçus, suivez vos dépenses par catégorie et gardez une vue claire sur vos revenus et vos économies, le tout depuis une interface épurée.',
            en: 'Kinto makes budgeting simple: scan your receipts, track spending by category and keep a clear view of your income and savings, all from a clean interface.',
            ar: 'يبسّط Kinto إدارة ميزانيتك: امسح فواتيرك، وتتبّع مصاريفك حسب الفئة، واحصل على رؤية واضحة لدخلك ومدخراتك، كل ذلك من واجهة بسيطة.'
        }
    },
    clipglot: {
        name: 'Clipglot',
        color: '#ff5c8a',
        kind: 'app',
        category: { fr: 'Clavier iPhone', en: 'iPhone keyboard', ar: 'لوحة مفاتيح للآيفون' },
        icon: 'assets/images/clipglot-icon.png',
        screenshot: 'assets/images/clipglot-screen1.jpg?v=2',
        screenshots: ['assets/images/clipglot-screen1.jpg?v=2', 'assets/images/clipglot-screen2.jpg?v=2', 'assets/images/clipglot-screen3.jpg?v=2'],
        features: { fr: ['Presse-papier', 'Traduction', 'Favoris'], en: ['Clipboard', 'Translation', 'Favorites'], ar: ['الحافظة', 'الترجمة', 'المفضلة'] },
        appStore: 'https://apps.apple.com/fr/app/clipglot/id6833346792',
        googlePlay: null,
        privacy: 'clipglot-privacy.html',
        terms: 'clipglot-terms.html',
        free: {
            fr: 'Gratuit : les 3 dernières copies, 3 favoris, 15 traductions et 3 corrections IA par jour.',
            en: 'Free: your 3 latest copies, 3 favorites, 15 translations and 3 AI corrections a day.',
            ar: 'مجاني: آخر 3 نسخ، 3 مفضلات، 15 ترجمة و3 تصحيحات بالذكاء الاصطناعي يومياً.'
        },
        premium: {
            fr: 'Premium : historique complet, favoris, traductions et IA illimités, Face ID et sauvegarde. 1,99 €/mois, 12,99 €/an (7 jours offerts) ou 24,99 € à vie.',
            en: 'Premium: full history, unlimited favorites, translations and AI, Face ID and backup. €1.99/month, €12.99/year (7 days free) or €24.99 lifetime.',
            ar: 'Premium: السجل الكامل، مفضلة وترجمات وذكاء اصطناعي بلا حدود، Face ID والنسخ الاحتياطي. 1.99 € شهرياً أو 12.99 € سنوياً (7 أيام مجانية) أو 24.99 € مدى الحياة.'
        },
        extras: { fr: 'Extension de partage « Enregistrer dans Clipglot », widget des favoris, raccourcis Siri, catégories et tri par date.', en: 'Share extension “Save to Clipglot”, favorites widget, Siri shortcuts, categories and date sorting.', ar: 'امتداد المشاركة «حفظ في Clipglot»، وويدجت المفضلة، واختصارات Siri، والتصنيفات والفرز حسب التاريخ.' },
        tagline: { fr: 'Tout ce que tu copies, au même endroit.', en: 'Everything you copy, in one place.', ar: 'كل ما تنسخه، في مكان واحد.' },
        description: {
            fr: 'Clipglot est un clavier iPhone qui garde l’historique de votre presse-papier (textes, liens, images), avec favoris, catégories et phrases rapides, et traduit sans quitter le clavier. Tout reste sur votre iPhone : pas de compte, pas de serveur.',
            en: 'Clipglot is an iPhone keyboard that keeps your clipboard history (texts, links, images), with favorites, categories and quick phrases, and translates without leaving the keyboard. Everything stays on your iPhone: no account, no server.',
            ar: 'Clipglot لوحة مفاتيح للآيفون تحفظ سجل الحافظة (نصوص وروابط وصور) مع المفضلة والتصنيفات والعبارات السريعة، وتترجم دون مغادرة لوحة المفاتيح. كل شيء يبقى على جهازك: بلا حساب وبلا خادم.'
        }
    },
    yumii: {
        name: 'Yumii',
        color: '#f4b13c',
        kind: 'app',
        category: { fr: 'Application iPhone', en: 'iPhone app', ar: 'تطبيق للآيفون' },
        icon: 'assets/images/yumii-icon.png',
        screenshot: 'assets/images/yumii-screen1.jpg?v=3',
        screenshots: ['assets/images/yumii-screen1.jpg?v=3', 'assets/images/yumii-screen2.jpg?v=3', 'assets/images/yumii-screen3.jpg?v=3'],
        features: { fr: ['Scan par photo', 'Calories et macros', 'Apple Santé'], en: ['Photo scan', 'Calories and macros', 'Apple Health'], ar: ['مسح بالصورة', 'السعرات والعناصر', 'Apple Health'] },
        appStore: 'https://apps.apple.com/fr/app/yumii/id6833681837',
        googlePlay: null,
        privacy: 'yumii-privacy.html',
        terms: 'yumii-terms.html',
        deleteAccount: 'yumii-delete-account.html',
        tagline: { fr: 'Prends ton plat en photo, découvre ses calories.', en: 'Snap your meal, see its calories.', ar: 'صوّر طبقك واعرف سعراته.' },
        description: {
            fr: 'Yumii estime les calories et les macros d’un plat à partir d’une photo, avec un journal des repas, de l’eau, du poids et du sommeil. Pensée pour les cuisines maghrébine, africaine et moyen-orientale, avec synchronisation Apple Santé en option.',
            en: 'Yumii estimates a meal’s calories and macros from a photo, with a journal of meals, water, weight and sleep. Built for North African, African and Middle Eastern cuisines, with optional Apple Health sync.',
            ar: 'يقدّر Yumii سعرات الوجبة وعناصرها الغذائية من صورة، مع يوميات للوجبات والماء والوزن والنوم. مصمم للمطابخ المغاربية والأفريقية والشرق أوسطية، مع مزامنة اختيارية مع Apple Health.'
        }
    },
    nilou: {
        name: 'Nilou',
        color: '#e87fa0',
        kind: 'app',
        category: { fr: 'Application iPhone et Android', en: 'iPhone and Android app', ar: 'تطبيق للآيفون وأندرويد' },
        icon: 'assets/images/nilou-icon.png',
        screenshot: 'assets/images/nilou-screen1.jpg',
        screenshots: ['assets/images/nilou-screen1.jpg', 'assets/images/nilou-screen2.jpg', 'assets/images/nilou-screen3.jpg'],
        features: { fr: ['Suivi du cycle', 'Données sur le téléphone', 'Sans pub ni compte'], en: ['Cycle tracking', 'Data stays on your phone', 'No ads, no account'], ar: ['متابعة الدورة', 'البيانات على هاتفكِ', 'بلا إعلانات ولا حساب'] },
        appStore: null,
        googlePlay: null,
        privacy: 'nilou-privacy.html',
        note: { fr: 'Bientôt sur l’App Store et Google Play.', en: 'Coming soon to the App Store and Google Play.', ar: 'قريباً على App Store وGoogle Play.' },
        tagline: { fr: 'Ton cycle, en douceur.', en: 'Your cycle, gently.', ar: 'نيلو، لمتابعة دورتكِ بلطف.' },
        description: {
            fr: 'Nilou aide à suivre ses règles, ses symptômes et son humeur, et à prendre soin de soi. Les données restent sur le téléphone. Bientôt sur l’App Store et Google Play.',
            en: 'Nilou helps you track your period, symptoms and mood, and take care of yourself. Your data stays on your phone. Coming soon to the App Store and Google Play.',
            ar: 'يساعدكِ نيلو على متابعة دورتكِ وأعراضكِ ومزاجكِ والعناية بنفسكِ. بياناتكِ تبقى على هاتفكِ. قريباً على App Store وGoogle Play.'
        }
    },
};

function detectBrowserLanguage() {
    const preferences = navigator.languages?.length ? navigator.languages : [navigator.language || 'fr'];
    return preferences.map(value => value.toLowerCase().split('-')[0]).find(value => translations[value]) || 'fr';
}


let currentLang = detectBrowserLanguage();

function updateContactMailto() {
    const link = document.getElementById('contact-email-link');
    if (!link) return;
    const message = {
        fr: 'Bonjour Mohamed,\n\n',
        en: 'Hi Mohamed,\n\n',
        ar: 'مرحباً محمد،\n\n'
    }[currentLang];
    const subject = { fr: 'Bonjour Mohamed', en: 'Hello Mohamed', ar: 'مرحباً محمد' }[currentLang];
    link.href = `mailto:contact@mohameds.net?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

window.setLanguage = function(lang, remember = true) {
    if (!translations[lang]) lang = 'fr';
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('.lang-btn').forEach(btn => {
        const selected = btn.dataset.lang === lang;
        btn.classList.toggle('active', selected);
        btn.setAttribute('aria-pressed', String(selected));
    });
    updateThemeButton(lang);

    const t = translations[lang] || translations.en;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) el.textContent = t[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const key = el.getAttribute('data-i18n-aria');
        if (t[key]) el.setAttribute('aria-label', t[key]);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key]) el.setAttribute('placeholder', t[key]);
    });

    document.querySelectorAll('[data-gallery-index]').forEach(el => {
        el.setAttribute('aria-label', `${t.gallery_open} — ${Number(el.dataset.galleryIndex) + 1}`);
    });

    document.querySelectorAll('[data-app-field]').forEach(el => {
        const appId = el.getAttribute('data-app');
        const field = el.getAttribute('data-app-field');
        const app = appsData[appId];
        if (app && app[field] && app[field][lang]) {
            el.textContent = app[field][lang];
        }
    });

    document.querySelectorAll('[data-feature-list]').forEach(el => {
        const app = appsData[el.getAttribute('data-app')];
        const features = app?.features?.[lang];
        if (!features) return;
        el.replaceChildren(...features.map(label => {
            const item = document.createElement('li');
            item.textContent = label;
            return item;
        }));
    });

    if (window.pageTranslations) {
        const pt = window.pageTranslations[lang] || window.pageTranslations.en;
        document.querySelectorAll('[data-page-i18n]').forEach(el => {
            const key = el.getAttribute('data-page-i18n');
            if (pt[key]) el.innerHTML = pt[key];
        });
    }

    updateContactMailto();
    if (document.body.classList.contains('home-page')) {
        const meta = {
            fr: ['Mohamed Sayed — Développeur d’applications mobiles', 'Mohamed Sayed, développeur indépendant basé à Paris : applications mobiles, plateformes et sites web. Zikr, Kinto, Yumii et Clipglot.'],
            en: ['Mohamed Sayed — Mobile app developer', 'Mohamed Sayed, independent developer based in Paris: mobile apps, platforms and websites. Zikr, Kinto, Yumii and Clipglot.'],
            ar: ['محمد سيد — مطوّر تطبيقات الهاتف', 'محمد سيد، مطوّر مستقل مقيم في باريس: تطبيقات هاتف ومنصات ومواقع ويب. Zikr وKinto وYumii وClipglot.']
        }[lang] || [];
        if (meta[0]) {
            document.title = meta[0];
            document.querySelector('meta[name="description"]')?.setAttribute('content', meta[1]);
        }
    }
    document.dispatchEvent(new CustomEvent('portfolio:lang', { detail: lang }));

    if (remember) {
        try { localStorage.setItem('lang-manual', lang); } catch (e) {}
    }
};

function updateThemeButton(lang = currentLang) {
    const button = document.getElementById('theme-toggle');
    if (!button) return;
    const isDark = document.body.classList.contains('dark-mode');
    button.setAttribute('aria-pressed', String(isDark));
    const labels = translations[lang] || translations.fr;
    button.setAttribute('aria-label', isDark ? labels.theme_to_light : labels.theme_to_dark);
}

window.toggleTheme = function() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    updateThemeButton();
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) {}
};

window.resetThemeToSystem = function() {
    try { localStorage.removeItem('theme'); } catch (e) {}
    const dark = !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.body.classList.toggle('dark-mode', dark);
    updateThemeButton();
};

let tourLoading = null;
function loadTour() {
    if (window.PortfolioTour) return Promise.resolve(window.PortfolioTour);
    if (!tourLoading) {
        tourLoading = new Promise((resolve, reject) => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = 'tour.css?v=7011';
            document.head.appendChild(link);
            const script = document.createElement('script');
            script.src = 'tour.js?v=7013';
            script.onload = () => resolve(window.PortfolioTour);
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }
    return tourLoading;
}

function initCommandPalette() {
    const dialog = document.getElementById('command-dialog');
    const input = document.getElementById('command-search');
    const list = document.getElementById('command-items');
    const opener = document.getElementById('command-open');
    if (!dialog || !input || !list || !opener) return;
    if (window.matchMedia('(max-width: 760px), (hover: none) and (pointer: coarse)').matches) return;
    const commands = [
        ['projects','command_projects','fa-grid-2'], ['journey','command_journey','fa-route'],
        ['about','command_about','fa-user'], ['contact','command_contact','fa-paper-plane'],
        ['lang-fr','command_french','fa-globe'], ['lang-en','command_english','fa-globe'],
        ['lang-ar','command_arabic','fa-globe'], ['theme','command_theme','fa-circle-half-stroke'], ['theme-auto','command_theme_auto','fa-wand-magic-sparkles'],
        ['zikr','command_zikr','fa-mobile-screen-button'], ['kinto','command_kinto','fa-mobile-screen-button'], ['clipglot','command_clipglot','fa-keyboard'], ['yumii','command_yumii','fa-utensils'], ['nilou','command_nilou','fa-spa'],
        
        ['email','command_copy_email','fa-copy'], ['top','command_top','fa-arrow-up']
    ];
    let active = 0;
    const label = (key) => (translations[currentLang] || translations.fr)[key];
    const render = () => {
        const matches = commands.filter(([,key]) => label(key).toLocaleLowerCase().includes(input.value.trim().toLocaleLowerCase()));
        list.innerHTML = matches.length ? matches.map(([id,key,icon], index) => `<button class="command-item${index === active ? ' is-active' : ''}" type="button" data-command="${id}"><i class="fa-solid ${icon}" aria-hidden="true"></i><span>${label(key)}</span><kbd>${index < 9 ? index + 1 : ''}</kbd></button>`).join('') : `<p class="command-empty">${label('command_no_results')}</p>`;
        list.querySelectorAll('[data-command]').forEach(button => button.addEventListener('click', () => run(button.dataset.command)));
    };
    const open = () => { input.value = ''; active = 0; render(); dialog.showModal(); requestAnimationFrame(() => input.focus()); };
    const run = async id => {
        dialog.close();
        const routes = {projects:'#projects',journey:'#journey',about:'#about',contact:'#contact',zikr:'zikr.html',kinto:'kinto.html',clipglot:'clipglot.html',yumii:'yumii.html',nilou:'nilou.html',top:'#top'};
        if (routes[id]) { location.href = routes[id]; return; }
        if (id.startsWith('lang-')) { window.setLanguage(id.slice(5)); return; }
        if (id === 'theme') { window.toggleTheme(); return; }
        if (id === 'theme-auto') { window.resetThemeToSystem(); return; }
        if (id === 'email') {
            try { await navigator.clipboard.writeText('contact@mohameds.net'); }
            catch { location.href = 'mailto:contact@mohameds.net'; }
            opener.setAttribute('aria-label', label('command_copied'));
            window.setTimeout(() => opener.setAttribute('aria-label', label('command_open')), 1600);
        }
    };
    opener.addEventListener('click', open);
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    input.addEventListener('input', () => { active = 0; render(); });
    input.addEventListener('keydown', event => {
        const items = [...list.querySelectorAll('[data-command]')];
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault(); active = (active + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % Math.max(items.length, 1); render();
        } else if (event.key === 'Enter' && items.length) { event.preventDefault(); run(items[active]?.dataset.command || items[0].dataset.command); }
    });
    document.addEventListener('keydown', event => {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); dialog.open ? dialog.close() : open(); }
        if (dialog.open && event.key === 'Escape') dialog.close();
    });
    render();
}

// --- Badges officiels App Store / Google Play (images servies par Apple et Google) ---
const BADGE_SRC = {
    apple: { fr: 'https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/fr-fr', en: 'https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us', ar: 'https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/ar-ae' },
    google: { fr: 'https://play.google.com/intl/en_us/badges/static/images/badges/fr_badge_web_generic.png', en: 'https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png', ar: 'https://play.google.com/intl/en_us/badges/static/images/badges/ar_badge_web_generic.png' }
};
const BADGE_ALT = {
    apple: { fr: 'Télécharger dans l’App Store', en: 'Download on the App Store', ar: 'تنزيل من App Store' },
    google: { fr: 'Disponible sur Google Play', en: 'Get it on Google Play', ar: 'متوفر على Google Play' }
};
function storeBadges(app, name) {
    const one = (store, url) => url ? `<a class="store-badge store-badge-${store}" href="${url}" target="_blank" rel="noopener"><img data-badge="${store}" src="${BADGE_SRC[store][currentLang]}" alt="${BADGE_ALT[store][currentLang]} — ${name}" width="${store === 'apple' ? 132 : 155}" height="${store === 'apple' ? 44 : 60}" loading="lazy" decoding="async"></a>` : '';
    const html = one('apple', app.appStore) + one('google', app.googlePlay);
    return html ? `<div class="store-badges">${html}</div>` : '';
}
document.addEventListener('portfolio:lang', event => {
    document.querySelectorAll('img[data-badge]').forEach(img => {
        const store = img.dataset.badge;
        img.src = BADGE_SRC[store][event.detail] || BADGE_SRC[store].fr;
        img.alt = (BADGE_ALT[store][event.detail] || BADGE_ALT[store].fr) + img.alt.slice(img.alt.indexOf(' — '));
    });
});

// --- Render home app cards ---
function renderAppCards() {
    const grid = document.getElementById('apps-grid');
    if (!grid) return;

    grid.innerHTML = Object.keys(appsData).map(id => {
        const app = appsData[id];
        const name = app.name || id.charAt(0).toUpperCase() + id.slice(1);
        const preview = app.visualMode === 'cover'
            ? `<div class="project-preview project-preview-cover"><img src="${app.screenshot}" alt="${name}" loading="lazy"></div>`
            : `<div class="project-preview project-preview-device"><div class="iphone-mockup"><div class="screen"><img class="project-preview-slide" src="${app.screenshots[0]}" alt="${name}" loading="lazy" decoding="async"></div></div></div>`;
        return `
            <article class="app-card" data-reveal data-tilt style="--reveal-delay: ${Object.keys(appsData).indexOf(id) * 110}ms">
                <div class="app-card-inner">
                    ${preview}
                    <span class="app-card-status ${app.appStore || app.googlePlay ? 'is-live' : 'is-soon'}" data-i18n="${app.appStore || app.googlePlay ? 'status_live' : 'status_soon'}">${translations[currentLang][app.appStore || app.googlePlay ? 'status_live' : 'status_soon']}</span>
                    <span class="app-card-category" data-app="${id}" data-app-field="category">${app.category[currentLang]}</span>
                    <h3 class="app-card-name"><img class="app-card-icon" src="${app.icon}" alt="" width="64" height="64" loading="lazy" decoding="async">${name}</h3>
                    <p class="app-card-tagline" data-app="${id}" data-app-field="tagline">${app.tagline[currentLang]}</p>
                    <p class="app-card-description" data-app="${id}" data-app-field="description">${app.description[currentLang]}</p>
                    <ul class="app-card-features" data-app="${id}" data-feature-list aria-label="${name}">${app.features[currentLang].map(feature => `<li>${feature}</li>`).join('')}</ul>
                    <div class="app-card-foot">${storeBadges(app, name)}<a class="app-card-link" href="${id}.html" aria-label="${name}"><span data-i18n="project_open">Découvrir le projet</span><i class="fa-solid fa-arrow-right"></i></a></div>
                </div>
            </article>
        `;
    }).join('');
}


// --- Render an app detail page ---
function renderAppDetail() {
    const root = document.getElementById('app-detail');
    if (!root) return;

    const appId = root.getAttribute('data-app');
    const app = appsData[appId];
    if (!app) return;

    const name = app.name || appId.charAt(0).toUpperCase() + appId.slice(1);
    const kickerKey = app.kind === 'web' ? 'screens_kicker_web' : 'screens_kicker';

    root.innerHTML = `
        <div class="app-hero-head app-hero-info">
            <img class="app-icon-lg" src="${app.icon}" alt="${name}">
            <h1>${name}</h1>
            <p class="tagline" data-app="${appId}" data-app-field="tagline">${app.tagline[currentLang]}</p>
            <div class="install-row">
                ${app.website ? `<a class="install-btn" href="${app.website}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i><span data-i18n="link_website">Visiter le site</span></a>` : ''}
                ${storeBadges(app, app.name || appId)}
            </div>
            ${app.note ? `<p class="project-note" data-app="${appId}" data-app-field="note">${app.note[currentLang]}</p>` : ''}
        </div>
        <div class="app-hero-media">
            ${app.visualMode === 'cover'
                ? `<div class="app-hero-cover"><img src="${app.screenshot}" alt="${name}"></div>`
                : `<div class="sc-stage" style="--app:${app.color}" aria-hidden="true">
                    <div class="sc-glow"></div>
                    <div class="sc-device sc-side sc-l"><div class="sc-screen"><img src="${app.screenshots[1] || app.screenshots[0]}" alt="" width="390" height="848" decoding="async"></div></div>
                    <div class="sc-device sc-side sc-r"><div class="sc-screen"><img src="${app.screenshots[2] || app.screenshots[0]}" alt="" width="390" height="848" decoding="async"></div></div>
                    <div class="sc-device sc-main"><span class="sc-island"></span><div class="sc-screen">${app.screenshots.map((image, i) => `<img class="sc-slide${i === 0 ? ' is-on' : ''}" src="${image}" alt="${i === 0 ? name : ''}" width="390" height="848" decoding="async">`).join('')}</div></div>
                  </div>`}
        </div>
        <div class="app-hero-body app-hero-info">
            <p class="app-description" data-app="${appId}" data-app-field="description">${app.description[currentLang]}</p>
            ${app.free ? `<p class="app-tier" data-app="${appId}" data-app-field="free">${app.free[currentLang]}</p><p class="app-tier" data-app="${appId}" data-app-field="premium">${app.premium[currentLang]}</p><p class="app-tier" data-app="${appId}" data-app-field="extras">${app.extras[currentLang]}</p>` : ''}
            <ul class="feature-list" data-app="${appId}" data-feature-list aria-label="${name}">${app.features[currentLang].map(feature => `<li>${feature}</li>`).join('')}</ul>
            ${app.privacy && app.terms ? `<div class="legal-row">
                <a href="${app.privacy}" data-i18n="link_privacy">Confidentialité</a>
                <a href="${app.terms}" data-i18n="link_terms">Conditions</a>
                ${app.deleteAccount ? `<a href="${app.deleteAccount}" data-i18n="link_delete">Suppression du compte</a>` : ''}
            </div>` : ''}
        </div>
        <section class="app-gallery" aria-label="${name} — captures d’écran">
            <div class="app-gallery-heading"><span class="eyebrow" data-i18n="${kickerKey}">Aperçu de l’application</span><h2 data-i18n="screens_title">Pensée dans chaque détail.</h2></div>
            <div class="app-gallery-grid">${app.screenshots.map((image, index) => `<figure data-reveal data-gallery-index="${index}" role="button" tabindex="0" aria-label="${translations[currentLang].gallery_open} — ${index + 1}" style="--reveal-delay:${index * 100}ms"><div class="iphone-mockup"><div class="screen"><img src="${image}" alt="${name} — écran ${index + 1}" loading="lazy"></div></div></figure>`).join('')}</div>
        </section>
    `;

    document.title = `${name} — Mohamed Sayed`;
    document.body.classList.add('app-page');
    document.documentElement.style.setProperty('--app', app.color || '#1fb86a');
    const stage = root.querySelector('.sc-stage');
    if (stage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const slides = stage.querySelectorAll('.sc-slide');
        let cur = 0, timer = 0;
        const play = () => { clearInterval(timer); if (slides.length > 1) timer = setInterval(() => { slides[cur].classList.remove('is-on'); cur = (cur + 1) % slides.length; slides[cur].classList.add('is-on'); }, 3200); };
        document.addEventListener('visibilitychange', () => { if (document.hidden) clearInterval(timer); else play(); });
        play();
        // le téléphone suit le pointeur (ordinateur)
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            const main = stage.querySelector('.sc-main');
            stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); main.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 16).toFixed(1) + 'deg'); main.style.setProperty('--rx', ((.5 - (e.clientY - r.top) / r.height) * 12).toFixed(1) + 'deg'); });
            stage.addEventListener('pointerleave', () => { main.style.removeProperty('--ry'); main.style.removeProperty('--rx'); });
        }
    }
}

function initProjectLightbox() {
    const gallery = document.querySelector('.app-gallery-grid');
    if (!gallery) return;
    const triggers = [...gallery.querySelectorAll('[data-gallery-index]')];
    const images = triggers.map(trigger => trigger.querySelector('img')).filter(Boolean);
    if (!images.length || typeof HTMLDialogElement === 'undefined') return;

    const dialog = document.createElement('dialog');
    dialog.className = 'gallery-lightbox';
    dialog.innerHTML = `
        <div class="gallery-lightbox-shell">
            <button class="lightbox-close" type="button"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
            <div class="lightbox-stage"><img class="lightbox-image" alt="" draggable="false"></div>
            <div class="lightbox-footer">
                <button class="lightbox-arrow lightbox-previous" type="button"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i></button>
                <span class="lightbox-counter" aria-live="polite"></span>
                <button class="lightbox-arrow lightbox-next" type="button"><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
            </div>
        </div>`;
    dialog.setAttribute('aria-label', translations[currentLang].gallery_dialog_label);
    document.body.appendChild(dialog);

    const image = dialog.querySelector('.lightbox-image');
    const counter = dialog.querySelector('.lightbox-counter');
    const closeButton = dialog.querySelector('.lightbox-close');
    const previousButton = dialog.querySelector('.lightbox-previous');
    const nextButton = dialog.querySelector('.lightbox-next');
    const stage = dialog.querySelector('.lightbox-stage');
    let currentIndex = 0;
    let opener = null;
    let previousOverflow = '';

    const labels = () => translations[currentLang] || translations.fr;
    const setControlLabels = () => {
        const t = labels();
        dialog.setAttribute('aria-label', t.gallery_dialog_label);
        closeButton.setAttribute('aria-label', t.gallery_close);
        previousButton.setAttribute('aria-label', t.gallery_previous);
        nextButton.setAttribute('aria-label', t.gallery_next);
    };
    const showImage = index => {
        currentIndex = (index + images.length) % images.length;
        const source = images[currentIndex];
        image.classList.remove('is-changing');
        void image.offsetWidth;
        image.classList.add('is-changing');
        image.src = source.currentSrc || source.src;
        image.alt = source.alt;
        counter.textContent = labels().gallery_counter
            .replace('{current}', String(currentIndex + 1))
            .replace('{total}', String(images.length));
        [-1, 1].forEach(offset => {
            const adjacent = images[(currentIndex + offset + images.length) % images.length];
            const preload = new Image();
            preload.src = adjacent.currentSrc || adjacent.src;
        });
    };
    const openAt = (index, trigger) => {
        opener = trigger;
        previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        setControlLabels();
        showImage(index);
        dialog.showModal();
        closeButton.focus();
    };

    triggers.forEach((trigger, index) => {
        trigger.addEventListener('click', () => openAt(index, trigger));
        trigger.addEventListener('keydown', event => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            openAt(index, trigger);
        });
    });
    closeButton.addEventListener('click', () => dialog.close());
    previousButton.addEventListener('click', () => showImage(currentIndex - 1));
    nextButton.addEventListener('click', () => showImage(currentIndex + 1));
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
        document.body.style.overflow = previousOverflow;
        opener?.focus();
    });
    document.addEventListener('keydown', event => {
        if (!dialog.open) return;
        const rtl = document.documentElement.dir === 'rtl';
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            showImage(currentIndex + (rtl ? -1 : 1));
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            showImage(currentIndex + (rtl ? 1 : -1));
        }
    });

    let swipeStart = null;
    stage.addEventListener('pointerdown', event => { swipeStart = event.clientX; }, { passive: true });
    stage.addEventListener('pointerup', event => {
        if (swipeStart === null) return;
        const distance = event.clientX - swipeStart;
        swipeStart = null;
        if (Math.abs(distance) < 48) return;
        const rtl = document.documentElement.dir === 'rtl';
        showImage(currentIndex + ((distance < 0) !== rtl ? 1 : -1));
    }, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
    let savedTheme = null;
    let savedLang = null;
    try {
        savedTheme = localStorage.getItem('theme');
        savedLang = localStorage.getItem('lang-manual');
    } catch (e) {}

    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.body.classList.add('dark-mode');
    }

    if (window.matchMedia) {
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
        const followSystem = event => {
            let stored = null;
            try { stored = localStorage.getItem('theme'); } catch (e) {}
            if (stored === 'dark' || stored === 'light') return;
            document.body.classList.toggle('dark-mode', event.matches);
            updateThemeButton();
        };
        if (systemTheme.addEventListener) systemTheme.addEventListener('change', followSystem);
        else if (systemTheme.addListener) systemTheme.addListener(followSystem);
    }

    renderAppCards();
    renderAppDetail();
    initProjectLightbox();
    initCommandPalette();
    document.getElementById('tour-launcher')?.addEventListener('click', () => { loadTour().then(tour => tour.open()).catch(() => {}); });
    let questOn = false;
    try { questOn = localStorage.getItem('tourQuest') === 'true'; } catch (e) {}
    if (questOn) loadTour().then(tour => tour.resumeQuest()).catch(() => {});
    const copyButton = document.getElementById('contact-copy');
    copyButton?.addEventListener('click', async () => {
        const status = document.getElementById('contact-copy-status');
        try {
            await navigator.clipboard.writeText('contact@mohameds.net');
            status.textContent = translations[currentLang].contact_copy_done;
            copyButton.classList.add('is-copied');
            window.setTimeout(() => copyButton.classList.remove('is-copied'), 900);
        } catch (error) {
            status.textContent = translations[currentLang].contact_copy_failed;
        }
    });
    setLanguage(savedLang || detectBrowserLanguage(), false);

    const navbar = document.getElementById('navbar');
    if (navbar) {
        let previousScrollY = window.scrollY;
        window.addEventListener('scroll', () => {
            if (window.innerWidth > 620) return;
            const currentScrollY = Math.max(0, window.scrollY);
            if (currentScrollY < 56 || currentScrollY < previousScrollY - 5) {
                navbar.classList.remove('nav-hidden');
            } else if (currentScrollY > previousScrollY + 5) {
                navbar.classList.add('nav-hidden');
            }
            previousScrollY = currentScrollY;
        }, { passive: true });
    }

    // Reveal content as it enters the viewport, with a graceful fallback.
    document.documentElement.classList.add('motion-ready');
    const revealItems = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
        revealItems.forEach(item => item.classList.add('is-visible'));
        return;
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.14, rootMargin: '0px 0px -36px 0px' });

    revealItems.forEach(item => revealObserver.observe(item));

    const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    if ('IntersectionObserver' in window && sectionLinks.length) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                sectionLinks.forEach(link => link.classList.toggle('is-active', link.hash === `#${entry.target.id}`));
            });
        }, { rootMargin: '-28% 0px -58% 0px', threshold: 0 });
        sectionLinks.forEach(link => {
            const section = document.querySelector(link.hash);
            if (section) sectionObserver.observe(section);
        });
    }

    // Pointer-driven perspective is enabled only for precise, non-touch pointers.
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll('[data-tilt]').forEach(surface => {
            surface.addEventListener('pointermove', event => {
                const bounds = surface.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width;
                const y = (event.clientY - bounds.top) / bounds.height;
                surface.style.setProperty('--tilt-x', `${(0.5 - y) * 6}deg`);
                surface.style.setProperty('--tilt-y', `${(x - 0.5) * 7}deg`);
                surface.style.setProperty('--shine-x', `${x * 100}%`);
                surface.style.setProperty('--shine-y', `${y * 100}%`);
                surface.classList.add('is-tilting');
            });
            surface.addEventListener('pointerleave', () => {
                surface.style.removeProperty('--tilt-x');
                surface.style.removeProperty('--tilt-y');
                surface.style.removeProperty('--shine-x');
                surface.style.removeProperty('--shine-y');
                surface.classList.remove('is-tilting');
            });
        });
    }

    const logoTrigger = document.getElementById('hero-play');
    if (logoTrigger) {
        let tapCount = 0;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        logoTrigger.addEventListener('click', () => {
            tapCount += 1;
            logoTrigger.classList.remove('is-celebrating');
            void logoTrigger.offsetWidth;
            logoTrigger.classList.add('is-celebrating');
            window.setTimeout(() => logoTrigger.classList.remove('is-celebrating'), 600);

            if (reducedMotion) return;
            const scene = logoTrigger.closest('.hero-visual-inner');
            if (!scene) return;
            const particleCount = 12 + (tapCount % 3) * 4;
            for (let index = 0; index < particleCount; index += 1) {
                const particle = document.createElement('span');
                particle.className = 'game-particle';
                particle.setAttribute('aria-hidden', 'true');
                particle.style.setProperty('--angle', `${(360 / particleCount) * index}deg`);
                particle.style.setProperty('--distance', `${74 + (index % 4) * 17}px`);
                scene.appendChild(particle);
                window.setTimeout(() => particle.remove(), 900);
            }
        });
    }

    const progressBar = document.getElementById('scroll-progress');
    const scrollTopButton = document.getElementById('scroll-top');
    const scrollTopProgress = document.getElementById('scroll-top-progress');
    scrollTopButton?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
    if (progressBar) {
        let progressFrame = 0;
        const updateProgress = () => {
            if (progressFrame) return;
            progressFrame = requestAnimationFrame(() => {
                const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
                const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
                progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
                if (scrollTopProgress) scrollTopProgress.style.strokeDashoffset = `${125.66 * (1 - progress)}`;
                if (scrollTopButton) {
                    const isVisible = window.scrollY > 520;
                    scrollTopButton.classList.toggle('is-visible', isVisible);
                    scrollTopButton.setAttribute('aria-hidden', String(!isVisible));
                    scrollTopButton.tabIndex = isVisible ? 0 : -1;
                }
                progressFrame = 0;
            });
        };
        window.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress();
    }
});
