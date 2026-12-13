/**
 * ============================================================================
 * MOSTAFA SLIEM — MACHINE LEARNING & AI ENGINEER PORTFOLIO
 * Modular Vanilla ES6+ Controller
 * ============================================================================
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     1. PORTFOLIO CONFIGURATION & EDITABLE DATA
     -------------------------------------------------------------------------- */
  const PORTFOLIO_CONFIG = {
    cvPath: 'assets/documents/Mostafa_Sliem_CV.pdf',
    email: 'mostafa.elsayed.cs@gmail.com',
    whatsappInternational: 'https://wa.me/201559493259',
    // Set your Formspree / EmailJS / backend endpoint here when ready:
    contactEndpoint: '',
    storageKeys: {
      theme: 'ms_portfolio_theme',
      lang: 'ms_portfolio_lang'
    }
  };

  /**
   * Editable Technical Skills Data
   * Note: Unverified frameworks/tools are kept with `verified: false` so they
   * are never falsely claimed. Change `verified` to `true` once verified.
   */
  const SKILLS_DATA = [
    {
      id: 'programming',
      icon: 'code',
      title: { en: 'Programming & Data', ar: 'البرمجة والبيانات' },
      items: [
        { name: 'Python', verified: true },
        { name: 'NumPy', verified: true },
        { name: 'Pandas', verified: true },
        { name: 'SQL', verified: true },
        { name: 'Git', verified: true }
      ]
    },
    {
      id: 'ml',
      icon: 'brain',
      title: { en: 'Machine Learning & AI', ar: 'تعلم الآلة والذكاء الاصطناعي' },
      items: [
        { name: { en: 'Supervised Learning', ar: 'التعلم الخاضع للإشراف' }, verified: true },
        { name: { en: 'Unsupervised Learning', ar: 'التعلم غير الخاضع للإشراف' }, verified: true },
        { name: { en: 'Feature Engineering', ar: 'هندسة الخصائص' }, verified: true },
        { name: { en: 'Model Evaluation', ar: 'تقييم النماذج' }, verified: true },
        { name: { en: 'Model Optimization', ar: 'تحسين النماذج' }, verified: true }
      ]
    },
    {
      id: 'frameworks',
      icon: 'layers',
      title: { en: 'Frameworks & Tools', ar: 'الأطر والأدوات' },
      items: [
        { name: 'Scikit-learn', verified: true },
        { name: 'Jupyter Notebook', verified: true },
        { name: 'Google Colab', verified: true },
        // Optional — enable only when verified:
        { name: 'PyTorch', verified: false },
        { name: 'TensorFlow', verified: false }
      ],
      optionalNote: {
        en: 'Additional frameworks can be enabled in script.js once verified.',
        ar: 'يمكن تفعيل أطر عمل إضافية من ملف script.js عند التحقق منها.'
      }
    },
    {
      id: 'deployment',
      icon: 'rocket',
      title: { en: 'Deployment & Development', ar: 'النشر والتطوير' },
      items: [
        { name: 'Streamlit', verified: true },
        // Optional — enable only when verified:
        { name: 'Flask', verified: false },
        { name: 'FastAPI', verified: false },
        { name: 'REST APIs', verified: false },
        { name: 'Docker', verified: false }
      ],
      optionalNote: {
        en: 'Additional deployment tools can be enabled in script.js once verified.',
        ar: 'يمكن تفعيل أدوات نشر إضافية من ملف script.js عند التحقق منها.'
      }
    }
  ];

  /**
   * Editable Featured Projects Data
   */
  const PROJECTS_DATA = [
    {
      id: 'project-01',
      badge: { en: 'PROJECT 01 • ML APPLICATION', ar: 'مشروع 01 • تطبيق تعلم آلة' },
      image: 'assets/images/project-food-waste.svg',
      imageAlt: {
        en: 'Restaurant Food Waste Prediction analytics and Streamlit interface preview',
        ar: 'معاينة لوحة تحليلات التنبؤ بهدر الطعام في المطاعم'
      },
      title: {
        en: 'Restaurant Food Waste Prediction',
        ar: 'التنبؤ بهدر الطعام في المطاعم'
      },
      description: {
        en: 'A Machine Learning application designed to predict restaurant food waste using inventory-related data and trained predictive models.',
        ar: 'تطبيق تعلم آلة مصمم للتنبؤ بهدر الطعام في المطاعم باستخدام بيانات المخزون ونماذج تنبؤية مدربة.'
      },
      technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Machine Learning', 'Streamlit'],
      features: {
        en: [
          'Data preprocessing',
          'Exploratory data analysis',
          'Machine Learning model training',
          'Model evaluation',
          'Food waste prediction',
          'Interactive Streamlit interface'
        ],
        ar: [
          'معالجة البيانات وتنظيفها',
          'التحليل الاستكشافي للبيانات',
          'تدريب نماذج تعلم الآلة',
          'تقييم أداء النماذج',
          'التنبؤ بكميات هدر الطعام',
          'واجهة تفاعلية عبر Streamlit'
        ]
      },
      modelName: {
        en: '[Add Trained Model Name]',
        ar: '[أضف اسم النموذج المدرب]'
      },
      metrics: {
        en: '[Add Actual Evaluation Metrics]',
        ar: '[أضف مقاييس التقييم الفعلية]'
      },
      githubUrl: '', // Replace with real GitHub repository URL when ready
      demoUrl: '',   // Replace with real Live Demo URL when ready
      isFuture: false
    },
    {
      id: 'project-02',
      badge: { en: 'PROJECT 02 • FUTURE SLOT', ar: 'مشروع 02 • مشروع مستقبلي' },
      image: 'assets/images/project-future.svg',
      imageAlt: { en: 'Future ML Project 02 placeholder', ar: 'صورة مؤقتة للمشروع المستقبلي 02' },
      title: { en: '[Future Project 02 Title]', ar: '[عنوان المشروع المستقبلي 02]' },
      description: {
        en: '[Editable project slot — Add verified problem statement, dataset scope, and ML solution summary.]',
        ar: '[مساحة مشروع قابلة للتعديل — أضف وصف المشكلة والبيانات والحل المعتمد على تعلم الآلة.]'
      },
      technologies: ['Python', 'Machine Learning'],
      features: {
        en: ['[Add Key Feature 01]', '[Add Key Feature 02]', '[Add Key Feature 03]'],
        ar: ['[أضف الميزة الرئيسية 01]', '[أضف الميزة الرئيسية 02]', '[أضف الميزة الرئيسية 03]']
      },
      modelName: { en: '[Add Model Name]', ar: '[أضف اسم النموذج]' },
      metrics: { en: '[Add Verified Metrics]', ar: '[أضف المقاييس الفعلية]' },
      githubUrl: '',
      demoUrl: '',
      isFuture: true
    },
    {
      id: 'project-03',
      badge: { en: 'PROJECT 03 • FUTURE SLOT', ar: 'مشروع 03 • مشروع مستقبلي' },
      image: 'assets/images/project-future.svg',
      imageAlt: { en: 'Future ML Project 03 placeholder', ar: 'صورة مؤقتة للمشروع المستقبلي 03' },
      title: { en: '[Future Project 03 Title]', ar: '[عنوان المشروع المستقبلي 03]' },
      description: {
        en: '[Editable project slot — Add verified problem statement, dataset scope, and ML solution summary.]',
        ar: '[مساحة مشروع قابلة للتعديل — أضف وصف المشكلة والبيانات والحل المعتمد على تعلم الآلة.]'
      },
      technologies: ['Python', 'Data Science'],
      features: {
        en: ['[Add Key Feature 01]', '[Add Key Feature 02]', '[Add Key Feature 03]'],
        ar: ['[أضف الميزة الرئيسية 01]', '[أضف الميزة الرئيسية 02]', '[أضف الميزة الرئيسية 03]']
      },
      modelName: { en: '[Add Model Name]', ar: '[أضف اسم النموذج]' },
      metrics: { en: '[Add Verified Metrics]', ar: '[أضف المقاييس الفعلية]' },
      githubUrl: '',
      demoUrl: '',
      isFuture: true
    },
    {
      id: 'project-04',
      badge: { en: 'PROJECT 04 • FUTURE SLOT', ar: 'مشروع 04 • مشروع مستقبلي' },
      image: 'assets/images/project-future.svg',
      imageAlt: { en: 'Future ML Project 04 placeholder', ar: 'صورة مؤقتة للمشروع المستقبلي 04' },
      title: { en: '[Future Project 04 Title]', ar: '[عنوان المشروع المستقبلي 04]' },
      description: {
        en: '[Editable project slot — Add verified problem statement, dataset scope, and ML solution summary.]',
        ar: '[مساحة مشروع قابلة للتعديل — أضف وصف المشكلة والبيانات والحل المعتمد على تعلم الآلة.]'
      },
      technologies: ['Python', 'AI / ML'],
      features: {
        en: ['[Add Key Feature 01]', '[Add Key Feature 02]', '[Add Key Feature 03]'],
        ar: ['[أضف الميزة الرئيسية 01]', '[أضف الميزة الرئيسية 02]', '[أضف الميزة الرئيسية 03]']
      },
      modelName: { en: '[Add Model Name]', ar: '[أضف اسم النموذج]' },
      metrics: { en: '[Add Verified Metrics]', ar: '[أضف المقاييس الفعلية]' },
      githubUrl: '',
      demoUrl: '',
      isFuture: true
    }
  ];

  /**
   * Editable Verified Testimonials Data
   * Kept empty by default so no fake reviews or names are displayed.
   * Add verified objects below using these templates for:
   * - Client / Supervisor / Teammate / Collaborator
   *
   * Example template:
   * {
   *   category: { en: 'Client', ar: 'عميل' }, // or Supervisor, Teammate, Collaborator
   *   quote: { en: 'Verified feedback...', ar: 'التقييم الموثق...' },
   *   author: { en: 'Verified Name — Role', ar: 'الاسم الموثق — المسمى الوظيفي' }
   * }
   */
  const TESTIMONIALS_DATA = [];

  /* --------------------------------------------------------------------------
     2. BILINGUAL DICTIONARY (EN / AR)
     -------------------------------------------------------------------------- */
  const TRANSLATIONS = {
    en: {
      meta: {
        title: 'Mostafa Sliem | Machine Learning & AI Engineer'
      },
      a11y: {
        skipLink: 'Skip to main content'
      },
      loader: {
        subtitle: 'Machine Learning & AI Portfolio'
      },
      nav: {
        home: 'Home',
        about: 'About',
        education: 'Education',
        experience: 'Experience',
        skills: 'Skills',
        projects: 'Projects',
        testimonials: 'Testimonials',
        services: 'Services',
        contact: 'Contact',
        downloadCv: 'Download CV',
        langSwitchTo: 'AR'
      },
      hero: {
        badge: 'Machine Learning & AI Engineer',
        greeting: "Hello, I'm",
        name: 'Mostafa Sliem',
        role: 'Machine Learning & AI Engineer',
        focusPrefix: 'Specializing in:',
        specialties: [
          'Machine Learning Pipelines',
          'Predictive Modeling',
          'Data Preprocessing & EDA',
          'Feature Engineering',
          'Interactive AI Applications'
        ],
        description:
          'I am passionate about transforming raw data into meaningful insights and building intelligent solutions using Machine Learning and Artificial Intelligence.',
        hireMe: 'Hire Me',
        viewProjects: 'View Projects',
        cardTop: 'Data → Intelligence',
        cardBottom: 'ML & AI Solutions'
      },
      about: {
        kicker: '01 / INTRODUCTION',
        title: 'About Me',
        p1: "I'm Mostafa Sliem, a Computer Science enthusiast focused on Machine Learning and Artificial Intelligence.",
        p2: "I'm passionate about transforming raw data into reliable, intelligent solutions through data preprocessing, feature engineering, model training, evaluation, and practical ML applications.",
        p3: 'I continuously develop my technical skills by building practical projects and exploring modern AI technologies.',
        pill1: 'End-to-End ML Pipelines',
        pill2: 'Feature Engineering & Optimization',
        pill3: 'Interactive AI Applications',
        stats: {
          expLabel: 'Years of Experience',
          projectsLabel: 'Completed ML Projects',
          modelsLabel: 'Deployed Models / Pipelines',
          specLabel: 'Main Specialization',
          specValue: 'Machine Learning & AI',
          specNote: 'Predictive Modeling & Data Science',
          placeholder: '[Add Real Number]',
          editableNote: 'Editable metric'
        }
      },
      education: {
        kicker: '02 / ACADEMIC BACKGROUND',
        title: 'My Education',
        institution: 'Tiba Higher Institute for Computers',
        department: 'Department of Computer Science',
        periodPlaceholder: '[Add Study Period]',
        gradLabel: 'Graduation Year',
        gradPlaceholder: '[Add Graduation Year]',
        courseworkLabel: 'Relevant Coursework',
        courseworkPlaceholder: '[Add Relevant Coursework]',
        projectsLabel: 'Academic Projects',
        projectsPlaceholder: '[Add Academic Projects]'
      },
      experience: {
        kicker: '03 / CAREER TIMELINE',
        title: 'Professional Experience',
        noticeTitle: 'Hands-On Practical Project Focus',
        noticeText:
          'Currently focused on practical Machine Learning & AI project development, model experimentation, and end-to-end data pipelines. Verified employment, internships, and client engagements will be added here as they become available.',
        template: {
          role: '[Add Job Title / Internship Role]',
          company: '[Add Company / Organization Name]',
          period: '[Add Employment Period]',
          respTitle: 'Key Responsibilities',
          respPlaceholder: '[Add verified responsibilities when employment details are available]',
          achTitle: 'Achievements',
          achPlaceholder: '[Add verified achievements and measurable impact]'
        }
      },
      skills: {
        kicker: '04 / CAPABILITIES',
        title: 'Technical Skills',
        subtitle:
          'Core technologies and methodologies applied across data preprocessing, modeling, and ML application delivery.'
      },
      projects: {
        kicker: '05 / PORTFOLIO WORK',
        title: 'Featured Projects',
        modelLabel: 'Model Name',
        metricsLabel: 'Evaluation Metrics',
        githubBtn: 'GitHub Repo',
        demoBtn: 'Live Demo',
        githubPending: 'GitHub URL (Editable)',
        demoPending: 'Live Demo (Editable)'
      },
      testimonials: {
        kicker: '06 / ENDORSEMENTS',
        title: 'What People Say'
      },
      services: {
        kicker: '07 / WHAT I OFFER',
        title: 'My Services',
        s1: {
          title: 'Machine Learning Solutions',
          desc: 'Building and optimizing machine learning models for prediction, classification, and intelligent data-driven applications.'
        },
        s2: {
          title: 'Data Preprocessing & Feature Engineering',
          desc: 'Cleaning datasets, preparing features, and extracting meaningful patterns from data.'
        },
        s3: {
          title: 'Model Deployment & APIs',
          desc: 'Turning trained machine learning models into usable applications and web-based solutions.'
        },
        s4: {
          title: 'AI / ML Prototyping',
          desc: 'Developing prototypes and evaluating AI/ML solutions for practical problems.'
        }
      },
      contact: {
        kicker: '08 / GET IN TOUCH',
        title: "Let's Work Together",
        subtitle: 'Have a project idea or want to discuss an opportunity? Feel free to contact me.',
        emailLabel: 'Email',
        copyEmail: 'Copy Email',
        whatsappLabel: 'WhatsApp',
        whatsappBtn: 'Chat on WhatsApp',
        form: {
          nameLabel: 'Full Name',
          namePlaceholder: 'Enter your name',
          emailLabel: 'Email Address',
          emailPlaceholder: 'name@example.com',
          subjectLabel: 'Subject',
          subjectPlaceholder: 'Project collaboration or opportunity',
          messageLabel: 'Message',
          messagePlaceholder: 'Tell me about your project or inquiry...',
          submit: 'Send Message',
          note: 'Form endpoint not connected yet — submitting will validate your message and offer direct Email or WhatsApp delivery.',
          errMissing: 'Please complete all fields with a valid email address before continuing.',
          readyTitle: 'Message validated — ready for direct delivery via Email or WhatsApp:',
          openEmail: 'Open in Email App',
          openWhatsapp: 'Send via WhatsApp',
          sentSuccess: 'Your message has been sent successfully. Thank you for reaching out!',
          sentFailed: 'Unable to reach the form service right now. Please use Email or WhatsApp below.'
        }
      },
      footer: {
        tagline: 'Turning data into intelligent, scalable solutions.',
        copyright: '© 2026 Mostafa Sliem. All Rights Reserved.'
      },
      toasts: {
        emailCopied: 'Email address copied to clipboard!',
        emailCopyFail: 'Could not copy automatically — please copy: mostafa.elsayed.cs@gmail.com',
        cvMissing: 'CV PDF not uploaded yet. Place your file at assets/documents/Mostafa_Sliem_CV.pdf.',
        cvDownloading: 'Downloading CV...',
        repoMissing: 'Repository link is a placeholder — add the verified URL in script.js.',
        demoMissing: 'Live demo link is not attached yet — add the verified URL in script.js.'
      }
    },
    ar: {
      meta: {
        title: 'مصطفى سليم | مهندس تعلم الآلة والذكاء الاصطناعي'
      },
      a11y: {
        skipLink: 'الانتقال إلى المحتوى الرئيسي'
      },
      loader: {
        subtitle: 'معرض أعمال تعلم الآلة والذكاء الاصطناعي'
      },
      nav: {
        home: 'الرئيسية',
        about: 'عني',
        education: 'التعليم',
        experience: 'الخبرة',
        skills: 'المهارات',
        projects: 'المشاريع',
        testimonials: 'آراء العملاء',
        services: 'الخدمات',
        contact: 'تواصل معي',
        downloadCv: 'تحميل السيرة الذاتية',
        langSwitchTo: 'EN'
      },
      hero: {
        badge: 'مهندس تعلم الآلة والذكاء الاصطناعي',
        greeting: 'مرحباً، أنا',
        name: 'مصطفى سليم',
        role: 'مهندس تعلم الآلة والذكاء الاصطناعي',
        focusPrefix: 'أركز على:',
        specialties: [
          'بناء أنظمة تعلم الآلة',
          'النمذجة التنبؤية',
          'معالجة وتحليل البيانات',
          'هندسة الخصائص',
          'تطبيقات الذكاء الاصطناعي التفاعلية'
        ],
        description:
          'شغوف بتحويل البيانات الخام إلى رؤى ذات قيمة وبناء حلول ذكية باستخدام تقنيات تعلم الآلة والذكاء الاصطناعي.',
        hireMe: 'وظفني الآن',
        viewProjects: 'عرض المشاريع',
        cardTop: 'بيانات ← ذكاء',
        cardBottom: 'حلول تعلم الآلة والذكاء الاصطناعي'
      },
      about: {
        kicker: '01 / نبذة تعريفية',
        title: 'من أنا',
        p1: 'أنا مصطفى سليم، شغوف بعلوم الحاسب ومتخصص في مجالي تعلم الآلة والذكاء الاصطناعي.',
        p2: 'أهتم بتحويل البيانات الخام إلى حلول ذكية وموثوقة من خلال تنظيف البيانات، هندسة الخصائص، تدريب النماذج، تقييمها، وبناء تطبيقات عملية لتعلم الآلة.',
        p3: 'أعمل باستمرار على تطوير مهاراتي التقنية من خلال تنفيذ مشاريع تطبيقية واستكشاف أحدث تقنيات الذكاء الاصطناعي.',
        pill1: 'خطوط إنتاج تعلم الآلة المتكاملة',
        pill2: 'هندسة الخصائص وتحسين النماذج',
        pill3: 'تطبيقات ذكاء اصطناعي تفاعلية',
        stats: {
          expLabel: 'سنوات الخبرة',
          projectsLabel: 'مشاريع تعلم الآلة المكتملة',
          modelsLabel: 'النماذج والأنظمة المنشورة',
          specLabel: 'التخصص الرئيسي',
          specValue: 'تعلم الآلة والذكاء الاصطناعي',
          specNote: 'النمذجة التنبؤية وعلوم البيانات',
          placeholder: '[أضف الرقم الفعلي]',
          editableNote: 'مؤشر قابل للتعديل'
        }
      },
      education: {
        kicker: '02 / الخلفية الأكاديمية',
        title: 'التعليم',
        institution: 'معهد طيبة العالي للحاسب والعلوم الإدارية',
        department: 'قسم علوم الحاسب',
        periodPlaceholder: '[أضف فترة الدراسة]',
        gradLabel: 'سنة التخرج',
        gradPlaceholder: '[أضف سنة التخرج]',
        courseworkLabel: 'المقررات الدراسية ذات الصلة',
        courseworkPlaceholder: '[أضف المقررات الدراسية ذات الصلة]',
        projectsLabel: 'المشاريع الأكاديمية',
        projectsPlaceholder: '[أضف المشاريع الأكاديمية]'
      },
      experience: {
        kicker: '03 / المسار المهني',
        title: 'الخبرة المهنية',
        noticeTitle: 'تركيز عملي على المشاريع التطبيقية',
        noticeText:
          'أركز حالياً على تطوير مشاريع تعلم الآلة والذكاء الاصطناعي التطبيقية، وتجربة النماذج، وبناء مسارات معالجة البيانات المتكاملة. ستُضاف الخبرات الوظيفية والتدريبات الموثقة هنا عند توفرها.',
        template: {
          role: '[أضف المسمى الوظيفي / دور التدريب]',
          company: '[أضف اسم الشركة / المؤسسة]',
          period: '[أضف فترة العمل]',
          respTitle: 'المسؤوليات الرئيسية',
          respPlaceholder: '[أضف المسؤوليات الموثقة عند توفر تفاصيل العمل]',
          achTitle: 'الإنجازات',
          achPlaceholder: '[أضف الإنجازات الموثقة والأثر الفعلي]'
        }
      },
      skills: {
        kicker: '04 / القدرات التقنية',
        title: 'المهارات التقنية',
        subtitle:
          'التقنيات والمنهجيات الأساسية المستخدمة في معالجة البيانات، وبناء النماذج، وتقديم تطبيقات تعلم الآلة.'
      },
      projects: {
        kicker: '05 / أبرز الأعمال',
        title: 'المشاريع المميزة',
        modelLabel: 'اسم النموذج',
        metricsLabel: 'مقاييس التقييم',
        githubBtn: 'كود GitHub',
        demoBtn: 'معاينة حية',
        githubPending: 'رابط GitHub (قابل للتعديل)',
        demoPending: 'معاينة حية (قابل للتعديل)'
      },
      testimonials: {
        kicker: '06 / التوصيات',
        title: 'آراء العملاء والمتعاونين'
      },
      services: {
        kicker: '07 / ماذا أقدم',
        title: 'خدماتي',
        s1: {
          title: 'حلول تعلم الآلة',
          desc: 'بناء وتحسين نماذج تعلم الآلة للتنبؤ والتصنيف وتطوير التطبيقات الذكية المعتمدة على البيانات.'
        },
        s2: {
          title: 'معالجة البيانات وهندسة الخصائص',
          desc: 'تنظيف مجموعات البيانات وإعداد الخصائص واستخراج الأنماط ذات الدلالة من البيانات.'
        },
        s3: {
          title: 'نشر النماذج وواجهات البرمجة',
          desc: 'تحويل نماذج تعلم الآلة المدربة إلى تطبيقات عملية وحلول ويب قابلة للاستخدام.'
        },
        s4: {
          title: 'النماذج الأولية للذكاء الاصطناعي',
          desc: 'تطوير نماذج أولية وتقييم حلول الذكاء الاصطناعي وتعلم الآلة للمشكلات العملية.'
        }
      },
      contact: {
        kicker: '08 / تواصل معي',
        title: 'لنعمل معاً',
        subtitle: 'هل لديك فكرة مشروع أو ترغب في مناقشة فرصة عمل؟ لا تتردد في التواصل معي.',
        emailLabel: 'البريد الإلكتروني',
        copyEmail: 'نسخ البريد',
        whatsappLabel: 'واتساب',
        whatsappBtn: 'تواصل عبر واتساب',
        form: {
          nameLabel: 'الاسم الكامل',
          namePlaceholder: 'أدخل اسمك',
          emailLabel: 'البريد الإلكتروني',
          emailPlaceholder: 'name@example.com',
          subjectLabel: 'الموضوع',
          subjectPlaceholder: 'تعاون في مشروع أو فرصة عمل',
          messageLabel: 'الرسالة',
          messagePlaceholder: 'اكتب تفاصيل مشروعك أو استفسارك هنا...',
          submit: 'إرسال الرسالة',
          note: 'نموذج التواصل غير مربوط بخادم حالياً — عند الإرسال سيتم التحقق من البيانات وتوفير خيار الإرسال المباشر عبر البريد أو واتساب.',
          errMissing: 'يرجى تعبئة جميع الحقول وإدخال بريد إلكتروني صحيح قبل المتابعة.',
          readyTitle: 'تم التحقق من رسالتك — يمكنك إرسالها مباشرة عبر البريد الإلكتروني أو واتساب:',
          openEmail: 'فتح تطبيق البريد',
          openWhatsapp: 'إرسال عبر واتساب',
          sentSuccess: 'تم إرسال رسالتك بنجاح. شكراً لتواصلك!',
          sentFailed: 'تعذر الاتصال بخدمة النموذج حالياً. يرجى استخدام البريد الإلكتروني أو واتساب.'
        }
      },
      footer: {
        tagline: 'تحويل البيانات إلى حلول ذكية وقابلة للتوسع.',
        copyright: '© 2026 مصطفى سليم. جميع الحقوق محفوظة.'
      },
      toasts: {
        emailCopied: 'تم نسخ البريد الإلكتروني بنجاح!',
        emailCopyFail: 'تعذر النسخ التلقائي — البريد: mostafa.elsayed.cs@gmail.com',
        cvMissing: 'ملف السيرة الذاتية غير مرفوع بعد. أضفه في assets/documents/Mostafa_Sliem_CV.pdf.',
        cvDownloading: 'جاري تحميل السيرة الذاتية...',
        repoMissing: 'رابط المستودع مؤقت حالياً — أضف الرابط الفعلي في ملف script.js.',
        demoMissing: 'رابط المعاينة الحية غير مرفق بعد — أضف الرابط الفعلي في ملف script.js.'
      }
    }
  };

  /* --------------------------------------------------------------------------
     3. GLOBAL STATE & HELPERS
     -------------------------------------------------------------------------- */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentLang = getStoredValue(PORTFOLIO_CONFIG.storageKeys.lang, 'en');
  let currentTheme = getStoredValue(PORTFOLIO_CONFIG.storageKeys.theme, 'dark');
  let typingTimerId = null;
  let sliderIndex = 0;

  function getStoredValue(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (e) {
      return fallback;
    }
  }

  function setStoredValue(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      /* Storage unavailable */
    }
  }

  function getNestedTranslation(obj, path) {
    return path.split('.').reduce(function (acc, part) {
      return acc && acc[part] !== undefined ? acc[part] : undefined;
    }, obj);
  }

  function t(path) {
    const langDict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    const val = getNestedTranslation(langDict, path);
    return val !== undefined ? val : getNestedTranslation(TRANSLATIONS.en, path) || path;
  }

  function localizeValue(val) {
    if (val && typeof val === 'object' && ('en' in val || 'ar' in val)) {
      return val[currentLang] || val.en || '';
    }
    return val || '';
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(function () {
        toast.remove();
      }, 260);
    }, 3400);
  }

  function getCategoryIconSvg(iconType) {
    const icons = {
      code: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
      brain: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 0 1 4 4v1a3 3 0 0 1 2 2.83V12a4 4 0 0 1-2.5 3.7V19a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-3.3A4 4 0 0 1 6 12V9.83A3 3 0 0 1 8 7V6a4 4 0 0 1 4-4z"></path></svg>',
      layers: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
      rocket: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path></svg>'
    };
    return icons[iconType] || icons.code;
  }

  /* --------------------------------------------------------------------------
     4. PRELOADER & HERO ENTRANCE
     -------------------------------------------------------------------------- */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    const typedEl = document.getElementById('loader-typed');
    const progressEl = document.getElementById('loader-progress');
    const percentEl = document.getElementById('loader-percent');

    if (!preloader) {
      document.body.classList.add('is-ready');
      return;
    }

    const brandText = '</MS>';

    if (prefersReducedMotion) {
      if (typedEl) typedEl.textContent = brandText;
      if (progressEl) progressEl.style.width = '100%';
      if (percentEl) percentEl.textContent = '100%';
      preloader.classList.add('is-done');
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
      return;
    }

    document.body.classList.add('is-loading');
    let charIndex = 0;
    const typeInterval = setInterval(function () {
      charIndex += 1;
      if (typedEl) typedEl.textContent = brandText.slice(0, charIndex);
      if (charIndex >= brandText.length) clearInterval(typeInterval);
    }, 110);

    let progress = 0;
    const progressInterval = setInterval(function () {
      progress = Math.min(progress + 8, 100);
      if (progressEl) progressEl.style.width = progress + '%';
      if (percentEl) percentEl.textContent = progress + '%';

      if (progress >= 100) {
        clearInterval(progressInterval);
        setTimeout(function () {
          preloader.classList.add('is-done');
          document.body.classList.remove('is-loading');
          document.body.classList.add('is-ready');
          updateNavIndicator();
        }, 220);
      }
    }, 55);
  }

  /* --------------------------------------------------------------------------
     5. THEME MANAGEMENT (DARK DEFAULT / LIGHT)
     -------------------------------------------------------------------------- */
  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    setStoredValue(PORTFOLIO_CONFIG.storageKeys.theme, currentTheme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', currentTheme === 'light' ? '#F6F9FC' : '#000000');
    }
  }

  function initThemeToggle() {
    applyTheme(currentTheme);
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  }

  /* --------------------------------------------------------------------------
     6. BILINGUAL I18N (ENGLISH / ARABIC + RTL/LTR)
     -------------------------------------------------------------------------- */
  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const isRtl = currentLang === 'ar';

    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    document.title = t('meta.title');
    setStoredValue(PORTFOLIO_CONFIG.storageKeys.lang, currentLang);

    // Update static elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const translated = t(key);
      if (typeof translated === 'string') {
        el.textContent = translated;
      }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      const translated = t(key);
      if (typeof translated === 'string') {
        el.setAttribute('placeholder', translated);
      }
    });

    // Update language switch button label (shows target language to switch to)
    const langLabel = document.getElementById('lang-label');
    if (langLabel) {
      langLabel.textContent = t('nav.langSwitchTo');
    }

    // Re-render dynamic data-driven sections
    renderSkills();
    renderProjects();
    renderTestimonials();
    startHeroTypingEffect();

    // Recalculate nav indicator after layout direction settles
    requestAnimationFrame(function () {
      updateNavIndicator();
    });
  }

  function initLanguageToggle() {
    const btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(currentLang === 'en' ? 'ar' : 'en');
      });
    }
    applyLanguage(currentLang);
  }

  /* --------------------------------------------------------------------------
     7. HERO TYPING EFFECT
     -------------------------------------------------------------------------- */
  function startHeroTypingEffect() {
    const target = document.getElementById('hero-typed-specialty');
    if (!target) return;

    if (typingTimerId) {
      clearTimeout(typingTimerId);
      typingTimerId = null;
    }

    const phrases = t('hero.specialties');
    if (!Array.isArray(phrases) || phrases.length === 0) return;

    if (prefersReducedMotion) {
      target.textContent = phrases[0];
      return;
    }

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function tick() {
      const currentPhrase = phrases[phraseIdx];
      if (!isDeleting) {
        charIdx += 1;
        target.textContent = currentPhrase.slice(0, charIdx);
        if (charIdx >= currentPhrase.length) {
          isDeleting = true;
          typingTimerId = setTimeout(tick, 1700);
          return;
        }
        typingTimerId = setTimeout(tick, 62);
      } else {
        charIdx -= 1;
        target.textContent = currentPhrase.slice(0, charIdx);
        if (charIdx <= 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          typingTimerId = setTimeout(tick, 320);
          return;
        }
        typingTimerId = setTimeout(tick, 34);
      }
    }

    tick();
  }

  /* --------------------------------------------------------------------------
     8. DYNAMIC SECTION RENDERING (SKILLS, PROJECTS, TESTIMONIALS)
     -------------------------------------------------------------------------- */
  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;

    grid.innerHTML = '';

    SKILLS_DATA.forEach(function (category) {
      const verifiedItems = category.items.filter(function (item) {
        return item.verified === true;
      });

      const card = document.createElement('article');
      card.className = 'skill-category-card card reveal is-visible';

      const chipsHtml = verifiedItems
        .map(function (item) {
          return (
            '<span class="skill-chip">' +
            '<span class="skill-chip-dot" aria-hidden="true"></span>' +
            '<span>' + escapeHtml(localizeValue(item.name)) + '</span>' +
            '</span>'
          );
        })
        .join('');

      const noteHtml = category.optionalNote
        ? '<p class="skill-optional-note">' + escapeHtml(localizeValue(category.optionalNote)) + '</p>'
        : '';

      card.innerHTML =
        '<div class="skill-category-head">' +
        '<div class="skill-category-icon" aria-hidden="true">' + getCategoryIconSvg(category.icon) + '</div>' +
        '<h3 class="skill-category-title">' + escapeHtml(localizeValue(category.title)) + '</h3>' +
        '</div>' +
        '<div class="skill-tags">' + chipsHtml + '</div>' +
        noteHtml;

      grid.appendChild(card);
    });
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    grid.innerHTML = '';

    PROJECTS_DATA.forEach(function (project) {
      const card = document.createElement('article');
      card.className = 'project-card card reveal is-visible';

      const techHtml = project.technologies
        .map(function (tech) {
          return '<span class="tech-pill">' + escapeHtml(tech) + '</span>';
        })
        .join('');

      const featuresList = localizeValue(project.features) || [];
      const featuresHtml = featuresList
        .map(function (feat) {
          return '<li>' + escapeHtml(feat) + '</li>';
        })
        .join('');

      const hasGithub = Boolean(project.githubUrl);
      const hasDemo = Boolean(project.demoUrl);

      const githubBtnHtml = hasGithub
        ? '<a href="' + escapeHtml(project.githubUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">' + escapeHtml(t('projects.githubBtn')) + '</a>'
        : '<button type="button" class="btn btn-outline btn-sm btn-disabled-placeholder js-missing-repo">' + escapeHtml(t('projects.githubPending')) + '</button>';

      const demoBtnHtml = hasDemo
        ? '<a href="' + escapeHtml(project.demoUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">' + escapeHtml(t('projects.demoBtn')) + '</a>'
        : '<button type="button" class="btn btn-outline btn-sm btn-disabled-placeholder js-missing-demo">' + escapeHtml(t('projects.demoPending')) + '</button>';

      card.innerHTML =
        '<div class="project-media">' +
        '<img src="' + escapeHtml(project.image) + '" alt="' + escapeHtml(localizeValue(project.imageAlt)) + '" loading="lazy" width="800" height="480" data-fallback="assets/images/project-future.svg">' +
        '<span class="project-badge">' + escapeHtml(localizeValue(project.badge)) + '</span>' +
        '</div>' +
        '<div class="project-body">' +
        '<h3 class="project-title' + (project.isFuture ? ' placeholder-value' : '') + '">' + escapeHtml(localizeValue(project.title)) + '</h3>' +
        '<p class="project-desc' + (project.isFuture ? ' placeholder-value' : '') + '">' + escapeHtml(localizeValue(project.description)) + '</p>' +
        '<div class="project-tech-list">' + techHtml + '</div>' +
        '<ul class="project-features">' + featuresHtml + '</ul>' +
        '<div class="project-metrics-box">' +
        '<div class="project-metric-item">' +
        '<span class="meta-label">' + escapeHtml(t('projects.modelLabel')) + '</span>' +
        '<span class="placeholder-value">' + escapeHtml(localizeValue(project.modelName)) + '</span>' +
        '</div>' +
        '<div class="project-metric-item">' +
        '<span class="meta-label">' + escapeHtml(t('projects.metricsLabel')) + '</span>' +
        '<span class="placeholder-value">' + escapeHtml(localizeValue(project.metrics)) + '</span>' +
        '</div>' +
        '</div>' +
        '<div class="project-actions">' + githubBtnHtml + demoBtnHtml + '</div>' +
        '</div>';

      grid.appendChild(card);
    });

    attachImageFallbacks();
  }

  function renderTestimonials() {
    const section = document.getElementById('testimonials');
    const navItem = document.getElementById('nav-testimonials-item');
    const track = document.getElementById('testimonials-track');
    const dotsContainer = document.getElementById('slider-dots');

    if (!section || !track || !dotsContainer) return;

    // Gracefully hide section & its nav link if no verified testimonials exist
    if (!Array.isArray(TESTIMONIALS_DATA) || TESTIMONIALS_DATA.length === 0) {
      section.hidden = true;
      if (navItem) navItem.hidden = true;
      return;
    }

    section.hidden = false;
    if (navItem) navItem.hidden = false;

    track.innerHTML = '';
    dotsContainer.innerHTML = '';

    TESTIMONIALS_DATA.forEach(function (item, idx) {
      const slide = document.createElement('article');
      slide.className = 'testimonial-slide';
      slide.innerHTML =
        '<span class="testimonial-role-tag">' + escapeHtml(localizeValue(item.category)) + '</span>' +
        '<blockquote class="testimonial-quote">“' + escapeHtml(localizeValue(item.quote)) + '”</blockquote>' +
        '<p class="testimonial-author">' + escapeHtml(localizeValue(item.author)) + '</p>';
      track.appendChild(slide);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slider-dot' + (idx === sliderIndex ? ' is-active' : '');
      dot.setAttribute('aria-label', 'Slide ' + (idx + 1));
      dot.addEventListener('click', function () {
        goToSlide(idx);
      });
      dotsContainer.appendChild(dot);
    });

    goToSlide(0);
  }

  function goToSlide(index) {
    const track = document.getElementById('testimonials-track');
    const dots = document.querySelectorAll('#slider-dots .slider-dot');
    if (!track || TESTIMONIALS_DATA.length === 0) return;

    const total = TESTIMONIALS_DATA.length;
    sliderIndex = (index + total) % total;
    const dirMultiplier = document.documentElement.dir === 'rtl' ? 1 : -1;
    track.style.transform = 'translateX(' + dirMultiplier * sliderIndex * 100 + '%)';

    dots.forEach(function (dot, i) {
      dot.classList.toggle('is-active', i === sliderIndex);
    });
  }

  function initSliderControls() {
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToSlide(sliderIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToSlide(sliderIndex + 1);
      });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /* --------------------------------------------------------------------------
     9. NAVIGATION BAR, ACTIVE INDICATOR & MOBILE DRAWER
     -------------------------------------------------------------------------- */
  function updateNavIndicator() {
    const indicator = document.getElementById('nav-indicator');
    const navLinksContainer = document.getElementById('nav-links');
    const activeLink = document.querySelector('.nav-link.active');

    if (!indicator || !navLinksContainer || !activeLink) return;
    if (window.innerWidth < 1120) {
      indicator.style.opacity = '0';
      return;
    }

    const parentItem = activeLink.parentElement;
    if (!parentItem || parentItem.hidden) {
      indicator.style.opacity = '0';
      return;
    }

    const containerRect = navLinksContainer.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    const offsetLeft = linkRect.left - containerRect.left;

    indicator.style.width = linkRect.width + 'px';
    indicator.style.transform = 'translateX(' + offsetLeft + 'px)';
    indicator.style.opacity = '1';
  }

  function initNavigation() {
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const menuWrapper = document.getElementById('nav-menu-wrapper');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('back-to-top');

    function setMobileMenuOpen(isOpen) {
      if (!menuToggle || !menuWrapper) return;
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuWrapper.classList.toggle('is-open', isOpen);
    }

    if (menuToggle) {
      menuToggle.addEventListener('click', function () {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        setMobileMenuOpen(!isOpen);
      });
    }

    // Close mobile menu on link click
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenuOpen(false);
      });
    });

    // Close mobile menu with Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    });

    // Scroll state for header shadow, back-to-top button, and active section spy
    function onScroll() {
      const scrollY = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', scrollY > 16);
      if (backToTop) backToTop.classList.toggle('is-visible', scrollY > 420);

      // Active section scroll-spy
      const sections = Array.from(document.querySelectorAll('main section[id]')).filter(function (sec) {
        return !sec.hidden;
      });
      const probeY = scrollY + 140;
      let currentId = sections[0] ? sections[0].id : 'home';

      for (let i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= probeY) {
          currentId = sections[i].id;
        }
      }

      navLinks.forEach(function (link) {
        const isMatch = link.getAttribute('data-section') === currentId;
        link.classList.toggle('active', isMatch);
      });

      updateNavIndicator();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateNavIndicator, { passive: true });

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    }

    onScroll();
  }

  /* --------------------------------------------------------------------------
     10. SCROLL REVEAL (INTERSECTION OBSERVER)
     -------------------------------------------------------------------------- */
  function initScrollReveal() {
    const revealItems = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     11. INTERACTIVE CANVAS PARTICLES BACKGROUND
     -------------------------------------------------------------------------- */
  function initParticlesCanvas() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;
    const pointer = { x: null, y: null, radius: 135 };

    function getThemeColors() {
      const isLight = currentTheme === 'light';
      return {
        dot: isLight ? 'rgba(0, 102, 204, 0.45)' : 'rgba(95, 168, 201, 0.55)',
        lineRgb: isLight ? '0, 102, 204' : '58, 150, 190',
        maxOpacity: isLight ? 0.16 : 0.22
      };
    }

    function createParticles() {
      const isMobile = width < 768;
      const targetCount = isMobile ? Math.min(34, Math.floor(width / 16)) : Math.min(72, Math.floor((width * height) / 19000));
      particles = [];

      for (let i = 0; i < targetCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isMobile ? 0.32 : 0.45),
          vy: (Math.random() - 0.5) * (isMobile ? 0.32 : 0.45),
          size: Math.random() * 1.8 + 1.1
        });
      }
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
      if (prefersReducedMotion) drawFrame(false);
    }

    function drawFrame(shouldMove) {
      ctx.clearRect(0, 0, width, height);
      const colors = getThemeColors();
      const linkDist = width < 768 ? 95 : 132;
      const linkDistSq = linkDist * linkDist;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (shouldMove) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // Subtle desktop mouse interaction
          if (pointer.x !== null && pointer.y !== null) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < pointer.radius * pointer.radius && distSq > 4) {
              const dist = Math.sqrt(distSq);
              const force = (pointer.radius - dist) / pointer.radius;
              p.x -= (dx / dist) * force * 0.9;
              p.y -= (dy / dist) * force * 0.9;
            }
          }
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = colors.dot;
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDistSq) {
            const alpha = (1 - Math.sqrt(distSq) / linkDist) * colors.maxOpacity;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = 'rgba(' + colors.lineRgb + ', ' + alpha.toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      drawFrame(true);
      rafId = requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resizeCanvas, { passive: true });

    window.addEventListener(
      'mousemove',
      function (e) {
        if (window.innerWidth >= 768) {
          pointer.x = e.clientX;
          pointer.y = e.clientY;
        }
      },
      { passive: true }
    );

    window.addEventListener('mouseout', function () {
      pointer.x = null;
      pointer.y = null;
    });

    document.addEventListener('visibilitychange', function () {
      if (prefersReducedMotion) return;
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        animate();
      }
    });

    resizeCanvas();
    if (!prefersReducedMotion) {
      animate();
    }
  }

  /* --------------------------------------------------------------------------
     12. CV DOWNLOAD, PROJECT PLACEHOLDERS, COPY EMAIL & CONTACT FORM
     -------------------------------------------------------------------------- */
  function initCvDownload() {
    document.querySelectorAll('.js-download-cv').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        // When served over HTTP/HTTPS, check if the CV file exists before downloading
        if (window.location.protocol.startsWith('http')) {
          try {
            const res = await fetch(PORTFOLIO_CONFIG.cvPath, { method: 'HEAD' });
            if (!res.ok) {
              showToast(t('toasts.cvMissing'));
              return;
            }
            const link = document.createElement('a');
            link.href = PORTFOLIO_CONFIG.cvPath;
            link.download = 'Mostafa_Sliem_CV.pdf';
            document.body.appendChild(link);
            link.click();
            link.remove();
            showToast(t('toasts.cvDownloading'));
          } catch (err) {
            showToast(t('toasts.cvMissing'));
          }
        } else {
          // Local file:// fallback notice
          showToast(t('toasts.cvMissing'));
        }
      });
    });
  }

  function initProjectPlaceholderClicks() {
    document.addEventListener('click', function (e) {
      if (e.target.closest('.js-missing-repo')) {
        showToast(t('toasts.repoMissing'));
      } else if (e.target.closest('.js-missing-demo')) {
        showToast(t('toasts.demoMissing'));
      }
    });
  }

  function initCopyEmail() {
    const copyBtn = document.getElementById('copy-email-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', async function () {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
          showToast(t('toasts.emailCopied'));
          return;
        }
      } catch (e) {
        /* Fallback below */
      }

      const temp = document.createElement('textarea');
      temp.value = PORTFOLIO_CONFIG.email;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
        showToast(t('toasts.emailCopied'));
      } catch (err) {
        showToast(t('toasts.emailCopyFail'));
      }
      temp.remove();
    });
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    const statusBox = document.getElementById('form-status');
    if (!form || !statusBox) return;

    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      statusBox.hidden = false;
      statusBox.classList.remove('is-error');

      if (!name || !emailValid || !subject || !message) {
        statusBox.classList.add('is-error');
        statusBox.textContent = t('contact.form.errMissing');
        return;
      }

      // If a real backend endpoint is configured in PORTFOLIO_CONFIG.contactEndpoint, send POST
      if (PORTFOLIO_CONFIG.contactEndpoint) {
        try {
          const response = await fetch(PORTFOLIO_CONFIG.contactEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name: name, email: email, subject: subject, message: message })
          });

          if (response.ok) {
            statusBox.textContent = t('contact.form.sentSuccess');
            form.reset();
          } else {
            statusBox.classList.add('is-error');
            statusBox.textContent = t('contact.form.sentFailed');
          }
        } catch (err) {
          statusBox.classList.add('is-error');
          statusBox.textContent = t('contact.form.sentFailed');
        }
        return;
      }

      // Honest client-side delivery options (never pretends to send without a backend)
      const fullBody = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;
      const mailtoHref =
        'mailto:' +
        encodeURIComponent(PORTFOLIO_CONFIG.email) +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(fullBody);

      const waHref =
        PORTFOLIO_CONFIG.whatsappInternational +
        '?text=' +
        encodeURIComponent(subject + '\n' + fullBody);

      statusBox.innerHTML =
        '<p>' + escapeHtml(t('contact.form.readyTitle')) + '</p>' +
        '<div class="form-status-actions">' +
        '<a href="' + escapeHtml(mailtoHref) + '" class="btn btn-primary btn-sm">' + escapeHtml(t('contact.form.openEmail')) + '</a>' +
        '<a href="' + escapeHtml(waHref) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">' + escapeHtml(t('contact.form.openWhatsapp')) + '</a>' +
        '</div>';
    });
  }

  function attachImageFallbacks() {
    document.querySelectorAll('img[data-fallback]').forEach(function (img) {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = 'true';
      img.addEventListener('error', function () {
        const fallback = img.getAttribute('data-fallback');
        if (fallback && img.getAttribute('src') !== fallback) {
          img.setAttribute('src', fallback);
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     13. INITIALIZATION
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initLanguageToggle();
    initNavigation();
    initSliderControls();
    initScrollReveal();
    initParticlesCanvas();
    initCvDownload();
    initProjectPlaceholderClicks();
    initCopyEmail();
    initContactForm();
    attachImageFallbacks();
    initPreloader();
  });
})();
