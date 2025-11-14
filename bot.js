const TelegramBot = require('node-telegram-bot-api');
const TOKEN = '8322738293:AAHq4OS6tnuBR-6N_TmIICOsUwFoea52h7w';
const bot = new TelegramBot(TOKEN, { polling: true });

const users = {};

const adminChatId = '6084672891'; 

const translations = {
    uz: {
        welcome: "👋 Assalomu alaykum! O'quv markazimizga xush kelibsiz!\n\nIltimos, tilni tanlang:",
        languageSelected: "🇺🇿 Til tanlandi: O'zbekcha",
        mainMenu: "📚 Asosiy menyu:\n\nQuyidagi bo'limlardan birini tanlang:",
        register: "📝 Ro'yxatdan o'tish",
        info: "ℹ️ Ma'lumot",
        enterName: "✍️ Ismingizni kiriting:",
        enterSurname: "✍️ Familiyangizni kiriting:",
        enterPhone: "📱 Telefon raqamingizni kiriting:\n(Masalan: 901234567)",
        selectDirection: "🎯 Yo'nalishni tanlang:",
        languages: "🌐 Tillar",
        courses: "💻 Kurslar",
        subjects: "📖 Fanlar",
        back: "🔙 Orqaga",
        registrationComplete: "✅ Ro'yxatdan muvaffaqiyatli o'tdingiz!\n\n👤 Ism: {name}\n👥 Familiya: {surname}\n📱 Telefon: {phone}\n🎯 Yo'nalish: {direction}",
        invalidPhone: "❌ Telefon raqam noto'g'ri! Iltimos, qaytadan kiriting.\n(Masalan: 901234567)",
        infoText: "📋 O'quv markazi haqida:\n\n🎓 Biz professional o'qituvchilar bilan ishlash imkoniyatini taqdim etamiz.\n\n📞 Aloqa: +998 50 100 33 34"
    },
    ru: {
        welcome: "👋 Здравствуйте! Добро пожаловать в наш учебный центр!\n\nПожалуйста, выберите язык:",
        languageSelected: "🇷🇺 Выбран язык: Русский",
        mainMenu: "📚 Главное меню:\n\nВыберите один из разделов:",
        register: "📝 Регистрация",
        info: "ℹ️ Информация",
        enterName: "✍️ Введите ваше имя:",
        enterSurname: "✍️ Введите вашу фамилию:",
        enterPhone: "📱 Введите ваш номер телефона:\n(Например: 901234567)",
        selectDirection: "🎯 Выберите направление:",
        languages: "🌐 Языки",
        courses: "💻 Курсы",
        subjects: "📖 Предметы",
        back: "🔙 Назад",
        registrationComplete: "✅ Вы успешно зарегистрированы!\n\n👤 Имя: {name}\n👥 Фамилия: {surname}\n📱 Телефон: {phone}\n🎯 Направление: {direction}",
        invalidPhone: "❌ Неверный номер телефона! Пожалуйста, введите снова.\n(Например: 901234567)",
        infoText: "📋 О нашем учебном центре:\n\n🎓 Мы предлагаем обучение с профессиональными преподавателями.\n\n📞 Контакты: +998 50 100 33 34"
    },
    en: {
        welcome: "👋 Hello! Welcome to our educational center!\n\nPlease select a language:",
        languageSelected: "🇬🇧 Language selected: English",
        mainMenu: "📚 Main menu:\n\nPlease select one of the sections:",
        register: "📝 Registration",
        info: "ℹ️ Information",
        enterName: "✍️ Enter your name:",
        enterSurname: "✍️ Enter your surname:",
        enterPhone: "📱 Enter your phone number:\n(Example: 901234567)",
        selectDirection: "🎯 Select direction:",
        languages: "🌐 Languages",
        courses: "💻 Courses",
        subjects: "📖 Subjects",
        back: "🔙 Back",
        registrationComplete: "✅ Registration successful!\n\n👤 Name: {name}\n👥 Surname: {surname}\n📱 Phone: {phone}\n🎯 Direction: {direction}",
        invalidPhone: "❌ Invalid phone number! Please enter again.\n(Example: 901234567)",
        infoText: "📋 About our educational center:\n\n🎓 We offer training with professional teachers.\n\n📞 Contact: +998 50 100 33 34"
    }
};

// Yo'nalishlar
const directions = {
    uz: {
        languages: { title: "🌐 Tillar", items: ["Ingliz tili","Rus tili","Koreys tili","Xitoy tili","Turk tili","Nemis tili","ona tili va adabiyot","Arab tili"] },
        courses: { title: "💻 Kurslar", items: ["Kompyuter savodxonligi","IT-kurslar","3-D MAX"] },
        subjects: { title: "📖 Fanlar", items: ["Matematika","Fizika","Kimyo","Biologiya","Tarix","Huquq"] }
    },
    ru: {
        languages: { title: "🌐 Языки", items: ["Английский","Русский","Корейский","китайский язык","тюркский язык","немецкий язык","родной язык и литература","арабский язык"] },
        courses: { title: "💻 Курсы", items: ["Компьютерная грамотность","IT-курсы","3Д Макс"] },
        subjects: { title: "📖 Предметы", items: ["Математика","Физика","Химия","Биология","История","Верно"] }
    },
    en: {
        languages: { title: "🌐 Languages", items: ["English","Russian","Korean","China","Turk","German","Arabic","Mother Tongue and Literature"] },
        courses: { title: "💻 Courses", items: ["Computer Literacy","IT Courses","3D MAX"] },
        subjects: { title: "📖 Subjects", items: ["Math","Physics","Chemistry","History","Right","biology"] }
    }
};

// Klaviatura yaratish
function createKeyboard(buttons, columns = 2){
    const keyboard = [];
    for(let i=0; i<buttons.length; i+=columns){
        keyboard.push(buttons.slice(i, i+columns));
    }
    return { keyboard, resize_keyboard: true };
}

// /start
bot.onText(/\/start/, (msg)=>{
    const chatId = msg.chat.id;
    users[chatId] = { step: 'language' };

    const keyboard = createKeyboard(['🇺🇿 O\'zbekcha','🇷🇺 Русский','🇬🇧 English'],1);
    bot.sendMessage(chatId, translations.uz.welcome, { reply_markup: keyboard });
});

// Telefon raqam tekshirish
function isValidPhone(phone){
    return /^\d{9}$/.test(phone);
}

// Xabarlarni qayta ishlash
bot.on('message', async (msg)=>{
    const chatId = msg.chat.id;
    const text = msg.text;

    if(text==='/start') return;

    if(!users[chatId]) users[chatId]={step:'language'};
    const user = users[chatId];
    const lang = user.language||'uz';
    const t = translations[lang];

    // Til tanlash
    if(user.step==='language'){
        if(text.includes('O\'zbekcha')) user.language='uz';
        else if(text.includes('Русский')) user.language='ru';
        else if(text.includes('English')) user.language='en';
        else return;

        const newT = translations[user.language];
        user.step='main_menu';
        const keyboard = createKeyboard([newT.register,newT.info],1);
        bot.sendMessage(chatId,newT.languageSelected+'\n\n'+newT.mainMenu,{reply_markup:keyboard});
    }

    // Asosiy menyu
    else if(user.step==='main_menu'){
        if(text===t.register){
            user.step='enter_name';
            bot.sendMessage(chatId,t.enterName,{reply_markup:{remove_keyboard:true}});
        }
        else if(text===t.info){
            const keyboard = createKeyboard([t.back],1);
            bot.sendMessage(chatId,t.infoText,{reply_markup:keyboard});
        }
    }

    // Ism
    else if(user.step==='enter_name'){
        user.name=text;
        user.step='enter_surname';
        bot.sendMessage(chatId,t.enterSurname);
    }

    // Familiya
    else if(user.step==='enter_surname'){
        user.surname=text;
        user.step='enter_phone';
        bot.sendMessage(chatId,t.enterPhone);
    }

    // Telefon
    else if(user.step==='enter_phone'){
        if(!isValidPhone(text)){
            bot.sendMessage(chatId,t.invalidPhone);
            return;
        }
        user.phone=text;
        user.step='select_category';
        const keyboard = createKeyboard([t.languages,t.courses,t.subjects,t.back],2);
        bot.sendMessage(chatId,t.selectDirection,{reply_markup:keyboard});
    }

    // Kategoriya
    else if(user.step==='select_category'){
        if(text===t.back){
            user.step='main_menu';
            const keyboard = createKeyboard([t.register,t.info],1);
            bot.sendMessage(chatId,t.mainMenu,{reply_markup:keyboard});
            return;
        }

        let category;
        if(text===t.languages) category='languages';
        else if(text===t.courses) category='courses';
        else if(text===t.subjects) category='subjects';
        else return;

        user.category=category;
        user.step='select_direction';
        const items=directions[lang][category].items;
        const buttons=[...items,t.back];
        const keyboard=createKeyboard(buttons,2);
        bot.sendMessage(chatId,directions[lang][category].title,{reply_markup:keyboard});
    }

    // Yo'nalish
    else if(user.step==='select_direction'){
        if(text===t.back){
            user.step='select_category';
            const keyboard=createKeyboard([t.languages,t.courses,t.subjects,t.back],2);
            bot.sendMessage(chatId,t.selectDirection,{reply_markup:keyboard});
            return;
        }

        user.direction=text;

        const message=t.registrationComplete
            .replace('{name}',user.name)
            .replace('{surname}',user.surname)
            .replace('{phone}',user.phone)
            .replace('{direction}',user.direction);

        // Adminga xabar
        const adminMessage=`🆕 Yangi ro'yxatdan o'tish!\n\n👤 Ism: ${user.name}\n👥 Familiya: ${user.surname}\n📱 Telefon: ${user.phone}\n🎯 Yo'nalish: ${user.direction}\n🌐 Til: ${lang}`;
        try{
            await bot.sendMessage(adminChatId,adminMessage);
        }catch(err){
            console.log('Adminga xabar yuborishda xatolik:',err.message);
        }

        const keyboard=createKeyboard([t.register,t.info],1);
        bot.sendMessage(chatId,message,{reply_markup:keyboard});
        user.step='main_menu';
    }
});

console.log('🤖 Bot ishga tushdi!');
