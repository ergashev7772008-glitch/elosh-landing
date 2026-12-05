import { Language } from '../types';

export interface Translations {
  brandName: string;
  nav: {
    chef: string;
    order: string;
    location: string;
    admin: string;
    cart: string;
  };
  hero: {
    eyebrow: string;
    quote: string;
    primaryCta: string;
    secondaryCta: string;
    imageCaption: string;
    imageSubcaption: string;
    pillars: {
      title: string;
      detail: string;
    }[];
  };
  chef: {
    eyebrow: string;
    name: string;
    experienceTitle: string;
    bio1: string;
    bio2: string;
    quote: string;
    stats: {
      value: string;
      label: string;
    }[];
    imageAlt: string;
    orderPromptBtn: string;
  };
  order: {
    eyebrow: string;
    title: string;
    subtitle: string;
    selectSizeLabel: string;
    orderBtn: string;
    addOnlyBtn: string;
    addedNotice: string;
    deliveryNote: string;
    craftHeading: string;
    steps: {
      index: string;
      title: string;
      body: string;
    }[];
  };
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabVenue: string;
    tabDeliveryPin: string;
    addressLabel: string;
    landmarkLabel: string;
    hoursLabel: string;
    hoursValue: string;
    phoneLabel: string;
    instagramLabel: string;
    openYandexBtn: string;
    orderDeliveryBtn: string;
    orderToPinnedBtn: string;
    mapTitle: string;
    mapFallback: string;
    deliveryMapTitle: string;
    deliveryMapHint: string;
    distanceFromKitchen: string;
    kmUnit: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptyDesc: string;
    browseOrder: string;
    freeDeliveryRemaining: string;
    freeDeliveryUnlocked: string;
    subtotal: string;
    delivery: string;
    free: string;
    total: string;
    checkoutHeading: string;
    fulfillmentDelivery: string;
    fulfillmentPickup: string;
    pickupTitle: string;
    pickupOpenMap: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    districtLabel: string;
    detectGpsBtn: string;
    detectingGps: string;
    gpsDetected: string;
    gpsDenied: string;
    mapTapHint: string;
    yandexLinkLabel: string;
    yandexLinkPlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    paymentLabel: string;
    payments: {
      cash: string;
      card: string;
      payme: string;
    };
    noteLabel: string;
    notePlaceholder: string;
    submitOrder: string;
    submittingOrder: string;
    submitError: string;
    validationError: string;
    mobileBarOpen: string;
    removeItem: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    confirmedOrderNum: string;
    confirmedEta: string;
    confirmedPickupReady: string;
    confirmedAddress: string;
    confirmedYandexOpen: string;
    confirmedClose: string;
    confirmedNew: string;
  };
  footer: {
    tagline: string;
    hoursTitle: string;
    hoursValue: string;
    zonesTitle: string;
    zonesValue: string;
    contactTitle: string;
    instagramLabel: string;
    openMapLink: string;
    adminPortalBtn: string;
    copyright: string;
  };
  admin: {
    title: string;
    subtitle: string;
    loadingStatus: string;
    setupTitle: string;
    setupSubtitle: string;
    setupPasscodeLabel: string;
    setupPasscodeConfirmLabel: string;
    setupPasscodePlaceholder: string;
    setupBtn: string;
    setupMismatch: string;
    setupTooShort: string;
    loginTitle: string;
    loginSubtitle: string;
    passcodeLabel: string;
    passcodePlaceholder: string;
    loginBtn: string;
    invalidPasscode: string;
    networkError: string;
    logoutBtn: string;
    refreshBtn: string;
    emptyTitle: string;
    emptyDesc: string;
    statsTotal: string;
    statsActive: string;
    statsRevenue: string;
    filters: {
      all: string;
      new: string;
      preparing: string;
      on_way: string;
      delivered: string;
    };
    statuses: {
      new: string;
      preparing: string;
      on_way: string;
      delivered: string;
    };
    deleteBtn: string;
    yandexOpen: string;
    pickupBadge: string;
    deliveryBadge: string;
    noteLabel: string;
    paymentLabel: string;
    closeBtn: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  uz: {
    brandName: 'ELOSH',
    nav: {
      chef: 'Oshpaz',
      order: 'Buyurtma',
      location: 'Manzil',
      admin: 'Buyurtmalar',
      cart: 'Savatcha',
    },
    hero: {
      eyebrow: 'ELOSH · Elyor Iskandarov mualliflik oshi · 35 000 so‘m',
      quote:
        '«O‘zbek oshi — bu shunchaki ovqat emas, balki u butun bir san’at hisoblanadi.»',
      primaryCta: 'Buyurtma berish',
      secondaryCta: 'Usta oshpaz haqida',
      imageCaption: 'Elyor Iskandarov qozonidan dasturxoningizga',
      imageSubcaption: 'Sara dona-dona guruch · Halol go‘sht · Sariq sabzi, no‘xat va mayiz',
      pillars: [
        {
          title: '21 yillik usta tajribasi',
          detail: 'Har bir qozon Elyor Iskandarovning shaxsiy nazorati ostida damlanadi',
        },
        {
          title: 'Haqiqiy zig‘ir yog‘i',
          detail: 'Samarqand tegirmonida sovuq siqilgan va qozonda toblangan sof yog‘',
        },
        {
          title: 'Sara guruch va shirin sabzi',
          detail: 'Og‘izda eriydigan guruch, halol go‘sht, sariq sabzi, no‘xat va mayiz',
        },
        {
          title: 'Xaritadan aniq yetkazish',
          detail: 'Turgan joyingizni belgilang — 25–35 daqiqada issiq yetkazamiz',
        },
      ],
    },
    chef: {
      eyebrow: 'Usta Oshpaz va ELOSH Brendi Asoschisi',
      name: 'Elyor Iskandarov',
      experienceTitle: '21 yillik ish tajribasiga ega mohir oshpaz',
      bio1: 'Siz yuqorida ko‘rib turgan haqiqiy zig‘ir to‘y oshi 21 yildan buyon katta qozonlarda osh damlab kelayotgan usta oshpaz Elyor Iskandarov qo‘lida pishiriladi.',
      bio2: 'U kishining sir-asrori — olovni his qilishda va masalliqlar muvozanatida: Samarqand zig‘ir yog‘ini sabr bilan toblab, mahalliy shirin halol go‘sht, sariq sabzi, no‘xat va mayizni og‘izda eriydigan dona-dona guruch bilan maromiga yetkazishdir.',
      quote: '«Har bir qozonga xuddi o‘z oilam va aziz mehmonim uchun damlayotgandek mehr beraman.»',
      stats: [
        { value: '21 yil', label: 'Oshpazlik tajribasi' },
        { value: 'ELOSH', label: 'Mualliflik osh markazi' },
        { value: '35 000 so‘m', label: '1 porsiya narxi' },
      ],
      imageAlt: 'Usta oshpaz Elyor Iskandarov katta qozonda ELOSH zig‘ir oshini tayyorlamoqda',
      orderPromptBtn: 'Elyor Iskandarov oshiga buyurtma berish',
    },
    order: {
      eyebrow: 'Tezkor Buyurtma Bo‘limi',
      title: 'ELOSH Zig‘ir Oshi — Porsiya Tanlang',
      subtitle:
        'Kerakli porsiya hajmini tanlang va o‘z manzilingizga yoki olib ketishga bir zumda buyurtma bering.',
      selectSizeLabel: 'Porsiya yoki oilaviy hajmni tanlang',
      orderBtn: 'Buyurtma berish',
      addOnlyBtn: 'Savatchaga qo‘shish',
      addedNotice: 'Savatchaga qo‘shildi',
      deliveryNote: 'Toshkent bo‘ylab 25–35 daqiqada issiq yetkazib berish',
      craftHeading: 'Nima uchun ELOSH oshi og‘izda eriydi?',
      steps: [
        {
          index: '01',
          title: 'Og‘izda eriydigan sara dona-dona guruch',
          body: 'Har bir donasi ezilmaydigan, zig‘ir yog‘ining qahrabo rangini va xushbo‘y hidini o‘ziga shimib olgan sara guruchdan tayyorlanadi.',
        },
        {
          index: '02',
          title: 'Mahalliy shirin va halol go‘sht',
          body: 'Sifatli mahalliy halol mol go‘shti cho‘yan qozonda past olovda uzoq dimlanib, suyakdan ajraladigan darajada mayin pishiriladi.',
        },
        {
          index: '03',
          title: 'Sariq sabzi, no‘xat va mayiz uyg‘unligi',
          body: 'Shirindan shakar sariq sabzi, ivitilgan no‘xat va shirin mayiz zira hamda zig‘ir yog‘i bilan mukammal tot bag‘ishlaydi.',
        },
      ],
    },
    location: {
      eyebrow: 'Manzil va Yetkazib Berish Xaritasi',
      title: 'Iso Shashliklari va yetkazib berish nuqtangiz',
      subtitle:
        'Bizning oshxonamizni Yandex Kartadan toping yoki buyurtma uchun xaritadan o‘z turgan joyingizni belgilang.',
      tabVenue: 'Iso Shashliklari (Oshxona)',
      tabDeliveryPin: 'Turgan joyimga yetkazish',
      addressLabel: 'Manzil',
      landmarkLabel: 'Mo‘ljal',
      hoursLabel: 'Ish vaqti',
      hoursValue: 'Har kuni 10:30 – 22:30',
      phoneLabel: 'Telefon',
      instagramLabel: 'Instagram',
      openYandexBtn: 'Yandex Kartada yo‘nalish olish',
      orderDeliveryBtn: 'Yetkazib berishga buyurtma',
      orderToPinnedBtn: 'Shu manzilga buyurtma berish',
      mapTitle: 'Iso Shashliklari — Yandex Karta',
      mapFallback: 'Xarita yuklanmasa, Yandex Kartada oching',
      deliveryMapTitle: 'Yetkazib berish manzilini tanlang',
      deliveryMapHint: 'Xaritadagi istalgan nuqtaga bosing yoki GPS tugmasidan foydalaning',
      distanceFromKitchen: 'Oshxonadan masofa',
      kmUnit: 'km',
    },
    cart: {
      title: 'ELOSH Savatcha',
      emptyTitle: 'Savatchangiz bo‘sh',
      emptyDesc: 'ELOSH zig‘ir to‘y oshidan kerakli porsiyani tanlab buyurtma bering.',
      browseOrder: 'Osh tanlashga qaytish',
      freeDeliveryRemaining: 'Bepul yetkazib berishgacha yana',
      freeDeliveryUnlocked: 'Bepul yetkazib berish faollashdi',
      subtotal: 'Osh summasi',
      delivery: 'Yetkazib berish',
      free: 'Bepul',
      total: 'Jami to‘lov',
      checkoutHeading: 'Yetkazib berish va Manzil',
      fulfillmentDelivery: 'Yetkazib berish',
      fulfillmentPickup: 'O‘zim olib ketaman',
      pickupTitle: 'Olib ketish manzili: Iso Shashliklari',
      pickupOpenMap: 'Yandex Kartada manzilni ochish',
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan, Sardor',
      phoneLabel: 'Telefon raqam',
      phonePlaceholder: '+998 90 123 45 67',
      districtLabel: 'Toshkent tumani',
      detectGpsBtn: 'Turgan joyimni aniqlash (GPS)',
      detectingGps: 'Joylashuv aniqlanmoqda...',
      gpsDetected: 'Joylashuv xaritaga belgilandi',
      gpsDenied: 'GPS ruxsati berilmadi — xaritadan bosing yoki manzilni yozing.',
      mapTapHint: 'Xaritaga bosib aniq yetkazish nuqtasini belgilang',
      yandexLinkLabel: 'Yandex Karta havolasi (avto yoki qo‘lda)',
      yandexLinkPlaceholder: 'https://yandex.uz/maps/...',
      addressLabel: 'Aniq manzil (ko‘cha, uy, xonadon)',
      addressPlaceholder: 'Zargarlik ko‘chasi, 14-uy, 28-xonadon',
      paymentLabel: 'To‘lov usuli',
      payments: {
        cash: 'Naqd pul (yetkazganda)',
        card: 'Karta / Terminal (yetkazganda)',
        payme: 'Click / Payme orqali',
      },
      noteLabel: 'Izoh (ixtiyoriy)',
      notePlaceholder: 'Achchiq qalampir soling, kodli eshik 45...',
      submitOrder: 'Buyurtmani tasdiqlash',
      submittingOrder: 'Yuborilmoqda...',
      submitError: 'Buyurtmani yuborishda xatolik yuz berdi. Qaytadan urinib ko‘ring.',
      validationError: 'Iltimos, ismingiz, telefon raqamingiz va manzilni to‘liq kiriting.',
      mobileBarOpen: 'Savatcha',
      removeItem: 'O‘chirish',
      confirmedTitle: 'Buyurtmangiz qabul qilindi!',
      confirmedSubtitle: 'Elyor Iskandarov jamoasi hoziroq yangi qozondan suzishni boshladi.',
      confirmedOrderNum: 'Buyurtma raqami',
      confirmedEta: 'Taxminiy yetib kelish: 25–35 daqiqa',
      confirmedPickupReady: '15–20 daqiqada Iso Shashliklarida tayyor bo‘ladi',
      confirmedAddress: 'Manzil',
      confirmedYandexOpen: 'Yandex Kartada ko‘rish',
      confirmedClose: 'Yopish',
      confirmedNew: 'Yana buyurtma berish',
    },
    footer: {
      tagline: 'ELOSH — 21 yillik tajribaga ega usta oshpaz Elyor Iskandarovning haqiqiy zig‘ir to‘y oshi markazi.',
      hoursTitle: 'Ish vaqti',
      hoursValue: 'Har kuni 10:30 – 22:30',
      zonesTitle: 'Manzil (Iso Shashliklari)',
      zonesValue: 'Toshkent, Zargarlik ko‘chasi, 83',
      contactTitle: 'Aloqa va Instagram',
      instagramLabel: 'Instagram @elosh247',
      openMapLink: 'Yandex Kartada ochish',
      adminPortalBtn: 'Kiruvchi buyurtmalar',
      copyright: '© 2026 ELOSH · Elyor Iskandarov. Barcha huquqlar himoyalangan.',
    },
    admin: {
      title: 'Kelib tushgan buyurtmalar',
      subtitle: 'ELOSH buyurtmalar boshqaruv paneli',
      loadingStatus: 'Tekshirilmoqda...',
      setupTitle: 'Birinchi kirish: Admin parolini o‘rnating',
      setupSubtitle: 'Buyurtmalarni himoya qilish uchun kirish parolini yarating (kamida 4 belgi).',
      setupPasscodeLabel: 'Yangi parol',
      setupPasscodeConfirmLabel: 'Parolni tasdiqlang',
      setupPasscodePlaceholder: 'Parolni kiriting',
      setupBtn: 'Parolni saqlash va kirish',
      setupMismatch: 'Parollar mos kelmadi.',
      setupTooShort: 'Parol kamida 4 ta belgidan iborat bo‘lishi kerak.',
      loginTitle: 'Buyurtmalar bo‘limiga kirish',
      loginSubtitle: 'Kelib tushgan buyurtmalarni ko‘rish uchun admin parolini kiriting.',
      passcodeLabel: 'Parol',
      passcodePlaceholder: 'Parolni kiriting',
      loginBtn: 'Kirish',
      invalidPasscode: 'Parol noto‘g‘ri. Qaytadan urinib ko‘ring.',
      networkError: 'Server bilan bog‘lanib bo‘lmadi.',
      logoutBtn: 'Chiqish',
      refreshBtn: 'Yangilash',
      emptyTitle: 'Hozircha buyurtmalar yo‘q',
      emptyDesc: 'Mijozlar saytdan buyurtma berishi bilan shu yerda jonli ko‘rinadi.',
      statsTotal: 'Jami',
      statsActive: 'Faol',
      statsRevenue: 'Tushum',
      filters: {
        all: 'Barchasi',
        new: 'Yangi',
        preparing: 'Tayyorlanmoqda',
        on_way: 'Yo‘lda',
        delivered: 'Yetkazildi',
      },
      statuses: {
        new: 'Yangi',
        preparing: 'Tayyorlanmoqda',
        on_way: 'Yo‘lda',
        delivered: 'Yetkazildi',
      },
      deleteBtn: 'O‘chirish',
      yandexOpen: 'Yandex Xarita',
      pickupBadge: 'Olib ketish',
      deliveryBadge: 'Yetkazib berish',
      noteLabel: 'Izoh',
      paymentLabel: 'To‘lov',
      closeBtn: 'Yopish',
    },
  },
  ru: {
    brandName: 'ELOSH',
    nav: {
      chef: 'Ошпаз',
      order: 'Заказать',
      location: 'Адрес',
      admin: 'Заказы',
      cart: 'Корзина',
    },
    hero: {
      eyebrow: 'ELOSH · Авторский плов Элёра Искандарова · 35 000 сум',
      quote: '«Узбекский плов — это не просто еда, это целое искусство.»',
      primaryCta: 'Заказать плов',
      secondaryCta: 'Об ошпазе',
      imageCaption: 'Из казана Элёра Искандарова к вашему столу',
      imageSubcaption: 'Рассыпчатый рис · Халяль говядина · Жёлтая морковь, нут и изюм',
      pillars: [
        {
          title: '21 год опыта мастера',
          detail: 'Каждый казан готовится под личным контролем Элёра Искандарова',
        },
        {
          title: 'Натуральное масло зигир',
          detail: 'Холодный отжим из самаркандского льна, прокалённое на живом огне',
        },
        {
          title: 'Идеальный баланс вкуса',
          detail: 'Рассыпчатый рис, халяльная говядина, жёлтая морковь, нут и изюм',
        },
        {
          title: 'Доставка по карте',
          detail: 'Отметьте свою точку на карте — привезём горячим за 25–35 минут',
        },
      ],
    },
    chef: {
      eyebrow: 'Мастер Ошпаз и Основатель ELOSH',
      name: 'Элёр Искандаров',
      experienceTitle: '21 год профессионального опыта у казана',
      bio1: 'Настоящий зигир той-оши, который вы видите выше, ежедневно готовит мастер-ошпаз Элёр Искандаров — человек с 21-летним опытом приготовления свадебного плова.',
      bio2: 'Его секрет — в точном чувстве огня и уважении к традициям: прокалённое самаркандское льняное масло, нежная местная халяльная говядина, сладкая жёлтая морковь, нут, изюм и рис, тающий во рту.',
      quote: '«В каждый казан я вкладываю душу так, будто готовлю для собственной семьи и самых дорогих гостей.»',
      stats: [
        { value: '21 год', label: 'Стаж мастера' },
        { value: 'ELOSH', label: 'Авторская кухня' },
        { value: '35 000 сум', label: 'Цена порции' },
      ],
      imageAlt: 'Мастер ошпаз Элёр Искандаров готовит плов ELOSH в большом казане',
      orderPromptBtn: 'Заказать плов от Элёра Искандарова',
    },
    order: {
      eyebrow: 'Быстрое Оформление',
      title: 'Плов ELOSH — Выберите Порцию',
      subtitle:
        'Выберите нужный объём порции и закажите горячую доставку по вашей точке на карте или самовывоз.',
      selectSizeLabel: 'Выберите порцию или семейный объём',
      orderBtn: 'Оформить заказ',
      addOnlyBtn: 'В корзину',
      addedNotice: 'Добавлено в корзину',
      deliveryNote: 'Горячая доставка по Ташкенту за 25–35 минут',
      craftHeading: 'Почему плов ELOSH тает во рту?',
      steps: [
        {
          index: '01',
          title: 'Рассыпчатый отборный рис',
          body: 'Каждая рисинка тает во рту и впитывает глубокий янтарный цвет и аромат прокалённого льняного масла.',
        },
        {
          index: '02',
          title: 'Сладкая местная халяль говядина',
          body: 'Отборная свежая говядина долго томится в чугунном казане до невероятной мягкости и сочности.',
        },
        {
          index: '03',
          title: 'Жёлтая морковь, нут и изюм',
          body: 'Медово-сладкая жёлтая морковь, мягкий нут и сладкий изюм в сочетании с горной зирой дарят неповторимый баланс вкуса.',
        },
      ],
    },
    location: {
      eyebrow: 'Адрес и Интерактивная Карта Доставки',
      title: 'Iso Shashliklari и точка вашей доставки',
      subtitle:
        'Найдите нас на Яндекс Картах или отметьте собственное местоположение на интерактивной карте для заказа.',
      tabVenue: 'Iso Shashliklari (Кухня)',
      tabDeliveryPin: 'Доставить к моему месту',
      addressLabel: 'Адрес',
      landmarkLabel: 'Ориентир',
      hoursLabel: 'Часы работы',
      hoursValue: 'Ежедневно 10:30 – 22:30',
      phoneLabel: 'Телефон',
      instagramLabel: 'Instagram',
      openYandexBtn: 'Маршрут в Яндекс Картах',
      orderDeliveryBtn: 'Заказать с доставкой',
      orderToPinnedBtn: 'Заказать на этот адрес',
      mapTitle: 'Iso Shashliklari — Яндекс Карты',
      mapFallback: 'Если карта не загрузилась, откройте Яндекс Карты',
      deliveryMapTitle: 'Отметьте место доставки',
      deliveryMapHint: 'Нажмите на любую точку карты или используйте GPS',
      distanceFromKitchen: 'Расстояние от кухни',
      kmUnit: 'км',
    },
    cart: {
      title: 'Корзина ELOSH',
      emptyTitle: 'Корзина пока пуста',
      emptyDesc: 'Выберите подходящую порцию зигир плова ELOSH для оформления заказа.',
      browseOrder: 'Вернуться к выбору',
      freeDeliveryRemaining: 'До бесплатной доставки осталось',
      freeDeliveryUnlocked: 'Бесплатная доставка активирована',
      subtotal: 'Стоимость плова',
      delivery: 'Доставка',
      free: 'Бесплатно',
      total: 'Итого',
      checkoutHeading: 'Доставка и Точка на Карте',
      fulfillmentDelivery: 'Доставка',
      fulfillmentPickup: 'Самовывоз',
      pickupTitle: 'Точка самовывоза: Iso Shashliklari',
      pickupOpenMap: 'Открыть адрес на Яндекс Картах',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например, Тимур',
      phoneLabel: 'Номер телефона',
      phonePlaceholder: '+998 90 123 45 67',
      districtLabel: 'Район Ташкента',
      detectGpsBtn: 'Определить моё место (GPS)',
      detectingGps: 'Определяем координаты...',
      gpsDetected: 'Местоположение отмечено на карте',
      gpsDenied: 'Доступ к GPS закрыт — нажмите на карту или введите адрес.',
      mapTapHint: 'Нажмите на карту или перетащите маркер к вашему дому',
      yandexLinkLabel: 'Ссылка Яндекс Карт (авто или вручную)',
      yandexLinkPlaceholder: 'https://yandex.uz/maps/...',
      addressLabel: 'Точный адрес (улица, дом, квартира)',
      addressPlaceholder: 'Улица Заргарлик, дом 14, кв 28',
      paymentLabel: 'Способ оплаты',
      payments: {
        cash: 'Наличными курьеру',
        card: 'Картой курьеру (Uzcard/Humo)',
        payme: 'Click / Payme',
      },
      noteLabel: 'Комментарий (необязательно)',
      notePlaceholder: 'Добавьте острый перец, домофон 45...',
      submitOrder: 'Подтвердить заказ',
      submittingOrder: 'Отправка...',
      submitError: 'Не удалось отправить заказ. Попробуйте ещё раз.',
      validationError: 'Пожалуйста, укажите имя, телефон и точный адрес доставки.',
      mobileBarOpen: 'Корзина',
      removeItem: 'Удалить',
      confirmedTitle: 'Ваш заказ принят!',
      confirmedSubtitle: 'Команда Элёра Искандарова уже накладывает горячий плов из свежего казана.',
      confirmedOrderNum: 'Номер заказа',
      confirmedEta: 'Время доставки: 25–35 минут',
      confirmedPickupReady: 'Будет готово к выдаче через 15–20 минут в Iso Shashliklari',
      confirmedAddress: 'Адрес',
      confirmedYandexOpen: 'Открыть в Яндекс Картах',
      confirmedClose: 'Закрыть',
      confirmedNew: 'Сделать новый заказ',
    },
    footer: {
      tagline: 'ELOSH — авторский зигир той-оши от мастера-ошпаза Элёра Искандарова с 21-летним стажем.',
      hoursTitle: 'Время работы',
      hoursValue: 'Ежедневно 10:30 – 22:30',
      zonesTitle: 'Адрес (Iso Shashliklari)',
      zonesValue: 'Ташкент, ул. Заргарлик, 83',
      contactTitle: 'Контакты',
      instagramLabel: 'Instagram @elosh247',
      openMapLink: 'Открыть в Яндекс Картах',
      adminPortalBtn: 'Входящие заказы',
      copyright: '© 2026 ELOSH · Элёр Искандаров. Все права защищены.',
    },
    admin: {
      title: 'Входящие заказы',
      subtitle: 'Панель управления заказами ELOSH',
      loadingStatus: 'Проверка...',
      setupTitle: 'Первый вход: установите пароль администратора',
      setupSubtitle: 'Создайте пароль для защиты списка заказов (минимум 4 символа).',
      setupPasscodeLabel: 'Новый пароль',
      setupPasscodeConfirmLabel: 'Подтвердите пароль',
      setupPasscodePlaceholder: 'Введите пароль',
      setupBtn: 'Сохранить пароль и войти',
      setupMismatch: 'Пароли не совпадают.',
      setupTooShort: 'Пароль должен содержать минимум 4 символа.',
      loginTitle: 'Вход в раздел заказов',
      loginSubtitle: 'Введите пароль администратора для просмотра входящих заказов.',
      passcodeLabel: 'Пароль',
      passcodePlaceholder: 'Введите пароль',
      loginBtn: 'Войти',
      invalidPasscode: 'Неверный пароль. Попробуйте снова.',
      networkError: 'Не удалось связаться с сервером.',
      logoutBtn: 'Выйти',
      refreshBtn: 'Обновить',
      emptyTitle: 'Пока нет заказов',
      emptyDesc: 'Как только клиент оформит заказ, он появится здесь.',
      statsTotal: 'Всего',
      statsActive: 'Активных',
      statsRevenue: 'Выручка',
      filters: {
        all: 'Все',
        new: 'Новый',
        preparing: 'Готовится',
        on_way: 'В пути',
        delivered: 'Доставлен',
      },
      statuses: {
        new: 'Новый',
        preparing: 'Готовится',
        on_way: 'В пути',
        delivered: 'Доставлен',
      },
      deleteBtn: 'Удалить',
      yandexOpen: 'Яндекс Карта',
      pickupBadge: 'Самовывоз',
      deliveryBadge: 'Доставка',
      noteLabel: 'Комментарий',
      paymentLabel: 'Оплата',
      closeBtn: 'Закрыть',
    },
  },
  en: {
    brandName: 'ELOSH',
    nav: {
      chef: 'Master Chef',
      order: 'Order',
      location: 'Location',
      admin: 'Orders',
      cart: 'Bag',
    },
    hero: {
      eyebrow: 'ELOSH · By Master Oshpaz Elyor Iskandarov · 35,000 UZS',
      quote: '“Uzbek plov is not merely a meal — it is an entire art form.”',
      primaryCta: 'Order Now',
      secondaryCta: 'Meet the Oshpaz',
      imageCaption: 'From Elyor Iskandarov’s qozon to your table',
      imageSubcaption: 'Separate rice · Halal beef · Yellow carrots, chickpeas & raisins',
      pillars: [
        {
          title: '21 Years of Mastery',
          detail: 'Every cauldron is overseen personally by master chef Elyor Iskandarov',
        },
        {
          title: 'Pure Zigir Flaxseed Oil',
          detail: 'Cold-pressed from Samarkand seeds and tempered patiently over embers',
        },
        {
          title: 'Separate Rice & Sweet Carrots',
          detail: 'Tender halal beef, yellow carrots, chickpeas, and raisins in harmony',
        },
        {
          title: 'Pin Your Exact Location',
          detail: 'Drop a pin on the map or use GPS — delivered hot in 25–35 minutes',
        },
      ],
    },
    chef: {
      eyebrow: 'Master Oshpaz & Founder of ELOSH',
      name: 'Elyor Iskandarov',
      experienceTitle: '21 years of culinary mastery at the qozon',
      bio1: 'The authentic zigir wedding plov showcased above is crafted daily by master oshpaz Elyor Iskandarov, bringing 21 years of dedicated traditional experience to every cauldron.',
      bio2: 'His craft lies in feeling the flame and balancing every ingredient: tempered Samarkand flaxseed oil, sweet local halal beef, yellow carrots, chickpeas, and raisins folded into melt-in-your-mouth separate rice.',
      quote: '“I cook every cauldron with the same care as if preparing a feast for my own family.”',
      stats: [
        { value: '21 Years', label: 'Culinary experience' },
        { value: 'ELOSH', label: 'Signature plov house' },
        { value: '35,000 UZS', label: 'Per portion' },
      ],
      imageAlt: 'Master oshpaz Elyor Iskandarov preparing ELOSH zigir plov in a cast-iron cauldron',
      orderPromptBtn: 'Order Plov by Elyor Iskandarov',
    },
    order: {
      eyebrow: 'Express Order',
      title: 'ELOSH Zigir Plov — Select Portion',
      subtitle:
        'Choose your preferred portion size and order steaming hot delivery to your map pin or self-pickup.',
      selectSizeLabel: 'Select portion or family size',
      orderBtn: 'Order Now',
      addOnlyBtn: 'Add to Bag',
      addedNotice: 'Added to bag',
      deliveryNote: 'Delivered steaming hot across Tashkent in 25–35 minutes',
      craftHeading: 'Why ELOSH plov melts in your mouth',
      steps: [
        {
          index: '01',
          title: 'Melt-in-Your-Mouth Separate Rice',
          body: 'Every selected grain stays intact while absorbing the rich amber color and nutty aroma of roasted Samarkand flaxseed oil.',
        },
        {
          index: '02',
          title: 'Sweet Local Halal Beef',
          body: 'Prime local halal beef is slowly braised in heavy cast iron until tender enough to melt effortlessly.',
        },
        {
          index: '03',
          title: 'Yellow Carrots, Chickpeas & Raisins',
          body: 'Honey-sweet yellow carrots, plump chickpeas, and sweet raisins simmer with mountain cumin for natural harmony.',
        },
      ],
    },
    location: {
      eyebrow: 'Location & Interactive Delivery Map',
      title: 'Iso Shashliklari & your delivery pin',
      subtitle:
        'Navigate to our kitchen on Yandex Maps or drop a pin on the interactive map for delivery to your exact location.',
      tabVenue: 'Iso Shashliklari (Kitchen)',
      tabDeliveryPin: 'Deliver to My Location',
      addressLabel: 'Address',
      landmarkLabel: 'Landmark',
      hoursLabel: 'Hours',
      hoursValue: 'Daily 10:30 – 22:30',
      phoneLabel: 'Phone',
      instagramLabel: 'Instagram',
      openYandexBtn: 'Open Route in Yandex Maps',
      orderDeliveryBtn: 'Order for Delivery',
      orderToPinnedBtn: 'Order to This Location',
      mapTitle: 'Iso Shashliklari — Yandex Maps',
      mapFallback: 'If the map does not load, open directly in Yandex Maps',
      deliveryMapTitle: 'Pin your delivery location',
      deliveryMapHint: 'Tap anywhere on the map or use GPS to place your delivery pin',
      distanceFromKitchen: 'Distance from kitchen',
      kmUnit: 'km',
    },
    cart: {
      title: 'ELOSH Bag & Checkout',
      emptyTitle: 'Your bag is empty',
      emptyDesc: 'Select a portion size of ELOSH Zigir Plov to begin your order.',
      browseOrder: 'Choose portion',
      freeDeliveryRemaining: 'Add more for free delivery:',
      freeDeliveryUnlocked: 'Complimentary delivery unlocked',
      subtotal: 'Plov subtotal',
      delivery: 'Delivery',
      free: 'Free',
      total: 'Total due',
      checkoutHeading: 'Delivery & Map Pin',
      fulfillmentDelivery: 'Delivery',
      fulfillmentPickup: 'Self-Pickup',
      pickupTitle: 'Pickup location: Iso Shashliklari',
      pickupOpenMap: 'Open pickup spot in Yandex Maps',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g., Aziz',
      phoneLabel: 'Phone number',
      phonePlaceholder: '+998 90 123 45 67',
      districtLabel: 'Tashkent district',
      detectGpsBtn: 'Detect my location (GPS)',
      detectingGps: 'Locating...',
      gpsDetected: 'Location pinned on map',
      gpsDenied: 'GPS permission declined — tap on the map or enter address.',
      mapTapHint: 'Tap the map or drag the pin to your exact building',
      yandexLinkLabel: 'Yandex Maps link (auto or manual)',
      yandexLinkPlaceholder: 'https://yandex.uz/maps/...',
      addressLabel: 'Street, building & apartment',
      addressPlaceholder: '83 Zargarlik Street, Apt 28',
      paymentLabel: 'Payment method',
      payments: {
        cash: 'Cash on delivery',
        card: 'Card terminal on delivery',
        payme: 'Click / Payme',
      },
      noteLabel: 'Note (optional)',
      notePlaceholder: 'Extra chili pepper, intercom code 45...',
      submitOrder: 'Confirm Order',
      submittingOrder: 'Submitting...',
      submitError: 'Could not place your order. Please try again.',
      validationError: 'Please enter your name, phone number, and delivery address.',
      mobileBarOpen: 'View Bag',
      removeItem: 'Remove',
      confirmedTitle: 'Your order is confirmed!',
      confirmedSubtitle: 'Elyor Iskandarov’s kitchen is plating your hot zigir plov from the fresh cauldron.',
      confirmedOrderNum: 'Order number',
      confirmedEta: 'Estimated delivery: 25–35 minutes',
      confirmedPickupReady: 'Ready for pickup in 15–20 minutes at Iso Shashliklari',
      confirmedAddress: 'Address',
      confirmedYandexOpen: 'View in Yandex Maps',
      confirmedClose: 'Close',
      confirmedNew: 'Place another order',
    },
    footer: {
      tagline: 'ELOSH — authentic Uzbek zigir wedding plov by master oshpaz Elyor Iskandarov with 21 years of experience.',
      hoursTitle: 'Kitchen Hours',
      hoursValue: 'Daily 10:30 – 22:30',
      zonesTitle: 'Address (Iso Shashliklari)',
      zonesValue: '83 Zargarlik Street, Tashkent',
      contactTitle: 'Direct Contact',
      instagramLabel: 'Instagram @elosh247',
      openMapLink: 'Open in Yandex Maps',
      adminPortalBtn: 'Incoming Orders',
      copyright: '© 2026 ELOSH · Elyor Iskandarov. All rights reserved.',
    },
    admin: {
      title: 'Incoming Orders',
      subtitle: 'ELOSH Kitchen Order Desk',
      loadingStatus: 'Checking access...',
      setupTitle: 'First-Time Setup: Set Admin Passcode',
      setupSubtitle: 'Create a passcode to protect your incoming orders desk (minimum 4 characters).',
      setupPasscodeLabel: 'New Passcode',
      setupPasscodeConfirmLabel: 'Confirm Passcode',
      setupPasscodePlaceholder: 'Enter passcode',
      setupBtn: 'Save Passcode & Enter',
      setupMismatch: 'Passcodes do not match.',
      setupTooShort: 'Passcode must be at least 4 characters.',
      loginTitle: 'Orders Desk Sign In',
      loginSubtitle: 'Enter your admin passcode to view and manage incoming orders.',
      passcodeLabel: 'Passcode',
      passcodePlaceholder: 'Enter passcode',
      loginBtn: 'Sign In',
      invalidPasscode: 'Incorrect passcode. Please try again.',
      networkError: 'Unable to reach the server.',
      logoutBtn: 'Sign Out',
      refreshBtn: 'Refresh',
      emptyTitle: 'No orders yet',
      emptyDesc: 'New customer orders placed on the storefront will appear here automatically.',
      statsTotal: 'Total',
      statsActive: 'Active',
      statsRevenue: 'Revenue',
      filters: {
        all: 'All',
        new: 'New',
        preparing: 'Preparing',
        on_way: 'On the way',
        delivered: 'Delivered',
      },
      statuses: {
        new: 'New',
        preparing: 'Preparing',
        on_way: 'On the way',
        delivered: 'Delivered',
      },
      deleteBtn: 'Delete',
      yandexOpen: 'Yandex Map',
      pickupBadge: 'Pickup',
      deliveryBadge: 'Delivery',
      noteLabel: 'Note',
      paymentLabel: 'Payment',
      closeBtn: 'Close',
    },
  },
};
