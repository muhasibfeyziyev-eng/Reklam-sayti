// ========== 12 DİL ÜÇÜN TƏRCÜMƏ LÜĞƏTİ ==========
const translations = {
  az: {
    siteTitle: "Reklam & Elan Platforması",
    settingsBtn: "Ayarlar",
    loginBtn: "Daxil ol",
    registerBtn: "Qeydiyyatdan keç",
    logoutBtn: "Çıxış",
    newAdBtn: "Elan yerləşdir",
    liveViewersLabel: "izləyici",
    tabAllAds: "📢 Bütün Elanlar",
    adsCountSuffix: "elan tapıldı",
    authSubtitle: "Elan yerləşdirmək üçün hesabla daxil olun və ya qonaq kimi baxın",
    savedAccountsTitle: "⚡ Yadda saxlanılmış hesablar (klikləyib daxil olun):",
    usernameLabel: "İstifadəçi adı",
    passwordLabel: "Parol",
    rememberMe: "Məni xatırla (yalnız bu cihazda yadda saxla)",
    loginSubmitBtn: "Hesaba daxil ol",
    registerNote: "🔒 Təhlükəsizlik: Hər bir istifadəçi adı unikal olmalıdır və parollar şifrələnmiş (SHA-256) formada qorunur.",
    registerSubmitBtn: "Qeydiyyatı tamamla və gir",
    orText: "və ya",
    justBrowseBtn: "👀 Sadəcə bax (Qeydiyyatsız davam et)",
    guestModeBadge: "Rejim: Sadəcə baxış (Qonaq)",
    memberModeBadge: "Rejim: Elan yerləşdirən üzv",
    adminModeBadge: "Rejim: Baş Admin",
    welcomeTitle: "Xoş gəlmisiniz!",
    guestRoleDesc: "Hazırda elanlara sadəcə baxış rejimindəsiniz. Öz reklam və elanınızı yerləşdirmək üçün yuxarıdakı \"Qeydiyyatdan keç\" və ya \"Daxil ol\" düyməsindən istifadə edin.",
    memberRoleDesc: "Siz hesabınızla daxil olmusunuz! Artıq öz reklam və elanlarınızı yerləşdirə, VIP edə və idarə edə bilərsiniz.",
    adminRoleDesc: "Admin hesabınızla daxil olmusunuz. Yuxarıdakı «Admin Panel» düyməsi ilə elanları təsdiqləyə, toplu yükləyə, VIP paketləri və izləyici sayını idarə edə bilərsiniz.",
    errEmpty: "Zəhmət olmasa həm istifadəçi adını, həm də parolu daxil edin.",
    errUsernameTaken: "Bu istifadəçi adı artıq tutulub! Zəhmət olmasa başqa ad seçin.",
    errShortFields: "İstifadəçi adı ən azı 3, parol isə ən azı 4 simvol olmalıdır.",
    errInvalidLogin: "İstifadəçi adı və ya parol yanlışdır!",
    errLocked: "Çox sayda səhv cəhd! Təhlükəsizlik üçün giriş müvəqqəti kilidləndi (saniyə): ",
    tag1: "12 Dil Dəstəyi",
    tag2: "8 Canlı Fon",
    tag3: "16 Şrift Seçimi",
    tag4: "3 Ölçü Rejimi",
    settingsTitle: "Görünüş və Dil Ayarları",
    langLabel: "🌐 Dil seçimi (12 dil)",
    bgLabel: "🎨 Fon seçimi (8 tema)",
    fontLabel: "🔤 Şrift seçimi (16 şrift)",
    sizeLabel: "🔠 Yazıların ölçüsü",
    sizeSmall: "Kiçik",
    sizeMedium: "Orta",
    sizeLarge: "Böyük",
    resetBtn: "↺ İlkin ayarlara qaytar",
    themeSky: "Səma Mavisi",
    themeMint: "Nanə Yaşılı",
    themePeach: "Şaftalı İşığı",
    themeLavender: "Lavanda",
    themeSun: "Günəş Sarısı",
    themeRose: "Qızılgül",
    themeSand: "Krem & Qum",
    themeSnow: "Saf Ağ"
  },
  tr: {
    siteTitle: "Reklam & İlan Platformu",
    settingsBtn: "Ayarlar",
    loginBtn: "Giriş Yap",
    registerBtn: "Kayıt Ol",
    logoutBtn: "Çıkış",
    newAdBtn: "İlan Ver",
    liveViewersLabel: "izleyici",
    tabAllAds: "📢 Tüm İlanlar",
    adsCountSuffix: "ilan bulundu",
    authSubtitle: "İlan vermek için giriş yapın veya misafir olarak göz atın",
    savedAccountsTitle: "⚡ Kayıtlı hesaplar (tıklayıp giriş yapın):",
    usernameLabel: "Kullanıcı adı",
    passwordLabel: "Şifre",
    rememberMe: "Beni hatırla (yalnızca bu cihazda sakla)",
    loginSubmitBtn: "Hesaba giriş yap",
    registerNote: "🔒 Güvenlik: Her kullanıcı adı benzersiz olmalıdır ve şifreler şifrelenmiş (SHA-256) olarak korunur.",
    registerSubmitBtn: "Kaydı tamamla ve gir",
    orText: "veya",
    justBrowseBtn: "👀 Sadece göz at (Kayıtsız devam et)",
    guestModeBadge: "Mod: Sadece izleme (Misafir)",
    memberModeBadge: "Mod: İlan veren üye",
    adminModeBadge: "Mod: Yönetici (Admin)",
    welcomeTitle: "Hoş Geldiniz!",
    guestRoleDesc: "Şu anda ilanları sadece görüntüleme modundasınız. Kendi reklam ve ilanınızı eklemek için yukarıdaki \"Kayıt Ol\" veya \"Giriş Yap\" butonunu kullanın.",
    memberRoleDesc: "Hesabınızla giriş yaptınız! Artık kendi reklam ve ilanlarınızı yayınlayabilir ve VIP yapabilirsiniz.",
    adminRoleDesc: "Yönetici hesabıyla giriş yaptınız. Yukarıdaki «Admin Panel» butonu ile ilanları, VIP paketlerini ve izleyici sayısını yönetebilirsiniz.",
    errEmpty: "Lütfen hem kullanıcı adını hem de şifreyi girin.",
    errUsernameTaken: "Bu kullanıcı adı zaten alınmış! Lütfen başka bir ad seçin.",
    errShortFields: "Kullanıcı adı en az 3, şifre en az 4 karakter olmalıdır.",
    errInvalidLogin: "Kullanıcı adı veya şifre hatalı!",
    errLocked: "Çok fazla hatalı deneme! Güvenlik için giriş geçici olarak kilitlendi (saniye): ",
    tag1: "12 Dil Desteği",
    tag2: "8 Canlı Tema",
    tag3: "16 Yazı Tipi",
    tag4: "3 Boyut Modu",
    settingsTitle: "Görünüm ve Dil Ayarları",
    langLabel: "🌐 Dil seçimi (12 dil)",
    bgLabel: "🎨 Arka plan seçimi (8 tema)",
    fontLabel: "🔤 Yazı tipi seçimi (16 font)",
    sizeLabel: "🔠 Yazı boyutu",
    sizeSmall: "Küçük",
    sizeMedium: "Orta",
    sizeLarge: "Büyük",
    resetBtn: "↺ Varsayılana sıfırla",
    themeSky: "Gökyüzü Mavisi",
    themeMint: "Nane Yeşili",
    themePeach: "Şeftali Işığı",
    themeLavender: "Lavanta",
    themeSun: "Güneş Sarısı",
    themeRose: "Gül Kurusu",
    themeSand: "Krem & Kum",
    themeSnow: "Saf Beyaz"
  },
  en: {
    siteTitle: "Ad & Listing Platform",
    settingsBtn: "Settings",
    loginBtn: "Log In",
    registerBtn: "Register",
    logoutBtn: "Log Out",
    newAdBtn: "Post Ad",
    liveViewersLabel: "viewers",
    tabAllAds: "📢 All Listings",
    adsCountSuffix: "listings found",
    authSubtitle: "Sign in to post ads or browse as a guest",
    savedAccountsTitle: "⚡ Remembered accounts (click to log in):",
    usernameLabel: "Username",
    passwordLabel: "Password",
    rememberMe: "Remember me (save on this device only)",
    loginSubmitBtn: "Sign In",
    registerNote: "🔒 Security: Each username must be unique and passwords are protected with SHA-256 encryption.",
    registerSubmitBtn: "Complete Registration & Enter",
    orText: "or",
    justBrowseBtn: "👀 Just Browse (Continue without account)",
    guestModeBadge: "Mode: Browse Only (Guest)",
    memberModeBadge: "Mode: Ad Publisher Member",
    adminModeBadge: "Mode: Chief Admin",
    welcomeTitle: "Welcome!",
    guestRoleDesc: "You are currently in browse-only mode. Use the \"Register\" or \"Log In\" buttons above to post your own ads.",
    memberRoleDesc: "You are logged in! You can now publish, manage, and promote your ads to VIP.",
    adminRoleDesc: "You are signed in as Admin. Use the «Admin Panel» button above to moderate listings, VIP packages, and viewer settings.",
    errEmpty: "Please enter both username and password.",
    errUsernameTaken: "This username is already taken! Please choose another one.",
    errShortFields: "Username must be at least 3 chars and password at least 4 chars.",
    errInvalidLogin: "Incorrect username or password!",
    errLocked: "Too many failed attempts! Login temporarily locked (seconds): ",
    tag1: "12 Languages",
    tag2: "8 Light Themes",
    tag3: "16 Fonts",
    tag4: "3 Text Sizes",
    settingsTitle: "Appearance & Language",
    langLabel: "🌐 Language (12 languages)",
    bgLabel: "🎨 Background (8 themes)",
    fontLabel: "🔤 Font family (16 fonts)",
    sizeLabel: "🔠 Text size",
    sizeSmall: "Small",
    sizeMedium: "Medium",
    sizeLarge: "Large",
    resetBtn: "↺ Reset to defaults",
    themeSky: "Sky Blue",
    themeMint: "Mint Green",
    themePeach: "Peach Glow",
    themeLavender: "Lavender",
    themeSun: "Sun Yellow",
    themeRose: "Soft Rose",
    themeSand: "Cream & Sand",
    themeSnow: "Pure Snow"
  },
  ru: {
    siteTitle: "Платформа Рекламы и Объявлений",
    settingsBtn: "Настройки",
    loginBtn: "Войти",
    registerBtn: "Регистрация",
    logoutBtn: "Выход",
    newAdBtn: "Подать объявление",
    liveViewersLabel: "зрителей",
    tabAllAds: "📢 Все объявления",
    adsCountSuffix: "объявлений",
    authSubtitle: "Войдите для подачи объявлений или смотрите как гость",
    savedAccountsTitle: "⚡ Сохранённые аккаунты (нажмите для входа):",
    usernameLabel: "Имя пользователя",
    passwordLabel: "Пароль",
    rememberMe: "Запомнить меня (только на этом устройстве)",
    loginSubmitBtn: "Войти в аккаунт",
    registerNote: "🔒 Безопасность: имя пользователя уникально, пароли защищены шифрованием SHA-256.",
    registerSubmitBtn: "Завершить регистрацию",
    orText: "или",
    justBrowseBtn: "👀 Просто посмотреть (Без регистрации)",
    guestModeBadge: "Режим: Просмотр (Гость)",
    memberModeBadge: "Режим: Пользователь",
    adminModeBadge: "Режим: Главный Админ",
    welcomeTitle: "Добро пожаловать!",
    guestRoleDesc: "Вы находитесь в режиме просмотра. Войдите или зарегистрируйтесь, чтобы разместить своё объявление.",
    memberRoleDesc: "Вы вошли в аккаунт! Теперь вы можете публиковать объявления и подключать VIP.",
    adminRoleDesc: "Вы вошли как Админ. Откройте «Admin Panel» для управления объявлениями и VIP-пакетами.",
    errEmpty: "Пожалуйста, введите имя пользователя и пароль.",
    errUsernameTaken: "Это имя уже занято! Выберите другое.",
    errShortFields: "Имя минимум 3 символа, пароль минимум 4 символа.",
    errInvalidLogin: "Неверное имя пользователя или пароль!",
    errLocked: "Слишком много попыток! Вход временно заблокирован (сек.): ",
    tag1: "12 языков",
    tag2: "8 светлых тем",
    tag3: "16 шрифтов",
    tag4: "3 размера текста",
    settingsTitle: "Внешний вид и Язык",
    langLabel: "🌐 Выбор языка (12 языков)",
    bgLabel: "🎨 Выбор фона (8 тем)",
    fontLabel: "🔤 Выбор шрифта (16 шрифтов)",
    sizeLabel: "🔠 Размер текста",
    sizeSmall: "Мелкий",
    sizeMedium: "Средний",
    sizeLarge: "Крупный",
    resetBtn: "↺ Сбросить настройки",
    themeSky: "Небесный",
    themeMint: "Мятный",
    themePeach: "Персиковый",
    themeLavender: "Лаванда",
    themeSun: "Солнечный",
    themeRose: "Розовый",
    themeSand: "Песочный",
    themeSnow: "Белоснежный"
  },
  de: {
    siteTitle: "Werbe- & Anzeigenplattform",
    settingsBtn: "Einstellungen",
    loginBtn: "Anmelden",
    registerBtn: "Registrieren",
    logoutBtn: "Abmelden",
    newAdBtn: "Anzeige aufgeben",
    liveViewersLabel: "Zuschauer",
    tabAllAds: "📢 Alle Anzeigen",
    adsCountSuffix: "Anzeigen",
    authSubtitle: "Melden Sie sich an oder stöbern Sie als Gast",
    savedAccountsTitle: "⚡ Gespeicherte Konten:",
    usernameLabel: "Benutzername",
    passwordLabel: "Passwort",
    rememberMe: "Angemeldet bleiben",
    loginSubmitBtn: "Anmelden",
    registerNote: "🔒 Sicherheit: Benutzernamen sind eindeutig, Passwörter werden mit SHA-256 geschützt.",
    registerSubmitBtn: "Registrieren & Starten",
    orText: "oder",
    justBrowseBtn: "👀 Nur ansehen (Ohne Konto)",
    guestModeBadge: "Modus: Nur ansehen (Gast)",
    memberModeBadge: "Modus: Mitglied",
    adminModeBadge: "Modus: Haupt-Admin",
    welcomeTitle: "Willkommen!",
    guestRoleDesc: "Sie befinden sich im Ansichtsmodus. Melden Sie sich an, um Anzeigen zu erstellen.",
    memberRoleDesc: "Sie sind angemeldet! Sie können jetzt eigene Anzeigen veröffentlichen.",
    adminRoleDesc: "Als Admin angemeldet. Öffnen Sie das «Admin Panel» zur Verwaltung.",
    errEmpty: "Bitte Benutzername und Passwort eingeben.",
    errUsernameTaken: "Dieser Benutzername ist bereits vergeben!",
    errShortFields: "Benutzername mind. 3, Passwort mind. 4 Zeichen.",
    errInvalidLogin: "Benutzername oder Passwort falsch!",
    errLocked: "Zu viele Fehlversuche! Gesperrt (Sek.): ",
    tag1: "12 Sprachen",
    tag2: "8 helle Themen",
    tag3: "16 Schriftarten",
    tag4: "3 Textgrößen",
    settingsTitle: "Design & Sprache",
    langLabel: "🌐 Sprache (12 Sprachen)",
    bgLabel: "🎨 Hintergrund (8 Themen)",
    fontLabel: "🔤 Schriftart (16 Fonts)",
    sizeLabel: "🔠 Textgröße",
    sizeSmall: "Klein",
    sizeMedium: "Mittel",
    sizeLarge: "Groß",
    resetBtn: "↺ Zurücksetzen",
    themeSky: "Himmelblau",
    themeMint: "Minzgrün",
    themePeach: "Pfirsich",
    themeLavender: "Lavendel",
    themeSun: "Sonnengelb",
    themeRose: "Rosa",
    themeSand: "Creme & Sand",
    themeSnow: "Schneeweiß"
  },
  fr: {
    siteTitle: "Plateforme Publicitaire",
    settingsBtn: "Paramètres",
    loginBtn: "Connexion",
    registerBtn: "S'inscrire",
    logoutBtn: "Déconnexion",
    newAdBtn: "Publier",
    liveViewersLabel: "visiteurs",
    tabAllAds: "📢 Toutes les annonces",
    adsCountSuffix: "annonces",
    authSubtitle: "Connectez-vous pour publier ou parcourez en tant qu'invité",
    savedAccountsTitle: "⚡ Comptes enregistrés :",
    usernameLabel: "Nom d'utilisateur",
    passwordLabel: "Mot de passe",
    rememberMe: "Se souvenir de moi",
    loginSubmitBtn: "Se connecter",
    registerNote: "🔒 Sécurité : nom unique et mots de passe chiffrés en SHA-256.",
    registerSubmitBtn: "Terminer l'inscription",
    orText: "ou",
    justBrowseBtn: "👀 Parcourir sans compte",
    guestModeBadge: "Mode : Invité",
    memberModeBadge: "Mode : Membre",
    adminModeBadge: "Mode : Admin",
    welcomeTitle: "Bienvenue !",
    guestRoleDesc: "Vous êtes en mode lecture. Connectez-vous pour publier votre annonce.",
    memberRoleDesc: "Vous êtes connecté ! Publiez vos annonces dès maintenant.",
    adminRoleDesc: "Connecté en tant qu'Admin. Utilisez «Admin Panel» ci-dessus.",
    errEmpty: "Veuillez remplir tous les champs.",
    errUsernameTaken: "Ce nom d'utilisateur est déjà pris !",
    errShortFields: "Nom min. 3 caractères, mot de passe min. 4.",
    errInvalidLogin: "Identifiants incorrects !",
    errLocked: "Trop de tentatives ! Bloqué (sec) : ",
    tag1: "12 Langues",
    tag2: "8 Thèmes Clairs",
    tag3: "16 Polices",
    tag4: "3 Tailles",
    settingsTitle: "Apparence & Langue",
    langLabel: "🌐 Langue (12 langues)",
    bgLabel: "🎨 Arrière-plan (8 thèmes)",
    fontLabel: "🔤 Police (16 polices)",
    sizeLabel: "🔠 Taille du texte",
    sizeSmall: "Petit",
    sizeMedium: "Moyen",
    sizeLarge: "Grand",
    resetBtn: "↺ Réinitialiser",
    themeSky: "Bleu Ciel",
    themeMint: "Menthe",
    themePeach: "Pêche",
    themeLavender: "Lavande",
    themeSun: "Soleil",
    themeRose: "Rose",
    themeSand: "Sable",
    themeSnow: "Blanc Pur"
  },
  es: {
    siteTitle: "Plataforma de Anuncios",
    settingsBtn: "Ajustes",
    loginBtn: "Iniciar sesión",
    registerBtn: "Registrarse",
    logoutBtn: "Salir",
    newAdBtn: "Publicar",
    liveViewersLabel: "espectadores",
    tabAllAds: "📢 Todos los anuncios",
    adsCountSuffix: "anuncios",
    authSubtitle: "Inicia sesión para publicar o explora como invitado",
    savedAccountsTitle: "⚡ Cuentas guardadas:",
    usernameLabel: "Usuario",
    passwordLabel: "Contraseña",
    rememberMe: "Recordarme",
    loginSubmitBtn: "Entrar",
    registerNote: "🔒 Seguridad: usuario único y contraseñas cifradas con SHA-256.",
    registerSubmitBtn: "Completar registro",
    orText: "o",
    justBrowseBtn: "👀 Solo explorar (Sin cuenta)",
    guestModeBadge: "Modo: Invitado",
    memberModeBadge: "Modo: Miembro",
    adminModeBadge: "Modo: Admin",
    welcomeTitle: "¡Bienvenido!",
    guestRoleDesc: "Estás en modo de solo lectura. Inicia sesión para publicar anuncios.",
    memberRoleDesc: "¡Has iniciado sesión! Ya puedes publicar tus propios anuncios.",
    adminRoleDesc: "Sesión iniciada como Admin. Usa el botón «Admin Panel».",
    errEmpty: "Por favor ingresa usuario y contraseña.",
    errUsernameTaken: "¡Este nombre de usuario ya está en uso!",
    errShortFields: "Usuario mín. 3 caracteres, contraseña mín. 4.",
    errInvalidLogin: "¡Usuario o contraseña incorrectos!",
    errLocked: "¡Demasiados intentos! Bloqueado (seg): ",
    tag1: "12 Idiomas",
    tag2: "8 Temas Claros",
    tag3: "16 Fuentes",
    tag4: "3 Tamaños",
    settingsTitle: "Apariencia e Idioma",
    langLabel: "🌐 Idioma (12 idiomas)",
    bgLabel: "🎨 Fondo (8 temas)",
    fontLabel: "🔤 Fuente (16 fuentes)",
    sizeLabel: "🔠 Tamaño del texto",
    sizeSmall: "Pequeño",
    sizeMedium: "Mediano",
    sizeLarge: "Grande",
    resetBtn: "↺ Restablecer",
    themeSky: "Azul Cielo",
    themeMint: "Menta",
    themePeach: "Durazno",
    themeLavender: "Lavanda",
    themeSun: "Sol",
    themeRose: "Rosa",
    themeSand: "Arena",
    themeSnow: "Blanco Puro"
  },
  it: {
    siteTitle: "Piattaforma Annunci",
    settingsBtn: "Impostazioni",
    loginBtn: "Accedi",
    registerBtn: "Registrati",
    logoutBtn: "Esci",
    newAdBtn: "Pubblica",
    liveViewersLabel: "spettatori",
    tabAllAds: "📢 Tutti gli annunci",
    adsCountSuffix: "annunci",
    authSubtitle: "Accedi per pubblicare o esplora come ospite",
    savedAccountsTitle: "⚡ Account salvati:",
    usernameLabel: "Nome utente",
    passwordLabel: "Password",
    rememberMe: "Ricordami",
    loginSubmitBtn: "Accedi",
    registerNote: "🔒 Sicurezza: nome univoco e password protette con SHA-256.",
    registerSubmitBtn: "Completa registrazione",
    orText: "o",
    justBrowseBtn: "👀 Sfoglia come ospite",
    guestModeBadge: "Modalità: Ospite",
    memberModeBadge: "Modalità: Membro",
    adminModeBadge: "Modalità: Admin",
    welcomeTitle: "Benvenuto!",
    guestRoleDesc: "Sei in modalità solo lettura. Accedi per pubblicare i tuoi annunci.",
    memberRoleDesc: "Hai effettuato l'accesso! Ora puoi pubblicare i tuoi annunci.",
    adminRoleDesc: "Accesso Admin effettuato. Usa il pulsante «Admin Panel».",
    errEmpty: "Inserisci nome utente e password.",
    errUsernameTaken: "Questo nome utente è già occupato!",
    errShortFields: "Utente min. 3 caratteri, password min. 4.",
    errInvalidLogin: "Credenziali non valide!",
    errLocked: "Troppi tentativi! Bloccato (sec): ",
    tag1: "12 Lingue",
    tag2: "8 Temi Chiari",
    tag3: "16 Font",
    tag4: "3 Dimensioni",
    settingsTitle: "Aspetto e Lingua",
    langLabel: "🌐 Lingua (12 lingue)",
    bgLabel: "🎨 Sfondo (8 temi)",
    fontLabel: "🔤 Carattere (16 font)",
    sizeLabel: "🔠 Dimensione testo",
    sizeSmall: "Piccolo",
    sizeMedium: "Medio",
    sizeLarge: "Grande",
    resetBtn: "↺ Ripristina",
    themeSky: "Blu Cielo",
    themeMint: "Menta",
    themePeach: "Pesca",
    themeLavender: "Lavanda",
    themeSun: "Giallo Sole",
    themeRose: "Rosa",
    themeSand: "Sabbia",
    themeSnow: "Bianco Puro"
  },
  ar: {
    siteTitle: "منصة الإعلانات والترويج",
    settingsBtn: "الإعدادات",
    loginBtn: "تسجيل الدخول",
    registerBtn: "إنشاء حساب",
    logoutBtn: "خروج",
    newAdBtn: "نشر إعلان",
    liveViewersLabel: "مشاهد",
    tabAllAds: "📢 جميع الإعلانات",
    adsCountSuffix: "إعلان",
    authSubtitle: "سجّل الدخول لنشر إعلانك أو تصفح كضيف",
    savedAccountsTitle: "⚡ الحسابات المحفوظة:",
    usernameLabel: "اسم المستخدم",
    passwordLabel: "كلمة المرور",
    rememberMe: "تذكرني على هذا الجهاز فقط",
    loginSubmitBtn: "دخول",
    registerNote: "🔒 الأمان: اسم المستخدم فريد وكلمات المرور مشفرة بتقنية SHA-256.",
    registerSubmitBtn: "إتمام التسجيل",
    orText: "أو",
    justBrowseBtn: "👀 تصفح فقط (بدون تسجيل)",
    guestModeBadge: "الوضع: تصفح فقط (ضيف)",
    memberModeBadge: "الوضع: عضو ناشر",
    adminModeBadge: "الوضع: المشرف العام",
    welcomeTitle: "أهلاً بكم!",
    guestRoleDesc: "أنت الآن في وضع التصفح فقط. قم بالتسجيل لنشر إعلانك.",
    memberRoleDesc: "تم تسجيل دخولك بنجاح! يمكنك الآن نشر إعلاناتك.",
    adminRoleDesc: "تم الدخول بحساب المشرف. استخدم زر «Admin Panel» أعلاه.",
    errEmpty: "يرجى إدخال اسم المستخدم وكلمة المرور.",
    errUsernameTaken: "اسم المستخدم هذا محجوز بالفعل!",
    errShortFields: "الاسم 3 أحرف على الأقل وكلمة المرور 4 أحرف.",
    errInvalidLogin: "اسم المستخدم أو كلمة المرور غير صحيحة!",
    errLocked: "محاولات خاطئة كثيرة! تم القفل مؤقتاً (ثانية): ",
    tag1: "12 لغة",
    tag2: "8 خلفيات مشرقة",
    tag3: "16 خطاً",
    tag4: "3 أحجام",
    settingsTitle: "المظهر واللغة",
    langLabel: "🌐 اختيار اللغة (12 لغة)",
    bgLabel: "🎨 اختيار الخلفية (8 سمات)",
    fontLabel: "🔤 اختيار الخط (16 خطاً)",
    sizeLabel: "🔠 حجم النص",
    sizeSmall: "صغير",
    sizeMedium: "متوسط",
    sizeLarge: "كبير",
    resetBtn: "↺ استعادة الافتراضي",
    themeSky: "أزرق سماوي",
    themeMint: "أخضر نعناعي",
    themePeach: "خوخي مشرق",
    themeLavender: "لافندر",
    themeSun: "أصفر شمسي",
    themeRose: "وردي",
    themeSand: "رملي دافئ",
    themeSnow: "أبيض نقي"
  },
  uz: {
    siteTitle: "Reklama va Eʼlonlar Platformasi",
    settingsBtn: "Sozlamalar",
    loginBtn: "Kirish",
    registerBtn: "Roʻyxatdan oʻtish",
    logoutBtn: "Chiqish",
    newAdBtn: "Eʼlon berish",
    liveViewersLabel: "kuzatuvchi",
    tabAllAds: "📢 Barcha eʼlonlar",
    adsCountSuffix: "eʼlon topildi",
    authSubtitle: "Eʼlon joylash uchun kiring yoki mehmon sifatida koʻring",
    savedAccountsTitle: "⚡ Saqlangan hisoblar:",
    usernameLabel: "Foydalanuvchi nomi",
    passwordLabel: "Parol",
    rememberMe: "Meni eslab qol",
    loginSubmitBtn: "Hisobga kirish",
    registerNote: "🔒 Xavfsizlik: parollar SHA-256 bilan shifrlangan.",
    registerSubmitBtn: "Roʻyxatdan oʻtish",
    orText: "yoki",
    justBrowseBtn: "👀 Shunchaki koʻrish (Mehmon)",
    guestModeBadge: "Rejim: Faqat koʻrish (Mehmon)",
    memberModeBadge: "Rejim: Eʼlon beruvchi",
    adminModeBadge: "Rejim: Bosh Admin",
    welcomeTitle: "Xush kelibsiz!",
    guestRoleDesc: "Siz hozir faqat koʻrish rejimidasiz. Eʼlon berish uchun kiring.",
    memberRoleDesc: "Tizimga kirdingiz! Endi eʼlonlaringizni joylashingiz mumkin.",
    adminRoleDesc: "Admin sifatida kirdingiz. Yuqoridagi «Admin Panel» tugmasidan foydalaning.",
    errEmpty: "Login va parolni kiriting.",
    errUsernameTaken: "Bu foydalanuvchi nomi band!",
    errShortFields: "Login kamida 3, parol kamida 4 belgi boʻlishi kerak.",
    errInvalidLogin: "Login yoki parol notoʻgʻri!",
    errLocked: "Koʻp xato urinish! Vaqtincha bloklandi (soniya): ",
    tag1: "12 til",
    tag2: "8 yorqin fon",
    tag3: "16 shrift",
    tag4: "3 oʻlcham",
    settingsTitle: "Koʻrinish va Til",
    langLabel: "🌐 Tilni tanlash (12 til)",
    bgLabel: "🎨 Fonni tanlash (8 mavzu)",
    fontLabel: "🔤 Shriftni tanlash (16 shrift)",
    sizeLabel: "🔠 Matn oʻlchami",
    sizeSmall: "Kichik",
    sizeMedium: "Oʻrta",
    sizeLarge: "Katta",
    resetBtn: "↺ Asliga qaytarish",
    themeSky: "Osmon koʻki",
    themeMint: "Yalpiz yashil",
    themePeach: "Shaftoli",
    themeLavender: "Lavanda",
    themeSun: "Quyosh sariq",
    themeRose: "Atirgul",
    themeSand: "Krem va qum",
    themeSnow: "Oppoq"
  },
  kk: {
    siteTitle: "Жарнама және Хабарландыру Платформасы",
    settingsBtn: "Баптаулар",
    loginBtn: "Кіру",
    registerBtn: "Тіркелу",
    logoutBtn: "Шығу",
    newAdBtn: "Хабарландыру беру",
    liveViewersLabel: "көрермен",
    tabAllAds: "📢 Барлық хабарландырулар",
    adsCountSuffix: "хабарландыру",
    authSubtitle: "Хабарландыру беру үшін кіріңіз немесе қонақ ретінде қараңыз",
    savedAccountsTitle: "⚡ Сақталған аккаунттар:",
    usernameLabel: "Пайдаланушы аты",
    passwordLabel: "Құпиясөз",
    rememberMe: "Мені есте сақтау",
    loginSubmitBtn: "Кіру",
    registerNote: "🔒 Қауіпсіздік: құпиясөздер SHA-256 арқылы шифрланады.",
    registerSubmitBtn: "Тіркелуді аяқтау",
    orText: "немесе",
    justBrowseBtn: "👀 Тек қарау (Тіркеусіз)",
    guestModeBadge: "Режим: Тек қарау (Қонақ)",
    memberModeBadge: "Режим: Мүше",
    adminModeBadge: "Режим: Бас Админ",
    welcomeTitle: "Қош келдіңіз!",
    guestRoleDesc: "Сіз тек қарау режиміндесіз. Хабарландыру қосу үшін кіріңіз.",
    memberRoleDesc: "Жүйеге кірдіңіз! Енді хабарландыру жариялай аласыз.",
    adminRoleDesc: "Админ ретінде кірдіңіз. «Admin Panel» батырмасын басыңыз.",
    errEmpty: "Пайдаланушы аты мен құпиясөзді енгізіңіз.",
    errUsernameTaken: "Бұл атау бос емес!",
    errShortFields: "Атау кемінде 3, құпиясөз кемінде 4 таңба.",
    errInvalidLogin: "Атау немесе құпиясөз қате!",
    errLocked: "Қате әрекеттер тым көп! Бұғатталды (сек): ",
    tag1: "12 тіл",
    tag2: "8 жарқын фон",
    tag3: "16 қаріп",
    tag4: "3 өлшем",
    settingsTitle: "Көрініс және Тіл",
    langLabel: "🌐 Тіл таңдау (12 тіл)",
    bgLabel: "🎨 Фон таңдау (8 тақырып)",
    fontLabel: "🔤 Қаріп таңдау (16 қаріп)",
    sizeLabel: "🔠 Мәтін өлшемі",
    sizeSmall: "Кіші",
    sizeMedium: "Орташа",
    sizeLarge: "Үлкен",
    resetBtn: "↺ Қалпына келтіру",
    themeSky: "Аспан көк",
    themeMint: "Жалбыз",
    themePeach: "Шабдалы",
    themeLavender: "Лаванда",
    themeSun: "Күн сары",
    themeRose: "Раушан",
    themeSand: "Крем және Құм",
    themeSnow: "Таза Ақ"
  },
  ka: {
    siteTitle: "სარეკლამო პლატფორმა",
    settingsBtn: "პარამეტრები",
    loginBtn: "შესვლა",
    registerBtn: "რეგისტრაცია",
    logoutBtn: "გასვლა",
    newAdBtn: "განცხადების დამატება",
    liveViewersLabel: "მაყურებელი",
    tabAllAds: "📢 ყველა განცხადება",
    adsCountSuffix: "განცხადება",
    authSubtitle: "შედით განცხადების დასამატებლად ან დაათვალიერეთ სტუმრის სტატუსით",
    savedAccountsTitle: "⚡ დამახსოვრებული ანგარიშები:",
    usernameLabel: "მომხმარებლის სახელი",
    passwordLabel: "პაროლი",
    rememberMe: "დამიმახსოვრე",
    loginSubmitBtn: "ანგარიშზე შესვლა",
    registerNote: "🔒 უსაფრთხოება: პაროლები დაშიფრულია (SHA-256).",
    registerSubmitBtn: "რეგისტრაცია და შესვლა",
    orText: "ან",
    justBrowseBtn: "👀 უბრალოდ ნახვა (რეგისტრაციის გარეშე)",
    guestModeBadge: "რეჟიმი: მხოლოდ ნახვა (სტუმარი)",
    memberModeBadge: "რეჟიმი: განცხადების განმთავსებელი",
    adminModeBadge: "რეჟიმი: მთავარი ადმინი",
    welcomeTitle: "კეთილი იყოს თქვენი მობრძანება!",
    guestRoleDesc: "ამჟამად ხართ მხოლოდ ნახვის რეჟიმში. განცხადების დასამატებლად შედით სისტემაში.",
    memberRoleDesc: "თქვენ შეხვედით სისტემაში! ახლა შეგიძლიათ განათავსოთ განცხადებები.",
    adminRoleDesc: "თქვენ შეხვედით როგორც ადმინისტრატორი. გამოიყენეთ «Admin Panel» ღილაკი.",
    errEmpty: "გთხოვთ შეიყვანოთ სახელი და პაროლი.",
    errUsernameTaken: "ეს სახელი უკვე დაკავებულია!",
    errShortFields: "სახელი მინიმუმ 3, პაროლი მინიმუმ 4 სიმბოლო.",
    errInvalidLogin: "სახელი ან პაროლი არასწორია!",
    errLocked: "ზედმეტად ბევრი მცდელობა! დაბლოკილია (წამი): ",
    tag1: "12 ენა",
    tag2: "8 ნათელი ფონი",
    tag3: "16 შრიფტი",
    tag4: "3 ზომა",
    settingsTitle: "გარეგნობა და ენა",
    langLabel: "🌐 ენის არჩევა (12 ენა)",
    bgLabel: "🎨 ფონის არჩევა (8 თემა)",
    fontLabel: "🔤 შრიფტის არჩევა (16 შრიფტი)",
    sizeLabel: "🔠 ტექსტის ზომა",
    sizeSmall: "პატარა",
    sizeMedium: "საშუალო",
    sizeLarge: "დიდი",
    resetBtn: "↺ საწყისზე დაბრუნება",
    themeSky: "ცისფერი",
    themeMint: "პიტნისფერი",
    themePeach: "ატმისფერი",
    themeLavender: "ლავანდა",
    themeSun: "მზისფერი",
    themeRose: "ვარდისფერი",
    themeSand: "კრემისფერი",
    themeSnow: "სუფთა თეთრი"
  }
};

// ========== YADDAŞ AÇARLARI ==========
const USERS_KEY = "adSiteUsersV2";
const REMEMBERED_KEY = "adSiteRememberedAccountsV2";
const CURRENT_USER_KEY = "adSiteActiveUserV2";
const SETTINGS_KEY = "adSiteSettings";
const ADMIN_CONFIG_KEY = "adSiteAdminConfigV1";
const ADS_KEY = "adSiteAdsV1";
const LOGS_KEY = "adSiteLogsV1";
const SITE_META_KEY = "adSiteMetaV1";

const DEFAULT_ADMIN_USERNAME = "admin";
const DEFAULT_ADMIN_PLAIN_PASS = "Admin1234";
const DEFAULT_PAGE_TITLE = "Reklam & Elan Platforması | Reklam Saytı";
const DEFAULT_META_DESC = "Azərbaycanda sürətli və çoxdilli reklam, elan və xidmət platforması. Pulsuz elan yerləşdirin, qiymət aralığına görə axtarın və VIP ilə önə çıxın.";

// ========== KATEQORİYALAR ==========
const CATEGORIES = {
  avto: { label: "🚗 Nəqliyyat", icon: "🚗" },
  emlak: { label: "🏠 Daşınmaz əmlak", icon: "🏠" },
  elektronika: { label: "📱 Elektronika", icon: "📱" },
  xidmet: { label: "🛠️ Xidmətlər", icon: "🛠️" },
  is: { label: "💼 İş elanları", icon: "💼" },
  diger: { label: "📦 Digər", icon: "📦" }
};

// ========== ELEMENTLƏR ==========
const authModalOverlay = document.getElementById("authModalOverlay");
const tabLoginBtn = document.getElementById("tabLoginBtn");
const tabRegisterBtn = document.getElementById("tabRegisterBtn");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const authMessage = document.getElementById("authMessage");
const loginUsernameInput = document.getElementById("loginUsername");
const loginPasswordInput = document.getElementById("loginPassword");
const rememberMeCheck = document.getElementById("rememberMeCheck");
const loginSubmitBtn = document.getElementById("loginSubmitBtn");
const regUsernameInput = document.getElementById("regUsername");
const regPasswordInput = document.getElementById("regPassword");
const regRememberCheck = document.getElementById("regRememberCheck");
const guestBrowseBtn = document.getElementById("guestBrowseBtn");
const savedAccountsBox = document.getElementById("savedAccountsBox");
const savedAccountsList = document.getElementById("savedAccountsList");

const guestHeaderControls = document.getElementById("guestHeaderControls");
const loggedUserControls = document.getElementById("loggedUserControls");
const activeUsernameDisplay = document.getElementById("activeUsernameDisplay");
const headerLoginBtn = document.getElementById("headerLoginBtn");
const headerRegisterBtn = document.getElementById("headerRegisterBtn");
const openAdminPanelBtn = document.getElementById("openAdminPanelBtn");
const logoutBtn = document.getElementById("logoutBtn");
const openNewAdBtn = document.getElementById("openNewAdBtn");
const liveViewerCount = document.getElementById("liveViewerCount");

const userRoleBadge = document.getElementById("userRoleBadge");
const roleDescriptionText = document.getElementById("roleDescriptionText");

// SEO Elementləri
const metaDescriptionEl = document.getElementById("metaDescription");
const ogTitleEl = document.getElementById("ogTitle");
const ogDescriptionEl = document.getElementById("ogDescription");
const dynamicAdSchemaEl = document.getElementById("dynamicAdSchema");

// Admin Elementləri
const adminDashboardSection = document.getElementById("adminDashboardSection");
const closeAdminPanelBtn = document.getElementById("closeAdminPanelBtn");
const statTotalAds = document.getElementById("statTotalAds");
const statPendingAds = document.getElementById("statPendingAds");
const statVipAds = document.getElementById("statVipAds");
const statTotalUsers = document.getElementById("statTotalUsers");
const statRememberedCount = document.getElementById("statRememberedCount");
const statLockStatus = document.getElementById("statLockStatus");
const adminAdsList = document.getElementById("adminAdsList");
const adminUsersList = document.getElementById("adminUsersList");
const adminLogsList = document.getElementById("adminLogsList");
const changeAdminPassForm = document.getElementById("changeAdminPassForm");
const newAdminPasswordInput = document.getElementById("newAdminPasswordInput");
const adminActionFeedback = document.getElementById("adminActionFeedback");
const adminUnlockBtn = document.getElementById("adminUnlockBtn");
const adminClearRememberedBtn = document.getElementById("adminClearRememberedBtn");
const adminResetAllUsersBtn = document.getElementById("adminResetAllUsersBtn");
const adminDeleteDemoAdsBtn = document.getElementById("adminDeleteDemoAdsBtn");
const adminClearAllAdsBtn = document.getElementById("adminClearAllAdsBtn");
const adminClearLogsBtn = document.getElementById("adminClearLogsBtn");

// Toplu Yükləmə & Export Elementləri
const adminBulkImportInput = document.getElementById("adminBulkImportInput");
const adminBulkImportBtn = document.getElementById("adminBulkImportBtn");
const adminDownloadSampleCsvBtn = document.getElementById("adminDownloadSampleCsvBtn");
const bulkImportFeedback = document.getElementById("bulkImportFeedback");
const adminExportJsonBtn = document.getElementById("adminExportJsonBtn");

// Admin İzləyici, Faizlər & VIP Paketlər
const adminViewerForm = document.getElementById("adminViewerForm");
const adminViewerInput = document.getElementById("adminViewerInput");
const adminNormalPctInput = document.getElementById("adminNormalPctInput");
const adminVipPctInput = document.getElementById("adminVipPctInput");
const adminViewerLiveCheck = document.getElementById("adminViewerLiveCheck");
const adminVipPackageForm = document.getElementById("adminVipPackageForm");
const adminVipDaysInput = document.getElementById("adminVipDaysInput");
const adminVipPriceInput = document.getElementById("adminVipPriceInput");
const adminVipCurrencySelect = document.getElementById("adminVipCurrencySelect");
const adminVipPackagesList = document.getElementById("adminVipPackagesList");
const adminVipCardForm = document.getElementById("adminVipCardForm");
const adminVipCardInput = document.getElementById("adminVipCardInput");

// Admin Özəl VIP Müddəti Modalı
const adminVipDaysModalOverlay = document.getElementById("adminVipDaysModalOverlay");
const closeAdminVipDaysModalBtn = document.getElementById("closeAdminVipDaysModalBtn");
const adminVipDaysTargetTitle = document.getElementById("adminVipDaysTargetTitle");
const adminVipDaysForm = document.getElementById("adminVipDaysForm");
const adminCustomVipDaysInput = document.getElementById("adminCustomVipDaysInput");

// Elanlar & Filtrlər
const adsGrid = document.getElementById("adsGrid");
const adsShownCount = document.getElementById("adsShownCount");
const myAdsTabBtn = document.getElementById("myAdsTabBtn");
const adSearchInput = document.getElementById("adSearchInput");
const adCategoryFilter = document.getElementById("adCategoryFilter");
const adMinPriceInput = document.getElementById("adMinPriceInput");
const adMaxPriceInput = document.getElementById("adMaxPriceInput");
const adSortSelect = document.getElementById("adSortSelect");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

// Elan Modalı
const adFormModalOverlay = document.getElementById("adFormModalOverlay");
const adFormModalTitle = document.getElementById("adFormModalTitle");
const closeAdFormModalBtn = document.getElementById("closeAdFormModalBtn");
const adEditorForm = document.getElementById("adEditorForm");
const editingAdIdInput = document.getElementById("editingAdId");
const adTitleInput = document.getElementById("adTitleInput");
const adCategoryInput = document.getElementById("adCategoryInput");
const adCityInput = document.getElementById("adCityInput");
const adPriceInput = document.getElementById("adPriceInput");
const adCurrencyInput = document.getElementById("adCurrencyInput");
const adPhoneInput = document.getElementById("adPhoneInput");
const adImageFileInput = document.getElementById("adImageFileInput");
const imageCompressStatus = document.getElementById("imageCompressStatus");
const adImageUrlInput = document.getElementById("adImageUrlInput");
const adDescInput = document.getElementById("adDescInput");
const saveAdSubmitBtn = document.getElementById("saveAdSubmitBtn");

// Elan Detal Modalı
const adDetailModalOverlay = document.getElementById("adDetailModalOverlay");
const detailModalTitle = document.getElementById("detailModalTitle");
const detailModalBody = document.getElementById("detailModalBody");
const closeDetailModalBtn = document.getElementById("closeDetailModalBtn");

// VIP Ödəniş Modalı
const vipModalOverlay = document.getElementById("vipModalOverlay");
const closeVipModalBtn = document.getElementById("closeVipModalBtn");
const vipTargetAdTitle = document.getElementById("vipTargetAdTitle");
const vipPackagesOptions = document.getElementById("vipPackagesOptions");
const vipCardPayForm = document.getElementById("vipCardPayForm");
const vipTransferPayForm = document.getElementById("vipTransferPayForm");
const vipBankInfoDisplay = document.getElementById("vipBankInfoDisplay");
const vipTransferNote = document.getElementById("vipTransferNote");
const vipCardNumber = document.getElementById("vipCardNumber");
const vipCardExpiry = document.getElementById("vipCardExpiry");
const vipCardCvv = document.getElementById("vipCardCvv");

// Ayarlar Drawer Elementləri
const settingsDrawer = document.getElementById("settingsDrawer");
const overlay = document.getElementById("overlay");
const openSettingsBtn = document.getElementById("openSettingsBtn");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
const languageSelect = document.getElementById("languageSelect");
const themeButtons = document.querySelectorAll(".theme-btn");
const fontSelect = document.getElementById("fontSelect");
const sizeButtons = document.querySelectorAll(".size-btn");
const resetSettingsBtn = document.getElementById("resetSettingsBtn");

// ========== İLKİN VƏZİYYƏT (STATE) ==========
const defaultSettings = {
  lang: "az",
  theme: "theme-sky",
  font: "font-inter",
  size: "size-medium"
};

const defaultSiteMeta = {
  viewerCount: 300,
  normalPercent: 15,
  vipPercent: 45,
  viewerFluctuate: true,
  vipCardInfo: "4169 7388 0000 0000 (Kapital Bank) • WhatsApp: +994 50 000 00 00",
  vipPackages: [
    { id: "pkg_1", days: 3, price: 3, currency: "AZN" },
    { id: "pkg_2", days: 7, price: 6, currency: "AZN" },
    { id: "pkg_3", days: 30, price: 15, currency: "AZN" }
  ]
};

let currentSettings = safeReadJSON(SETTINGS_KEY) || { ...defaultSettings };
let activeUser = safeReadJSON(CURRENT_USER_KEY);
let siteMeta = { ...defaultSiteMeta, ...(safeReadJSON(SITE_META_KEY) || {}) };
if (!Array.isArray(siteMeta.vipPackages) || siteMeta.vipPackages.length === 0) {
  siteMeta.vipPackages = [...defaultSiteMeta.vipPackages];
}

let currentViewTab = "all";
let currentAdminAdFilter = "all";
let currentVipAdId = null;
let selectedVipPackageId = siteMeta.vipPackages[0]?.id || null;
let currentAdminVipTargetId = null;
let uploadedImageDataUrl = "";
let failedAttempts = 0;
let lockUntil = 0;
let lockInterval = null;

// ========== TƏHLÜKƏSİZLİK VƏ KÖMƏKÇİ FUNKSİYALAR ==========
function safeReadJSON(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password + "_ReklamSaytiSalt2026");
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

function getUsers() {
  return safeReadJSON(USERS_KEY) || [];
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getRememberedAccounts() {
  return safeReadJSON(REMEMBERED_KEY) || [];
}

function saveRememberedAccounts(list) {
  localStorage.setItem(REMEMBERED_KEY, JSON.stringify(list));
}

function getAdminConfig() {
  return safeReadJSON(ADMIN_CONFIG_KEY);
}

function saveAdminConfig(cfg) {
  localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify(cfg));
}

function saveSiteMeta() {
  localStorage.setItem(SITE_META_KEY, JSON.stringify(siteMeta));
}

function getLogs() {
  return safeReadJSON(LOGS_KEY) || [];
}

function addSystemLog(text) {
  const logs = getLogs();
  logs.unshift({
    id: Date.now(),
    time: new Date().toLocaleString("az-AZ"),
    text
  });
  localStorage.setItem(LOGS_KEY, JSON.stringify(logs.slice(0, 60)));
}

function getAds() {
  let ads = safeReadJSON(ADS_KEY);
  if (!ads) {
    ads = createDemoAds();
    localStorage.setItem(ADS_KEY, JSON.stringify(ads));
  }
  return ads;
}

function saveAds(ads) {
  try {
    localStorage.setItem(ADS_KEY, JSON.stringify(ads));
  } catch (err) {
    alert("Yaddaş doludur! Zəhmət olmasa köhnə elanları silin və ya daha kiçik şəkil seçin.");
  }
}

function createDemoAds() {
  const now = Date.now();
  return [
    {
      id: "demo_1",
      title: "iPhone 15 Pro Max 256GB Natural Titanium",
      category: "elektronika",
      city: "Bakı",
      price: 2150,
      currency: "AZN",
      phone: "+994 50 222 33 44",
      image: "",
      description: "Tam ideal vəziyyətdədir, qutusu və orijinal kabeli var. Pil 96%. Yoxlamaq üçün Bakı mərkəzdə görüşmək olar.",
      owner: "murad_95",
      approved: true,
      vip: true,
      vipExpiresAt: now + 7 * 86400000,
      pendingVip: null,
      isDemo: true,
      realClicks: 4,
      createdAt: now - 3600000 * 2
    },
    {
      id: "demo_2",
      title: "2 otaqlı təmirli mənzil — Nərimanov m/s yanı",
      category: "emlak",
      city: "Bakı",
      price: 165000,
      currency: "AZN",
      phone: "+994 55 310 20 10",
      image: "",
      description: "Yeni tikili, 16/9 mərtəbə, kupça var. Əşyalı satılır, metroya 4 dəqiqəlik məsafədə.",
      owner: "emlak_baku",
      approved: true,
      vip: false,
      vipExpiresAt: null,
      pendingVip: null,
      isDemo: true,
      realClicks: 2,
      createdAt: now - 3600000 * 6
    },
    {
      id: "demo_3",
      title: "Toyota Prius 2014 — İdeal Hybrid",
      category: "avto",
      city: "Sumqayıt",
      price: 14800,
      currency: "AZN",
      phone: "+994 70 444 55 66",
      image: "",
      description: "Batareyalar yeni dəyişilib, yağı təzədir. Taksidə sürülməyib, şəxsi avtomobildir.",
      owner: "anar_auto",
      approved: true,
      vip: true,
      vipExpiresAt: now + 5 * 86400000,
      pendingVip: null,
      isDemo: true,
      realClicks: 6,
      createdAt: now - 3600000 * 10
    },
    {
      id: "demo_4",
      title: "Peşəkar SMM və Reklam Dizaynı Xidməti",
      category: "xidmet",
      city: "Bakı",
      price: 120,
      currency: "AZN",
      phone: "+994 51 777 88 99",
      image: "",
      description: "Instagram, TikTok və Google Ads reklamlarının qurulması, aylıq kontent planı və vizual dizayn.",
      owner: "creative_studio",
      approved: true,
      vip: false,
      vipExpiresAt: null,
      pendingVip: null,
      isDemo: true,
      realClicks: 1,
      createdAt: now - 3600000 * 18
    }
  ];
}

// ========== WHATSAPP PAYLAŞIM LİNKİ (YALNIZ WHATSAPP) ==========
function getWhatsAppShareUrl(ad) {
  const baseUrl = window.location.href.split("#")[0];
  const adShareLink = `${baseUrl}#elan=${encodeURIComponent(ad.id)}`;
  const text = `📢 *${ad.title}*\n💰 Qiymət: ${ad.price.toLocaleString("az-AZ")} ${ad.currency}\n📍 Şəhər: ${ad.city}\n📞 Əlaqə: ${ad.phone}\n🔗 Bax: ${adShareLink}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

// ========== ŞƏKİLLƏRİN AVTOMATİK SIXILMASI ==========
function compressImageFile(file, maxWidth = 900, quality = 0.76) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        let compressed = canvas.toDataURL("image/webp", quality);
        if (!compressed.startsWith("data:image/webp")) {
          compressed = canvas.toDataURL("image/jpeg", quality);
        }
        resolve(compressed);
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ========== DİNAMİK SEO BAŞLIQ & JSON-LD SXEMİ ==========
function updateSeoForAd(ad) {
  const seoTitle = `${ad.title} — ${ad.price.toLocaleString("az-AZ")} ${ad.currency} | Reklam Saytı`;
  const seoDesc = `${ad.city} şəhərində ${ad.title}. Qiymət: ${ad.price} ${ad.currency}. ${ad.description.slice(0, 120)}`;
  document.title = seoTitle;
  if (metaDescriptionEl) metaDescriptionEl.setAttribute("content", seoDesc);
  if (ogTitleEl) ogTitleEl.setAttribute("content", seoTitle);
  if (ogDescriptionEl) ogDescriptionEl.setAttribute("content", seoDesc);

  if (dynamicAdSchemaEl) {
    const schemaObj = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: ad.title,
      description: ad.description,
      offers: {
        "@type": "Offer",
        price: ad.price,
        priceCurrency: ad.currency,
        availability: "https://schema.org/InStock"
      }
    };
    dynamicAdSchemaEl.textContent = JSON.stringify(schemaObj);
  }
}

function resetSeoMeta() {
  document.title = DEFAULT_PAGE_TITLE;
  if (metaDescriptionEl) metaDescriptionEl.setAttribute("content", DEFAULT_META_DESC);
  if (ogTitleEl) ogTitleEl.setAttribute("content", "Reklam & Elan Platforması");
  if (ogDescriptionEl) ogDescriptionEl.setAttribute("content", DEFAULT_META_DESC);
  if (dynamicAdSchemaEl) dynamicAdSchemaEl.textContent = "{}";
}

// ========== İZLƏYİCİ SAYINA UYĞUN ELAN BAXIŞ HESABLANMASI ==========
function getAdViewCount(ad) {
  if (!ad.approved) {
    return ad.realClicks || 0;
  }
  const baseViewers = Math.max(0, Number(siteMeta.viewerCount) || 0);
  const pct = ad.vip
    ? Math.max(0, Number(siteMeta.vipPercent) || 45)
    : Math.max(0, Number(siteMeta.normalPercent) || 15);

  const baseViews = Math.round((baseViewers * pct) / 100);

  let jitter = 0;
  if (baseViewers > 20) {
    let hash = 0;
    const str = String(ad.id);
    for (let i = 0; i < str.length; i++) {
      hash = (hash * 31 + str.charCodeAt(i)) % 6;
    }
    jitter = hash - 2;
  }

  return Math.max(0, baseViews + jitter + (ad.realClicks || 0));
}

function checkExpiredVips() {
  const ads = getAds();
  const now = Date.now();
  let changed = false;
  ads.forEach((ad) => {
    if (ad.vip && ad.vipExpiresAt && now > ad.vipExpiresAt) {
      ad.vip = false;
      ad.vipExpiresAt = null;
      changed = true;
    }
  });
  if (changed) {
    saveAds(ads);
  }
}

function formatVipRemaining(expiresAt) {
  if (!expiresAt) return "";
  const diffMs = expiresAt - Date.now();
  if (diffMs <= 0) return "Bitib";
  const days = Math.ceil(diffMs / 86400000);
  return `${days} gün`;
}

// ========== ADMİN HESABINI İLK DƏFƏ YARATMAQ ==========
async function ensureAdminInitialized() {
  const existing = getAdminConfig();
  if (!existing || !existing.passwordHash) {
    const defaultHash = await hashPassword(DEFAULT_ADMIN_PLAIN_PASS);
    saveAdminConfig({
      username: DEFAULT_ADMIN_USERNAME,
      passwordHash: defaultHash
    });
  }
}

// ========== AUTH MODAL İDARƏETMƏSİ ==========
function openAuthModal(mode = "login") {
  authModalOverlay.classList.add("active");
  switchAuthTab(mode);
  hideAuthMessage();
  renderRememberedAccounts();
}

function closeAuthModal() {
  authModalOverlay.classList.remove("active");
}

function switchAuthTab(mode) {
  hideAuthMessage();
  if (mode === "login") {
    tabLoginBtn.classList.add("active");
    tabRegisterBtn.classList.remove("active");
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
  } else {
    tabRegisterBtn.classList.add("active");
    tabLoginBtn.classList.remove("active");
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
  }
}

function showAuthMessage(text, type = "error") {
  authMessage.textContent = text;
  authMessage.className = `auth-message ${type}`;
  authMessage.classList.remove("hidden");
}

function hideAuthMessage() {
  authMessage.classList.add("hidden");
}

document.querySelectorAll(".toggle-pass").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.target);
    if (!target) return;
    target.type = target.type === "password" ? "text" : "password";
  });
});

function rememberAccountLocally(username, role) {
  let list = getRememberedAccounts().filter((acc) => acc.username.toLowerCase() !== username.toLowerCase());
  list.unshift({ username, role });
  list = list.slice(0, 6);
  saveRememberedAccounts(list);
}

function renderRememberedAccounts() {
  const list = getRememberedAccounts();
  if (!list.length) {
    savedAccountsBox.classList.add("hidden");
    savedAccountsList.innerHTML = "";
    return;
  }

  savedAccountsBox.classList.remove("hidden");
  savedAccountsList.innerHTML = "";

  list.forEach((acc) => {
    const chip = document.createElement("div");
    chip.className = "saved-account-chip";

    const label = document.createElement("span");
    label.textContent = acc.role === "admin" ? `🛡️ ${acc.username}` : `👤 ${acc.username}`;
    label.addEventListener("click", () => {
      loginUsernameInput.value = acc.username;
      loginPasswordInput.focus();
    });

    const removeBtn = document.createElement("span");
    removeBtn.className = "saved-account-remove";
    removeBtn.textContent = "✕";
    removeBtn.title = "Siyahıdan sil";
    removeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const updated = getRememberedAccounts().filter((item) => item.username !== acc.username);
      saveRememberedAccounts(updated);
      renderRememberedAccounts();
    });

    chip.appendChild(label);
    chip.appendChild(removeBtn);
    savedAccountsList.appendChild(chip);
  });
}

function startLockCountdown() {
  if (lockInterval) clearInterval(lockInterval);
  loginSubmitBtn.disabled = true;

  lockInterval = setInterval(() => {
    const remaining = Math.ceil((lockUntil - Date.now()) / 1000);
    if (remaining <= 0) {
      clearInterval(lockInterval);
      lockInterval = null;
      failedAttempts = 0;
      lockUntil = 0;
      loginSubmitBtn.disabled = false;
      hideAuthMessage();
      refreshAdminPanel();
    } else {
      const dict = translations[currentSettings.lang] || translations.az;
      showAuthMessage(dict.errLocked + remaining, "error");
    }
  }, 500);
}

// ========== QEYDİYYAT ==========
registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const dict = translations[currentSettings.lang] || translations.az;
  const username = regUsernameInput.value.trim();
  const password = regPasswordInput.value;

  if (!username || !password) {
    showAuthMessage(dict.errEmpty, "error");
    return;
  }
  if (username.length < 3 || password.length < 4) {
    showAuthMessage(dict.errShortFields, "error");
    return;
  }

  const users = getUsers();
  const adminCfg = getAdminConfig();
  const isTaken =
    username.toLowerCase() === (adminCfg?.username || DEFAULT_ADMIN_USERNAME).toLowerCase() ||
    users.some((u) => u.username.toLowerCase() === username.toLowerCase());

  if (isTaken) {
    showAuthMessage(dict.errUsernameTaken, "error");
    return;
  }

  const passwordHash = await hashPassword(password);
  const newUser = {
    username,
    passwordHash,
    role: "member",
    createdAt: new Date().toLocaleDateString("az-AZ")
  };

  users.push(newUser);
  saveUsers(users);
  addSystemLog(`Yeni istifadəçi qeydiyyatdan keçdi: ${username}`);

  if (regRememberCheck.checked) {
    rememberAccountLocally(username, "member");
  }

  setActiveUser({ username, role: "member" });
  regUsernameInput.value = "";
  regPasswordInput.value = "";
  closeAuthModal();
});

// ========== GİRİŞ ==========
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const dict = translations[currentSettings.lang] || translations.az;

  if (Date.now() < lockUntil) {
    startLockCountdown();
    return;
  }

  const username = loginUsernameInput.value.trim();
  const password = loginPasswordInput.value;

  if (!username || !password) {
    showAuthMessage(dict.errEmpty, "error");
    return;
  }

  const enteredHash = await hashPassword(password);
  const adminCfg = getAdminConfig();

  if (
    adminCfg &&
    username.toLowerCase() === adminCfg.username.toLowerCase() &&
    enteredHash === adminCfg.passwordHash
  ) {
    failedAttempts = 0;
    if (rememberMeCheck.checked) {
      rememberAccountLocally(adminCfg.username, "admin");
    }
    setActiveUser({ username: adminCfg.username, role: "admin" });
    addSystemLog("Admin sistemə daxil oldu.");
    loginPasswordInput.value = "";
    closeAuthModal();
    return;
  }

  const users = getUsers();
  const foundUser = users.find(
    (u) => u.username.toLowerCase() === username.toLowerCase() && u.passwordHash === enteredHash
  );

  if (foundUser) {
    failedAttempts = 0;
    if (rememberMeCheck.checked) {
      rememberAccountLocally(foundUser.username, "member");
    }
    setActiveUser({ username: foundUser.username, role: "member" });
    addSystemLog(`İstifadəçi daxil oldu: ${foundUser.username}`);
    loginPasswordInput.value = "";
    closeAuthModal();
    return;
  }

  failedAttempts += 1;
  if (failedAttempts >= 5) {
    lockUntil = Date.now() + 30000;
    startLockCountdown();
    refreshAdminPanel();
  } else {
    showAuthMessage(`${dict.errInvalidLogin} (${failedAttempts}/5)`, "error");
  }
});

// ========== QONAQ KİMİ BAXMAQ ==========
guestBrowseBtn.addEventListener("click", () => {
  setActiveUser(null);
  closeAuthModal();
});

logoutBtn.addEventListener("click", () => {
  setActiveUser(null);
  currentViewTab = "all";
  adminDashboardSection.classList.add("hidden");
  openAuthModal("login");
});

headerLoginBtn.addEventListener("click", () => openAuthModal("login"));
headerRegisterBtn.addEventListener("click", () => openAuthModal("register"));
tabLoginBtn.addEventListener("click", () => switchAuthTab("login"));
tabRegisterBtn.addEventListener("click", () => switchAuthTab("register"));

function setActiveUser(userObj) {
  activeUser = userObj;
  if (userObj) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userObj));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
  updateAuthUI();
  renderAds();
}

function updateAuthUI() {
  const dict = translations[currentSettings.lang] || translations.az;

  if (!activeUser) {
    guestHeaderControls.classList.remove("hidden");
    loggedUserControls.classList.add("hidden");
    openAdminPanelBtn.classList.add("hidden");
    adminDashboardSection.classList.add("hidden");
    myAdsTabBtn.classList.add("hidden");
    currentViewTab = "all";

    userRoleBadge.textContent = dict.guestModeBadge;
    roleDescriptionText.textContent = dict.guestRoleDesc;
  } else if (activeUser.role === "admin") {
    guestHeaderControls.classList.add("hidden");
    loggedUserControls.classList.remove("hidden");
    openAdminPanelBtn.classList.remove("hidden");
    myAdsTabBtn.classList.remove("hidden");
    activeUsernameDisplay.textContent = `${activeUser.username} (Admin)`;

    userRoleBadge.textContent = dict.adminModeBadge;
    roleDescriptionText.textContent = dict.adminRoleDesc;
    refreshAdminPanel();
  } else {
    guestHeaderControls.classList.add("hidden");
    loggedUserControls.classList.remove("hidden");
    openAdminPanelBtn.classList.add("hidden");
    adminDashboardSection.classList.add("hidden");
    myAdsTabBtn.classList.remove("hidden");
    activeUsernameDisplay.textContent = activeUser.username;

    userRoleBadge.textContent = dict.memberModeBadge;
    roleDescriptionText.textContent = dict.memberRoleDesc;
  }
}

// ========== ELAN YERLƏŞDİRMƏK & REDAKTƏ ETMƏK ==========
openNewAdBtn.addEventListener("click", () => {
  if (!activeUser) {
    openAuthModal("login");
    showAuthMessage("Elan yerləşdirmək üçün hesabınıza daxil olun və ya qeydiyyatdan keçin.", "error");
    return;
  }
  openAdFormModal(null);
});

closeAdFormModalBtn.addEventListener("click", () => {
  adFormModalOverlay.classList.remove("active");
});

adImageFileInput.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) {
    uploadedImageDataUrl = "";
    imageCompressStatus.classList.add("hidden");
    return;
  }
  try {
    const origKb = Math.max(1, Math.round(file.size / 1024));
    uploadedImageDataUrl = await compressImageFile(file, 900, 0.76);
    const compKb = Math.max(1, Math.round((uploadedImageDataUrl.length * 3) / 4 / 1024));
    imageCompressStatus.textContent = `✅ Şəkil optimallaşdırıldı: ${origKb} KB → ${compKb} KB`;
    imageCompressStatus.classList.remove("hidden");
  } catch {
    uploadedImageDataUrl = "";
    imageCompressStatus.classList.add("hidden");
  }
});

function openAdFormModal(adToEdit) {
  uploadedImageDataUrl = "";
  adImageFileInput.value = "";
  imageCompressStatus.classList.add("hidden");

  if (adToEdit) {
    if (!activeUser || adToEdit.owner !== activeUser.username) {
      alert("Yalnız elan sahibi öz elanını redaktə edə bilər!");
      return;
    }
    adFormModalTitle.textContent = "✏️ Elanı Redaktə Et";
    saveAdSubmitBtn.textContent = "Dəyişiklikləri Yadda Saxla";
    editingAdIdInput.value = adToEdit.id;
    adTitleInput.value = adToEdit.title;
    adCategoryInput.value = adToEdit.category;
    adCityInput.value = adToEdit.city;
    adPriceInput.value = adToEdit.price;
    adCurrencyInput.value = adToEdit.currency;
    adPhoneInput.value = adToEdit.phone;
    adImageUrlInput.value = adToEdit.image && !adToEdit.image.startsWith("data:") ? adToEdit.image : "";
    uploadedImageDataUrl = adToEdit.image && adToEdit.image.startsWith("data:") ? adToEdit.image : "";
    adDescInput.value = adToEdit.description;
  } else {
    adFormModalTitle.textContent = "➕ Yeni Elan Yerləşdir";
    saveAdSubmitBtn.textContent = "Elanı Paylaş";
    editingAdIdInput.value = "";
    adEditorForm.reset();
  }

  adFormModalOverlay.classList.add("active");
}

adEditorForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!activeUser) return;

  const editId = editingAdIdInput.value;
  const finalImage = uploadedImageDataUrl || adImageUrlInput.value.trim();
  const ads = getAds();

  if (editId) {
    const idx = ads.findIndex((a) => a.id === editId);
    if (idx === -1) return;
    if (ads[idx].owner !== activeUser.username) {
      alert("İcazə yoxdur!");
      return;
    }
    ads[idx] = {
      ...ads[idx],
      title: adTitleInput.value.trim(),
      category: adCategoryInput.value,
      city: adCityInput.value.trim(),
      price: Number(adPriceInput.value) || 0,
      currency: adCurrencyInput.value,
      phone: adPhoneInput.value.trim(),
      image: finalImage,
      description: adDescInput.value.trim()
    };
    addSystemLog(`Elan redaktə edildi: "${ads[idx].title}" (${activeUser.username})`);
  } else {
    const isAdminPosting = activeUser.role === "admin";
    const newAd = {
      id: "ad_" + Date.now(),
      title: adTitleInput.value.trim(),
      category: adCategoryInput.value,
      city: adCityInput.value.trim(),
      price: Number(adPriceInput.value) || 0,
      currency: adCurrencyInput.value,
      phone: adPhoneInput.value.trim(),
      image: finalImage,
      description: adDescInput.value.trim(),
      owner: activeUser.username,
      approved: isAdminPosting,
      vip: false,
      vipExpiresAt: null,
      pendingVip: null,
      isDemo: false,
      realClicks: 0,
      createdAt: Date.now()
    };
    ads.unshift(newAd);
    addSystemLog(`Yeni elan əlavə edildi: "${newAd.title}" (${activeUser.username})`);
  }

  saveAds(ads);
  adFormModalOverlay.classList.remove("active");
  renderAds();
  refreshAdminPanel();
});

// ========== ELANLARI FİLTRLƏMƏK VƏ GÖSTƏRMƏK ==========
document.querySelectorAll(".ads-view-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".ads-view-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    currentViewTab = tab.dataset.viewTab;
    renderAds();
  });
});

[adSearchInput, adMinPriceInput, adMaxPriceInput].forEach((input) => {
  input.addEventListener("input", renderAds);
});

[adCategoryFilter, adSortSelect].forEach((sel) => {
  sel.addEventListener("change", renderAds);
});

resetFiltersBtn.addEventListener("click", () => {
  adSearchInput.value = "";
  adCategoryFilter.value = "all";
  adMinPriceInput.value = "";
  adMaxPriceInput.value = "";
  adSortSelect.value = "vipFirst";
  renderAds();
});

function renderAds() {
  checkExpiredVips();
  const allAds = getAds();
  const query = adSearchInput.value.trim().toLowerCase();
  const cat = adCategoryFilter.value;
  const minPrice = adMinPriceInput.value !== "" ? Number(adMinPriceInput.value) : null;
  const maxPrice = adMaxPriceInput.value !== "" ? Number(adMaxPriceInput.value) : null;
  const sortMode = adSortSelect.value;

  const isAdmin = activeUser?.role === "admin";

  let filtered = allAds.filter((ad) => {
    if (currentViewTab === "mine") {
      if (!activeUser || ad.owner !== activeUser.username) return false;
    } else {
      const isOwner = activeUser && ad.owner === activeUser.username;
      if (!ad.approved && !isAdmin && !isOwner) return false;
    }

    if (cat !== "all" && ad.category !== cat) return false;
    if (minPrice !== null && ad.price < minPrice) return false;
    if (maxPrice !== null && ad.price > maxPrice) return false;

    if (query) {
      const hay = `${ad.title} ${ad.city} ${ad.description} ${ad.owner}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  filtered.sort((a, b) => {
    if (sortMode === "vipFirst") {
      if (a.vip !== b.vip) return b.vip ? 1 : -1;
      return b.createdAt - a.createdAt;
    }
    if (sortMode === "priceAsc") return a.price - b.price;
    if (sortMode === "priceDesc") return b.price - a.price;
    if (sortMode === "viewsDesc") return getAdViewCount(b) - getAdViewCount(a);
    return b.createdAt - a.createdAt;
  });

  adsShownCount.textContent = filtered.length;
  adsGrid.innerHTML = "";

  if (filtered.length === 0) {
    adsGrid.innerHTML = `<div class="empty-ads-box">😕 Seçilmiş filtrlərə uyğun elan tapılmadı.</div>`;
    return;
  }

  filtered.forEach((ad) => {
    const catInfo = CATEGORIES[ad.category] || CATEGORIES.diger;
    const views = getAdViewCount(ad);
    const isOwner = activeUser && ad.owner === activeUser.username;

    const card = document.createElement("article");
    card.className = `ad-card ${ad.vip ? "vip-card" : ""}`;

    const mediaDiv = document.createElement("div");
    mediaDiv.className = "ad-media";
    mediaDiv.addEventListener("click", () => openAdDetailModal(ad.id));

    if (ad.image) {
      const img = document.createElement("img");
      img.src = ad.image;
      img.alt = ad.title;
      mediaDiv.appendChild(img);
    } else {
      const iconSpan = document.createElement("span");
      iconSpan.className = "ad-placeholder-icon";
      iconSpan.textContent = catInfo.icon;
      mediaDiv.appendChild(iconSpan);
    }

    if (ad.vip) {
      const vipBadge = document.createElement("span");
      vipBadge.className = "ad-vip-badge";
      vipBadge.textContent = `⭐ VIP (${formatVipRemaining(ad.vipExpiresAt)})`;
      mediaDiv.appendChild(vipBadge);
    }

    if (!ad.approved) {
      const st = document.createElement("span");
      st.className = "ad-status-badge pending";
      st.textContent = "⏳ Təsdiq gözləyir";
      mediaDiv.appendChild(st);
    } else if (ad.pendingVip) {
      const st = document.createElement("span");
      st.className = "ad-status-badge vip-pending";
      st.textContent = "💳 VIP ödəniş yoxlanılır";
      mediaDiv.appendChild(st);
    }

    const bodyDiv = document.createElement("div");
    bodyDiv.className = "ad-body";

    const priceRow = document.createElement("div");
    priceRow.className = "ad-price-row";
    priceRow.innerHTML = `
      <span class="ad-price">${escapeHtml(ad.price.toLocaleString("az-AZ"))} ${escapeHtml(ad.currency)}</span>
      <span class="ad-views-pill" title="İzləyici sayına görə baxış">👁️ ${views} baxış</span>
    `;

    const titleEl = document.createElement("h3");
    titleEl.className = "ad-title";
    titleEl.textContent = ad.title;
    titleEl.addEventListener("click", () => openAdDetailModal(ad.id));

    const metaEl = document.createElement("div");
    metaEl.className = "ad-meta";
    metaEl.innerHTML = `
      <span>📍 ${escapeHtml(ad.city)}</span>
      <span>•</span>
      <span>${escapeHtml(catInfo.label)}</span>
      <span>•</span>
      <span>👤 ${escapeHtml(ad.owner)}</span>
    `;

    const actionsEl = document.createElement("div");
    actionsEl.className = "ad-card-actions";

    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "ad-btn";
    viewBtn.textContent = "Bax";
    viewBtn.addEventListener("click", () => openAdDetailModal(ad.id));
    actionsEl.appendChild(viewBtn);

    const waBtn = document.createElement("a");
    waBtn.className = "ad-btn wa-btn";
    waBtn.href = getWhatsAppShareUrl(ad);
    waBtn.target = "_blank";
    waBtn.rel = "noopener noreferrer";
    waBtn.textContent = "💬 WhatsApp";
    actionsEl.appendChild(waBtn);

    if (isOwner) {
      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "ad-btn";
      editBtn.textContent = "✏️ Redaktə";
      editBtn.addEventListener("click", () => openAdFormModal(ad));
      actionsEl.appendChild(editBtn);

      if (!ad.vip && !ad.pendingVip) {
        const vipBtn = document.createElement("button");
        vipBtn.type = "button";
        vipBtn.className = "ad-btn vip-btn";
        vipBtn.textContent = "⭐ VIP Et";
        vipBtn.addEventListener("click", () => openVipModal(ad.id));
        actionsEl.appendChild(vipBtn);
      }
    }

    if (isOwner || isAdmin) {
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "ad-btn danger-btn";
      delBtn.textContent = "🗑️ Sil";
      delBtn.addEventListener("click", () => deleteAdById(ad.id));
      actionsEl.appendChild(delBtn);
    }

    bodyDiv.appendChild(priceRow);
    bodyDiv.appendChild(titleEl);
    bodyDiv.appendChild(metaEl);
    bodyDiv.appendChild(actionsEl);

    card.appendChild(mediaDiv);
    card.appendChild(bodyDiv);
    adsGrid.appendChild(card);
  });
}

function deleteAdById(adId) {
  const ads = getAds();
  const target = ads.find((a) => a.id === adId);
  if (!target) return;

  const isAdmin = activeUser?.role === "admin";
  const isOwner = activeUser && target.owner === activeUser.username;
  if (!isAdmin && !isOwner) return;

  if (!confirm(`"${target.title}" elanını silmək istədiyinizə əminsiniz?`)) return;

  const updated = ads.filter((a) => a.id !== adId);
  saveAds(updated);
  addSystemLog(`Elan silindi: "${target.title}" (${activeUser.username})`);
  renderAds();
  refreshAdminPanel();
}

// ========== ELAN DETALLARI MODALI (REAL KLİK + DİNAMİK SEO + WHATSAPP) ==========
function openAdDetailModal(adId) {
  const ads = getAds();
  const idx = ads.findIndex((a) => a.id === adId);
  if (idx === -1) return;

  ads[idx].realClicks = (ads[idx].realClicks || 0) + 1;
  saveAds(ads);

  const ad = ads[idx];
  const catInfo = CATEGORIES[ad.category] || CATEGORIES.diger;
  const views = getAdViewCount(ad);

  updateSeoForAd(ad);

  detailModalTitle.textContent = ad.title;
  detailModalBody.innerHTML = `
    ${ad.image ? `<img src="${escapeHtml(ad.image)}" alt="${escapeHtml(ad.title)}" class="detail-image" />` : ""}
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
      <span class="detail-price">${escapeHtml(ad.price.toLocaleString("az-AZ"))} ${escapeHtml(ad.currency)}</span>
      <span class="ad-views-pill">👁️ ${views} baxış</span>
    </div>
    <div class="detail-meta-grid">
      <div><strong>Kateqoriya:</strong> ${escapeHtml(catInfo.label)}</div>
      <div><strong>Şəhər:</strong> ${escapeHtml(ad.city)}</div>
      <div><strong>Elan sahibi:</strong> 👤 ${escapeHtml(ad.owner)}</div>
      <div><strong>Əlaqə:</strong> 📞 ${escapeHtml(ad.phone)}</div>
    </div>
    ${ad.vip ? `<div class="bank-info-box">⭐ Bu elan <strong>VIP</strong> statusundadır (Qalan müddət: ${escapeHtml(formatVipRemaining(ad.vipExpiresAt))})</div>` : ""}
    <p class="detail-desc">${escapeHtml(ad.description)}</p>
    <a href="${escapeHtml(getWhatsAppShareUrl(ad))}" target="_blank" rel="noopener noreferrer" class="wa-share-btn">
      💬 Bu elanı WhatsApp-da Paylaş
    </a>
  `;

  adDetailModalOverlay.classList.add("active");
  renderAds();
}

closeDetailModalBtn.addEventListener("click", () => {
  adDetailModalOverlay.classList.remove("active");
  resetSeoMeta();
  if (window.location.hash.startsWith("#elan=")) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
});

// ========== VIP ÖDƏNİŞ MODALI (ADMİN PAKETLƏRİNƏ BAĞLI) ==========
function openVipModal(adId) {
  const ads = getAds();
  const ad = ads.find((a) => a.id === adId);
  if (!ad) return;

  currentVipAdId = adId;
  vipTargetAdTitle.textContent = ad.title;
  vipBankInfoDisplay.textContent = siteMeta.vipCardInfo;

  renderVipPackageOptions();
  vipModalOverlay.classList.add("active");
}

closeVipModalBtn.addEventListener("click", () => {
  vipModalOverlay.classList.remove("active");
  currentVipAdId = null;
});

function renderVipPackageOptions() {
  vipPackagesOptions.innerHTML = "";
  const pkgs = siteMeta.vipPackages;
  if (!pkgs.length) {
    vipPackagesOptions.innerHTML = `<p style="color:#b91c1c; font-size:0.85rem;">Hazırda aktiv VIP paketi yoxdur. Adminlə əlaqə saxlayın.</p>`;
    return;
  }

  if (!pkgs.some((p) => p.id === selectedVipPackageId)) {
    selectedVipPackageId = pkgs[0].id;
  }

  pkgs.forEach((pkg) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `vip-package-btn ${pkg.id === selectedVipPackageId ? "active" : ""}`;
    btn.innerHTML = `
      <strong>⭐ ${pkg.days} Gün</strong>
      <span>${escapeHtml(pkg.price)} ${escapeHtml(pkg.currency)}</span>
    `;
    btn.addEventListener("click", () => {
      selectedVipPackageId = pkg.id;
      renderVipPackageOptions();
    });
    vipPackagesOptions.appendChild(btn);
  });
}

document.querySelectorAll(".vip-method-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".vip-method-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    if (tab.dataset.vipMethod === "card") {
      vipCardPayForm.classList.remove("hidden");
      vipTransferPayForm.classList.add("hidden");
    } else {
      vipCardPayForm.classList.add("hidden");
      vipTransferPayForm.classList.remove("hidden");
    }
  });
});

vipCardPayForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentVipAdId) return;

  const pkg = siteMeta.vipPackages.find((p) => p.id === selectedVipPackageId);
  if (!pkg) return;

  const num = vipCardNumber.value.replace(/\s+/g, "");
  if (num.length < 12 || vipCardCvv.value.length < 3) {
    alert("Zəhmət olmasa düzgün demo kart məlumatı daxil edin.");
    return;
  }

  const ads = getAds();
  const idx = ads.findIndex((a) => a.id === currentVipAdId);
  if (idx !== -1) {
    ads[idx].vip = true;
    ads[idx].vipExpiresAt = Date.now() + pkg.days * 86400000;
    ads[idx].pendingVip = null;
    saveAds(ads);
    addSystemLog(`Demo kartla VIP aktivləşdirildi: "${ads[idx].title}" (${pkg.days} gün)`);
  }

  vipCardPayForm.reset();
  vipModalOverlay.classList.remove("active");
  renderAds();
  refreshAdminPanel();
  alert(`Təbriklər! Elanınız ${pkg.days} gün müddətinə VIP edildi ⭐`);
});

vipTransferPayForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentVipAdId) return;

  const pkg = siteMeta.vipPackages.find((p) => p.id === selectedVipPackageId);
  if (!pkg) return;

  const note = vipTransferNote.value.trim();
  const ads = getAds();
  const idx = ads.findIndex((a) => a.id === currentVipAdId);
  if (idx !== -1) {
    ads[idx].pendingVip = {
      days: pkg.days,
      price: pkg.price,
      currency: pkg.currency,
      note,
      requestedAt: new Date().toLocaleString("az-AZ")
    };
    saveAds(ads);
    addSystemLog(`VIP bank köçürməsi istəyi göndərildi: "${ads[idx].title}" (${pkg.days} gün)`);
  }

  vipTransferPayForm.reset();
  vipModalOverlay.classList.remove("active");
  renderAds();
  refreshAdminPanel();
  alert("Ödəniş qeydiniz Admin təsdiqinə göndərildi! Təsdiqləndikdən sonra elanınız VIP olacaq.");
});

// ========== CANLI İZLƏYİCİ SAYĞACI ==========
function updateViewerBadgeDisplay() {
  let shown = Math.max(0, Number(siteMeta.viewerCount) || 0);
  if (siteMeta.viewerFluctuate && shown > 5) {
    const delta = Math.floor(Math.random() * 5) - 2;
    shown = Math.max(1, shown + delta);
  }
  liveViewerCount.textContent = shown;
}

setInterval(updateViewerBadgeDisplay, 4500);

// ========== TOPLU ELAN YÜKLƏMƏ (JSON / CSV) & EXPORT ==========
function parseCsvLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

adminBulkImportBtn.addEventListener("click", () => {
  if (activeUser?.role !== "admin") return;
  const file = adminBulkImportInput.files[0];
  if (!file) {
    alert("Zəhmət olmasa .json və ya .csv faylı seçin.");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const content = String(reader.result || "").trim();
      let importedItems = [];

      if (file.name.toLowerCase().endsWith(".json")) {
        const parsed = JSON.parse(content);
        importedItems = Array.isArray(parsed) ? parsed : [];
      } else {
        const lines = content.split(/\r?\n/).filter((l) => l.trim() !== "");
        if (lines.length < 2) throw new Error("CSV boşdur");
        const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
        for (let i = 1; i < lines.length; i++) {
          const cols = parseCsvLine(lines[i]);
          const obj = {};
          headers.forEach((h, idx) => {
            obj[h] = cols[idx] || "";
          });
          importedItems.push(obj);
        }
      }

      const ads = getAds();
      let addedCount = 0;
      importedItems.forEach((raw, idx) => {
        if (!raw.title) return;
        const cat = CATEGORIES[raw.category] ? raw.category : "diger";
        ads.unshift({
          id: `imp_${Date.now()}_${idx}`,
          title: String(raw.title).slice(0, 90),
          category: cat,
          city: String(raw.city || "Bakı").slice(0, 40),
          price: Number(raw.price) || 0,
          currency: ["AZN", "USD", "EUR"].includes(raw.currency) ? raw.currency : "AZN",
          phone: String(raw.phone || "+994 50 000 00 00").slice(0, 30),
          image: String(raw.image || ""),
          description: String(raw.description || raw.title).slice(0, 1000),
          owner: activeUser.username,
          approved: true,
          vip: Boolean(raw.vip),
          vipExpiresAt: raw.vip ? Date.now() + 7 * 86400000 : null,
          pendingVip: null,
          isDemo: false,
          realClicks: 0,
          createdAt: Date.now()
        });
        addedCount++;
      });

      saveAds(ads);
      adminBulkImportInput.value = "";
      bulkImportFeedback.textContent = `✅ ${addedCount} ədəd elan uğurla sayta əlavə edildi!`;
      bulkImportFeedback.classList.remove("hidden");
      addSystemLog(`Toplu yükləmə: ${addedCount} elan əlavə edildi.`);
      renderAds();
      refreshAdminPanel();
    } catch {
      alert("Fayl formatı düzgün deyil! Zəhmət olmasa düzgün JSON və ya CSV seçin.");
    }
  };
  reader.readAsText(file, "UTF-8");
});

adminDownloadSampleCsvBtn.addEventListener("click", () => {
  const sample = [
    "title,category,city,price,currency,phone,description",
    "\"Samsung Galaxy S24 Ultra 256GB\",elektronika,Bakı,1950,AZN,+994 50 111 22 33,\"Yeni kimidir, qutusu və zəmanəti var.\"",
    "\"Hyundai Elantra 2018\",avto,Gəncə,21500,AZN,+994 55 444 55 66,\"Rəsmi servis maşınıdır, vuruğu yoxdur.\""
  ].join("\n");
  const blob = new Blob([sample], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "numune_elanlar.csv";
  a.click();
  URL.revokeObjectURL(url);
});

adminExportJsonBtn.addEventListener("click", () => {
  const ads = getAds();
  const blob = new Blob([JSON.stringify(ads, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `reklam_sayti_elanlar_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  addSystemLog("Elan bazası JSON formatında export edildi.");
});

// ========== ADMİN PANELİ FUNKSİONALLIĞI ==========
openAdminPanelBtn.addEventListener("click", () => {
  if (activeUser?.role !== "admin") return;
  adminDashboardSection.classList.toggle("hidden");
  refreshAdminPanel();
});

closeAdminPanelBtn.addEventListener("click", () => {
  adminDashboardSection.classList.add("hidden");
});

document.querySelectorAll(".admin-tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".admin-tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.dataset.adminTab;
    document.getElementById("adminTabAds").classList.toggle("hidden", target !== "ads");
    document.getElementById("adminTabImport").classList.toggle("hidden", target !== "import");
    document.getElementById("adminTabUsers").classList.toggle("hidden", target !== "users");
    document.getElementById("adminTabSecurity").classList.toggle("hidden", target !== "security");
    document.getElementById("adminTabLogs").classList.toggle("hidden", target !== "logs");
  });
});

document.querySelectorAll(".admin-filter-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".admin-filter-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    currentAdminAdFilter = chip.dataset.adFilter;
    renderAdminAdsList();
  });
});

function showAdminFeedback(msg) {
  adminActionFeedback.textContent = msg;
  adminActionFeedback.classList.remove("hidden");
  setTimeout(() => adminActionFeedback.classList.add("hidden"), 4000);
}

function refreshAdminPanel() {
  if (activeUser?.role !== "admin") return;
  checkExpiredVips();

  const users = getUsers();
  const remembered = getRememberedAccounts();
  const ads = getAds();

  statTotalAds.textContent = ads.length;
  statPendingAds.textContent = ads.filter((a) => !a.approved).length;
  statVipAds.textContent = `${ads.filter((a) => a.vip).length} / ${ads.filter((a) => a.pendingVip).length}`;
  statTotalUsers.textContent = users.length + 1;
  statRememberedCount.textContent = remembered.length;
  statLockStatus.textContent = Date.now() < lockUntil ? "Kilidlidir 🔒" : "Aktiv deyil ✅";

  adminViewerInput.value = siteMeta.viewerCount;
  adminNormalPctInput.value = siteMeta.normalPercent;
  adminVipPctInput.value = siteMeta.vipPercent;
  adminViewerLiveCheck.checked = Boolean(siteMeta.viewerFluctuate);
  adminVipCardInput.value = siteMeta.vipCardInfo;

  renderAdminAdsList();
  renderAdminUsersList();
  renderAdminVipPackages();
  renderAdminLogs();
}

function renderAdminAdsList() {
  const ads = getAds().filter((ad) => {
    if (currentAdminAdFilter === "pending") return !ad.approved;
    if (currentAdminAdFilter === "vipPending") return Boolean(ad.pendingVip);
    if (currentAdminAdFilter === "vip") return ad.vip;
    return true;
  });

  adminAdsList.innerHTML = "";
  if (!ads.length) {
    adminAdsList.innerHTML = `<p style="color:#64748b; font-size:0.88rem;">Bu filtr üzrə elan yoxdur.</p>`;
    return;
  }

  ads.forEach((ad) => {
    const row = document.createElement("div");
    row.className = "admin-ad-row";

    const info = document.createElement("div");
    const statusBadge = ad.approved
      ? `<span class="user-role-tag approved">Təsdiqli</span>`
      : `<span class="user-role-tag pending">Gözləyir</span>`;
    const vipBadge = ad.vip
      ? `<span class="user-role-tag vip">⭐ VIP (${formatVipRemaining(ad.vipExpiresAt)})</span>`
      : "";
    const pendingVipNote = ad.pendingVip
      ? `<div style="font-size:0.78rem; color:#b45309; margin-top:0.2rem;">💳 VIP İstəyi: ${ad.pendingVip.days} gün (${ad.pendingVip.price} ${ad.pendingVip.currency}) — Qeyd: "${escapeHtml(ad.pendingVip.note)}"</div>`
      : "";

    info.innerHTML = `
      <strong>${escapeHtml(ad.title)}</strong>
      <div style="font-size:0.78rem; color:#475569; margin-top:0.15rem;">
        👤 ${escapeHtml(ad.owner)} • 💰 ${escapeHtml(ad.price)} ${escapeHtml(ad.currency)} • 👁️ ${getAdViewCount(ad)} baxış ${statusBadge} ${vipBadge}
      </div>
      ${pendingVipNote}
    `;

    const acts = document.createElement("div");
    acts.className = "admin-ad-row-actions";

    if (!ad.approved) {
      const appBtn = document.createElement("button");
      appBtn.type = "button";
      appBtn.className = "admin-action-btn success";
      appBtn.textContent = "✅ Təsdiqlə";
      appBtn.addEventListener("click", () => {
        const all = getAds();
        const item = all.find((x) => x.id === ad.id);
        if (item) {
          item.approved = true;
          saveAds(all);
          addSystemLog(`Elan təsdiqləndi: "${item.title}"`);
          renderAds();
          refreshAdminPanel();
        }
      });
      acts.appendChild(appBtn);
    }

    if (ad.pendingVip) {
      const appVipBtn = document.createElement("button");
      appVipBtn.type = "button";
      appVipBtn.className = "admin-action-btn vip";
      appVipBtn.textContent = `⭐ VIP Təsdiqlə (${ad.pendingVip.days}g)`;
      appVipBtn.addEventListener("click", () => {
        const all = getAds();
        const item = all.find((x) => x.id === ad.id);
        if (item && item.pendingVip) {
          item.vip = true;
          item.vipExpiresAt = Date.now() + item.pendingVip.days * 86400000;
          item.pendingVip = null;
          item.approved = true;
          saveAds(all);
          addSystemLog(`Admin VIP ödənişini təsdiqlədi: "${item.title}"`);
          renderAds();
          refreshAdminPanel();
        }
      });
      acts.appendChild(appVipBtn);
    }

    const customVipBtn = document.createElement("button");
    customVipBtn.type = "button";
    customVipBtn.className = "admin-action-btn";
    customVipBtn.textContent = "⏱️ VIP Müddəti";
    customVipBtn.addEventListener("click", () => openAdminVipDaysModal(ad.id));
    acts.appendChild(customVipBtn);

    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "admin-action-btn";
    viewBtn.textContent = "👁️ Bax";
    viewBtn.addEventListener("click", () => openAdDetailModal(ad.id));
    acts.appendChild(viewBtn);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "admin-action-btn danger";
    delBtn.textContent = "🗑️ Sil";
    delBtn.addEventListener("click", () => deleteAdById(ad.id));
    acts.appendChild(delBtn);

    row.appendChild(info);
    row.appendChild(acts);
    adminAdsList.appendChild(row);
  });
}

function openAdminVipDaysModal(adId) {
  const ad = getAds().find((a) => a.id === adId);
  if (!ad) return;
  currentAdminVipTargetId = adId;
  adminVipDaysTargetTitle.textContent = ad.title;
  const currentRem = ad.vip && ad.vipExpiresAt ? Math.max(1, Math.ceil((ad.vipExpiresAt - Date.now()) / 86400000)) : 7;
  adminCustomVipDaysInput.value = currentRem;
  adminVipDaysModalOverlay.classList.add("active");
}

closeAdminVipDaysModalBtn.addEventListener("click", () => {
  adminVipDaysModalOverlay.classList.remove("active");
  currentAdminVipTargetId = null;
});

adminVipDaysForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentAdminVipTargetId) return;
  const days = Math.max(0, Number(adminCustomVipDaysInput.value) || 0);
  const all = getAds();
  const item = all.find((x) => x.id === currentAdminVipTargetId);
  if (item) {
    if (days === 0) {
      item.vip = false;
      item.vipExpiresAt = null;
      item.pendingVip = null;
      addSystemLog(`Admin VIP statusunu ləğv etdi: "${item.title}"`);
    } else {
      item.vip = true;
      item.vipExpiresAt = Date.now() + days * 86400000;
      item.pendingVip = null;
      item.approved = true;
      addSystemLog(`Admin VIP müddətini təyin etdi: "${item.title}" (${days} gün)`);
    }
    saveAds(all);
  }
  adminVipDaysModalOverlay.classList.remove("active");
  renderAds();
  refreshAdminPanel();
});

adminDeleteDemoAdsBtn.addEventListener("click", () => {
  const ads = getAds();
  const remaining = ads.filter((a) => !a.isDemo);
  if (remaining.length === ads.length) {
    alert("Yoxlama (demo) elan tapılmadı.");
    return;
  }
  if (confirm("Bütün yoxlama (demo) elanlar silinsin?")) {
    saveAds(remaining);
    addSystemLog("Admin bütün yoxlama (demo) elanları sildi.");
    renderAds();
    refreshAdminPanel();
  }
});

adminClearAllAdsBtn.addEventListener("click", () => {
  if (confirm("⚠️ Saytdakı BÜTÜN elanlar silinsin?")) {
    saveAds([]);
    addSystemLog("Admin bütün elanları sildi.");
    renderAds();
    refreshAdminPanel();
  }
});

adminViewerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  siteMeta.viewerCount = Math.max(0, Number(adminViewerInput.value) || 0);
  siteMeta.normalPercent = Math.max(0, Number(adminNormalPctInput.value) || 0);
  siteMeta.vipPercent = Math.max(0, Number(adminVipPctInput.value) || 0);
  siteMeta.viewerFluctuate = adminViewerLiveCheck.checked;
  saveSiteMeta();
  updateViewerBadgeDisplay();
  renderAds();
  refreshAdminPanel();
  addSystemLog(`İzləyici sayı (${siteMeta.viewerCount}) və baxış faizləri (${siteMeta.normalPercent}% / ${siteMeta.vipPercent}%) yeniləndi.`);
  alert("İzləyici sayı və elan baxış faizləri yadda saxlanıldı!");
});

function renderAdminVipPackages() {
  adminVipPackagesList.innerHTML = "";
  siteMeta.vipPackages.forEach((pkg) => {
    const chip = document.createElement("div");
    chip.className = "admin-package-chip";
    chip.innerHTML = `<span>⭐ ${pkg.days} gün — ${escapeHtml(pkg.price)} ${escapeHtml(pkg.currency)}</span>`;

    const del = document.createElement("button");
    del.type = "button";
    del.className = "admin-action-btn danger";
    del.style.padding = "0.15rem 0.45rem";
    del.textContent = "✕";
    del.addEventListener("click", () => {
      siteMeta.vipPackages = siteMeta.vipPackages.filter((p) => p.id !== pkg.id);
      saveSiteMeta();
      renderAdminVipPackages();
      addSystemLog(`VIP paket silindi: ${pkg.days} gün`);
    });

    chip.appendChild(del);
    adminVipPackagesList.appendChild(chip);
  });
}

adminVipPackageForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const days = Math.max(1, Number(adminVipDaysInput.value) || 1);
  const price = Math.max(0, Number(adminVipPriceInput.value) || 0);
  const currency = adminVipCurrencySelect.value;

  siteMeta.vipPackages.push({
    id: "pkg_" + Date.now(),
    days,
    price,
    currency
  });
  siteMeta.vipPackages.sort((a, b) => a.days - b.days);
  saveSiteMeta();
  adminVipPackageForm.reset();
  renderAdminVipPackages();
  addSystemLog(`Yeni VIP paketi əlavə edildi: ${days} gün (${price} ${currency})`);
});

adminVipCardForm.addEventListener("submit", (e) => {
  e.preventDefault();
  siteMeta.vipCardInfo = adminVipCardInput.value.trim();
  saveSiteMeta();
  addSystemLog("VIP bank köçürməsi məlumatı yeniləndi.");
  alert("Bank kartı məlumatı yeniləndi!");
});

function renderAdminUsersList() {
  const users = getUsers();
  const adminCfg = getAdminConfig();
  adminUsersList.innerHTML = "";

  const adminRow = document.createElement("div");
  adminRow.className = "admin-user-row";
  adminRow.innerHTML = `
    <div>
      <strong>🛡️ ${escapeHtml(adminCfg?.username || DEFAULT_ADMIN_USERNAME)}</strong>
      <span class="user-role-tag admin">Baş Admin</span>
    </div>
    <span style="font-size:0.8rem; color:#64748b;">Silinə bilməz</span>
  `;
  adminUsersList.appendChild(adminRow);

  if (users.length === 0) {
    const empty = document.createElement("p");
    empty.style.fontSize = "0.85rem";
    empty.style.color = "#64748b";
    empty.textContent = "Hələ heç bir adi istifadəçi qeydiyyatdan keçməyib.";
    adminUsersList.appendChild(empty);
    return;
  }

  users.forEach((u) => {
    const row = document.createElement("div");
    row.className = "admin-user-row";
    row.innerHTML = `
      <div>
        <strong>👤 ${escapeHtml(u.username)}</strong>
        <span class="user-role-tag member">Üzv</span>
        <span style="font-size:0.78rem; color:#64748b;">(${escapeHtml(u.createdAt || "")})</span>
      </div>
    `;
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "admin-action-btn danger";
    delBtn.textContent = "Hesabı sil";
    delBtn.addEventListener("click", () => {
      if (!confirm(`"${u.username}" hesabını silmək istəyirsiniz?`)) return;
      saveUsers(getUsers().filter((item) => item.username !== u.username));
      saveRememberedAccounts(getRememberedAccounts().filter((item) => item.username !== u.username));
      addSystemLog(`İstifadəçi hesabı silindi: ${u.username}`);
      refreshAdminPanel();
    });
    row.appendChild(delBtn);
    adminUsersList.appendChild(row);
  });
}

function renderAdminLogs() {
  const logs = getLogs();
  adminLogsList.innerHTML = "";
  if (!logs.length) {
    adminLogsList.innerHTML = `<p style="color:#64748b; font-size:0.85rem;">Hələ sistem logu yoxdur.</p>`;
    return;
  }
  logs.forEach((l) => {
    const row = document.createElement("div");
    row.className = "admin-log-row";
    row.innerHTML = `<span>${escapeHtml(l.text)}</span><span style="font-size:0.76rem; color:#64748b;">${escapeHtml(l.time)}</span>`;
    adminLogsList.appendChild(row);
  });
}

adminClearLogsBtn.addEventListener("click", () => {
  localStorage.removeItem(LOGS_KEY);
  renderAdminLogs();
});

changeAdminPassForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (activeUser?.role !== "admin") return;

  const newPass = newAdminPasswordInput.value;
  if (newPass.length < 6) {
    showAdminFeedback("❌ Yeni parol ən azı 6 simvol olmalıdır.");
    return;
  }

  const adminCfg = getAdminConfig();
  adminCfg.passwordHash = await hashPassword(newPass);
  saveAdminConfig(adminCfg);
  newAdminPasswordInput.value = "";
  addSystemLog("Admin parolu yeniləndi.");
  showAdminFeedback("✅ Admin parolu uğurla yeniləndi!");
});

adminUnlockBtn.addEventListener("click", () => {
  failedAttempts = 0;
  lockUntil = 0;
  if (lockInterval) clearInterval(lockInterval);
  loginSubmitBtn.disabled = false;
  refreshAdminPanel();
  showAdminFeedback("🔓 Giriş kilidi sıfırlandı.");
});

adminClearRememberedBtn.addEventListener("click", () => {
  localStorage.removeItem(REMEMBERED_KEY);
  renderRememberedAccounts();
  refreshAdminPanel();
  showAdminFeedback("🧹 Yadda saxlanılmış hesab siyahısı təmizləndi.");
});

adminResetAllUsersBtn.addEventListener("click", () => {
  if (confirm("⚠️ Bütün üzv hesabları silinəcək (Admin hesabı qalacaq). Davam edilsin?")) {
    localStorage.removeItem(USERS_KEY);
    localStorage.removeItem(REMEMBERED_KEY);
    addSystemLog("Bütün istifadəçi bazası sıfırlandı.");
    refreshAdminPanel();
    showAdminFeedback("🗑️ Bütün adi istifadəçi hesabları silindi.");
  }
});

// ========== AYARLAR PANELİ AÇIB-BAĞLAMAQ ==========
function openSettings() {
  settingsDrawer.classList.add("open");
  overlay.classList.add("active");
}

function closeSettings() {
  settingsDrawer.classList.remove("open");
  overlay.classList.remove("active");
}

openSettingsBtn.addEventListener("click", openSettings);
closeSettingsBtn.addEventListener("click", closeSettings);
overlay.addEventListener("click", closeSettings);

// ========== AYARLARI TƏTBİQ ETMƏK ==========
function applySettings(settings) {
  const dict = translations[settings.lang] || translations.az;

  document.documentElement.lang = settings.lang;
  document.documentElement.dir = settings.lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
  languageSelect.value = settings.lang;

  document.body.className = `${settings.theme} ${settings.font} ${settings.size}`;

  themeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.theme === settings.theme);
  });

  fontSelect.value = settings.font;

  sizeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.size === settings.size);
  });

  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  updateAuthUI();
}

languageSelect.addEventListener("change", (e) => {
  currentSettings.lang = e.target.value;
  applySettings(currentSettings);
});

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentSettings.theme = btn.dataset.theme;
    applySettings(currentSettings);
  });
});

fontSelect.addEventListener("change", (e) => {
  currentSettings.font = e.target.value;
  applySettings(currentSettings);
});

sizeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentSettings.size = btn.dataset.size;
    applySettings(currentSettings);
  });
});

resetSettingsBtn.addEventListener("click", () => {
  currentSettings = { ...defaultSettings };
  applySettings(currentSettings);
});

// ========== İLKİN YÜKLƏMƏ ==========
(async function initApp() {
  await ensureAdminInitialized();
  checkExpiredVips();
  updateViewerBadgeDisplay();
  applySettings(currentSettings);
  renderRememberedAccounts();
  renderAds();

  if (activeUser && activeUser.username) {
    closeAuthModal();
  } else {
    openAuthModal("login");
  }

  // Paylaşılan #elan=ID linki ilə birbaşa elanı açmaq
  if (window.location.hash.startsWith("#elan=")) {
    const targetId = decodeURIComponent(window.location.hash.replace("#elan=", ""));
    closeAuthModal();
    openAdDetailModal(targetId);
  }
})();