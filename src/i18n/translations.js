export const LANGS = [
  { code: 'uz', label: 'UZ', htmlLang: 'uz', ogLocale: 'uz_UZ' },
  { code: 'ru', label: 'RU', htmlLang: 'ru', ogLocale: 'ru_RU' },
  { code: 'en', label: 'EN', htmlLang: 'en', ogLocale: 'en_US' }
]

export const DEFAULT_LANG = 'uz'

export const translations = {
  uz: {
    meta: {
      title: 'NAYMETOV — Frontend dasturchi',
      description:
        'NAYMETOV — frontend dasturchi. React, Vite va zamonaviy veb texnologiyalar asosida tez, aniq va estetik interfeyslar.'
    },
    nav: {
      logoNote: 'Frontend dasturchi',
      home: 'Bosh sahifa',
      about: 'Men haqimda',
      skills: 'Ko‘nikmalar',
      projects: 'Loyihalar',
      services: 'Xizmatlar',
      contact: 'Aloqa',
      menu: 'Menyu',
      close: 'Yopish',
      langLabel: 'Tilni tanlash',
      menuNote: 'Aloqa uchun ochiq'
    },
    loader: {
      label: 'Portfolio',
      status: 'Tayyorlanmoqda'
    },
    hero: {
      availability: 'Yangi loyihalarga ochiq',
      role: 'Frontend dasturchi',
      intro:
        'Men interfeyslarni nafaqat ishlaydigan, balki sezilarli darajada tez, aniq va estetik jihatdan yaxlit qilib yarataman. Har bir harakat o‘z vazifasiga ega.',
      primary: 'Loyihalarni ko‘rish',
      secondary: 'Bog‘lanish',
      scroll: 'Pastga',
      locationLabel: 'Joylashuv',
      location: 'O‘zbekiston',
      statusLabel: 'Holat',
      statusValue: 'Ishga tayyor',
      focusLabel: 'Fokus',
      focusValue: 'Interfeys va harakat',
      stackLabel: 'Asosiy vositalar',
      badge: 'Portfolio'
    },
    ticker: {
      items: [
        'Frontend dasturchi',
        'React',
        'Vite',
        'JavaScript',
        'Interfeys muhandisligi',
        'Harakat dizayni',
        'Responsiv tuzilma',
        'Detallarga e’tibor'
      ]
    },
    about: {
      index: '01',
      label: 'Men haqimda',
      eyebrow: 'Falsafa',
      heading: 'Interfeys — bu birinchi taassurot.',
      lead:
        'Foydalanuvchi saytni baholashga bir necha soniya sarflaydi. Shu soniyalarda tuzilma, tipografiya va harakat birgalikda ishonch yaratadi.',
      body: [
        'Men O‘zbekistonda yashovchi frontend dasturchiman. Har bir loyihaga dizaynni tushunishdan boshlayman: sahifa qanday his qilishi kerak, foydalanuvchi qayerga qarashi va qaysi harakat unga yo‘l ko‘rsatishi kerak.',
        'Mening ish uslum — soddalikni himoya qilish. Ortiqcha effektlar emas, aniq ierarxiya. Har bir animatsiya vazifa bajaradi, har bir piksel esa tasodifiy joyda turmaydi.'
      ],
      principlesLabel: 'Ish tamoyillari',
      principles: [
        {
          no: '01',
          title: 'Aniqlik',
          text: 'Tuzilma birinchi o‘rinda. Agar ierarxiya aniq bo‘lsa, dizayn o‘zi gapira boshlaydi.'
        },
        {
          no: '02',
          title: 'Tezlik',
          text: 'Yengil kod, optimallashtirilgan assetlar va faqat kerakli animatsiyalar. Sahifa darhol javob beradi.'
        },
        {
          no: '03',
          title: 'Harakat',
          text: 'Animatsiya bezak emas — u foydalanuvchiga nima sodir bo‘layotganini tushuntiradi.'
        },
        {
          no: '04',
          title: 'Detal',
          text: 'Kichik bo‘shliqlar, chiziqlar va o‘tishlar umumiy taassurotni belgilaydi.'
        }
      ],
      stats: [
        { value: '06', label: 'Asosiy texnologiya' },
        { value: '03', label: 'Interfeys tili' },
        { value: '03', label: 'Tanlangan loyiha' },
        { value: '∞', label: 'Detallarga e’tibor' }
      ]
    },
    skills: {
      index: '02',
      label: 'Ko‘nikmalar',
      eyebrow: 'Vositalar',
      heading: 'Stack va yondashuv.',
      lead: 'Har bir vosita men uchun faqat nom emas — u qanday muammoni yechishini bilaman.',
      hint: 'Batafsil ko‘rish uchun tanlang',
      items: [
        {
          id: 'html',
          name: 'HTML5',
          category: 'Semantik tuzilma',
          text: 'Semantik teglar, to‘g‘ri sarlavhalar ierarxiyasi va qulay tuzilma. Sahifa ham qidiruv tizimlari, ham ekran o‘quvchilari uchun tushunarli bo‘lishi kerak.'
        },
        {
          id: 'css',
          name: 'CSS3',
          category: 'Layout va animatsiya',
          text: 'Grid, flex, custom properties va container queries. Animatsiyalar asosan transform va opacity ustida quriladi — bu silliq va yengil ishlaydi.'
        },
        {
          id: 'js',
          name: 'JavaScript',
          category: 'Mantiq va interaktivlik',
          text: 'Zamonaviy ES6+, event loop va DOM bilan ishlash. Form validatsiyasi, reaktiv logika va API integratsiyasi.'
        },
        {
          id: 'react',
          name: 'React',
          category: 'Komponent arxitekturasi',
          text: 'Funksional komponentlar, hooklar va state boshqaruvi. Qayta ishlatiladigan tuzilma va keraksiz re-renderlarsiz ishlash.'
        },
        {
          id: 'git',
          name: 'Git',
          category: 'Versiya nazorati',
          text: 'Aniq commit tarixi, branchlar bilan ishlash va kod sharhi. Har bir o‘zgarish kuzatiladigan va qaytariladigan bo‘lishi kerak.'
        },
        {
          id: 'vite',
          name: 'Vite',
          category: 'Tez qurish',
          text: 'Bir zumda HMR, optimallashtirilgan production bundle va zamonaviy modul tizimi bilan tez rivojlanish.'
        }
      ]
    },
    projects: {
      index: '03',
      label: 'Loyihalar',
      eyebrow: 'Tanlangan ishlar',
      heading: 'Ishlar.',
      lead: 'Shaxsiy va konsept loyihalar — har biri alohida muammo va alohida vizual yondashuv.',
      statusLabel: 'Holat',
      concept: 'Konsept',
      tagsLabel: 'Texnologiyalar',
      highlightsLabel: 'Asosiy jihatlar',
      interactiveHint: 'Sichqoncha bilan tekshiring',
      items: [
        {
          id: 'zetler',
          name: 'ZETLER',
          type: 'Shaxsiy brend uchun landing sahifa',
          status: 'Konsept',
          description:
            'Qat’iy tipografiyaga asoslangan landing. Katta shrift, minimal palitra va sahifa bo‘ylab harakatlanadigan vizual ritm — mahsulot emas, taassurot sotadi.',
          tags: ['HTML5', 'CSS3', 'JavaScript'],
          highlights: ['Katta hajmdagi editorial tipografiya', 'Scroll asosidagi bo‘lim o‘tishlari', 'To‘liq responsiv tuzilma']
        },
        {
          id: 'esports',
          name: 'eSPORTS',
          type: 'Gaming turnir platformasi uchun interfeys',
          status: 'Konsept',
          description:
            'O‘yinchilar uchun turnir, jamoa va match jadvali sahifasi. Ma’lumot zich, ammo ierarxiya aniq — interfeys o‘yin tezligida javob beradi.',
          tags: ['React', 'Vite', 'CSS Grid'],
          highlights: ['Dinamik match va reyting bloklari', 'Komponentga asoslangan tuzilma', 'Tez o‘tishli hover holatlar']
        },
        {
          id: 'telegram',
          name: 'TELEGRAM MINI APP',
          type: 'Telegram ichida ishlaydigan mini ilova',
          status: 'Konsept',
          description:
            'Kichik ekranga mo‘ljallangan mini ilova interfeysi. Aniq ierarxiya, teginishga qulay boshqaruv, yengil animatsiyalar va Telegram WebApp muhiti bilan uyg‘un dizayn.',
          tags: ['React', 'Vite', 'Telegram WebApp API'],
          highlights: ['Telegram mavzusi bilan uyg‘un ranglar', 'Barmoq uchun kattalashtirilgan hududlar', 'Yengil, tez animatsiya']
        }
      ]
    },
    services: {
      index: '04',
      label: 'Xizmatlar',
      eyebrow: 'Nima qila olaman',
      heading: 'Xizmatlar.',
      lead: 'G‘oyani aniq, tez va professional interfeysga aylantiraman.',
      items: [
        {
          no: '01',
          title: 'Landing sahifa ishlab chiqish',
          text: 'Bir sahifali taqdimot sayti: kuchli birinchi ekran, aniq tuzilma va konversiyaga ishlaydigan vizual ritm.',
          points: ['Individual dizayn', 'Animatsiyalangan bo‘limlar', 'SEO asoslari']
        },
        {
          no: '02',
          title: 'Shaxsiy portfolio saytlari',
          text: 'Shaxsiy brendingizni ko‘rsatadigan portfolio: ishlar vitrinasi, professional hikoya va tezkor aloqa.',
          points: ['Ishlar uchun vitrina', 'Ko‘p tilli tuzilma', 'Aloqa formasi']
        },
        {
          no: '03',
          title: 'Responsiv sayt ishlab chiqish',
          text: 'Sayt telefonda, planshetda va kompyuterda bir xil darajada aniq ko‘rinadi. Gorizontal scroll yo‘q.',
          points: ['Mobil birinchi navbatda', 'Moslashuvchan tipografiya', 'Sensorli boshqaruv']
        },
        {
          no: '04',
          title: 'React ilovalari',
          text: 'Murakkab interfeyslar uchun komponentga asoslangan arxitektura: tez, kengaytiriladigan va oson saqlanadigan.',
          points: ['Komponent arxiteksiyasi', 'State boshqaruv', 'API integratsiya']
        }
      ]
    },
    contact: {
      index: '05',
      label: 'Aloqa',
      eyebrow: 'Keling, gaplashamiz',
      heading: 'Loyihangiz haqida gaplashamiz.',
      lead: 'Telefon yoki Telegram orqali bevosita yozing, yoki formani to‘ldiring — xabar Telegram uchun tayyorlanadi.',
      directLabel: 'Bevosita aloqa',
      phoneLabel: 'Telefon',
      telegramLabel: 'Telegram',
      locationLabel: 'Joylashuv',
      locationValue: 'O‘zbekiston',
      responseNote: 'Odatda ish kunlari tez javob beraman.',
      form: {
        legend: 'Xabar tayyorlash',
        name: 'Ismingiz',
        namePlaceholder: 'Masalan, Aziz',
        contact: 'Telegram yoki telefon',
        contactPlaceholder: '@username yoki +998 ...',
        projectType: 'Loyiha turi',
        projectTypes: ['Landing sahifa', 'Portfolio sayti', 'Responsiv sayt', 'React ilovasi', 'Boshqa'],
        message: 'Xabar',
        messagePlaceholder: 'Loyihangiz haqida qisqacha yozing: maqsad, hajm, muddat.',
        submit: 'Xabarni tayyorlash',
        errors: {
          name: 'Ismingizni kiriting.',
          contact: 'Telegram yoki telefon raqamingizni kiriting.',
          contactInvalid: 'Kontakt formati noto‘g‘ri. Masalan: @username yoki +998XXXXXXXXX',
          message: 'Xabar matnini yozing.',
          messageShort: 'Xabar juda qisqa — kamida 10 belgi.'
        },
        privacy: 'Ma’lumot faqat shu xabarni tayyorlash uchun ishlatiladi.'
      },
      result: {
        heading: 'Xabar tayyor',
        note: 'Xabar avtomatik yuborilmaydi. Uni Telegramda ochib, o‘zingiz tasdiqlab yuborasiz.',
        openTelegram: 'Telegramda ochish',
        copy: 'Xabarni nusxalash',
        copied: 'Nusxalandi',
        edit: 'Qaytadan yozish',
        copyError: 'Nusxalash imkoni bo‘lmadi — matnni qo‘lda belgilab nusxalang.'
      },
      template: {
        greeting: 'Salom, Murodbek!',
        name: 'Ism',
        contact: 'Aloqa',
        type: 'Loyiha turi',
        message: 'Xabar'
      }
    },
    footer: {
      sections: 'Bo‘limlar',
      contact: 'Aloqa',
      rights: 'Barcha huquqlar himoyalangan.',
      built: 'React va Vite asosida qurilgan',
      toTop: 'Yuqoriga'
    },
    a11y: {
      skip: 'Asosiy mazmunga o‘tish',
      menuOpen: 'Menyuni ochish',
      menuClose: 'Menyuni yopish',
      linkedIn: 'Telegramda yozish',
      call: 'Telefon orqali qo‘ng‘iroq'
    }
  },

  ru: {
    meta: {
      title: 'NAYMETOV — Frontend-разработчик',
      description:
        'NAYMETOV — frontend-разработчик. Быстрые, точные и эстетичные интерфейсы на React, Vite и современных веб-технологиях.'
    },
    nav: {
      logoNote: 'Frontend-разработчик',
      home: 'Главная',
      about: 'Обо мне',
      skills: 'Навыки',
      projects: 'Проекты',
      services: 'Услуги',
      contact: 'Контакты',
      menu: 'Меню',
      close: 'Закрыть',
      langLabel: 'Выбор языка',
      menuNote: 'Открыт к новым задачам'
    },
    loader: {
      label: 'Портфолио',
      status: 'Подготовка'
    },
    hero: {
      availability: 'Открыт к новым проектам',
      role: 'Frontend-разработчик',
      intro:
        'Я создаю интерфейсы, которые не просто работают, а ощущаются быстрыми, точными и визуально цельными. Каждое движение здесь выполняет свою задачу.',
      primary: 'Смотреть проекты',
      secondary: 'Связаться',
      scroll: 'Вниз',
      locationLabel: 'Локация',
      location: 'Узбекистан',
      statusLabel: 'Статус',
      statusValue: 'Готов к работе',
      focusLabel: 'Фокус',
      focusValue: 'Интерфейс и движение',
      stackLabel: 'Основные инструменты',
      badge: 'Портфолио'
    },
    ticker: {
      items: [
        'Frontend-разработчик',
        'React',
        'Vite',
        'JavaScript',
        'Инженерия интерфейсов',
        'Моушн-дизайн',
        'Адаптивная вёрстка',
        'Внимание к деталям'
      ]
    },
    about: {
      index: '01',
      label: 'Обо мне',
      eyebrow: 'Философия',
      heading: 'Интерфейс — это первое впечатление.',
      lead:
        'Пользователь тратит на оценку сайта несколько секунд. За эти секунды структура, типографика и движение вместе формируют доверие.',
      body: [
        'Я frontend-разработчик из Узбекистана. Каждый проект начинаю с понимания дизайна: что должна чувствовать страница, куда смотрит пользователь и какое движение ведёт его дальше.',
        'Мой подход — защищать простоту. Не лишние эффекты, а ясная иерархия. Каждая анимация выполняет задачу, и ни один пиксель не стоит на случайном месте.'
      ],
      principlesLabel: 'Принципы работы',
      principles: [
        {
          no: '01',
          title: 'Ясность',
          text: 'Структура — прежде всего. Когда иерархия ясна, дизайн начинает говорить сам.'
        },
        {
          no: '02',
          title: 'Скорость',
          text: 'Лёгкий код, оптимизированные ассеты и только нужные анимации. Страница отвечает мгновенно.'
        },
        {
          no: '03',
          title: 'Движение',
          text: 'Анимация — не украшение, она объясняет пользователю, что происходит.'
        },
        {
          no: '04',
          title: 'Детали',
          text: 'Мелкие отступы, линии и переходы определяют общее впечатление.'
        }
      ],
      stats: [
        { value: '06', label: 'Ключевых технологий' },
        { value: '03', label: 'Языка интерфейса' },
        { value: '03', label: 'Избранных проекта' },
        { value: '∞', label: 'Внимания к деталям' }
      ]
    },
    skills: {
      index: '02',
      label: 'Навыки',
      eyebrow: 'Инструменты',
      heading: 'Стек и подход.',
      lead: 'Для меня каждый инструмент — не просто название: я знаю, какую задачу он решает.',
      hint: 'Нажмите, чтобы раскрыть',
      items: [
        {
          id: 'html',
          name: 'HTML5',
          category: 'Семантическая структура',
          text: 'Семантические теги, правильная иерархия заголовков и понятная структура. Страница должна быть доступна и поисковым системам, и скринридерам.'
        },
        {
          id: 'css',
          name: 'CSS3',
          category: 'Вёрстка и анимация',
          text: 'Grid, flex, кастомные свойства и container queries. Анимации строятся в основном на transform и opacity — так они работают плавно и легко.'
        },
        {
          id: 'js',
          name: 'JavaScript',
          category: 'Логика и интерактивность',
          text: 'Современный ES6+, понимание event loop и работы с DOM. Валидация форм, реактивная логика и интеграция с API.'
        },
        {
          id: 'react',
          name: 'React',
          category: 'Архитектура компонентов',
          text: 'Функциональные компоненты, хуки и управление состоянием. Переиспользуемая структура и работа без лишних ререндеров.'
        },
        {
          id: 'git',
          name: 'Git',
          category: 'Контроль версий',
          text: 'Понятная история коммитов, работа с ветками и код-ревью. Каждое изменение должно быть отслеживаемым и обратимым.'
        },
        {
          id: 'vite',
          name: 'Vite',
          category: 'Быстрая сборка',
          text: 'Мгновенный HMR, оптимизированный production-бандл и современная модульная система для быстрой разработки.'
        }
      ]
    },
    projects: {
      index: '03',
      label: 'Проекты',
      eyebrow: 'Избранные работы',
      heading: 'Работы.',
      lead: 'Личные и концептуальные проекты — у каждого своя задача и свой визуальный подход.',
      statusLabel: 'Статус',
      concept: 'Концепт',
      tagsLabel: 'Технологии',
      highlightsLabel: 'Ключевые особенности',
      interactiveHint: 'Проверьте курсором',
      items: [
        {
          id: 'zetler',
          name: 'ZETLER',
          type: 'Лендинг для личного бренда',
          status: 'Концепт',
          description:
            'Лендинг, построенный на строгой типографике. Крупный шрифт, минимальная палитра и визуальный ритм, который движется вместе со скроллом — здесь продаёт впечатление, а не набор блоков.',
          tags: ['HTML5', 'CSS3', 'JavaScript'],
          highlights: ['Крупная editorial-типографика', 'Переходы секций по скроллу', 'Полностью адаптивная структура']
        },
        {
          id: 'esports',
          name: 'eSPORTS',
          type: 'Интерфейс турнирной платформы',
          status: 'Концепт',
          description:
            'Страница турниров, команд и расписания матчей для игроков. Данных много, но иерархия остаётся ясной — интерфейс отвечает со скоростью игры.',
          tags: ['React', 'Vite', 'CSS Grid'],
          highlights: ['Динамические блоки матчей и рейтинга', 'Компонентная архитектура', 'Быстрые hover-состояния']
        },
        {
          id: 'telegram',
          name: 'TELEGRAM MINI APP',
          type: 'Мини-приложение внутри Telegram',
          status: 'Концепт',
          description:
            'Интерфейс мини-приложения для небольшого экрана. Ясная иерархия, удобное управление пальцем, лёгкие анимации и дизайн, совместимый со средой Telegram WebApp.',
          tags: ['React', 'Vite', 'Telegram WebApp API'],
          highlights: ['Цвета в тон темы Telegram', 'Увеличенные зоны касания', 'Лёгкая и быстрая анимация']
        }
      ]
    },
    services: {
      index: '04',
      label: 'Услуги',
      eyebrow: 'Что я делаю',
      heading: 'Услуги.',
      lead: 'Превращаю идею в точный, быстрый и профессиональный интерфейс.',
      items: [
        {
          no: '01',
          title: 'Разработка лендингов',
          text: 'Одностраничный презентационный сайт: сильный первый экран, ясная структура и визуальный ритм, работающий на конверсию.',
          points: ['Индивидуальный дизайн', 'Анимированные секции', 'Основы SEO']
        },
        {
          no: '02',
          title: 'Личные портфолио-сайты',
          text: 'Портфолио, которое показывает личный бренд: витрина работ, профессиональная история и быстрый контакт.',
          points: ['Витрина работ', 'Многоязычная структура', 'Форма связи']
        },
        {
          no: '03',
          title: 'Адаптивная разработка сайтов',
          text: 'Сайт одинаково точно выглядит на телефоне, планшете и компьютере. Без горизонтального скролла.',
          points: ['Mobile first', 'Гибкая типографика', 'Сенсорное управление']
        },
        {
          no: '04',
          title: 'React-приложения',
          text: 'Компонентная архитектура для сложных интерфейсов: быстро, расширяемо и удобно в поддержке.',
          points: ['Компонентная архитектура', 'Управление состоянием', 'Интеграция с API']
        }
      ]
    },
    contact: {
      index: '05',
      label: 'Контакты',
      eyebrow: 'Давайте поговорим',
      heading: 'Обсудим ваш проект.',
      lead: 'Напишите напрямую в Telegram или по телефону, либо заполните форму — сообщение будет подготовлено для Telegram.',
      directLabel: 'Прямая связь',
      phoneLabel: 'Телефон',
      telegramLabel: 'Telegram',
      locationLabel: 'Локация',
      locationValue: 'Узбекистан',
      responseNote: 'Обычно отвечаю быстро в рабочие дни.',
      form: {
        legend: 'Подготовка сообщения',
        name: 'Ваше имя',
        namePlaceholder: 'Например, Азиз',
        contact: 'Telegram или телефон',
        contactPlaceholder: '@username или +998 ...',
        projectType: 'Тип проекта',
        projectTypes: ['Лендинг', 'Сайт-портфолио', 'Адаптивный сайт', 'React-приложение', 'Другое'],
        message: 'Сообщение',
        messagePlaceholder: 'Коротко опишите проект: цель, объём, сроки.',
        submit: 'Подготовить сообщение',
        errors: {
          name: 'Введите ваше имя.',
          contact: 'Укажите Telegram или телефон.',
          contactInvalid: 'Неверный формат контакта. Например: @username или +998XXXXXXXXX',
          message: 'Напишите текст сообщения.',
          messageShort: 'Сообщение слишком короткое — минимум 10 символов.'
        },
        privacy: 'Данные используются только для подготовки этого сообщения.'
      },
      result: {
        heading: 'Сообщение готово',
        note: 'Сообщение не отправляется автоматически. Откройте его в Telegram и отправьте самостоятельно.',
        openTelegram: 'Открыть в Telegram',
        copy: 'Скопировать текст',
        copied: 'Скопировано',
        edit: 'Изменить',
        copyError: 'Не удалось скопировать — выделите текст вручную.'
      },
      template: {
        greeting: 'Здравствуйте, Муродбек!',
        name: 'Имя',
        contact: 'Контакт',
        type: 'Тип проекта',
        message: 'Сообщение'
      }
    },
    footer: {
      sections: 'Разделы',
      contact: 'Контакты',
      rights: 'Все права защищены.',
      built: 'Собрано на React и Vite',
      toTop: 'Наверх'
    },
    a11y: {
      skip: 'Перейти к основному содержанию',
      menuOpen: 'Открыть меню',
      menuClose: 'Закрыть меню',
      linkedIn: 'Написать в Telegram',
      call: 'Позвонить'
    }
  },

  en: {
    meta: {
      title: 'NAYMETOV — Frontend Developer',
      description:
        'NAYMETOV — frontend developer. Fast, precise and aesthetic interfaces built with React, Vite and modern web technology.'
    },
    nav: {
      logoNote: 'Frontend Developer',
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      services: 'Services',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Close',
      langLabel: 'Select language',
      menuNote: 'Open for new work'
    },
    loader: {
      label: 'Portfolio',
      status: 'Preparing'
    },
    hero: {
      availability: 'Available for new projects',
      role: 'Frontend Developer',
      intro:
        'I build interfaces that do not just work — they feel fast, precise and visually whole. Every movement here has a purpose.',
      primary: 'View projects',
      secondary: 'Get in touch',
      scroll: 'Scroll',
      locationLabel: 'Location',
      location: 'Uzbekistan',
      statusLabel: 'Status',
      statusValue: 'Ready to work',
      focusLabel: 'Focus',
      focusValue: 'Interface & motion',
      stackLabel: 'Core tools',
      badge: 'Portfolio'
    },
    ticker: {
      items: [
        'Frontend Developer',
        'React',
        'Vite',
        'JavaScript',
        'Interface engineering',
        'Motion design',
        'Responsive layout',
        'Attention to detail'
      ]
    },
    about: {
      index: '01',
      label: 'About',
      eyebrow: 'Philosophy',
      heading: 'An interface is the first impression.',
      lead:
        'A user spends a few seconds judging a website. In those seconds, structure, typography and motion work together to build trust.',
      body: [
        'I am a frontend developer based in Uzbekistan. Every project starts with understanding the design: how the page should feel, where the user is looking, and which movement guides them next.',
        'My approach is to protect simplicity. Not extra effects, but clear hierarchy. Every animation does a job, and no pixel sits in a random place.'
      ],
      principlesLabel: 'Working principles',
      principles: [
        {
          no: '01',
          title: 'Clarity',
          text: 'Structure comes first. When hierarchy is clear, the design starts speaking for itself.'
        },
        {
          no: '02',
          title: 'Speed',
          text: 'Lean code, optimised assets and only the animation that is needed. The page responds instantly.'
        },
        {
          no: '03',
          title: 'Motion',
          text: 'Animation is not decoration — it explains to the user what is happening.'
        },
        {
          no: '04',
          title: 'Detail',
          text: 'Small gaps, lines and transitions define the overall impression.'
        }
      ],
      stats: [
        { value: '06', label: 'Core technologies' },
        { value: '03', label: 'Interface languages' },
        { value: '03', label: 'Selected projects' },
        { value: '∞', label: 'Attention to detail' }
      ]
    },
    skills: {
      index: '02',
      label: 'Skills',
      eyebrow: 'Toolkit',
      heading: 'Stack and approach.',
      lead: 'Every tool is more than a name to me — I know which problem it solves.',
      hint: 'Select to open details',
      items: [
        {
          id: 'html',
          name: 'HTML5',
          category: 'Semantic structure',
          text: 'Semantic tags, correct heading hierarchy and a clean structure. A page should make sense to search engines and screen readers alike.'
        },
        {
          id: 'css',
          name: 'CSS3',
          category: 'Layout & animation',
          text: 'Grid, flex, custom properties and container queries. Animations are built mostly on transform and opacity so they stay smooth and light.'
        },
        {
          id: 'js',
          name: 'JavaScript',
          category: 'Logic & interaction',
          text: 'Modern ES6+, the event loop and the DOM. Form validation, reactive logic and API integration.'
        },
        {
          id: 'react',
          name: 'React',
          category: 'Component architecture',
          text: 'Function components, hooks and state management. Reusable structure that runs without unnecessary re-renders.'
        },
        {
          id: 'git',
          name: 'Git',
          category: 'Version control',
          text: 'A clear commit history, comfortable branching and code review. Every change should be traceable and reversible.'
        },
        {
          id: 'vite',
          name: 'Vite',
          category: 'Fast builds',
          text: 'Instant HMR, an optimised production bundle and a modern module system for fast development.'
        }
      ]
    },
    projects: {
      index: '03',
      label: 'Projects',
      eyebrow: 'Selected work',
      heading: 'Work.',
      lead: 'Personal and concept projects — each with its own problem and its own visual approach.',
      statusLabel: 'Status',
      concept: 'Concept',
      tagsLabel: 'Technologies',
      highlightsLabel: 'Key aspects',
      interactiveHint: 'Explore with the cursor',
      items: [
        {
          id: 'zetler',
          name: 'ZETLER',
          type: 'Landing page for a personal brand',
          status: 'Concept',
          description:
            'A landing built on strict typography. Oversized type, a minimal palette and a visual rhythm that moves with the scroll — it sells an impression, not a stack of blocks.',
          tags: ['HTML5', 'CSS3', 'JavaScript'],
          highlights: ['Large editorial typography', 'Scroll-driven section transitions', 'Fully responsive structure']
        },
        {
          id: 'esports',
          name: 'eSPORTS',
          type: 'Interface for a tournament platform',
          status: 'Concept',
          description:
            'A tournament, team and match-schedule page for players. The data is dense but the hierarchy stays clear — the interface answers at game speed.',
          tags: ['React', 'Vite', 'CSS Grid'],
          highlights: ['Dynamic match and ranking blocks', 'Component-based architecture', 'Fast hover states']
        },
        {
          id: 'telegram',
          name: 'TELEGRAM MINI APP',
          type: 'Mini app running inside Telegram',
          status: 'Concept',
          description:
            'A mini app interface designed for a small screen. Clear hierarchy, thumb-friendly controls, light animation and a design that fits the Telegram WebApp environment.',
          tags: ['React', 'Vite', 'Telegram WebApp API'],
          highlights: ['Colours matched to the Telegram theme', 'Enlarged touch targets', 'Light, quick animation']
        }
      ]
    },
    services: {
      index: '04',
      label: 'Services',
      eyebrow: 'What I do',
      heading: 'Services.',
      lead: 'I turn an idea into a precise, fast and professional interface.',
      items: [
        {
          no: '01',
          title: 'Landing page development',
          text: 'A single-page presentation site: a strong first screen, clear structure and a visual rhythm built to convert.',
          points: ['Custom design', 'Animated sections', 'SEO basics']
        },
        {
          no: '02',
          title: 'Personal portfolio websites',
          text: 'A portfolio that presents your personal brand: a showcase of work, a professional story and instant contact.',
          points: ['Work showcase', 'Multi-language structure', 'Contact form']
        },
        {
          no: '03',
          title: 'Responsive website development',
          text: 'A site that looks equally precise on phones, tablets and desktops. No horizontal scroll.',
          points: ['Mobile first', 'Fluid typography', 'Touch-friendly controls']
        },
        {
          no: '04',
          title: 'React applications',
          text: 'Component architecture for complex interfaces: fast, scalable and easy to maintain.',
          points: ['Component architecture', 'State management', 'API integration']
        }
      ]
    },
    contact: {
      index: '05',
      label: 'Contact',
      eyebrow: 'Let us talk',
      heading: 'Let us talk about your project.',
      lead: 'Reach out directly on Telegram or by phone, or fill in the form — your message will be prepared for Telegram.',
      directLabel: 'Direct contact',
      phoneLabel: 'Phone',
      telegramLabel: 'Telegram',
      locationLabel: 'Location',
      locationValue: 'Uzbekistan',
      responseNote: 'I usually reply quickly on working days.',
      form: {
        legend: 'Message preparation',
        name: 'Your name',
        namePlaceholder: 'For example, Aziz',
        contact: 'Telegram or phone',
        contactPlaceholder: '@username or +998 ...',
        projectType: 'Project type',
        projectTypes: ['Landing page', 'Portfolio website', 'Responsive website', 'React application', 'Other'],
        message: 'Message',
        messagePlaceholder: 'Describe your project briefly: goal, scope, timeline.',
        submit: 'Prepare message',
        errors: {
          name: 'Please enter your name.',
          contact: 'Please enter a Telegram username or phone number.',
          contactInvalid: 'Invalid contact format. For example: @username or +998XXXXXXXXX',
          message: 'Please write your message.',
          messageShort: 'The message is too short — at least 10 characters.'
        },
        privacy: 'Your details are used only to prepare this message.'
      },
      result: {
        heading: 'Message ready',
        note: 'The message is not sent automatically. Open it in Telegram and send it yourself.',
        openTelegram: 'Open in Telegram',
        copy: 'Copy message',
        copied: 'Copied',
        edit: 'Edit again',
        copyError: 'Could not copy — please select the text manually.'
      },
      template: {
        greeting: 'Hello Murodbek!',
        name: 'Name',
        contact: 'Contact',
        type: 'Project type',
        message: 'Message'
      }
    },
    footer: {
      sections: 'Sections',
      contact: 'Contact',
      rights: 'All rights reserved.',
      built: 'Built with React and Vite',
      toTop: 'Back to top'
    },
    a11y: {
      skip: 'Skip to main content',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      linkedIn: 'Write on Telegram',
      call: 'Call by phone'
    }
  }
}
