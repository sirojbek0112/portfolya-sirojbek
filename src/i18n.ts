import type { Language, Profile, Project } from './types';

export interface Translations {
  nav: {
    home: string;
    projects: string;
    services: string;
    contact: string;
    dashboard: string;
  };
  intro: {
    subtitle: string;
  };
  hero: {
    viewProjects: string;
    contactMe: string;
    downloadResume: string;
    noPhotoTitle: string;
    noPhotoHint: string;
    addPhotoBtn: string;
    totalProjects: string;
    websites: string;
    bots: string;
    experience: string;
    yearsUnit: string;
    featuredHeading: string;
    allProjectsBtn: string;
  };
  marquee: string[];
  projects: {
    pageTitle: string;
    pageSubtitle: string;
    searchPlaceholder: string;
    filterAll: string;
    filterWebsites: string;
    filterBots: string;
    typeWebsite: string;
    typeBot: string;
    detailsBtn: string;
    openSiteBtn: string;
    openBotBtn: string;
    emptyTitle: string;
    emptyNoDataDesc: string;
    emptySearchDesc: string;
    goDashboard: string;
    clearFilter: string;
    modalFeatures: string;
    modalTech: string;
    closeBtn: string;
    clickTitleHint: string;
    noUrlNotice: string;
  };
  services: {
    pageTitle: string;
    pageSubtitle: string;
    aboutHeading: string;
    skillsHeading: string;
    directionsHeading: string;
    downloadResume: string;
  };
  contact: {
    pageTitle: string;
    pageSubtitle: string;
    directChannels: string;
    telegramCardTitle: string;
    telegramCardDesc: string;
    instagramCardTitle: string;
    instagramCardDesc: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    platformLabel: string;
    handleLabelTelegram: string;
    handleLabelInstagram: string;
    handlePlaceholderTelegram: string;
    handlePlaceholderInstagram: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    successMsg: string;
    openTelegramDirect: string;
    openInstagramDirect: string;
    onlyTgIgNote: string;
  };
  resume: {
    modalTitle: string;
    downloadPng: string;
    printPdf: string;
    closeBtn: string;
    summaryHeading: string;
    experienceLabel: string;
    skillsHeading: string;
    servicesHeading: string;
    projectsHeading: string;
    contactHeading: string;
    websiteType: string;
    botType: string;
    yearsLabel: string;
    workExpHeading: string;
    educationHeading: string;
    languagesHeading: string;
    noSelectedProjects: string;
  };
  footer: {
    rights: string;
    resumeLink: string;
  };
  dashboard: {
    title: string;
    breadcrumb: string;
    backToSite: string;
    logout: string;
    addNewBtn: string;
    loginTitle: string;
    loginSubtitle: string;
    usernameLabel: string;
    passwordLabel: string;
    loginBtn: string;
    loggingInBtn: string;
    tabs: {
      overview: string;
      websites: string;
      bots: string;
      profile: string;
      socials: string;
      skills: string;
      resume: string;
      messages: string;
      settings: string;
    };
    overview: {
      welcome: string;
      subtitle: string;
      totalProjects: string;
      websitesCount: string;
      botsCount: string;
      unreadMessages: string;
      ratioTitle: string;
      quickActionsTitle: string;
      addWebsite: string;
      addWebsiteDesc: string;
      addBot: string;
      addBotDesc: string;
      uploadPhoto: string;
      editPhoto: string;
      uploadPhotoDesc: string;
      recentProjects: string;
      recentMessages: string;
      noMessagesYet: string;
    };
    projectsList: {
      websitesTitle: string;
      botsTitle: string;
      subtitle: string;
      clearStarter: string;
      addWebsite: string;
      addBot: string;
      empty: string;
      hiddenBadge: string;
      starterBadge: string;
      featuredBadge: string;
      typeWebsiteLabel: string;
      typeBotLabel: string;
      missingUrlBadge: string;
    };
    projectForm: {
      addTitle: string;
      editTitle: string;
      typeLabel: string;
      typeWebsiteOption: string;
      typeBotOption: string;
      nameLabel: string;
      yearLabel: string;
      urlLabelSite: string;
      urlLabelBot: string;
      botUsernameLabel: string;
      techLabel: string;
      shortDescLabel: string;
      fullDescLabel: string;
      highlightsLabel: string;
      imageLabel: string;
      uploadImgBtn: string;
      uploadingImgBtn: string;
      removeImgBtn: string;
      imgUrlPlaceholder: string;
      publishedCheck: string;
      featuredCheck: string;
      cancelBtn: string;
      saveBtn: string;
      createBtn: string;
      savingBtn: string;
      urlRequiredError: string;
    };
    profileTab: {
      title: string;
      subtitle: string;
      photoTitle: string;
      photoDescHas: string;
      photoDescEmpty: string;
      uploadBtn: string;
      changeBtn: string;
      removeBtn: string;
      brandNameLabel: string;
      fullNameLabel: string;
      roleLabel: string;
      locationLabel: string;
      expLabel: string;
      headlineLabel: string;
      bioLabel: string;
      aboutLabel: string;
      saveBtn: string;
      savingBtn: string;
      savedNotice: string;
    };
    socialsTab: {
      title: string;
      subtitle: string;
      telegramLabel: string;
      instagramLabel: string;
      githubLabel: string;
      saveBtn: string;
      savedNotice: string;
    };
    skillsTab: {
      title: string;
      subtitle: string;
      skillsLabel: string;
      servicesHeading: string;
      serviceTitleLabel: string;
      serviceDescLabel: string;
      addServiceBtn: string;
      removeServiceBtn: string;
      saveBtn: string;
      savedNotice: string;
    };
    resumeTab: {
      title: string;
      subtitle: string;
      detailsHeading: string;
      summaryLabel: string;
      summaryPlaceholder: string;
      phoneLabel: string;
      emailLabel: string;
      languagesLabel: string;
      expHeading: string;
      addExpBtn: string;
      roleLabel: string;
      companyLabel: string;
      periodLabel: string;
      expDescLabel: string;
      eduHeading: string;
      addEduBtn: string;
      institutionLabel: string;
      degreeLabel: string;
      projectsHeading: string;
      projectsHint: string;
      noProjectsHint: string;
      selectAllBtn: string;
      clearAllBtn: string;
      showSkillsLabel: string;
      showServicesLabel: string;
      removeBtn: string;
      saveBtn: string;
      savingBtn: string;
      savedNotice: string;
    };
    messagesTab: {
      title: string;
      subtitle: string;
      all: string;
      unread: string;
      empty: string;
      newBadge: string;
      markRead: string;
      markUnread: string;
    };
    settingsTab: {
      title: string;
      subtitle: string;
      appearanceTitle: string;
      defaultLangLabel: string;
      defaultThemeLabel: string;
      langUzOption: string;
      langRuOption: string;
      langEnOption: string;
      themeDarkOption: string;
      themeLightOption: string;
      introAnimLabel: string;
      saveSettingsBtn: string;
      savedSettingsMsg: string;
      tgNotifyTitle: string;
      tgNotifyDesc: string;
      tgTokenLabel: string;
      tgChatIdLabel: string;
      securityTitle: string;
      newUsernameLabel: string;
      currentPassLabel: string;
      newPassLabel: string;
      updateAuthBtn: string;
      authUpdatedMsg: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  uz: {
    nav: {
      home: 'Bosh sahifa',
      projects: 'Loyihalar',
      services: 'Yo‘nalishlar',
      contact: 'Bog‘lanish',
      dashboard: 'Dashboard',
    },
    intro: {
      subtitle: 'Veb-saytlar va Telegram botlar portfolyosi',
    },
    hero: {
      viewProjects: 'Loyihalarni ko‘rish',
      contactMe: 'Bog‘lanish',
      downloadResume: 'Rezyume (CV)',
      noPhotoTitle: 'Profil rasmi qo‘yilmagan',
      noPhotoHint: 'Dashboard orqali o‘zingizning rasmingizni yuklashingiz mumkin.',
      addPhotoBtn: 'Dashboarddan rasm qo‘yish',
      totalProjects: 'Jami loyihalar',
      websites: 'Veb-saytlar',
      bots: 'Telegram botlar',
      experience: 'Amaliy tajriba',
      yearsUnit: 'yil',
      featuredHeading: 'Tanlangan loyihalar',
      allProjectsBtn: 'Barchasini ko‘rish',
    },
    marquee: [
      'Veb-saytlar',
      'Telegram Botlar',
      'Admin Panellar',
      'To‘lov Integratsiyalari',
      'Biznes Avtomatlashtirish',
      'Tezkor Web Ilovalar',
    ],
    projects: {
      pageTitle: 'Yaratilgan saytlar va botlar',
      pageSubtitle:
        'Har bir loyiha haqida batafsil ma’lumot oling yoki nomining ustiga bosib to‘g‘ridan-to‘g‘ri sayt va botning o‘ziga kiring.',
      searchPlaceholder: 'Loyiha qidirish...',
      filterAll: 'Barchasi',
      filterWebsites: 'Veb-saytlar',
      filterBots: 'Botlar',
      typeWebsite: 'Veb-sayt',
      typeBot: 'Telegram Bot',
      detailsBtn: 'Batafsil',
      openSiteBtn: 'Saytga o‘tish',
      openBotBtn: 'Botga o‘tish',
      emptyTitle: 'Loyiha topilmadi',
      emptyNoDataDesc: 'Dashboard orqali birinchi veb-saytingiz yoki botingizni qo‘shing.',
      emptySearchDesc: 'Boshqa kalit so‘z kiriting yoki barcha loyihalar filtrini tanlang.',
      goDashboard: 'Dashboardga o‘tish',
      clearFilter: 'Filterni tozalash',
      modalFeatures: 'Asosiy imkoniyatlar',
      modalTech: 'Texnologiyalar',
      closeBtn: 'Yopish',
      clickTitleHint: 'Nomiga bossangiz sayt/bot yangi sahifada ochiladi',
      noUrlNotice: 'Sayt havolasi kiritilmagan',
    },
    services: {
      pageTitle: 'Yo‘nalishlar va Tajriba',
      pageSubtitle:
        'Biznes jarayonlarini avtomatlashtiradigan zamonaviy raqamli mahsulotlar va texnik yechimlar.',
      aboutHeading: 'Men haqimda',
      skillsHeading: 'Texnologiyalar va ko‘nikmalar',
      directionsHeading: 'Asosiy xizmat yo‘nalishlari',
      downloadResume: 'Rezyumeni yuklab olish',
    },
    contact: {
      pageTitle: 'Bog‘lanish',
      pageSubtitle:
        'Menga xabarlar faqat Telegram yoki Instagram orqali qabul qilinadi. Qulay platformani tanlang va yozing.',
      directChannels: 'To‘g‘ridan-to‘g‘ri aloqa',
      telegramCardTitle: 'Telegram orqali yozish',
      telegramCardDesc: 'Eng tezkor javob va loyiha muhokamasi uchun',
      instagramCardTitle: 'Instagram orqali yozish',
      instagramCardDesc: 'Direct xabar orqali murojaat yuborish',
      formTitle: 'Tezkor xabar yuborish',
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan: Azizbek',
      platformLabel: 'Qaysi tarmoq orqali bog‘lanaylik?',
      handleLabelTelegram: 'Telegram username (@)',
      handleLabelInstagram: 'Instagram username (@)',
      handlePlaceholderTelegram: '@username',
      handlePlaceholderInstagram: '@instagram_profil',
      messageLabel: 'Xabar matni',
      messagePlaceholder: 'Qanday veb-sayt yoki Telegram bot kerakligini yozing...',
      submitBtn: 'Xabar yuborish',
      submittingBtn: 'Yuborilmoqda...',
      successMsg: 'Xabaringiz saqlandi! Quyidagi tugma orqali Telegram yoki Instagramdan ham darhol yuborishingiz mumkin:',
      openTelegramDirect: 'Telegramda ochish',
      openInstagramDirect: 'Instagramda ochish',
      onlyTgIgNote: 'Aloqa faqat Telegram va Instagram orqali',
    },
    resume: {
      modalTitle: 'Rezyume (CV) ko‘rinishi va yuklab olish',
      downloadPng: 'Rasm (PNG) yuklab olish',
      printPdf: 'PDF saqlash / Chop etish',
      closeBtn: 'Yopish',
      summaryHeading: 'Qisqacha ma’lumot',
      experienceLabel: 'Tajriba',
      skillsHeading: 'Texnologiyalar',
      servicesHeading: 'Asosiy yo‘nalishlar',
      projectsHeading: 'Tanlangan saytlar va botlar',
      contactHeading: 'Bog‘lanish',
      websiteType: 'Veb-sayt',
      botType: 'Telegram Bot',
      yearsLabel: 'yil',
      workExpHeading: 'Ish tajribasi',
      educationHeading: 'Ta’lim',
      languagesHeading: 'Tillar',
      noSelectedProjects: 'Rezyume uchun loyihalar tanlanmagan (Dashboard → Rezyume (CV) orqali tanlashingiz mumkin).',
    },
    footer: {
      rights: 'Barcha huquqlar himoyalangan.',
      resumeLink: 'Rezyume (CV)',
    },
    dashboard: {
      title: 'Boshqaruv paneli',
      breadcrumb: 'Dashboard',
      backToSite: 'Saytga qaytish',
      logout: 'Chiqish',
      addNewBtn: 'Yangi sayt / bot',
      loginTitle: 'Dashboardga kirish',
      loginSubtitle:
        'Saytlar, botlar, profil rasmi va sozlamalarni boshqarish uchun login va parolni kiriting.',
      usernameLabel: 'Login',
      passwordLabel: 'Parol',
      loginBtn: 'Kirish',
      loggingInBtn: 'Tekshirilmoqda...',
      tabs: {
        overview: 'Umumiy ko‘rinish',
        websites: 'Veb-saytlar',
        bots: 'Telegram Botlar',
        profile: 'Profil va Rasm',
        socials: 'Telegram & Instagram',
        skills: 'Ko‘nikma & Xizmatlar',
        resume: 'Rezyume (CV)',
        messages: 'Xabarlar',
        settings: 'Sozlamalar',
      },
      overview: {
        welcome: 'Xush kelibsiz',
        subtitle:
          'Portfolyongiz statistikasi, sayt va botlaringiz hamda kelgan xabarlarni shu yerdan boshqaring.',
        totalProjects: 'Jami loyihalar',
        websitesCount: 'Veb-saytlar',
        botsCount: 'Telegram botlar',
        unreadMessages: 'Yangi xabarlar',
        ratioTitle: 'Loyihalar tarkibi',
        quickActionsTitle: 'Tezkor amallar',
        addWebsite: 'Veb-sayt qo‘shish',
        addWebsiteDesc: 'Yangi veb-sayt havolasi va rasmini joylash',
        addBot: 'Telegram bot qo‘shish',
        addBotDesc: 'Yangi bot username va tavsifini kiritish',
        uploadPhoto: 'Profil rasmi qo‘yish',
        editPhoto: 'Profil va rasmni tahrirlash',
        uploadPhotoDesc: 'O‘zingizning shaxsiy rasmingizni saytga joylang',
        recentProjects: 'Oxirgi qo‘shilgan loyihalar',
        recentMessages: 'Oxirgi xabarlar',
        noMessagesYet: 'Hozircha xabarlar yo‘q',
      },
      projectsList: {
        websitesTitle: 'Veb-saytlar boshqaruvi',
        botsTitle: 'Telegram Botlar boshqaruvi',
        subtitle: 'Har bir loyiha ustiga bosilganda yangi brauzer sahifasida ochiladi.',
        clearStarter: 'Namunalarni tozalash',
        addWebsite: 'Veb-sayt qo‘shish',
        addBot: 'Bot qo‘shish',
        empty: 'Bu bo‘limda hozircha loyiha yo‘q.',
        hiddenBadge: 'Yashirilgan',
        starterBadge: 'Namuna',
        featuredBadge: 'Asosiy',
        typeWebsiteLabel: 'Veb-sayt',
        typeBotLabel: 'Telegram Bot',
        missingUrlBadge: 'Havola kiritilmagan',
      },
      projectForm: {
        addTitle: 'Yangi sayt yoki bot qo‘shish',
        editTitle: 'Loyihani tahrirlash',
        typeLabel: 'Loyiha turi',
        typeWebsiteOption: 'Veb-sayt',
        typeBotOption: 'Telegram Bot',
        nameLabel: 'Loyiha nomi *',
        yearLabel: 'Yili',
        urlLabelSite: 'Sayt havolasi (https://...) *',
        urlLabelBot: 'Bot havolasi (https://t.me/...)',
        botUsernameLabel: 'Bot username (@...)',
        techLabel: 'Texnologiyalar (vergul bilan)',
        shortDescLabel: 'Qisqa tavsif *',
        fullDescLabel: 'Batafsil tavsif',
        highlightsLabel: 'Asosiy imkoniyatlar (har birini yangi qatordan)',
        imageLabel: 'Loyiha rasmi (Skrinshot)',
        uploadImgBtn: 'Rasm yuklash',
        uploadingImgBtn: 'Yuklanmoqda...',
        removeImgBtn: 'O‘chirish',
        imgUrlPlaceholder: 'Yoki rasm havolasini (URL) kiriting...',
        publishedCheck: 'Saytda hammaga ko‘rinsin',
        featuredCheck: 'Bosh sahifada asosiy sifatida chiqsin',
        cancelBtn: 'Bekor qilish',
        saveBtn: 'Saqlash',
        createBtn: 'Qo‘shish',
        savingBtn: 'Saqlanmoqda...',
        urlRequiredError: 'Sayt yoki bot havolasini kiriting (masalan: https://sayt.uz).',
      },
      profileTab: {
        title: 'Profil va Shaxsiy rasm',
        subtitle: 'Saytda ko‘rinadigan shaxsiy ma’lumotlar va portret rasmi.',
        photoTitle: 'Profil rasmi',
        photoDescHas: 'Sizning rasmingiz bosh sahifada ko‘rinmoqda.',
        photoDescEmpty: 'Hozircha rasm qo‘yilmagan. Rasm yuklasangiz saytda ko‘rinadi.',
        uploadBtn: 'Rasm yuklash',
        changeBtn: 'Rasmni almashtirish',
        removeBtn: 'Rasmni olib tashlash',
        brandNameLabel: 'Headerdagi qisqa nom',
        fullNameLabel: 'To‘liq ismingiz',
        roleLabel: 'Mutaxassislik',
        locationLabel: 'Shahar / Joylashuv',
        expLabel: 'Tajriba (yil)',
        headlineLabel: 'Bosh sahifa katta sarlavhasi',
        bioLabel: 'Qisqa kirish matni',
        aboutLabel: 'Men haqimda (batafsil)',
        saveBtn: 'Profilni saqlash',
        savingBtn: 'Saqlanmoqda...',
        savedNotice: 'Profil ma’lumotlari saqlandi.',
      },
      socialsTab: {
        title: 'Telegram va Instagram sozlamalari',
        subtitle: 'Mijozlar sizga faqat Telegram yoki Instagram orqali yozishlari uchun havolalar.',
        telegramLabel: 'Telegram havolangiz (https://t.me/username)',
        instagramLabel: 'Instagram havolangiz (https://instagram.com/username)',
        githubLabel: 'GitHub havola (ixtiyoriy)',
        saveBtn: 'Havolalarni saqlash',
        savedNotice: 'Ijtimoiy tarmoq havolalari saqlandi.',
      },
      skillsTab: {
        title: 'Ko‘nikmalar va Xizmatlar',
        subtitle: '«Yo‘nalishlar» sahifasidagi texnologiyalar va xizmatlarni tahrirlang.',
        skillsLabel: 'Texnologiyalar (vergul bilan ajrating)',
        servicesHeading: 'Xizmat yo‘nalishlari',
        serviceTitleLabel: 'Yo‘nalish nomi',
        serviceDescLabel: 'Yo‘nalish tavsifi',
        addServiceBtn: 'Yangi yo‘nalish qo‘shish',
        removeServiceBtn: 'O‘chirish',
        saveBtn: 'Saqlash',
        savedNotice: 'Ko‘nikma va xizmatlar saqlandi.',
      },
      resumeTab: {
        title: 'Rezyume (CV) muharriri',
        subtitle:
          'Rezyumeingizdagi ish tajribasi, ta’lim, kontaktlar va rezyumeda ko‘rinadigan loyihalarni o‘zingiz tanlang.',
        detailsHeading: 'Rezyume asosiy ma’lumotlari',
        summaryLabel: 'Rezyume uchun qisqa tavsif (bo‘sh qolsa profil matni olinadi)',
        summaryPlaceholder: 'O‘zingiz va maqsadlaringiz haqida rezyume uchun alohida matn...',
        phoneLabel: 'Telefon raqam (ixtiyoriy)',
        emailLabel: 'Email manzil (ixtiyoriy)',
        languagesLabel: 'Biladigan tillaringiz',
        expHeading: 'Ish tajribasi',
        addExpBtn: 'Tajriba qo‘shish',
        roleLabel: 'Lavozim / Yo‘nalish',
        companyLabel: 'Kompaniya / Frilans',
        periodLabel: 'Davri (masalan: 2024 – Hozirgacha)',
        expDescLabel: 'Bajarilgan ishlar va yutuqlar',
        eduHeading: 'Ta’lim va kurslar',
        addEduBtn: 'Ta’lim qo‘shish',
        institutionLabel: 'O‘quv muassasasi / Akademiya',
        degreeLabel: 'Yo‘nalish / Daraja',
        projectsHeading: 'Rezyumeda ko‘rinadigan loyihalar',
        projectsHint:
          'Rezyumeda barcha loyihalar chiqmaydi — faqat shu yerdan belgilagan sayt va botlaringiz kiritiladi.',
        noProjectsHint: 'Hozircha portfolyoda loyihalar yo‘q.',
        selectAllBtn: 'Hammasini belgilash',
        clearAllBtn: 'Hammasini olib tashlash',
        showSkillsLabel: 'Rezyumeda «Texnologiyalar» bo‘limini ko‘rsatish',
        showServicesLabel: 'Rezyumeda «Asosiy yo‘nalishlar» bo‘limini ko‘rsatish',
        removeBtn: 'O‘chirish',
        saveBtn: 'Rezyumeni saqlash',
        savingBtn: 'Saqlanmoqda...',
        savedNotice: 'Rezyume ma’lumotlari saqlandi.',
      },
      messagesTab: {
        title: 'Kelgan xabarlar',
        subtitle: 'Telegram yoki Instagram orqali bog‘lanish uchun qoldirilgan murojaatlar.',
        all: 'Barchasi',
        unread: 'O‘qilmagan',
        empty: 'Hozircha xabarlar yo‘q.',
        newBadge: 'Yangi',
        markRead: 'O‘qildi',
        markUnread: 'O‘qilmagan qilish',
      },
      settingsTab: {
        title: 'Tizim va Xavfsizlik sozlamalari',
        subtitle: 'Til, dizayn rejimi, Telegram xabarnoma va kirish parolini boshqaring.',
        appearanceTitle: 'Sayt ko‘rinishi va til',
        defaultLangLabel: 'Standart til',
        defaultThemeLabel: 'Standart dizayn mavzusi',
        langUzOption: 'O‘zbekcha',
        langRuOption: 'Ruscha',
        langEnOption: 'Inglizcha',
        themeDarkOption: 'Tungi rejim (Dark)',
        themeLightOption: 'Yorug‘ rejim (Light)',
        introAnimLabel: 'Saytga kirishdagi intro animatsiyani yoqish',
        saveSettingsBtn: 'Sozlamalarni saqlash',
        savedSettingsMsg: 'Tizim sozlamalari saqlandi.',
        tgNotifyTitle: 'Telegram Botga avtomatik xabar kelishi (ixtiyoriy)',
        tgNotifyDesc:
          'Agar bot tokeni va Chat ID kiritsangiz, saytdan yuborilgan xabarlar to‘g‘ridan-to‘g‘ri Telegramingizga ham boradi.',
        tgTokenLabel: 'Telegram Bot Token',
        tgChatIdLabel: 'Telegram Chat ID',
        securityTitle: 'Login va Parolni o‘zgartirish',
        newUsernameLabel: 'Yangi login',
        currentPassLabel: 'Amaldagi parol',
        newPassLabel: 'Yangi parol',
        updateAuthBtn: 'Login va parolni yangilash',
        authUpdatedMsg: 'Login va parol muvaffaqiyatli yangilandi.',
      },
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      projects: 'Проекты',
      services: 'Направления',
      contact: 'Контакты',
      dashboard: 'Панель',
    },
    intro: {
      subtitle: 'Портфолио веб-сайтов и Telegram-ботов',
    },
    hero: {
      viewProjects: 'Смотреть проекты',
      contactMe: 'Связаться',
      downloadResume: 'Резюме (CV)',
      noPhotoTitle: 'Фото профиля не загружено',
      noPhotoHint: 'Вы можете добавить своё фото в любой момент через панель управления.',
      addPhotoBtn: 'Добавить фото в панели',
      totalProjects: 'Всего проектов',
      websites: 'Веб-сайты',
      bots: 'Telegram-боты',
      experience: 'Опыт работы',
      yearsUnit: 'лет',
      featuredHeading: 'Избранные проекты',
      allProjectsBtn: 'Все проекты',
    },
    marquee: [
      'Веб-сайты',
      'Telegram-боты',
      'Админ-панели',
      'Платёжные интеграции',
      'Автоматизация бизнеса',
      'Быстрые веб-приложения',
    ],
    projects: {
      pageTitle: 'Созданные сайты и боты',
      pageSubtitle:
        'Изучите детали каждого проекта или нажмите на название, чтобы сразу открыть сайт или бота в новой вкладке.',
      searchPlaceholder: 'Поиск проекта...',
      filterAll: 'Все',
      filterWebsites: 'Веб-сайты',
      filterBots: 'Боты',
      typeWebsite: 'Веб-сайт',
      typeBot: 'Telegram-бот',
      detailsBtn: 'Подробнее',
      openSiteBtn: 'Перейти на сайт',
      openBotBtn: 'Открыть бота',
      emptyTitle: 'Проекты не найдены',
      emptyNoDataDesc: 'Добавьте свой первый сайт или бота через панель управления.',
      emptySearchDesc: 'Попробуйте другой запрос или выберите фильтр «Все».',
      goDashboard: 'Перейти в панель',
      clearFilter: 'Сбросить фильтр',
      modalFeatures: 'Основные возможности',
      modalTech: 'Технологии',
      closeBtn: 'Закрыть',
      clickTitleHint: 'Нажмите на название, чтобы открыть в новой вкладке',
      noUrlNotice: 'Ссылка не указана',
    },
    services: {
      pageTitle: 'Направления и опыт',
      pageSubtitle:
        'Современные цифровые продукты и технические решения для автоматизации вашего бизнеса.',
      aboutHeading: 'Обо мне',
      skillsHeading: 'Технологии и навыки',
      directionsHeading: 'Ключевые направления',
      downloadResume: 'Скачать резюме',
    },
    contact: {
      pageTitle: 'Контакты',
      pageSubtitle:
        'Сообщения принимаются только через Telegram или Instagram. Выберите удобный канал и напишите мне.',
      directChannels: 'Прямая связь',
      telegramCardTitle: 'Написать в Telegram',
      telegramCardDesc: 'Для быстрого ответа и обсуждения проекта',
      instagramCardTitle: 'Написать в Instagram',
      instagramCardDesc: 'Отправить сообщение в Direct',
      formTitle: 'Быстрое сообщение',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например: Азизбек',
      platformLabel: 'Через какую сеть связаться с вами?',
      handleLabelTelegram: 'Ваш Telegram (@)',
      handleLabelInstagram: 'Ваш Instagram (@)',
      handlePlaceholderTelegram: '@username',
      handlePlaceholderInstagram: '@instagram_profile',
      messageLabel: 'Текст сообщения',
      messagePlaceholder: 'Опишите, какой сайт или Telegram-бот вам нужен...',
      submitBtn: 'Отправить сообщение',
      submittingBtn: 'Отправка...',
      successMsg:
        'Сообщение сохранено! Вы также можете сразу отправить его через Telegram или Instagram:',
      openTelegramDirect: 'Открыть Telegram',
      openInstagramDirect: 'Открыть Instagram',
      onlyTgIgNote: 'Связь только через Telegram и Instagram',
    },
    resume: {
      modalTitle: 'Просмотр и скачивание резюме (CV)',
      downloadPng: 'Скачать картинку (PNG)',
      printPdf: 'Сохранить PDF / Печать',
      closeBtn: 'Закрыть',
      summaryHeading: 'О себе',
      experienceLabel: 'Опыт',
      skillsHeading: 'Технологии',
      servicesHeading: 'Направления',
      projectsHeading: 'Избранные сайты и боты',
      contactHeading: 'Контакты',
      websiteType: 'Веб-сайт',
      botType: 'Telegram-бот',
      yearsLabel: 'лет',
      workExpHeading: 'Опыт работы',
      educationHeading: 'Образование',
      languagesHeading: 'Языки',
      noSelectedProjects: 'Проекты для резюме не выбраны (можно выбрать в Панели → Резюме (CV)).',
    },
    footer: {
      rights: 'Все права защищены.',
      resumeLink: 'Резюме (CV)',
    },
    dashboard: {
      title: 'Панель управления',
      breadcrumb: 'Панель',
      backToSite: 'На сайт',
      logout: 'Выйти',
      addNewBtn: 'Новый сайт / бот',
      loginTitle: 'Вход в панель управления',
      loginSubtitle:
        'Введите логин и пароль для управления сайтами, ботами, фото профиля и настройками.',
      usernameLabel: 'Логин',
      passwordLabel: 'Пароль',
      loginBtn: 'Войти',
      loggingInBtn: 'Проверка...',
      tabs: {
        overview: 'Обзор',
        websites: 'Веб-сайты',
        bots: 'Telegram-боты',
        profile: 'Профиль и фото',
        socials: 'Telegram и Instagram',
        skills: 'Навыки и услуги',
        resume: 'Резюме (CV)',
        messages: 'Сообщения',
        settings: 'Настройки',
      },
      overview: {
        welcome: 'Добро пожаловать',
        subtitle:
          'Управляйте статистикой портфолио, сайтами, ботами и входящими обращениями из единого центра.',
        totalProjects: 'Всего проектов',
        websitesCount: 'Веб-сайты',
        botsCount: 'Telegram-боты',
        unreadMessages: 'Новые сообщения',
        ratioTitle: 'Соотношение проектов',
        quickActionsTitle: 'Быстрые действия',
        addWebsite: 'Добавить веб-сайт',
        addWebsiteDesc: 'Указать ссылку на сайт и загрузить скриншот',
        addBot: 'Добавить Telegram-бота',
        addBotDesc: 'Указать @username бота и его функции',
        uploadPhoto: 'Загрузить фото профиля',
        editPhoto: 'Редактировать профиль и фото',
        uploadPhotoDesc: 'Добавьте свою фотографию на главную страницу',
        recentProjects: 'Недавние проекты',
        recentMessages: 'Последние сообщения',
        noMessagesYet: 'Сообщений пока нет',
      },
      projectsList: {
        websitesTitle: 'Управление веб-сайтами',
        botsTitle: 'Управление Telegram-ботами',
        subtitle: 'Клик по названию проекта на сайте открывает его в новой вкладке.',
        clearStarter: 'Удалить примеры',
        addWebsite: 'Добавить сайт',
        addBot: 'Добавить бота',
        empty: 'В этом разделе пока нет проектов.',
        hiddenBadge: 'Скрыт',
        starterBadge: 'Пример',
        featuredBadge: 'Избранный',
        typeWebsiteLabel: 'Веб-сайт',
        typeBotLabel: 'Telegram-бот',
        missingUrlBadge: 'Нет ссылки',
      },
      projectForm: {
        addTitle: 'Добавить сайт или бота',
        editTitle: 'Редактировать проект',
        typeLabel: 'Тип проекта',
        typeWebsiteOption: 'Веб-сайт',
        typeBotOption: 'Telegram-бот',
        nameLabel: 'Название проекта *',
        yearLabel: 'Год',
        urlLabelSite: 'Ссылка на сайт (https://...) *',
        urlLabelBot: 'Ссылка на бота (https://t.me/...)',
        botUsernameLabel: 'Username бота (@...)',
        techLabel: 'Технологии (через запятую)',
        shortDescLabel: 'Краткое описание *',
        fullDescLabel: 'Подробное описание',
        highlightsLabel: 'Ключевые функции (каждая с новой строки)',
        imageLabel: 'Изображение проекта (Скриншот)',
        uploadImgBtn: 'Загрузить фото',
        uploadingImgBtn: 'Загрузка...',
        removeImgBtn: 'Удалить',
        imgUrlPlaceholder: 'Или вставьте URL изображения...',
        publishedCheck: 'Показывать всем на сайте',
        featuredCheck: 'Показывать в избранных на главной',
        cancelBtn: 'Отмена',
        saveBtn: 'Сохранить',
        createBtn: 'Добавить',
        savingBtn: 'Сохранение...',
        urlRequiredError: 'Укажите ссылку на сайт или бота (например: https://site.uz).',
      },
      profileTab: {
        title: 'Профиль и личное фото',
        subtitle: 'Персональная информация и портрет, отображаемые на сайте.',
        photoTitle: 'Фотография профиля',
        photoDescHas: 'Ваше фото отображается на главной странице.',
        photoDescEmpty: 'Фото ещё не загружено. Загрузите его здесь для отображения на сайте.',
        uploadBtn: 'Загрузить фото',
        changeBtn: 'Заменить фото',
        removeBtn: 'Удалить фото',
        brandNameLabel: 'Краткое имя в шапке',
        fullNameLabel: 'Полное имя',
        roleLabel: 'Специализация',
        locationLabel: 'Город / Страна',
        expLabel: 'Опыт (лет)',
        headlineLabel: 'Главный заголовок',
        bioLabel: 'Краткое описание (Hero)',
        aboutLabel: 'Подробно о себе',
        saveBtn: 'Сохранить профиль',
        savingBtn: 'Сохранение...',
        savedNotice: 'Данные профиля сохранены.',
      },
      socialsTab: {
        title: 'Настройки Telegram и Instagram',
        subtitle: 'Ссылки для связи, чтобы клиенты писали вам только в Telegram или Instagram.',
        telegramLabel: 'Ссылка на Telegram (https://t.me/username)',
        instagramLabel: 'Ссылка на Instagram (https://instagram.com/username)',
        githubLabel: 'Ссылка на GitHub (необязательно)',
        saveBtn: 'Сохранить ссылки',
        savedNotice: 'Ссылки на соцсети сохранены.',
      },
      skillsTab: {
        title: 'Навыки и направления',
        subtitle: 'Редактируйте список технологий и услуг на странице «Направления».',
        skillsLabel: 'Технологии (через запятую)',
        servicesHeading: 'Направления услуг',
        serviceTitleLabel: 'Название направления',
        serviceDescLabel: 'Описание направления',
        addServiceBtn: 'Добавить направление',
        removeServiceBtn: 'Удалить',
        saveBtn: 'Сохранить',
        savedNotice: 'Навыки и услуги сохранены.',
      },
      resumeTab: {
        title: 'Редактор резюме (CV)',
        subtitle:
          'Заполните опыт работы, образование, контакты и выберите только нужные проекты для резюме.',
        detailsHeading: 'Основные данные для резюме',
        summaryLabel: 'Краткое резюме (если пусто — используется текст профиля)',
        summaryPlaceholder: 'Отдельный текст о вашем опыте и целях для CV...',
        phoneLabel: 'Телефон (необязательно)',
        emailLabel: 'Email (необязательно)',
        languagesLabel: 'Языки',
        expHeading: 'Опыт работы',
        addExpBtn: 'Добавить место работы',
        roleLabel: 'Должность / Роль',
        companyLabel: 'Компания / Фриланс',
        periodLabel: 'Период (напр.: 2024 – н.в.)',
        expDescLabel: 'Обязанности и результаты',
        eduHeading: 'Образование и курсы',
        addEduBtn: 'Добавить образование',
        institutionLabel: 'Учебное заведение / Академия',
        degreeLabel: 'Специальность / Степень',
        projectsHeading: 'Проекты в резюме',
        projectsHint:
          'В резюме попадают не все проекты подряд, а только те, которые вы отметите галочкой ниже.',
        noProjectsHint: 'В портфолио пока нет проектов.',
        selectAllBtn: 'Выбрать все',
        clearAllBtn: 'Снять выделение',
        showSkillsLabel: 'Показывать раздел «Технологии» в резюме',
        showServicesLabel: 'Показывать раздел «Направления» в резюме',
        removeBtn: 'Удалить',
        saveBtn: 'Сохранить резюме',
        savingBtn: 'Сохранение...',
        savedNotice: 'Данные резюме сохранены.',
      },
      messagesTab: {
        title: 'Входящие сообщения',
        subtitle: 'Заявки посетителей с контактами Telegram или Instagram.',
        all: 'Все',
        unread: 'Непрочитанные',
        empty: 'Сообщений пока нет.',
        newBadge: 'Новое',
        markRead: 'Прочитано',
        markUnread: 'Не прочитано',
      },
      settingsTab: {
        title: 'Настройки системы и безопасности',
        subtitle: 'Управляйте языком, темой, уведомлениями в Telegram и доступом в панель.',
        appearanceTitle: 'Оформление и язык сайта',
        defaultLangLabel: 'Язык по умолчанию',
        defaultThemeLabel: 'Тема по умолчанию',
        langUzOption: 'Узбекский',
        langRuOption: 'Русский',
        langEnOption: 'Английский',
        themeDarkOption: 'Тёмная тема',
        themeLightOption: 'Светлая тема',
        introAnimLabel: 'Включить приветственную анимацию входа',
        saveSettingsBtn: 'Сохранить настройки',
        savedSettingsMsg: 'Настройки сохранены.',
        tgNotifyTitle: 'Уведомления в Telegram-бота (необязательно)',
        tgNotifyDesc:
          'Укажите Bot Token и Chat ID, чтобы заявки с сайта автоматически приходили к вам в Telegram.',
        tgTokenLabel: 'Telegram Bot Token',
        tgChatIdLabel: 'Telegram Chat ID',
        securityTitle: 'Изменение логина и пароля',
        newUsernameLabel: 'Новый логин',
        currentPassLabel: 'Текущий пароль',
        newPassLabel: 'Новый пароль',
        updateAuthBtn: 'Обновить доступ',
        authUpdatedMsg: 'Логин и пароль успешно обновлены.',
      },
    },
  },
  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      services: 'Capabilities',
      contact: 'Contact',
      dashboard: 'Dashboard',
    },
    intro: {
      subtitle: 'Websites & Telegram Bots Portfolio',
    },
    hero: {
      viewProjects: 'View Projects',
      contactMe: 'Contact Me',
      downloadResume: 'Resume (CV)',
      noPhotoTitle: 'Profile photo not set yet',
      noPhotoHint: 'You can upload your personal photo anytime from the Dashboard.',
      addPhotoBtn: 'Upload photo in Dashboard',
      totalProjects: 'Total Projects',
      websites: 'Websites',
      bots: 'Telegram Bots',
      experience: 'Experience',
      yearsUnit: 'yrs',
      featuredHeading: 'Featured Work',
      allProjectsBtn: 'View All Projects',
    },
    marquee: [
      'Websites',
      'Telegram Bots',
      'Admin Dashboards',
      'Payment Integrations',
      'Business Automation',
      'Fast Web Apps',
    ],
    projects: {
      pageTitle: 'Websites & Bots Showcase',
      pageSubtitle:
        'Explore each project in detail or click any project title to open the live website or Telegram bot in a new tab.',
      searchPlaceholder: 'Search projects...',
      filterAll: 'All',
      filterWebsites: 'Websites',
      filterBots: 'Bots',
      typeWebsite: 'Website',
      typeBot: 'Telegram Bot',
      detailsBtn: 'Details',
      openSiteBtn: 'Open Website',
      openBotBtn: 'Open Bot',
      emptyTitle: 'No projects found',
      emptyNoDataDesc: 'Add your first website or Telegram bot from the Dashboard.',
      emptySearchDesc: 'Try a different keyword or reset the category filter.',
      goDashboard: 'Open Dashboard',
      clearFilter: 'Reset Filter',
      modalFeatures: 'Key Features',
      modalTech: 'Tech Stack',
      closeBtn: 'Close',
      clickTitleHint: 'Click title to open in a new browser tab',
      noUrlNotice: 'No link added yet',
    },
    services: {
      pageTitle: 'Capabilities & Experience',
      pageSubtitle:
        'Modern digital products and engineering solutions built to automate real business workflows.',
      aboutHeading: 'About Me',
      skillsHeading: 'Technologies & Skills',
      directionsHeading: 'Core Capabilities',
      downloadResume: 'Download Resume',
    },
    contact: {
      pageTitle: 'Get in Touch',
      pageSubtitle:
        'Messages are received exclusively via Telegram or Instagram. Choose your preferred channel below.',
      directChannels: 'Direct Channels',
      telegramCardTitle: 'Message on Telegram',
      telegramCardDesc: 'Fastest way to discuss your website or bot',
      instagramCardTitle: 'Message on Instagram',
      instagramCardDesc: 'Send a direct message on Instagram',
      formTitle: 'Send a Quick Message',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Azizbek',
      platformLabel: 'Where should I reply?',
      handleLabelTelegram: 'Your Telegram (@)',
      handleLabelInstagram: 'Your Instagram (@)',
      handlePlaceholderTelegram: '@username',
      handlePlaceholderInstagram: '@instagram_handle',
      messageLabel: 'Message',
      messagePlaceholder: 'Briefly describe the website or Telegram bot you need...',
      submitBtn: 'Send Message',
      submittingBtn: 'Sending...',
      successMsg:
        'Message saved! You can also send it directly via Telegram or Instagram below:',
      openTelegramDirect: 'Open Telegram',
      openInstagramDirect: 'Open Instagram',
      onlyTgIgNote: 'Contact via Telegram & Instagram only',
    },
    resume: {
      modalTitle: 'Resume (CV) Preview & Download',
      downloadPng: 'Download Image (PNG)',
      printPdf: 'Save PDF / Print',
      closeBtn: 'Close',
      summaryHeading: 'Summary',
      experienceLabel: 'Experience',
      skillsHeading: 'Tech Stack',
      servicesHeading: 'Capabilities',
      projectsHeading: 'Selected Websites & Bots',
      contactHeading: 'Contact',
      websiteType: 'Website',
      botType: 'Telegram Bot',
      yearsLabel: 'yrs',
      workExpHeading: 'Work Experience',
      educationHeading: 'Education',
      languagesHeading: 'Languages',
      noSelectedProjects: 'No projects selected for resume (select them in Dashboard → Resume (CV)).',
    },
    footer: {
      rights: 'All rights reserved.',
      resumeLink: 'Resume (CV)',
    },
    dashboard: {
      title: 'Owner Dashboard',
      breadcrumb: 'Dashboard',
      backToSite: 'View Site',
      logout: 'Sign Out',
      addNewBtn: 'Add Site / Bot',
      loginTitle: 'Dashboard Sign In',
      loginSubtitle:
        'Enter your login and password to manage websites, bots, profile photo, and settings.',
      usernameLabel: 'Login',
      passwordLabel: 'Password',
      loginBtn: 'Sign In',
      loggingInBtn: 'Verifying...',
      tabs: {
        overview: 'Overview',
        websites: 'Websites',
        bots: 'Telegram Bots',
        profile: 'Profile & Photo',
        socials: 'Telegram & Instagram',
        skills: 'Skills & Services',
        resume: 'Resume (CV)',
        messages: 'Messages',
        settings: 'Settings',
      },
      overview: {
        welcome: 'Welcome back',
        subtitle:
          'Manage your portfolio metrics, websites, Telegram bots, and incoming inquiries.',
        totalProjects: 'Total Projects',
        websitesCount: 'Websites',
        botsCount: 'Telegram Bots',
        unreadMessages: 'Unread Messages',
        ratioTitle: 'Portfolio Mix',
        quickActionsTitle: 'Quick Actions',
        addWebsite: 'Add Website',
        addWebsiteDesc: 'Publish a new website with URL and screenshot',
        addBot: 'Add Telegram Bot',
        addBotDesc: 'Publish a new bot username and description',
        uploadPhoto: 'Upload Profile Photo',
        editPhoto: 'Edit Profile & Photo',
        uploadPhotoDesc: 'Add your personal portrait to the home hero',
        recentProjects: 'Recent Projects',
        recentMessages: 'Recent Messages',
        noMessagesYet: 'No messages yet',
      },
      projectsList: {
        websitesTitle: 'Websites Manager',
        botsTitle: 'Telegram Bots Manager',
        subtitle: 'Clicking a project title on the public site opens its URL in a new tab.',
        clearStarter: 'Clear Starters',
        addWebsite: 'Add Website',
        addBot: 'Add Bot',
        empty: 'No projects in this section yet.',
        hiddenBadge: 'Hidden',
        starterBadge: 'Starter',
        featuredBadge: 'Featured',
        typeWebsiteLabel: 'Website',
        typeBotLabel: 'Telegram Bot',
        missingUrlBadge: 'Missing link',
      },
      projectForm: {
        addTitle: 'Add Website or Bot',
        editTitle: 'Edit Project',
        typeLabel: 'Project Type',
        typeWebsiteOption: 'Website',
        typeBotOption: 'Telegram Bot',
        nameLabel: 'Project Name *',
        yearLabel: 'Year',
        urlLabelSite: 'Website URL (https://...) *',
        urlLabelBot: 'Bot URL (https://t.me/...)',
        botUsernameLabel: 'Bot Username (@...)',
        techLabel: 'Tech Stack (comma separated)',
        shortDescLabel: 'Short Description *',
        fullDescLabel: 'Full Description',
        highlightsLabel: 'Key Features (one per line)',
        imageLabel: 'Project Preview Image',
        uploadImgBtn: 'Upload Image',
        uploadingImgBtn: 'Uploading...',
        removeImgBtn: 'Remove',
        imgUrlPlaceholder: 'Or paste an image URL...',
        publishedCheck: 'Visible on public portfolio',
        featuredCheck: 'Show as featured on Home page',
        cancelBtn: 'Cancel',
        saveBtn: 'Save Changes',
        createBtn: 'Create Project',
        savingBtn: 'Saving...',
        urlRequiredError: 'Please enter a valid website or bot URL (e.g. https://site.uz).',
      },
      profileTab: {
        title: 'Profile & Personal Photo',
        subtitle: 'Personal details and portrait displayed on your portfolio.',
        photoTitle: 'Profile Photo',
        photoDescHas: 'Your portrait is currently live on the Home page.',
        photoDescEmpty: 'No photo uploaded yet. Upload yours to display it in the hero frame.',
        uploadBtn: 'Upload Photo',
        changeBtn: 'Replace Photo',
        removeBtn: 'Remove Photo',
        brandNameLabel: 'Header Brand Name',
        fullNameLabel: 'Full Name',
        roleLabel: 'Role / Title',
        locationLabel: 'Location',
        expLabel: 'Experience (years)',
        headlineLabel: 'Hero Headline',
        bioLabel: 'Short Bio',
        aboutLabel: 'About Text',
        saveBtn: 'Save Profile',
        savingBtn: 'Saving...',
        savedNotice: 'Profile updated successfully.',
      },
      socialsTab: {
        title: 'Telegram & Instagram Links',
        subtitle: 'Configure your Telegram and Instagram links for visitor messages.',
        telegramLabel: 'Telegram URL (https://t.me/username)',
        instagramLabel: 'Instagram URL (https://instagram.com/username)',
        githubLabel: 'GitHub URL (optional)',
        saveBtn: 'Save Links',
        savedNotice: 'Social links saved successfully.',
      },
      skillsTab: {
        title: 'Skills & Services',
        subtitle: 'Manage technologies and service blocks shown on the Capabilities page.',
        skillsLabel: 'Technologies (comma separated)',
        servicesHeading: 'Service Capabilities',
        serviceTitleLabel: 'Capability Title',
        serviceDescLabel: 'Capability Description',
        addServiceBtn: 'Add Capability',
        removeServiceBtn: 'Remove',
        saveBtn: 'Save Changes',
        savedNotice: 'Skills and capabilities saved.',
      },
      resumeTab: {
        title: 'Resume (CV) Editor',
        subtitle:
          'Customize your work experience, education, CV contacts, and choose exactly which projects appear on your resume.',
        detailsHeading: 'Resume Overview & Contacts',
        summaryLabel: 'Custom CV Summary (falls back to Profile About text if empty)',
        summaryPlaceholder: 'Write a tailored summary specifically for your CV...',
        phoneLabel: 'Phone Number (optional)',
        emailLabel: 'Email Address (optional)',
        languagesLabel: 'Spoken Languages',
        expHeading: 'Work Experience',
        addExpBtn: 'Add Experience',
        roleLabel: 'Role / Title',
        companyLabel: 'Company / Freelance',
        periodLabel: 'Period (e.g. 2024 – Present)',
        expDescLabel: 'Key Responsibilities & Impact',
        eduHeading: 'Education & Certifications',
        addEduBtn: 'Add Education',
        institutionLabel: 'University / Academy',
        degreeLabel: 'Degree / Program',
        projectsHeading: 'Projects Shown in Resume',
        projectsHint:
          'New projects are not added to your resume automatically — only checked projects below will appear on your CV.',
        noProjectsHint: 'No projects in your portfolio yet.',
        selectAllBtn: 'Select All',
        clearAllBtn: 'Clear All',
        showSkillsLabel: 'Include Tech Stack section in Resume',
        showServicesLabel: 'Include Capabilities section in Resume',
        removeBtn: 'Remove',
        saveBtn: 'Save Resume',
        savingBtn: 'Saving...',
        savedNotice: 'Resume details saved.',
      },
      messagesTab: {
        title: 'Inbox Messages',
        subtitle: 'Inquiries submitted with visitor Telegram or Instagram handles.',
        all: 'All',
        unread: 'Unread',
        empty: 'No messages yet.',
        newBadge: 'New',
        markRead: 'Mark Read',
        markUnread: 'Mark Unread',
      },
      settingsTab: {
        title: 'System & Security Settings',
        subtitle: 'Manage default language, theme, Telegram bot alerts, and login credentials.',
        appearanceTitle: 'Appearance & Language',
        defaultLangLabel: 'Default Language',
        defaultThemeLabel: 'Default Theme',
        langUzOption: 'Uzbek',
        langRuOption: 'Russian',
        langEnOption: 'English',
        themeDarkOption: 'Dark Mode',
        themeLightOption: 'Light Mode',
        introAnimLabel: 'Enable animated entrance preloader',
        saveSettingsBtn: 'Save Settings',
        savedSettingsMsg: 'Settings saved successfully.',
        tgNotifyTitle: 'Telegram Bot Alerts (Optional)',
        tgNotifyDesc:
          'Enter your Bot Token and Chat ID to also receive instant Telegram notifications when visitors submit the contact form.',
        tgTokenLabel: 'Telegram Bot Token',
        tgChatIdLabel: 'Telegram Chat ID',
        securityTitle: 'Change Login & Password',
        newUsernameLabel: 'New Login',
        currentPassLabel: 'Current Password',
        newPassLabel: 'New Password',
        updateAuthBtn: 'Update Credentials',
        authUpdatedMsg: 'Login and password updated.',
      },
    },
  },
};

const DEFAULT_PROFILE_LOCALE: Record<
  Language,
  { roleTitle: string; headline: string; bio: string; aboutText: string; location: string }
> = {
  uz: {
    roleTitle: 'Full-Stack Dasturchi va Bot Muhandisi',
    headline: 'Zamonaviy veb-saytlar va aqlli Telegram botlar yarataman.',
    bio: 'Biznesingizni avtomatlashtiradigan tezkor Telegram botlar, qulay admin panellar va zamonaviy veb-ilovalar ishlab chiqaman.',
    aboutText:
      'Men foydalanuvchilar uchun qulay, tezkor va barqaror raqamli mahsulotlar yaratishga ixtisoslashganman. Har bir veb-sayt va Telegram bot mijozning real ehtiyojiga moslab, toza arxitektura asosida quriladi.',
    location: 'Toshkent, O‘zbekiston',
  },
  ru: {
    roleTitle: 'Full-Stack разработчик и инженер Telegram-ботов',
    headline: 'Создаю современные веб-сайты и умных Telegram-ботов.',
    bio: 'Разрабатываю быстрых Telegram-ботов для автоматизации бизнеса, удобные админ-панели и современные веб-приложения.',
    aboutText:
      'Специализируюсь на создании удобных, быстрых и надёжных цифровых продуктов. Каждый сайт и Telegram-бот строится на чистой архитектуре под реальные задачи бизнеса.',
    location: 'Ташкент, Узбекистан',
  },
  en: {
    roleTitle: 'Full-Stack Developer & Bot Engineer',
    headline: 'I build modern websites and smart Telegram bots.',
    bio: 'I engineer fast Telegram bots that automate business workflows, intuitive admin dashboards, and modern web applications.',
    aboutText:
      'I specialize in crafting fast, reliable, user-friendly digital products. Every website and Telegram bot is built on clean architecture tailored to real business goals.',
    location: 'Tashkent, Uzbekistan',
  },
};

const STARTER_PROJECT_LOCALE: Record<
  string,
  Record<Language, { shortDescription: string; fullDescription: string; highlights: string[] }>
> = {
  'starter-web-1': {
    uz: {
      shortDescription:
        'Tezkor savat, onlayn katalog filtrlari va buyurtmalarni boshqarish tizimiga ega zamonaviy internet-do‘kon.',
      fullDescription:
        'Mijozlar mahsulotlarni qulay ko‘rishi, savatga qo‘shishi va bir necha soniyada buyurtma rasmiylashtirishi uchun yaratilgan to‘liq veb-platforma.',
      highlights: [
        'Tezkor qidiruv va kategoriya filtrlari',
        'Savat va onlayn buyurtma rasmiylashtirish',
        'Admin panel orqali mahsulotlarni boshqarish',
      ],
    },
    ru: {
      shortDescription:
        'Современный интернет-магазин с быстрой корзиной, фильтрами каталога и системой управления заказами.',
      fullDescription:
        'Полноценная веб-платформа для удобного просмотра товаров, добавления в корзину и оформления заказа за несколько секунд.',
      highlights: [
        'Быстрый поиск и фильтрация по категориям',
        'Корзина и оформление онлайн-заказа',
        'Управление товарами через админ-панель',
      ],
    },
    en: {
      shortDescription:
        'Modern online store featuring a fast cart, catalog filters, and complete order management.',
      fullDescription:
        'A full-featured e-commerce web platform designed for seamless product browsing, cart management, and instant checkout.',
      highlights: [
        'Instant search and category filtering',
        'Shopping cart and online checkout flow',
        'Admin panel for inventory management',
      ],
    },
  },
  'starter-bot-1': {
    uz: {
      shortDescription:
        'Telegram ichida menyuni ko‘rish, savat yig‘ish va yetkazib berishni kuzatish imkonini beruvchi savdo boti.',
      fullDescription:
        'Kafe va do‘konlar uchun Telegram orqali avtomatik buyurtma qabul qiluvchi bot.',
      highlights: [
        'Interaktiv tugmalar va rasmli katalog',
        'Click / Payme to‘lov integratsiyasiga tayyor',
        'Admin guruhiga tezkor buyurtma xabarnomasi',
      ],
    },
    ru: {
      shortDescription:
        'Торговый Telegram-бот с просмотром меню, корзиной и отслеживанием доставки прямо в мессенджере.',
      fullDescription:
        'Автоматизированный бот для кафе и магазинов с приёмом заказов и моментальными уведомлениями для администратора.',
      highlights: [
        'Интерактивные кнопки и каталог с фото',
        'Готов к интеграции оплаты Click / Payme',
        'Мгновенные уведомления в админ-группу',
      ],
    },
    en: {
      shortDescription:
        'Commerce Telegram bot enabling menu browsing, cart building, and delivery tracking inside Telegram.',
      fullDescription:
        'Automated ordering bot for cafes and retail stores with photo catalogs and instant admin notifications.',
      highlights: [
        'Interactive inline buttons & photo catalog',
        'Ready for Click / Payme payment integration',
        'Instant order alerts to admin group',
      ],
    },
  },
  'starter-web-2': {
    uz: {
      shortDescription:
        'Kirim-chiqim, mijozlar oqimi va oylik statistikani real vaqtda ko‘rsatuvchi biznes boshqaruv tizimi.',
      fullDescription:
        'Kompaniyalar uchun moliyaviy va operatsion ko‘rsatkichlarni yagona oynada kuzatish imkonini beruvchi SaaS veb-paneli.',
      highlights: [
        'Real vaqt rejimidagi jadvallar va grafiklar',
        'Foydalanuvchi rollari va xavfsiz kirish',
        'Hisobotlarni yuklab olish',
      ],
    },
    ru: {
      shortDescription:
        'Бизнес-панель аналитики с отображением доходов, расходов и ежемесячной статистики в реальном времени.',
      fullDescription:
        'SaaS веб-панель для отслеживания финансовых и операционных показателей компании в едином окне.',
      highlights: [
        'Таблицы и графики в реальном времени',
        'Роли пользователей и безопасный вход',
        'Экспорт аналитических отчётов',
      ],
    },
    en: {
      shortDescription:
        'Business analytics web dashboard displaying cashflow, customer metrics, and monthly reports in real time.',
      fullDescription:
        'A clean SaaS web console built for monitoring financial and operational metrics in one workspace.',
      highlights: [
        'Real-time data tables and charts',
        'Role-based access and secure login',
        'Instant report export',
      ],
    },
  },
  'starter-bot-2': {
    uz: {
      shortDescription:
        'Mijozlarni navbatga yozish, bo‘sh vaqtlarni tanlash va avtomatik eslatma yuboruvchi yordamchi bot.',
      fullDescription:
        'Klinikalar, o‘quv markazlari va xizmat ko‘rsatish shoxobchalari uchun navbatlarni avtomatlashtiruvchi Telegram bot.',
      highlights: [
        'Kalendar asosida bo‘sh vaqtlarni tanlash',
        'Avtomatik Telegram eslatmalar',
        'Administrator uchun kunlik jadval',
      ],
    },
    ru: {
      shortDescription:
        'Бот-ассистент для онлайн-записи клиентов, выбора свободного времени и отправки авто-напоминаний.',
      fullDescription:
        'Telegram-бот для автоматизации очередей и записи в клиниках, учебных центрах и сервисных компаниях.',
      highlights: [
        'Выбор свободных слотов по календарю',
        'Автоматические напоминания в Telegram',
        'Ежедневное расписание для администратора',
      ],
    },
    en: {
      shortDescription:
        'Booking assistant bot for scheduling appointments, picking open time slots, and sending automatic reminders.',
      fullDescription:
        'Automated booking Telegram bot built for clinics, learning centers, and service businesses.',
      highlights: [
        'Calendar-based time slot selection',
        'Automated Telegram reminders',
        'Daily schedule view for admins',
      ],
    },
  },
};

export function localizeProfile(profile: Profile, lang: Language): Profile {
  const uzDefaults = DEFAULT_PROFILE_LOCALE.uz;
  const target = DEFAULT_PROFILE_LOCALE[lang];
  return {
    ...profile,
    roleTitle:
      profile.roleTitle === uzDefaults.roleTitle ? target.roleTitle : profile.roleTitle,
    headline:
      profile.headline === uzDefaults.headline ? target.headline : profile.headline,
    bio: profile.bio === uzDefaults.bio ? target.bio : profile.bio,
    aboutText:
      profile.aboutText === uzDefaults.aboutText ? target.aboutText : profile.aboutText,
    location:
      profile.location === uzDefaults.location ? target.location : profile.location,
  };
}

export function localizeProject(project: Project, lang: Language): Project {
  // Always keep project.title and project.botUsername untranslated as requested
  const loc = STARTER_PROJECT_LOCALE[project.id]?.[lang];
  if (!loc) return project;
  const uzLoc = STARTER_PROJECT_LOCALE[project.id].uz;
  return {
    ...project,
    shortDescription:
      project.shortDescription === uzLoc.shortDescription
        ? loc.shortDescription
        : project.shortDescription,
    fullDescription:
      project.fullDescription === uzLoc.fullDescription
        ? loc.fullDescription
        : project.fullDescription,
    highlights:
      JSON.stringify(project.highlights) === JSON.stringify(uzLoc.highlights)
        ? loc.highlights
        : project.highlights,
  };
}
