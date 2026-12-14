// ========== 12 DİL ÜÇÜN TƏRCÜMƏ LÜĞƏTİ ==========
const translations = {
  az: {
    siteTitle: "Reklam & Elan Platforması",
    settingsBtn: "Ayarlar",
    loginBtn: "Daxil ol",
    registerBtn: "Qeydiyyatdan keç",
    logoutBtn: "Çıxış",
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
    memberRoleDesc: "Siz hesabınızla daxil olmusunuz! Artıq öz reklam və elanlarınızı yerləşdirə və idarə edə bilərsiniz.",
    adminRoleDesc: "Admin hesabınızla daxil olmusunuz. Yuxarıdakı «Admin Panel» düyməsi ilə istifadəçi hesablarını və sistem təhlükəsizliyini idarə edə bilərsiniz.",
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
    memberRoleDesc: "Hesabınızla giriş yaptınız! Artık kendi reklam ve ilanlarınızı yayınlayabilirsiniz.",
    adminRoleDesc: "Yönetici hesabıyla giriş yaptınız. Yukarıdaki «Admin Panel» butonu ile kullanıcıları ve güvenliği yönetebilirsiniz.",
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
    adminModeBadge: "Mode: Administrator",
    welcomeTitle: "Welcome!",
    guestRoleDesc: "You are currently in browse-only mode. Use \"Register\" or \"Log In\" at the top to post your own ads.",
    memberRoleDesc: "You are signed in! You can now post and manage your own advertisements.",
    adminRoleDesc: "You are signed in as Administrator. Use the «Admin Panel» button above to manage users and security.",
    errEmpty: "Please enter both username and password.",
    errUsernameTaken: "This username is already taken! Please choose a different username.",
    errShortFields: "Username must be at least 3 characters and password at least 4.",
    errInvalidLogin: "Invalid username or password!",
    errLocked: "Too many failed attempts! Login temporarily locked (seconds): ",
    tag1: "12 Languages",
    tag2: "8 Bright Themes",
    tag3: "16 Font Styles",
    tag4: "3 Text Sizes",
    settingsTitle: "Appearance & Language",
    langLabel: "🌐 Language (12 languages)",
    bgLabel: "🎨 Background (8 themes)",
    fontLabel: "🔤 Font family (16 fonts)",
    sizeLabel: "🔠 Text size",
    sizeSmall: "Small",
    sizeMedium: "Medium",
    sizeLarge: "Large",
    resetBtn: "↺ Reset to default",
    themeSky: "Sky Blue",
    themeMint: "Mint Green",
    themePeach: "Peach Glow",
    themeLavender: "Lavender",
    themeSun: "Sun Yellow",
    themeRose: "Soft Rose",
    themeSand: "Cream & Sand",
    themeSnow: "Pure White"
  },
  ru: {
    siteTitle: "Рекламная Платформа",
    settingsBtn: "Настройки",
    loginBtn: "Войти",
    registerBtn: "Регистрация",
    logoutBtn: "Выйти",
    authSubtitle: "Войдите, чтобы подать объявление, или просто смотрите как гость",
    savedAccountsTitle: "⚡ Сохранённые аккаунты (нажмите для входа):",
    usernameLabel: "Имя пользователя",
    passwordLabel: "Пароль",
    rememberMe: "Запомнить меня (только на этом устройстве)",
    loginSubmitBtn: "Войти в аккаунт",
    registerNote: "🔒 Безопасность: Имя пользователя должно быть уникальным, а пароли защищены шифрованием SHA-256.",
    registerSubmitBtn: "Зарегистрироваться и войти",
    orText: "или",
    justBrowseBtn: "👀 Просто посмотреть (Без регистрации)",
    guestModeBadge: "Режим: Только просмотр (Гость)",
    memberModeBadge: "Режим: Рекламодатель",
    adminModeBadge: "Режим: Администратор",
    welcomeTitle: "Добро пожаловать!",
    guestRoleDesc: "Вы в режиме просмотра. Чтобы разместить рекламу, нажмите «Регистрация» или «Войти» сверху.",
    memberRoleDesc: "Вы вошли в систему! Теперь вы можете размещать свои объявления.",
    adminRoleDesc: "Вы вошли как Администратор. Используйте кнопку «Admin Panel» сверху для управления.",
    errEmpty: "Введите имя пользователя и пароль.",
    errUsernameTaken: "Это имя пользователя уже занято! Выберите другое имя.",
    errShortFields: "Имя должно содержать минимум 3 символа, а пароль — 4.",
    errInvalidLogin: "Неверное имя пользователя или пароль!",
    errLocked: "Слишком много неудачных попыток! Вход временно заблокирован (сек.): ",
    tag1: "12 Языков",
    tag2: "8 Светлых Тем",
    tag3: "16 Шрифтов",
    tag4: "3 Размера Текста",
    settingsTitle: "Внешний вид и Язык",
    langLabel: "🌐 Выбор языка (12 языков)",
    bgLabel: "🎨 Выбор фона (8 тем)",
    fontLabel: "🔤 Выбор шрифта (16 шрифтов)",
    sizeLabel: "🔠 Размер текста",
    sizeSmall: "Маленький",
    sizeMedium: "Средний",
    sizeLarge: "Большой",
    resetBtn: "↺ Сбросить настройки",
    themeSky: "Небесный",
    themeMint: "Мятный",
    themePeach: "Персиковый",
    themeLavender: "Лаванда",
    themeSun: "Солнечный",
    themeRose: "Розовый",
    themeSand: "Крем и Песок",
    themeSnow: "Белоснежный"
  },
  de: {
    siteTitle: "Werbe- & Anzeigenplattform",
    settingsBtn: "Einstellungen",
    loginBtn: "Anmelden",
    registerBtn: "Registrieren",
    logoutBtn: "Abmelden",
    authSubtitle: "Melden Sie sich an, um Anzeigen aufzugeben, oder schauen Sie als Gast",
    savedAccountsTitle: "⚡ Gespeicherte Konten (klicken zum Anmelden):",
    usernameLabel: "Benutzername",
    passwordLabel: "Passwort",
    rememberMe: "Angemeldet bleiben",
    loginSubmitBtn: "Anmelden",
    registerNote: "🔒 Sicherheit: Jeder Benutzername ist eindeutig und Passwörter sind mit SHA-256 verschlüsselt.",
    registerSubmitBtn: "Registrieren & Eintreten",
    orText: "oder",
    justBrowseBtn: "👀 Nur ansehen (Ohne Registrierung)",
    guestModeBadge: "Modus: Nur Ansicht (Gast)",
    memberModeBadge: "Modus: Inserent",
    adminModeBadge: "Modus: Administrator",
    welcomeTitle: "Willkommen!",
    guestRoleDesc: "Sie befinden sich im Ansichtsmodus. Nutzen Sie oben „Registrieren“ oder „Anmelden“, um Anzeigen zu schalten.",
    memberRoleDesc: "Sie sind angemeldet und können jetzt eigene Anzeigen veröffentlichen.",
    adminRoleDesc: "Sie sind als Administrator angemeldet und können den «Admin Panel» nutzen.",
    errEmpty: "Bitte Benutzername und Passwort eingeben.",
    errUsernameTaken: "Dieser Benutzername ist bereits vergeben! Bitte wählen Sie einen anderen.",
    errShortFields: "Benutzername mind. 3 Zeichen, Passwort mind. 4 Zeichen.",
    errInvalidLogin: "Benutzername oder Passwort falsch!",
    errLocked: "Zu viele Fehlversuche! Anmeldung vorübergehend gesperrt (Sek.): ",
    tag1: "12 Sprachen",
    tag2: "8 Helle Themen",
    tag3: "16 Schriftarten",
    tag4: "3 Textgrößen",
    settingsTitle: "Darstellung & Sprache",
    langLabel: "🌐 Sprache (12 Sprachen)",
    bgLabel: "🎨 Hintergrund (8 Themen)",
    fontLabel: "🔤 Schriftart (16 Schriften)",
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
    themeRose: "Zartrosa",
    themeSand: "Creme & Sand",
    themeSnow: "Reinweiß"
  },
  fr: {
    siteTitle: "Plateforme Publicitaire",
    settingsBtn: "Paramètres",
    loginBtn: "Connexion",
    registerBtn: "S'inscrire",
    logoutBtn: "Déconnexion",
    authSubtitle: "Connectez-vous pour publier une annonce ou consultez en tant qu'invité",
    savedAccountsTitle: "⚡ Comptes mémorisés (cliquez pour entrer) :",
    usernameLabel: "Nom d'utilisateur",
    passwordLabel: "Mot de passe",
    rememberMe: "Se souvenir de moi",
    loginSubmitBtn: "Se connecter",
    registerNote: "🔒 Sécurité : Chaque nom d'utilisateur est unique et les mots de passe sont chiffrés (SHA-256).",
    registerSubmitBtn: "Terminer l'inscription",
    orText: "ou",
    justBrowseBtn: "👀 Juste regarder (Continuer sans compte)",
    guestModeBadge: "Mode : Consultation (Invité)",
    memberModeBadge: "Mode : Annonceur",
    adminModeBadge: "Mode : Administrateur",
    welcomeTitle: "Bienvenue !",
    guestRoleDesc: "Vous êtes en mode consultation. Cliquez sur « S'inscrire » ou « Connexion » en haut pour publier.",
    memberRoleDesc: "Vous êtes connecté ! Vous pouvez désormais publier vos annonces.",
    adminRoleDesc: "Vous êtes connecté en tant qu'Administrateur. Utilisez « Admin Panel » ci-dessus.",
    errEmpty: "Veuillez saisir le nom et le mot de passe.",
    errUsernameTaken: "Ce nom d'utilisateur est déjà pris ! Choisissez-en un autre.",
    errShortFields: "Nom min. 3 caractères, mot de passe min. 4 caractères.",
    errInvalidLogin: "Nom d'utilisateur ou mot de passe incorrect !",
    errLocked: "Trop de tentatives échouées ! Connexion bloquée temporairement (sec) : ",
    tag1: "12 Langues",
    tag2: "8 Thèmes Clairs",
    tag3: "16 Polices",
    tag4: "3 Tailles de Texte",
    settingsTitle: "Apparence et Langue",
    langLabel: "🌐 Langue (12 langues)",
    bgLabel: "🎨 Arrière-plan (8 thèmes)",
    fontLabel: "🔤 Police (16 polices)",
    sizeLabel: "🔠 Taille du texte",
    sizeSmall: "Petit",
    sizeMedium: "Moyen",
    sizeLarge: "Grand",
    resetBtn: "↺ Réinitialiser",
    themeSky: "Bleu Ciel",
    themeMint: "Vert Menthe",
    themePeach: "Pêche Douce",
    themeLavender: "Lavande",
    themeSun: "Jaune Soleil",
    themeRose: "Rose Tendre",
    themeSand: "Crème & Sable",
    themeSnow: "Blanc Pur"
  },
  es: {
    siteTitle: "Plataforma de Anuncios",
    settingsBtn: "Ajustes",
    loginBtn: "Iniciar sesión",
    registerBtn: "Registrarse",
    logoutBtn: "Salir",
    authSubtitle: "Inicia sesión para publicar anuncios o entra como invitado",
    savedAccountsTitle: "⚡ Cuentas guardadas (haz clic para entrar):",
    usernameLabel: "Nombre de usuario",
    passwordLabel: "Contraseña",
    rememberMe: "Recordarme",
    loginSubmitBtn: "Entrar",
    registerNote: "🔒 Seguridad: Cada nombre de usuario es único y las contraseñas están cifradas (SHA-256).",
    registerSubmitBtn: "Completar registro",
    orText: "o",
    justBrowseBtn: "👀 Solo mirar (Continuar sin cuenta)",
    guestModeBadge: "Modo: Solo lectura (Invitado)",
    memberModeBadge: "Modo: Anunciante",
    adminModeBadge: "Modo: Administrador",
    welcomeTitle: "¡Bienvenido!",
    guestRoleDesc: "Estás en modo de solo lectura. Usa «Registrarse» o «Iniciar sesión» arriba para publicar anuncios.",
    memberRoleDesc: "¡Has iniciado sesión! Ya puedes publicar tus anuncios.",
    adminRoleDesc: "Has iniciado sesión como Administrador. Usa «Admin Panel» arriba para gestionar.",
    errEmpty: "Por favor, introduce usuario y contraseña.",
    errUsernameTaken: "¡Este nombre de usuario ya está ocupado! Elige otro.",
    errShortFields: "Usuario mín. 3 caracteres, contraseña mín. 4.",
    errInvalidLogin: "¡Usuario o contraseña incorrectos!",
    errLocked: "¡Demasiados intentos fallidos! Acceso bloqueado temporalmente (seg): ",
    tag1: "12 Idiomas",
    tag2: "8 Fondos Claros",
    tag3: "16 Fuentes",
    tag4: "3 Tamaños",
    settingsTitle: "Apariencia e Idioma",
    langLabel: "🌐 Idioma (12 idiomas)",
    bgLabel: "🎨 Fondo (8 temas)",
    fontLabel: "🔤 Fuente (16 fuentes)",
    sizeLabel: "🔠 Tamaño de letra",
    sizeSmall: "Pequeño",
    sizeMedium: "Mediano",
    sizeLarge: "Grande",
    resetBtn: "↺ Restablecer",
    themeSky: "Azul Cielo",
    themeMint: "Verde Menta",
    themePeach: "Melocotón",
    themeLavender: "Lavanda",
    themeSun: "Amarillo Sol",
    themeRose: "Rosa Suave",
    themeSand: "Crema y Arena",
    themeSnow: "Blanco Puro"
  },
  it: {
    siteTitle: "Piattaforma Pubblicitaria",
    settingsBtn: "Impostazioni",
    loginBtn: "Accedi",
    registerBtn: "Registrati",
    logoutBtn: "Esci",
    authSubtitle: "Accedi per pubblicare annunci o guarda come ospite",
    savedAccountsTitle: "⚡ Account salvati (clicca per accedere):",
    usernameLabel: "Nome utente",
    passwordLabel: "Password",
    rememberMe: "Ricordami",
    loginSubmitBtn: "Accedi",
    registerNote: "🔒 Sicurezza: Ogni nome utente è unico e le password sono protette con crittografia SHA-256.",
    registerSubmitBtn: "Completa registrazione",
    orText: "oppure",
    justBrowseBtn: "👀 Guarda solo (Continua senza account)",
    guestModeBadge: "Modalità: Solo lettura (Ospite)",
    memberModeBadge: "Modalità: Inserzionista",
    adminModeBadge: "Modalità: Amministratore",
    welcomeTitle: "Benvenuto!",
    guestRoleDesc: "Sei in modalità solo lettura. Usa «Registrati» o «Accedi» in alto per pubblicare annunci.",
    memberRoleDesc: "Hai effettuato l'accesso! Ora puoi pubblicare i tuoi annunci.",
    adminRoleDesc: "Hai effettuato l'accesso come Amministratore. Usa «Admin Panel» in alto.",
    errEmpty: "Inserisci nome utente e password.",
    errUsernameTaken: "Questo nome utente è già occupato! Scegline un altro.",
    errShortFields: "Nome utente min. 3 caratteri, password min. 4.",
    errInvalidLogin: "Nome utente o password non validi!",
    errLocked: "Troppi tentativi falliti! Accesso bloccato temporaneamente (sec): ",
    tag1: "12 Lingue",
    tag2: "8 Temi Chiari",
    tag3: "16 Caratteri",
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
    themeMint: "Verde Menta",
    themePeach: "Pesca",
    themeLavender: "Lavanda",
    themeSun: "Giallo Sole",
    themeRose: "Rosa Tenue",
    themeSand: "Crema e Sabbia",
    themeSnow: "Bianco Puro"
  },
  ar: {
    siteTitle: "منصة الإعلانات والترويج",
    settingsBtn: "الإعدادات",
    loginBtn: "تسجيل الدخول",
    registerBtn: "إنشاء حساب",
    logoutBtn: "خروج",
    authSubtitle: "سجل الدخول لنشر الإعلانات أو تصفح كزائر",
    savedAccountsTitle: "⚡ الحسابات المحفوظة (انقر للدخول):",
    usernameLabel: "اسم المستخدم",
    passwordLabel: "كلمة المرور",
    rememberMe: "تذكرني",
    loginSubmitBtn: "دخول",
    registerNote: "🔒 الأمان: يجب أن يكون كل اسم مستخدم فريداً وتُحفظ كلمات المرور مشفرة (SHA-256).",
    registerSubmitBtn: "إتمام التسجيل والدخول",
    orText: "أو",
    justBrowseBtn: "👀 تصفح فقط (المتابعة بدون حساب)",
    guestModeBadge: "الوضع: تصفح فقط (زائر)",
    memberModeBadge: "الوضع: عضو ناشر للإعلانات",
    adminModeBadge: "الوضع: المدير العام",
    welcomeTitle: "أهلاً بك!",
    guestRoleDesc: "أنت الآن في وضع التصفح فقط. لنشر إعلانك استخدم زر «إنشاء حساب» أو «تسجيل الدخول» في الأعلى.",
    memberRoleDesc: "لقد قمت بتسجيل الدخول! يمكنك الآن نشر إعلاناتك.",
    adminRoleDesc: "أنت مسجل كمدير. استخدم زر «Admin Panel» في الأعلى للإدارة.",
    errEmpty: "يرجى إدخال اسم المستخدم وكلمة المرور.",
    errUsernameTaken: "اسم المستخدم هذا مستخدم بالفعل! يرجى اختيار اسم آخر.",
    errShortFields: "اسم المستخدم 3 أحرف على الأقل وكلمة المرور 4 أحرف.",
    errInvalidLogin: "اسم المستخدم أو كلمة المرور غير صحيحة!",
    errLocked: "محاولات خاطئة كثيرة! تم قفل الدخول مؤقتاً (ثانية): ",
    tag1: "12 لغة",
    tag2: "8 خلفيات مشرقة",
    tag3: "16 نوع خط",
    tag4: "3 أحجام للنص",
    settingsTitle: "المظهر واللغة",
    langLabel: "🌐 اختيار اللغة (12 لغة)",
    bgLabel: "🎨 اختيار الخلفية (8 ألوان)",
    fontLabel: "🔤 اختيار الخط (16 خطاً)",
    sizeLabel: "🔠 حجم النصوص",
    sizeSmall: "صغير",
    sizeMedium: "متوسط",
    sizeLarge: "كبير",
    resetBtn: "↺ استعادة الإعدادات الافتراضية",
    themeSky: "أزرق سماوي",
    themeMint: "أخضر نعناعي",
    themePeach: "خوخي فاتح",
    themeLavender: "لافندر",
    themeSun: "أصفر مشمس",
    themeRose: "وردي ناعم",
    themeSand: "كريمي ورملي",
    themeSnow: "أبيض ناصع"
  },
  uz: {
    siteTitle: "Reklama va E'lonlar Platformasi",
    settingsBtn: "Sozlamalar",
    loginBtn: "Kirish",
    registerBtn: "Ro'yxatdan o'tish",
    logoutBtn: "Chiqish",
    authSubtitle: "E'lon joylashtirish uchun kiring yoki mehmon sifatida ko'ring",
    savedAccountsTitle: "⚡ Saqlangan hisoblar (kirish uchun bosing):",
    usernameLabel: "Foydalanuvchi nomi",
    passwordLabel: "Parol",
    rememberMe: "Meni eslab qol",
    loginSubmitBtn: "Hisobga kirish",
    registerNote: "🔒 Xavfsizlik: Har bir foydalanuvchi nomi takrorlanmas bo'lishi kerak va parollar SHA-256 orqali shifrlanadi.",
    registerSubmitBtn: "Ro'yxatdan o'tish va kirish",
    orText: "yoki",
    justBrowseBtn: "👀 Shunchaki ko'rish (Ro'yxatsiz davom etish)",
    guestModeBadge: "Rejim: Faqat ko'rish (Mehmon)",
    memberModeBadge: "Rejim: E'lon beruvchi",
    adminModeBadge: "Rejim: Bosh Admin",
    welcomeTitle: "Xush kelibsiz!",
    guestRoleDesc: "Hozir faqat ko'rish rejimidasiz. E'lon joylashtirish uchun yuqoridagi tugmalardan kiring.",
    memberRoleDesc: "Siz tizimga kirdingiz! Endi o'z e'lonlaringizni joylashtirishingiz mumkin.",
    adminRoleDesc: "Siz Admin sifatida kirdingiz. Yuqoridagi «Admin Panel» tugmasidan foydalaning.",
    errEmpty: "Iltimos, ism va parolni kiriting.",
    errUsernameTaken: "Bu foydalanuvchi nomi band! Boshqa nom tanlang.",
    errShortFields: "Ism kamida 3 ta, parol kamida 4 ta belgidan iborat bo'lishi kerak.",
    errInvalidLogin: "Ism yoki parol noto'g'ri!",
    errLocked: "Juda ko'p xato urinish! Kirish vaqtincha bloklandi (soniya): ",
    tag1: "12 Til",
    tag2: "8 Yorqin Fon",
    tag3: "16 Shrift",
    tag4: "3 O'lcham",
    settingsTitle: "Ko'rinish va Til Sozlamalari",
    langLabel: "🌐 Til tanlash (12 til)",
    bgLabel: "🎨 Fon tanlash (8 mavzu)",
    fontLabel: "🔤 Shrift tanlash (16 shrift)",
    sizeLabel: "🔠 Matn o'lchami",
    sizeSmall: "Kichik",
    sizeMedium: "O'rta",
    sizeLarge: "Katta",
    resetBtn: "↺ Asl holiga qaytarish",
    themeSky: "Osmon Moviy",
    themeMint: "Yalpiz Yashil",
    themePeach: "Shaftoli Rangi",
    themeLavender: "Lavanda",
    themeSun: "Quyosh Sariq",
    themeRose: "Atirgul",
    themeSand: "Krem va Qum",
    themeSnow: "Sof Oq"
  },
  kk: {
    siteTitle: "Жарнама және Хабарландыру Платформасы",
    settingsBtn: "Баптаулар",
    loginBtn: "Кіру",
    registerBtn: "Тіркелу",
    logoutBtn: "Шығу",
    authSubtitle: "Хабарландыру беру үшін кіріңіз немесе қонақ ретінде қараңыз",
    savedAccountsTitle: "⚡ Сақталған аккаунттар (кіру үшін басыңыз):",
    usernameLabel: "Пайдаланушы аты",
    passwordLabel: "Құпиясөз",
    rememberMe: "Мені есте сақтау",
    loginSubmitBtn: "Аккаунтқа кіру",
    registerNote: "🔒 Қауіпсіздік: Әр пайдаланушы аты бірегей болуы керек және құпиясөздер SHA-256 арқылы шифрланады.",
    registerSubmitBtn: "Тіркелу және кіру",
    orText: "немесе",
    justBrowseBtn: "👀 Тек қарау (Тіркелусіз жалғастыру)",
    guestModeBadge: "Режим: Тек қарау (Қонақ)",
    memberModeBadge: "Режим: Жарнама беруші",
    adminModeBadge: "Режим: Бас Әкімші",
    welcomeTitle: "Қош келдіңіз!",
    guestRoleDesc: "Қазір тек қарау режиміндесіз. Хабарландыру беру үшін жоғарыдағы батырмалар арқылы кіріңіз.",
    memberRoleDesc: "Сіз жүйеге кірдіңіз! Енді өз хабарландыруларыңызды орналастыра аласыз.",
    adminRoleDesc: "Сіз Әкімші ретінде кірдіңіз. Жоғарыдағы «Admin Panel» батырмасын пайдаланыңыз.",
    errEmpty: "Пайдаланушы аты мен құпиясөзді енгізіңіз.",
    errUsernameTaken: "Бұл пайдаланушы аты бос емес! Басқа ат таңдаңыз.",
    errShortFields: "Аты кемінде 3 таңба, құпиясөз кемінде 4 таңба болуы керек.",
    errInvalidLogin: "Аты немесе құпиясөз қате!",
    errLocked: "Тым көп қате әрекет! Кіру уақытша бұғатталды (сек.): ",
    tag1: "12 Тіл",
    tag2: "8 Ашық Фон",
    tag3: "16 Қаріп",
    tag4: "3 Өлшем",
    settingsTitle: "Сыртқы түр және Тіл",
    langLabel: "🌐 Тілді таңдау (12 тіл)",
    bgLabel: "🎨 Фонды таңдау (8 тақырып)",
    fontLabel: "🔤 Қаріпті таңдау (16 қаріп)",
    sizeLabel: "🔠 Мәтін өлшемі",
    sizeSmall: "Кіші",
    sizeMedium: "Орташа",
    sizeLarge: "Үлкен",
    resetBtn: "↺ Бастапқы күйге қайтару",
    themeSky: "Аспан Көк",
    themeMint: "Жалбыз Жасыл",
    themePeach: "Шабдалы",
    themeLavender: "Лаванда",
    themeSun: "Күн Сары",
    themeRose: "Қызғылт",
    themeSand: "Крем және Құм",
    themeSnow: "Таза Ақ"
  },
  ka: {
    siteTitle: "სარეკლამო პლატფორმა",
    settingsBtn: "პარამეტრები",
    loginBtn: "შესვლა",
    registerBtn: "რეგისტრაცია",
    logoutBtn: "გასვლა",
    authSubtitle: "შედით განცხადების დასამატებლად ან დაათვალიერეთ სტუმრის სტატუსით",
    savedAccountsTitle: "⚡ დამახსოვრებული ანგარიშები (დააჭირეთ შესასვლელად):",
    usernameLabel: "მომხმარებლის სახელი",
    passwordLabel: "პაროლი",
    rememberMe: "დამიმახსოვრე",
    loginSubmitBtn: "ანგარიშზე შესვლა",
    registerNote: "🔒 უსაფრთხოება: მომხმარებლის სახელი უნიკალური უნდა იყოს, პაროლები კი დაშიფრულია (SHA-256).",
    registerSubmitBtn: "რეგისტრაცია და შესვლა",
    orText: "ან",
    justBrowseBtn: "👀 უბრალოდ ნახვა (რეგისტრაციის გარეშე)",
    guestModeBadge: "რეჟიმი: მხოლოდ ნახვა (სტუმარი)",
    memberModeBadge: "რეჟიმი: განცხადების განმთავსებელი",
    adminModeBadge: "რეჟიმი: მთავარი ადმინი",
    welcomeTitle: "კეთილი იყოს თქვენი მობრძანება!",
    guestRoleDesc: "ამჟამად ხართ მხოლოდ ნახვის რეჟიმში. განცხადების დასამატებლად გამოიყენეთ ზედა ღილაკები.",
    memberRoleDesc: "თქვენ შეხვედით სისტემაში! ახლა შეგიძლიათ განათავსოთ განცხადებები.",
    adminRoleDesc: "თქვენ შეხვედით როგორც ადმინისტრატორი. გამოიყენეთ «Admin Panel» ღილაკი.",
    errEmpty: "გთხოვთ შეიყვანოთ სახელი და პაროლი.",
    errUsernameTaken: "ეს სახელი უკვე დაკავებულია! აირჩიეთ სხვა სახელი.",
    errShortFields: "სახელი მინიმუმ 3 სიმბოლო, პაროლი მინიმუმ 4 სიმბოლო.",
    errInvalidLogin: "სახელი ან პაროლი არასწორია!",
    errLocked: "ზედმეტად ბევრი მცდელობა! შესვლა დროებით დაბლოკილია (წამი): ",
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

// ========== SUPABASE KONFİQURASİYASI ==========
const SUPABASE_URL = "https://rgcfoxdzphivkoijvoqb.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_PlM2Qkoeld-s-CQcw2awEg_Gplmz7Gr";
const supabaseClient = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

// ========== YADDAŞ AÇARLARI VƏ İLKİN DƏYƏRLƏR ==========
const USERS_KEY = "adSiteUsersV2";
const REMEMBERED_KEY = "adSiteRememberedAccountsV2";
const CURRENT_USER_KEY = "adSiteActiveUserV2";
const SETTINGS_KEY = "adSiteSettings";
const ADMIN_CONFIG_KEY = "adSiteAdminConfigV1";
const ADS_KEY = "adSiteAdsV1";
const LOGS_KEY = "adSiteLogsV1";
const META_KEY = "adSiteMetaV1";

const DEFAULT_ADMIN_USERNAME = "admin";
const DEFAULT_ADMIN_PLAIN_PASS = "Admin1234";
const HASH_SALT = "_ReklamSaytiSalt2026";
const SITE_CANONICAL_URL = "https://muhasibfeyziyev-eng.github.io/Reklam-sayti/";

const defaultSiteMeta = {
  viewerCount: 300,
  normalPercent: 15,
  vipPercent: 45,
  viewerFluctuate: true,
  vipCardInfo: "4169 7388 0000 0000 (Kapital Bank)",
  waNotifyPhone: "",
  waNotifyApiKey: "",
  vipPackages: [
    { id: "pkg_1", days: 3, price: 3, currency: "AZN" },
    { id: "pkg_2", days: 7, price: 6, currency: "AZN" },
    { id: "pkg_3", days: 30, price: 15, currency: "AZN" }
  ]
};

// ========== DOM ELEMENTLƏRİ ==========
const authModalOverlay = document.getElementById("authModalOverlay");
const tabLoginBtn = document.getElementById("tabLoginBtn");
const tabRegisterBtn = document.getElementById("tabRegisterBtn");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const authMessage = document.getElementById("authMessage");
const guestBrowseBtn = document.getElementById("guestBrowseBtn");

const savedAccountsBox = document.getElementById("savedAccountsBox");
const savedAccountsList = document.getElementById("savedAccountsList");

const loginUsernameInput = document.getElementById("loginUsername");
const loginPasswordInput = document.getElementById("loginPassword");
const rememberMeCheck = document.getElementById("rememberMeCheck");
const loginSubmitBtn = document.getElementById("loginSubmitBtn");

const regUsernameInput = document.getElementById("regUsername");
const regPasswordInput = document.getElementById("regPassword");
const regRememberCheck = document.getElementById("regRememberCheck");

const guestHeaderControls = document.getElementById("guestHeaderControls");
const loggedUserControls = document.getElementById("loggedUserControls");
const activeUsernameDisplay = document.getElementById("activeUsernameDisplay");
const headerLoginBtn = document.getElementById("headerLoginBtn");
const headerRegisterBtn = document.getElementById("headerRegisterBtn");
const logoutBtn = document.getElementById("logoutBtn");
const openPostAdBtn = document.getElementById("openPostAdBtn");

const viewerCountNum = document.getElementById("viewerCountNum");
const syncStatusPill = document.getElementById("syncStatusPill");
const userRoleBadge = document.getElementById("userRoleBadge");
const roleDescriptionText = document.getElementById("roleDescriptionText");

// Admin elementləri
const openAdminPanelBtn = document.getElementById("openAdminPanelBtn");
const closeAdminPanelBtn = document.getElementById("closeAdminPanelBtn");
const adminDashboardSection = document.getElementById("adminDashboardSection");
const adminActionFeedback = document.getElementById("adminActionFeedback");
const statTotalAds = document.getElementById("statTotalAds");
const statVipPendingAds = document.getElementById("statVipPendingAds");
const statActiveVipAds = document.getElementById("statActiveVipAds");
const statTotalUsers = document.getElementById("statTotalUsers");
const statRememberedCount = document.getElementById("statRememberedCount");
const statLockStatus = document.getElementById("statLockStatus");

const adminVipCardInfoInput = document.getElementById("adminVipCardInfoInput");
const adminWaNotifyPhoneInput = document.getElementById("adminWaNotifyPhoneInput");
const adminWaNotifyApiKeyInput = document.getElementById("adminWaNotifyApiKeyInput");
const adminViewerCountInput = document.getElementById("adminViewerCountInput");
const adminNormalPercentInput = document.getElementById("adminNormalPercentInput");
const adminVipPercentInput = document.getElementById("adminVipPercentInput");
const adminViewerFluctuateCheck = document.getElementById("adminViewerFluctuateCheck");
const saveSiteMetaBtn = document.getElementById("saveSiteMetaBtn");

const adminVipPackagesList = document.getElementById("adminVipPackagesList");
const addVipPackageForm = document.getElementById("addVipPackageForm");
const pkgDaysInput = document.getElementById("pkgDaysInput");
const pkgPriceInput = document.getElementById("pkgPriceInput");
const pkgCurrencySelect = document.getElementById("pkgCurrencySelect");

const adminAdsFilterSelect = document.getElementById("adminAdsFilterSelect");
const adminAdsList = document.getElementById("adminAdsList");
const adminUsersList = document.getElementById("adminUsersList");
const adminLogsList = document.getElementById("adminLogsList");
const clearAdminLogsBtn = document.getElementById("clearAdminLogsBtn");

const exportJsonBtn = document.getElementById("exportJsonBtn");
const exportCsvBtn = document.getElementById("exportCsvBtn");
const bulkImportFile = document.getElementById("bulkImportFile");
const bulkImportTextarea = document.getElementById("bulkImportTextarea");
const runBulkImportBtn = document.getElementById("runBulkImportBtn");

const changeAdminPassForm = document.getElementById("changeAdminPassForm");
const newAdminPasswordInput = document.getElementById("newAdminPasswordInput");
const adminUnlockBtn = document.getElementById("adminUnlockBtn");
const adminClearRememberedBtn = document.getElementById("adminClearRememberedBtn");
const adminResetAllUsersBtn = document.getElementById("adminResetAllUsersBtn");

// Filtr və Elanlar
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cityFilter = document.getElementById("cityFilter");
const minPriceInput = document.getElementById("minPriceInput");
const maxPriceInput = document.getElementById("maxPriceInput");
const sortSelect = document.getElementById("sortSelect");
const onlyMyAdsWrapper = document.getElementById("onlyMyAdsWrapper");
const onlyMyAdsCheck = document.getElementById("onlyMyAdsCheck");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const adsGrid = document.getElementById("adsGrid");
const adsCountText = document.getElementById("adsCountText");
const emptyAdsState = document.getElementById("emptyAdsState");

// Elan Formu Modalı
const adFormModalOverlay = document.getElementById("adFormModalOverlay");
const adFormModalTitle = document.getElementById("adFormModalTitle");
const closeAdFormModalBtn = document.getElementById("closeAdFormModalBtn");
const adForm = document.getElementById("adForm");
const adEditId = document.getElementById("adEditId");
const adTitleInput = document.getElementById("adTitleInput");
const adCategoryInput = document.getElementById("adCategoryInput");
const adCityInput = document.getElementById("adCityInput");
const adPriceInput = document.getElementById("adPriceInput");
const adCurrencyInput = document.getElementById("adCurrencyInput");
const adPhoneInput = document.getElementById("adPhoneInput");
const adDescInput = document.getElementById("adDescInput");
const adImageFileInput = document.getElementById("adImageFileInput");
const adImagePreviewWrap = document.getElementById("adImagePreviewWrap");
const adImagePreview = document.getElementById("adImagePreview");
const adRemoveImageBtn = document.getElementById("adRemoveImageBtn");
const adSubmitBtn = document.getElementById("adSubmitBtn");

// Elan Detalı Modalı
const adDetailModalOverlay = document.getElementById("adDetailModalOverlay");
const closeAdDetailBtn = document.getElementById("closeAdDetailBtn");
const adDetailBody = document.getElementById("adDetailBody");

// Real VIP Ödəniş Modalı
const vipModalOverlay = document.getElementById("vipModalOverlay");
const closeVipModalBtn = document.getElementById("closeVipModalBtn");
const vipAdTitlePreview = document.getElementById("vipAdTitlePreview");
const vipFormBody = document.getElementById("vipFormBody");
const vipSuccessBox = document.getElementById("vipSuccessBox");
const vipSuccessCloseBtn = document.getElementById("vipSuccessCloseBtn");
const vipPackagesContainer = document.getElementById("vipPackagesContainer");
const vipCardInfoBox = document.getElementById("vipCardInfoBox");
const copyVipCardBtn = document.getElementById("copyVipCardBtn");
const vipConfirmPaidBtn = document.getElementById("vipConfirmPaidBtn");

// Ayarlar Paneli
const openSettingsBtn = document.getElementById("openSettingsBtn");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
const settingsDrawer = document.getElementById("settingsDrawer");
const overlay = document.getElementById("overlay");
const languageSelect = document.getElementById("languageSelect");
const fontSelect = document.getElementById("fontSelect");
const themeButtons = document.querySelectorAll(".theme-btn");
const sizeButtons = document.querySelectorAll(".size-btn");
const resetSettingsBtn = document.getElementById("resetSettingsBtn");

// ========== GLOBAL VƏZİYYƏT ==========
let currentLang = "az";
let activeUser = null;
let pendingAdImageData = "";
let currentVipAdId = null;
let selectedVipPackageId = null;
let lockCountdownTimer = null;

// ========== YARDIMÇI FUNKSİYALAR ==========
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getSafeJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function setSafeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn("LocalStorage yazıla bilmədi:", e);
  }
}

async function sha256(text) {
  const data = new TextEncoder().encode(text + HASH_SALT);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function getSiteMeta() {
  const saved = getSafeJson(META_KEY, {});
  return {
    ...defaultSiteMeta,
    ...saved,
    vipPackages: Array.isArray(saved.vipPackages) && saved.vipPackages.length > 0
      ? saved.vipPackages
      : defaultSiteMeta.vipPackages
  };
}

function getUsers() {
  return getSafeJson(USERS_KEY, []);
}

function getAds() {
  return getSafeJson(ADS_KEY, []);
}

function getLogs() {
  return getSafeJson(LOGS_KEY, []);
}

function isAdVipActive(ad) {
  return Boolean(ad && ad.vip && (!ad.vipUntil || ad.vipUntil > Date.now()));
}

function getAdViewsCount(ad) {
  const meta = getSiteMeta();
  const baseViewers = Number(meta.viewerCount) || 300;
  const pct = isAdVipActive(ad) ? (Number(meta.vipPercent) || 45) : (Number(meta.normalPercent) || 15);
  const realClicks = Number(ad.realClicks) || 0;
  return Math.max(1, Math.round((baseViewers * pct) / 100) + realClicks);
}

function formatPrice(price, currency) {
  const num = Number(price) || 0;
  const symbols = { AZN: "₼", USD: "$", EUR: "€", TRY: "₺", RUB: "₽" };
  return `${num.toLocaleString("az-AZ")} ${symbols[currency] || currency || "AZN"}`;
}

// ========== SUPABASE SİNXRONİZASİYA ==========
function mapAdFromDb(row) {
  return {
    id: row.id,
    title: row.title || "",
    category: row.category || "Digər",
    price: Number(row.price) || 0,
    currency: row.currency || "AZN",
    description: row.description || "",
    phone: row.phone || "",
    city: row.city || "",
    imageUrl: row.image_url || "",
    owner: row.owner || "admin",
    approved: row.approved !== false,
    vip: Boolean(row.vip),
    vipUntil: row.vip_until ? Number(row.vip_until) : null,
    vipPending: Boolean(row.vip_pending),
    vipPendingDays: row.vip_pending_days ? Number(row.vip_pending_days) : null,
    vipPendingPrice: row.vip_pending_price ? Number(row.vip_pending_price) : null,
    realClicks: Number(row.real_clicks) || 0,
    isDemo: Boolean(row.is_demo),
    createdAt: Number(row.created_at) || Date.now()
  };
}

function mapAdToDb(ad) {
  return {
    id: ad.id,
    title: ad.title,
    category: ad.category,
    price: Number(ad.price) || 0,
    currency: ad.currency || "AZN",
    description: ad.description,
    phone: ad.phone,
    city: ad.city,
    image_url: ad.imageUrl || "",
    owner: ad.owner,
    approved: ad.approved !== false,
    vip: Boolean(ad.vip),
    vip_until: ad.vipUntil || null,
    vip_pending: Boolean(ad.vipPending),
    vip_pending_days: ad.vipPendingDays || null,
    vip_pending_price: ad.vipPendingPrice || null,
    real_clicks: Number(ad.realClicks) || 0,
    is_demo: Boolean(ad.isDemo),
    created_at: Number(ad.createdAt) || Date.now()
  };
}

async function syncFromSupabase() {
  if (!supabaseClient) return;
  try {
    const [adsRes, usersRes, metaRes, logsRes] = await Promise.all([
      supabaseClient.from("ads").select("*").order("created_at", { ascending: false }),
      supabaseClient.from("site_users").select("*"),
      supabaseClient.from("site_meta").select("*").eq("id", "main").maybeSingle(),
      supabaseClient.from("admin_logs").select("*").order("created_at", { ascending: false }).limit(80)
    ]);

    if (!adsRes.error && Array.isArray(adsRes.data)) {
      setSafeJson(ADS_KEY, adsRes.data.map(mapAdFromDb));
    }
    if (!usersRes.error && Array.isArray(usersRes.data)) {
      const mappedUsers = usersRes.data.map((u) => ({
        username: u.username,
        passwordHash: u.password_hash,
        role: u.role || "user",
        blocked: Boolean(u.blocked),
        createdAt: Number(u.created_at) || Date.now()
      }));
      setSafeJson(USERS_KEY, mappedUsers);
    }
    if (!metaRes.error && metaRes.data && metaRes.data.data) {
      setSafeJson(META_KEY, { ...defaultSiteMeta, ...metaRes.data.data });
    }
    if (!logsRes.error && Array.isArray(logsRes.data)) {
      const mappedLogs = logsRes.data.map((l) => ({
        id: l.id,
        message: l.message,
        createdAt: Number(l.created_at) || Date.now()
      }));
      setSafeJson(LOGS_KEY, mappedLogs);
    }
    if (syncStatusPill) {
      syncStatusPill.textContent = "☁️ Bulud Sinxronizasiyası Aktiv";
    }
  } catch (err) {
    console.warn("Supabase sinxronizasiya xətası:", err);
    if (syncStatusPill) {
      syncStatusPill.textContent = "⚠️ Oflayn Rejim (Yerli Keş)";
    }
  }
}

async function upsertAdToSupabase(ad) {
  if (!supabaseClient) return;
  const { error } = await supabaseClient.from("ads").upsert(mapAdToDb(ad));
  if (error) console.error("Elan Supabase-ə yazıla bilmədi:", error);
}

async function deleteAdFromSupabase(adId) {
  if (!supabaseClient) return;
  const { error } = await supabaseClient.from("ads").delete().eq("id", adId);
  if (error) console.error("Elan Supabase-dən silinə bilmədi:", error);
}

async function upsertUserToSupabase(user) {
  if (!supabaseClient) return;
  const { error } = await supabaseClient.from("site_users").upsert({
    username: user.username,
    password_hash: user.passwordHash,
    role: user.role || "user",
    blocked: Boolean(user.blocked),
    created_at: user.createdAt || Date.now()
  });
  if (error) console.error("İstifadəçi Supabase-ə yazıla bilmədi:", error);
}

async function deleteUserFromSupabase(username) {
  if (!supabaseClient) return;
  const { error } = await supabaseClient.from("site_users").delete().eq("username", username);
  if (error) console.error("İstifadəçi silinə bilmədi:", error);
}

async function saveMetaToSupabase(meta) {
  setSafeJson(META_KEY, meta);
  if (!supabaseClient) return;
  const { error } = await supabaseClient.from("site_meta").upsert({
    id: "main",
    data: meta
  });
  if (error) console.error("Meta məlumat yazıla bilmədi:", error);
}

async function appendAdminLog(message) {
  const logs = getLogs();
  const entry = { message, createdAt: Date.now() };
  logs.unshift(entry);
  setSafeJson(LOGS_KEY, logs.slice(0, 80));
  if (supabaseClient) {
    await supabaseClient.from("admin_logs").insert({
      message: entry.message,
      created_at: entry.createdAt
    });
  }
  renderAdminLogs();
}

function sendAutoWhatsAppAlert(ad, pkg) {
  const meta = getSiteMeta();
  const phone = (meta.waNotifyPhone || "").replace(/\D/g, "");
  const apiKey = (meta.waNotifyApiKey || "").trim();
  if (!phone || !apiKey) return;

  const text = encodeURIComponent(
    `🔔 Yeni VIP Ödəniş Sorğusu!\n` +
    `Elan: ${ad.title}\n` +
    `Paket: ${pkg.days} gün (${pkg.price} ${pkg.currency || "AZN"})\n` +
    `İstifadəçi: ${ad.owner}\n` +
    `Admin Panelə daxil olub təsdiqləyə bilərsiniz.`
  );
  const url = `https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${text}&apikey=${encodeURIComponent(apiKey)}`;
  fetch(url, { mode: "no-cors" }).catch(() => {});
}

// ========== ADMİN KONFİQURASİYA & TƏHLÜKƏSİZLİK ==========
async function ensureDefaultAdmin() {
  let users = getUsers();
  const hasAdmin = users.some((u) => u.username.toLowerCase() === DEFAULT_ADMIN_USERNAME);
  if (!hasAdmin) {
    const hash = await sha256(DEFAULT_ADMIN_PLAIN_PASS);
    const adminUser = {
      username: DEFAULT_ADMIN_USERNAME,
      passwordHash: hash,
      role: "admin",
      blocked: false,
      createdAt: Date.now()
    };
    users.push(adminUser);
    setSafeJson(USERS_KEY, users);
    await upsertUserToSupabase(adminUser);
  }
}

function getAdminConfig() {
  return getSafeJson(ADMIN_CONFIG_KEY, { failedAttempts: 0, lockUntil: 0 });
}

function saveAdminConfig(cfg) {
  setSafeJson(ADMIN_CONFIG_KEY, cfg);
}

function showAuthMsg(text, type = "error") {
  authMessage.textContent = text;
  authMessage.className = `auth-message ${type}`;
}

function clearAuthMsg() {
  authMessage.textContent = "";
  authMessage.className = "auth-message hidden";
}

function checkLoginLockout() {
  const cfg = getAdminConfig();
  const now = Date.now();
  if (cfg.lockUntil && cfg.lockUntil > now) {
    const remaining = Math.ceil((cfg.lockUntil - now) / 1000);
    const dict = translations[currentLang] || translations.az;
    showAuthMsg(`${dict.errLocked}${remaining}`, "error");
    loginSubmitBtn.disabled = true;
    if (!lockCountdownTimer) {
      lockCountdownTimer = setInterval(() => {
        const left = Math.ceil((getAdminConfig().lockUntil - Date.now()) / 1000);
        if (left <= 0) {
          clearInterval(lockCountdownTimer);
          lockCountdownTimer = null;
          loginSubmitBtn.disabled = false;
          clearAuthMsg();
          saveAdminConfig({ failedAttempts: 0, lockUntil: 0 });
        } else {
          showAuthMsg(`${(translations[currentLang] || translations.az).errLocked}${left}`, "error");
        }
      }, 1000);
    }
    return true;
  }
  loginSubmitBtn.disabled = false;
  return false;
}

// ========== İSTİFADƏÇİ SESSİYASI VƏ UI ==========
function openAuthModal(tab = "login") {
  clearAuthMsg();
  if (tab === "register") {
    tabRegisterBtn.classList.add("active");
    tabLoginBtn.classList.remove("active");
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
  } else {
    tabLoginBtn.classList.add("active");
    tabRegisterBtn.classList.remove("active");
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
  }
  renderRememberedAccounts();
  checkLoginLockout();
  authModalOverlay.classList.add("active");
}

function closeAuthModal() {
  authModalOverlay.classList.remove("active");
}

function renderRememberedAccounts() {
  const list = getSafeJson(REMEMBERED_KEY, []);
  if (!list.length) {
    savedAccountsBox.classList.add("hidden");
    savedAccountsList.innerHTML = "";
    return;
  }
  savedAccountsBox.classList.remove("hidden");
  savedAccountsList.innerHTML = list
    .map(
      (acc) => `
      <div class="saved-account-item">
        <button type="button" class="saved-fill-btn" data-user="${escapeHtml(acc.username)}">
          👤 ${escapeHtml(acc.username)}
        </button>
        <button type="button" class="saved-remove-btn" data-remove="${escapeHtml(acc.username)}" title="Sil">✕</button>
      </div>`
    )
    .join("");
}

function updateAuthUI() {
  const dict = translations[currentLang] || translations.az;
  if (activeUser) {
    guestHeaderControls.classList.add("hidden");
    loggedUserControls.classList.remove("hidden");
    activeUsernameDisplay.textContent = activeUser.username;
    onlyMyAdsWrapper.classList.remove("hidden");

    if (activeUser.role === "admin") {
      openAdminPanelBtn.classList.remove("hidden");
      userRoleBadge.textContent = dict.adminModeBadge;
      roleDescriptionText.textContent = dict.adminRoleDesc;
    } else {
      openAdminPanelBtn.classList.add("hidden");
      adminDashboardSection.classList.add("hidden");
      userRoleBadge.textContent = dict.memberModeBadge;
      roleDescriptionText.textContent = dict.memberRoleDesc;
    }
  } else {
    guestHeaderControls.classList.remove("hidden");
    loggedUserControls.classList.add("hidden");
    openAdminPanelBtn.classList.add("hidden");
    adminDashboardSection.classList.add("hidden");
    onlyMyAdsWrapper.classList.add("hidden");
    onlyMyAdsCheck.checked = false;
    userRoleBadge.textContent = dict.guestModeBadge;
    roleDescriptionText.textContent = dict.guestRoleDesc;
  }
  renderAds();
}

// ========== ŞƏKİL SIXIŞDIRMA (<canvas>) ==========
function compressImageFile(file, maxWidth = 900, quality = 0.76) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxWidth) {
          h = Math.round((h * maxWidth) / w);
          w = maxWidth;
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        let dataUrl = canvas.toDataURL("image/webp", quality);
        if (!dataUrl.startsWith("data:image/webp")) {
          dataUrl = canvas.toDataURL("image/jpeg", quality);
        }
        resolve(dataUrl);
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ========== ELANLARIN GÖSTƏRİLMƏSİ VƏ FİLTRLƏNMƏSİ ==========
function getFilteredAds() {
  const q = (searchInput.value || "").trim().toLowerCase();
  const cat = categoryFilter.value;
  const cityQ = (cityFilter.value || "").trim().toLowerCase();
  const minP = minPriceInput.value !== "" ? Number(minPriceInput.value) : null;
  const maxP = maxPriceInput.value !== "" ? Number(maxPriceInput.value) : null;
  const onlyMine = onlyMyAdsCheck.checked && activeUser;
  const isAdmin = activeUser && activeUser.role === "admin";

  let list = getAds().filter((ad) => {
    const isOwner = activeUser && ad.owner === activeUser.username;
    if (!ad.approved && !isAdmin && !isOwner) return false;
    if (onlyMine && !isOwner) return false;
    if (cat !== "all" && ad.category !== cat) return false;
    if (cityQ && !(ad.city || "").toLowerCase().includes(cityQ)) return false;
    if (minP !== null && Number(ad.price) < minP) return false;
    if (maxP !== null && Number(ad.price) > maxP) return false;
    if (q) {
      const hay = `${ad.title} ${ad.description} ${ad.city} ${ad.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const sortMode = sortSelect.value;
  list.sort((a, b) => {
    if (sortMode === "vip_newest") {
      const vipDiff = Number(isAdVipActive(b)) - Number(isAdVipActive(a));
      if (vipDiff !== 0) return vipDiff;
      return b.createdAt - a.createdAt;
    }
    if (sortMode === "newest") return b.createdAt - a.createdAt;
    if (sortMode === "price_asc") return Number(a.price) - Number(b.price);
    if (sortMode === "price_desc") return Number(b.price) - Number(a.price);
    return b.createdAt - a.createdAt;
  });

  return list;
}

function renderAds() {
  const list = getFilteredAds();
  adsCountText.textContent = `${list.length} elan`;

  if (!list.length) {
    adsGrid.innerHTML = "";
    emptyAdsState.classList.remove("hidden");
    return;
  }
  emptyAdsState.classList.add("hidden");

  adsGrid.innerHTML = list
    .map((ad) => {
      const vipActive = isAdVipActive(ad);
      const isOwner = activeUser && ad.owner === activeUser.username;
      const isAdmin = activeUser && activeUser.role === "admin";
      const views = getAdViewsCount(ad);
      const shareText = encodeURIComponent(`${ad.title} - ${formatPrice(ad.price, ad.currency)}\n${SITE_CANONICAL_URL}#elan=${ad.id}`);
      const waShareUrl = `https://wa.me/?text=${shareText}`;

      return `
      <article class="ad-card ${vipActive ? "is-vip" : ""}" data-ad-id="${escapeHtml(ad.id)}">
        <div class="ad-card-img-wrap">
          ${ad.imageUrl ? `<img src="${escapeHtml(ad.imageUrl)}" alt="${escapeHtml(ad.title)}" loading="lazy" />` : `<div class="ad-no-img">📷</div>`}
          <div class="ad-badges-top">
            ${vipActive ? `<span class="badge-vip">💎 VIP</span>` : ""}
            ${ad.vipPending && !vipActive ? `<span class="badge-pending-vip">⏳ VIP Təsdiq Gözləyir</span>` : ""}
            ${!ad.approved ? `<span class="badge-pending-ad">🕒 Təsdiq Gözləyir</span>` : ""}
          </div>
        </div>
        <div class="ad-card-body">
          <div class="ad-price">${formatPrice(ad.price, ad.currency)}</div>
          <h4 class="ad-title">${escapeHtml(ad.title)}</h4>
          <div class="ad-meta">
            <span>📍 ${escapeHtml(ad.city || "Bakı")}</span>
            <span>👁️ ${views}</span>
          </div>
        </div>
        <div class="ad-card-actions" onclick="event.stopPropagation()">
          <a href="${waShareUrl}" target="_blank" rel="noopener" class="card-btn wa-btn">📲 Paylaş</a>
          ${isOwner && !vipActive ? `<button type="button" class="card-btn vip-btn" data-vip-ad="${escapeHtml(ad.id)}">💎 VIP et</button>` : ""}
          ${isOwner ? `<button type="button" class="card-btn" data-edit-ad="${escapeHtml(ad.id)}">✏️ Düzəlt</button>` : ""}
          ${isOwner || isAdmin ? `<button type="button" class="card-btn danger-btn" data-del-ad="${escapeHtml(ad.id)}">🗑️</button>` : ""}
        </div>
      </article>`;
    })
    .join("");
}

// ========== ELAN DETAL MODALI & SEO ==========
async function openAdDetail(adId, updateHash = true) {
  const ads = getAds();
  const idx = ads.findIndex((a) => a.id === adId);
  if (idx === -1) return;

  const ad = ads[idx];
  ad.realClicks = (Number(ad.realClicks) || 0) + 1;
  ads[idx] = ad;
  setSafeJson(ADS_KEY, ads);
  upsertAdToSupabase(ad);

  if (updateHash) {
    history.replaceState(null, "", `#elan=${encodeURIComponent(ad.id)}`);
  }
  document.title = `${ad.title} | Reklam & Elan Platforması`;

  const vipActive = isAdVipActive(ad);
  const isOwner = activeUser && ad.owner === activeUser.username;
  const views = getAdViewsCount(ad);
  const shareText = encodeURIComponent(`${ad.title} - ${formatPrice(ad.price, ad.currency)}\n${SITE_CANONICAL_URL}#elan=${ad.id}`);
  const waShareUrl = `https://wa.me/?text=${shareText}`;

  adDetailBody.innerHTML = `
    ${ad.imageUrl ? `<img src="${escapeHtml(ad.imageUrl)}" alt="${escapeHtml(ad.title)}" class="ad-detail-img" />` : ""}
    <div class="ad-detail-price">${formatPrice(ad.price, ad.currency)} ${vipActive ? "💎 VIP" : ""}</div>
    <h2 class="ad-detail-title">${escapeHtml(ad.title)}</h2>
    <div class="ad-detail-meta">
      <span>📂 ${escapeHtml(ad.category)}</span>
      <span>📍 ${escapeHtml(ad.city)}</span>
      <span>📞 ${escapeHtml(ad.phone)}</span>
      <span>👤 ${escapeHtml(ad.owner)}</span>
      <span>👁️ ${views} baxış</span>
    </div>
    <div class="ad-detail-desc">${escapeHtml(ad.description)}</div>
    <div class="ad-detail-actions">
      <a href="${waShareUrl}" target="_blank" rel="noopener" class="card-btn wa-btn">📲 WhatsApp-da paylaş</a>
      ${isOwner && !vipActive ? `<button type="button" id="detailVipBtn" class="card-btn vip-btn">💎 VIP et</button>` : ""}
      ${isOwner ? `<button type="button" id="detailEditBtn" class="card-btn">✏️ Redaktə et</button>` : ""}
    </div>
  `;

  const dVipBtn = document.getElementById("detailVipBtn");
  if (dVipBtn) {
    dVipBtn.addEventListener("click", () => {
      closeAdDetailModal();
      openVipModal(ad.id);
    });
  }
  const dEditBtn = document.getElementById("detailEditBtn");
  if (dEditBtn) {
    dEditBtn.addEventListener("click", () => {
      closeAdDetailModal();
      openAdFormModal(ad.id);
    });
  }

  adDetailModalOverlay.classList.add("active");
  renderAds();
}

function closeAdDetailModal() {
  adDetailModalOverlay.classList.remove("active");
  if (window.location.hash.startsWith("#elan=")) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  document.title = "Reklam & Elan Platforması | Reklam Saytı";
}

// ========== ELAN YERLƏŞDİR / REDAKTƏ MODALI ==========
function openAdFormModal(editId = "") {
  if (!activeUser) {
    openAuthModal("login");
    return;
  }
  adForm.reset();
  adEditId.value = "";
  pendingAdImageData = "";
  adImagePreviewWrap.classList.add("hidden");

  if (editId) {
    const ad = getAds().find((a) => a.id === editId);
    if (!ad) return;
    if (ad.owner !== activeUser.username) {
      alert("Siz yalnız öz elanınızı redaktə edə bilərsiniz!");
      return;
    }
    adFormModalTitle.textContent = "✏️ Elanı Redaktə Et";
    adSubmitBtn.textContent = "💾 Dəyişiklikləri Yadda Saxla";
    adEditId.value = ad.id;
    adTitleInput.value = ad.title;
    adCategoryInput.value = ad.category;
    adCityInput.value = ad.city;
    adPriceInput.value = ad.price;
    adCurrencyInput.value = ad.currency || "AZN";
    adPhoneInput.value = ad.phone;
    adDescInput.value = ad.description;
    if (ad.imageUrl) {
      pendingAdImageData = ad.imageUrl;
      adImagePreview.src = ad.imageUrl;
      adImagePreviewWrap.classList.remove("hidden");
    }
  } else {
    adFormModalTitle.textContent = "➕ Yeni Elan Yerləşdir";
    adSubmitBtn.textContent = "📢 Elanı Dərc Et";
  }
  adFormModalOverlay.classList.add("active");
}

function closeAdFormModal() {
  adFormModalOverlay.classList.remove("active");
}

// ========== REAL VIP ÖDƏNİŞ MODALI (BANK KARTI + EKRANDA BİLDİRİŞ) ==========
function openVipModal(adId) {
  if (!activeUser) {
    openAuthModal("login");
    return;
  }
  const ad = getAds().find((a) => a.id === adId);
  if (!ad) return;
  currentVipAdId = adId;

  const meta = getSiteMeta();
  const packages = meta.vipPackages || defaultSiteMeta.vipPackages;
  selectedVipPackageId = packages[0] ? packages[0].id : null;

  vipAdTitlePreview.textContent = ad.title;
  vipCardInfoBox.textContent = meta.vipCardInfo || defaultSiteMeta.vipCardInfo;

  vipFormBody.classList.remove("hidden");
  vipSuccessBox.classList.add("hidden");

  renderVipPackagesSelection();
  vipModalOverlay.classList.add("active");
}

function renderVipPackagesSelection() {
  const meta = getSiteMeta();
  const packages = meta.vipPackages || defaultSiteMeta.vipPackages;
  vipPackagesContainer.innerHTML = packages
    .map(
      (pkg) => `
      <button type="button" class="vip-pkg-card ${pkg.id === selectedVipPackageId ? "active" : ""}" data-pkg-id="${escapeHtml(pkg.id)}">
        <span class="vip-pkg-days">${pkg.days} gün</span>
        <span class="vip-pkg-price">${pkg.price} ${escapeHtml(pkg.currency || "AZN")}</span>
      </button>`
    )
    .join("");
}

function closeVipModal() {
  vipModalOverlay.classList.remove("active");
  currentVipAdId = null;
}

// ========== ADMİN PANEL FUNKSİYALARI ==========
function showAdminFeedback(msg) {
  adminActionFeedback.textContent = msg;
  adminActionFeedback.classList.remove("hidden");
  setTimeout(() => adminActionFeedback.classList.add("hidden"), 4000);
}

function renderAdminPanel() {
  if (!activeUser || activeUser.role !== "admin") return;

  const ads = getAds();
  const users = getUsers();
  const remembered = getSafeJson(REMEMBERED_KEY, []);
  const cfg = getAdminConfig();
  const meta = getSiteMeta();

  statTotalAds.textContent = ads.length;
  statVipPendingAds.textContent = ads.filter((a) => a.vipPending && !isAdVipActive(a)).length;
  statActiveVipAds.textContent = ads.filter((a) => isAdVipActive(a)).length;

  statTotalUsers.textContent = users.length;
  statRememberedCount.textContent = remembered.length;
  statLockStatus.textContent = cfg.lockUntil && cfg.lockUntil > Date.now() ? "Aktivdir 🔒" : "Aktiv deyil";

  adminVipCardInfoInput.value = meta.vipCardInfo || "";
  adminWaNotifyPhoneInput.value = meta.waNotifyPhone || "";
  adminWaNotifyApiKeyInput.value = meta.waNotifyApiKey || "";
  adminViewerCountInput.value = meta.viewerCount ?? 300;
  adminNormalPercentInput.value = meta.normalPercent ?? 15;
  adminVipPercentInput.value = meta.vipPercent ?? 45;
  adminViewerFluctuateCheck.checked = Boolean(meta.viewerFluctuate);

  renderAdminVipPackages();
  renderAdminAdsList();
  renderAdminUsersList();
  renderAdminLogs();
}

function renderAdminVipPackages() {
  const meta = getSiteMeta();
  adminVipPackagesList.innerHTML = (meta.vipPackages || [])
    .map(
      (pkg) => `
      <span class="admin-pkg-chip">
        💎 ${pkg.days} gün — ${pkg.price} ${escapeHtml(pkg.currency)}
        <button type="button" data-del-pkg="${escapeHtml(pkg.id)}" title="Sil">✕</button>
      </span>`
    )
    .join("");
}

function renderAdminAdsList() {
  const filter = adminAdsFilterSelect.value;
  let ads = [...getAds()];

  if (filter === "vip_pending") ads = ads.filter((a) => a.vipPending && !isAdVipActive(a));
  else if (filter === "pending") ads = ads.filter((a) => !a.approved);
  else if (filter === "vip") ads = ads.filter((a) => isAdVipActive(a));
  else if (filter === "approved") ads = ads.filter((a) => a.approved);

  ads.sort((a, b) => Number(b.vipPending && !isAdVipActive(b)) - Number(a.vipPending && !isAdVipActive(a)));

  if (!ads.length) {
    adminAdsList.innerHTML = `<p class="admin-empty-text">Bu filtrə uyğun elan yoxdur.</p>`;
    return;
  }

  adminAdsList.innerHTML = ads
    .map((ad) => {
      const vipActive = isAdVipActive(ad);
      const vipPending = ad.vipPending && !vipActive;
      return `
      <div class="admin-ad-row ${vipPending ? "vip-pending-row" : ""}">
        <div>
          <strong>${escapeHtml(ad.title)}</strong> (${formatPrice(ad.price, ad.currency)})<br/>
          <small>👤 ${escapeHtml(ad.owner)} • 📍 ${escapeHtml(ad.city)} • ${ad.approved ? "✅ Dərc edilib" : "🕒 Təsdiq gözləyir"} ${vipActive ? "• 💎 VIP Aktiv" : ""}</small>
          ${vipPending ? `<br/><small style="color:#b45309;font-weight:700;">⏳ VIP Ödəniş Təsdiqi Gözləyir: ${ad.vipPendingDays || 7} gün (${ad.vipPendingPrice || "?"} AZN)</small>` : ""}
        </div>
        <div class="admin-ad-actions">
          ${vipPending ? `<button type="button" class="admin-mini-btn approve" data-adm-vip-approve="${escapeHtml(ad.id)}">💎 VIP Təsdiqlə</button>` : ""}
          ${vipPending ? `<button type="button" class="admin-mini-btn danger" data-adm-vip-reject="${escapeHtml(ad.id)}">❌ VIP Rədd et</button>` : ""}
          <button type="button" class="admin-mini-btn" data-adm-toggle-approve="${escapeHtml(ad.id)}">${ad.approved ? "Gizlət" : "Təsdiqlə"}</button>
          <button type="button" class="admin-mini-btn vip" data-adm-vip-set="${escapeHtml(ad.id)}">${vipActive ? "VIP Ləğv" : "VIP Ver"}</button>
          <button type="button" class="admin-mini-btn" data-adm-view="${escapeHtml(ad.id)}">👁️ Bax</button>
          <button type="button" class="admin-mini-btn danger" data-adm-del="${escapeHtml(ad.id)}">🗑️</button>
        </div>
      </div>`;
    })
    .join("");
}

function renderAdminUsersList() {
  const users = getUsers();
  if (!users.length) {
    adminUsersList.innerHTML = `<p class="admin-empty-text">İstifadəçi yoxdur.</p>`;
    return;
  }
  adminUsersList.innerHTML = users
    .map(
      (u) => `
      <div class="admin-user-row">
        <div>
          <strong>${escapeHtml(u.username)}</strong>
          ${u.role === "admin" ? "🛡️ Admin" : "👤 Üzv"}
          ${u.blocked ? "<span style='color:#dc2626;font-weight:700;'> (Bloklanıb)</span>" : ""}
        </div>
        ${
          u.role !== "admin"
            ? `<div class="admin-ad-actions">
                <button type="button" class="admin-mini-btn" data-adm-block="${escapeHtml(u.username)}">${u.blocked ? "🔓 Aç" : "🚫 Blokla"}</button>
                <button type="button" class="admin-mini-btn danger" data-adm-del-user="${escapeHtml(u.username)}">🗑️</button>
              </div>`
            : ""
        }
      </div>`
    )
    .join("");
}

function renderAdminLogs() {
  const logs = getLogs();
  if (!logs.length) {
    adminLogsList.innerHTML = `<p class="admin-empty-text">Hələ əməliyyat qeydi yoxdur.</p>`;
    return;
  }
  adminLogsList.innerHTML = logs
    .map(
      (l) => `
      <div class="admin-log-row">
        <span>${escapeHtml(l.message)}</span>
        <small>${new Date(l.createdAt).toLocaleString("az-AZ")}</small>
      </div>`
    )
    .join("");
}

// ========== AYARLAR (DİL, FON, ŞRİFT, ÖLÇÜ) ==========
function applySettings(settings) {
  currentLang = settings.lang || "az";
  const dict = translations[currentLang] || translations.az;

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  document.body.className = `${settings.theme || "theme-sky"} ${settings.font || "font-inter"} ${settings.size || "size-medium"}`;

  languageSelect.value = currentLang;
  fontSelect.value = settings.font || "font-inter";

  themeButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.theme === settings.theme));
  sizeButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.size === settings.size));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  updateAuthUI();
}

function loadSettings() {
  const saved = getSafeJson(SETTINGS_KEY, {
    lang: "az",
    theme: "theme-sky",
    font: "font-inter",
    size: "size-medium"
  });
  applySettings(saved);
  return saved;
}

function saveSettings(partial) {
  const cur = getSafeJson(SETTINGS_KEY, {
    lang: "az",
    theme: "theme-sky",
    font: "font-inter",
    size: "size-medium"
  });
  const next = { ...cur, ...partial };
  setSafeJson(SETTINGS_KEY, next);
  applySettings(next);
}

// ========== CANLI İZLƏYİCİ SAYĞACI ==========
function startViewerLoop() {
  const updateDisplay = () => {
    const meta = getSiteMeta();
    let base = Number(meta.viewerCount) || 300;
    if (meta.viewerFluctuate) {
      const delta = Math.floor(Math.random() * 11) - 5;
      base = Math.max(10, base + delta);
    }
    viewerCountNum.textContent = base;
  };
  updateDisplay();
  setInterval(updateDisplay, 8000);
}

// ========== HADİSƏ DİNLƏYİCİLƏRİ ==========
tabLoginBtn.addEventListener("click", () => openAuthModal("login"));
tabRegisterBtn.addEventListener("click", () => openAuthModal("register"));
headerLoginBtn.addEventListener("click", () => openAuthModal("login"));
headerRegisterBtn.addEventListener("click", () => openAuthModal("register"));
guestBrowseBtn.addEventListener("click", () => closeAuthModal());

document.querySelectorAll(".toggle-pass").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.target);
    if (target) target.type = target.type === "password" ? "text" : "password";
  });
});

savedAccountsList.addEventListener("click", (e) => {
  const fillBtn = e.target.closest(".saved-fill-btn");
  if (fillBtn) {
    loginUsernameInput.value = fillBtn.dataset.user;
    loginPasswordInput.focus();
    return;
  }
  const remBtn = e.target.closest(".saved-remove-btn");
  if (remBtn) {
    const list = getSafeJson(REMEMBERED_KEY, []).filter((a) => a.username !== remBtn.dataset.remove);
    setSafeJson(REMEMBERED_KEY, list);
    renderRememberedAccounts();
  }
});

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (checkLoginLockout()) return;
  const dict = translations[currentLang] || translations.az;

  const username = loginUsernameInput.value.trim();
  const password = loginPasswordInput.value;
  if (!username || !password) {
    showAuthMsg(dict.errEmpty);
    return;
  }

  await syncFromSupabase();
  await ensureDefaultAdmin();

  const users = getUsers();
  const user = users.find((u) => u.username.toLowerCase() === username.toLowerCase());
  const hash = await sha256(password);

  if (!user || user.passwordHash !== hash) {
    const cfg = getAdminConfig();
    const attempts = (cfg.failedAttempts || 0) + 1;
    if (attempts >= 5) {
      saveAdminConfig({ failedAttempts: attempts, lockUntil: Date.now() + 30000 });
      checkLoginLockout();
    } else {
      saveAdminConfig({ failedAttempts: attempts, lockUntil: 0 });
      showAuthMsg(`${dict.errInvalidLogin} (${attempts}/5)`);
    }
    return;
  }

  if (user.blocked) {
    showAuthMsg("Bu hesab admin tərəfindən bloklanıb!");
    return;
  }

  saveAdminConfig({ failedAttempts: 0, lockUntil: 0 });
  activeUser = { username: user.username, role: user.role };
  setSafeJson(CURRENT_USER_KEY, activeUser);

  if (rememberMeCheck.checked) {
    const rem = getSafeJson(REMEMBERED_KEY, []).filter((a) => a.username !== user.username);
    rem.unshift({ username: user.username });
    setSafeJson(REMEMBERED_KEY, rem.slice(0, 5));
  }

  closeAuthModal();
  updateAuthUI();
});

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const dict = translations[currentLang] || translations.az;
  const username = regUsernameInput.value.trim();
  const password = regPasswordInput.value;

  if (username.length < 3 || password.length < 4) {
    showAuthMsg(dict.errShortFields);
    return;
  }

  await syncFromSupabase();
  const users = getUsers();
  if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
    showAuthMsg(dict.errUsernameTaken);
    return;
  }

  const hash = await sha256(password);
  const newUser = {
    username,
    passwordHash: hash,
    role: "user",
    blocked: false,
    createdAt: Date.now()
  };
  users.push(newUser);
  setSafeJson(USERS_KEY, users);
  await upsertUserToSupabase(newUser);

  activeUser = { username: newUser.username, role: newUser.role };
  setSafeJson(CURRENT_USER_KEY, activeUser);

  if (regRememberCheck.checked) {
    const rem = getSafeJson(REMEMBERED_KEY, []).filter((a) => a.username !== newUser.username);
    rem.unshift({ username: newUser.username });
    setSafeJson(REMEMBERED_KEY, rem.slice(0, 5));
  }

  closeAuthModal();
  updateAuthUI();
});

logoutBtn.addEventListener("click", () => {
  activeUser = null;
  localStorage.removeItem(CURRENT_USER_KEY);
  updateAuthUI();
});

openPostAdBtn.addEventListener("click", () => openAdFormModal());
closeAdFormModalBtn.addEventListener("click", () => closeAdFormModal());

adImageFileInput.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    pendingAdImageData = await compressImageFile(file, 900, 0.76);
    adImagePreview.src = pendingAdImageData;
    adImagePreviewWrap.classList.remove("hidden");
  } catch (err) {
    alert("Şəkil yüklənərkən xəta baş verdi.");
  }
});

adRemoveImageBtn.addEventListener("click", () => {
  pendingAdImageData = "";
  adImageFileInput.value = "";
  adImagePreviewWrap.classList.add("hidden");
});

adForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!activeUser) return;

  const editId = adEditId.value;
  let ads = getAds();

  if (editId) {
    const idx = ads.findIndex((a) => a.id === editId);
    if (idx === -1 || ads[idx].owner !== activeUser.username) return;
    ads[idx] = {
      ...ads[idx],
      title: adTitleInput.value.trim(),
      category: adCategoryInput.value,
      city: adCityInput.value.trim(),
      price: Number(adPriceInput.value) || 0,
      currency: adCurrencyInput.value,
      phone: adPhoneInput.value.trim(),
      description: adDescInput.value.trim(),
      imageUrl: pendingAdImageData
    };
    setSafeJson(ADS_KEY, ads);
    await upsertAdToSupabase(ads[idx]);
  } else {
    const newAd = {
      id: "ad_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      title: adTitleInput.value.trim(),
      category: adCategoryInput.value,
      city: adCityInput.value.trim(),
      price: Number(adPriceInput.value) || 0,
      currency: adCurrencyInput.value,
      phone: adPhoneInput.value.trim(),
      description: adDescInput.value.trim(),
      imageUrl: pendingAdImageData,
      owner: activeUser.username,
      approved: true,
      vip: false,
      vipUntil: null,
      vipPending: false,
      vipPendingDays: null,
      vipPendingPrice: null,
      realClicks: 0,
      isDemo: false,
      createdAt: Date.now()
    };
    ads.unshift(newAd);
    setSafeJson(ADS_KEY, ads);
    await upsertAdToSupabase(newAd);
  }

  closeAdFormModal();
  renderAds();
  if (activeUser.role === "admin") renderAdminPanel();
});

adsGrid.addEventListener("click", async (e) => {
  const vipBtn = e.target.closest("[data-vip-ad]");
  if (vipBtn) {
    openVipModal(vipBtn.dataset.vipAd);
    return;
  }
  const editBtn = e.target.closest("[data-edit-ad]");
  if (editBtn) {
    openAdFormModal(editBtn.dataset.editAd);
    return;
  }
  const delBtn = e.target.closest("[data-del-ad]");
  if (delBtn) {
    const id = delBtn.dataset.delAd;
    const ad = getAds().find((a) => a.id === id);
    if (!ad || !activeUser) return;
    if (ad.owner !== activeUser.username && activeUser.role !== "admin") return;
    if (!confirm("Bu elanı silmək istədiyinizə əminsiniz?")) return;
    const nextAds = getAds().filter((a) => a.id !== id);
    setSafeJson(ADS_KEY, nextAds);
    await deleteAdFromSupabase(id);
    if (activeUser.role === "admin") await appendAdminLog(`Elan silindi: ${ad.title}`);
    renderAds();
    if (activeUser.role === "admin") renderAdminPanel();
    return;
  }
  const card = e.target.closest(".ad-card");
  if (card) {
    openAdDetail(card.dataset.adId);
  }
});

closeAdDetailBtn.addEventListener("click", () => closeAdDetailModal());

// ========== REAL VIP ÖDƏNİŞ MODALI HADİSƏLƏRİ ==========
closeVipModalBtn.addEventListener("click", () => closeVipModal());
vipSuccessCloseBtn.addEventListener("click", () => closeVipModal());

vipPackagesContainer.addEventListener("click", (e) => {
  const btn = e.target.closest(".vip-pkg-card");
  if (!btn) return;
  selectedVipPackageId = btn.dataset.pkgId;
  renderVipPackagesSelection();
});

copyVipCardBtn.addEventListener("click", async () => {
  const text = vipCardInfoBox.textContent.trim();
  try {
    await navigator.clipboard.writeText(text);
    const old = copyVipCardBtn.textContent;
    copyVipCardBtn.textContent = "✅ Kopyalandı!";
    setTimeout(() => (copyVipCardBtn.textContent = old), 2000);
  } catch {
    alert(text);
  }
});

vipConfirmPaidBtn.addEventListener("click", async () => {
  if (!currentVipAdId) return;
  const ads = getAds();
  const idx = ads.findIndex((a) => a.id === currentVipAdId);
  if (idx === -1) return;

  const meta = getSiteMeta();
  const pkg = (meta.vipPackages || []).find((p) => p.id === selectedVipPackageId) || meta.vipPackages[0];

  ads[idx].vipPending = true;
  ads[idx].vipPendingDays = pkg ? Number(pkg.days) : 7;
  ads[idx].vipPendingPrice = pkg ? Number(pkg.price) : 6;
  setSafeJson(ADS_KEY, ads);
  await upsertAdToSupabase(ads[idx]);

  sendAutoWhatsAppAlert(ads[idx], pkg);

  vipFormBody.classList.add("hidden");
  vipSuccessBox.classList.remove("hidden");

  renderAds();
  if (activeUser && activeUser.role === "admin") renderAdminPanel();
});

// ========== FİLTİRLƏR ==========
[searchInput, categoryFilter, cityFilter, minPriceInput, maxPriceInput, sortSelect, onlyMyAdsCheck].forEach((el) => {
  el.addEventListener("input", renderAds);
  el.addEventListener("change", renderAds);
});

clearFiltersBtn.addEventListener("click", () => {
  searchInput.value = "";
  categoryFilter.value = "all";
  cityFilter.value = "";
  minPriceInput.value = "";
  maxPriceInput.value = "";
  sortSelect.value = "vip_newest";
  onlyMyAdsCheck.checked = false;
  renderAds();
});

// ========== ADMİN PANELİ HADİSƏLƏRİ ==========
openAdminPanelBtn.addEventListener("click", () => {
  adminDashboardSection.classList.toggle("hidden");
  if (!adminDashboardSection.classList.contains("hidden")) renderAdminPanel();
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

saveSiteMetaBtn.addEventListener("click", async () => {
  const meta = getSiteMeta();
  meta.vipCardInfo = adminVipCardInfoInput.value.trim() || defaultSiteMeta.vipCardInfo;
  meta.waNotifyPhone = adminWaNotifyPhoneInput.value.trim();
  meta.waNotifyApiKey = adminWaNotifyApiKeyInput.value.trim();
  meta.viewerCount = Number(adminViewerCountInput.value) || 300;
  meta.normalPercent = Number(adminNormalPercentInput.value) || 15;
  meta.vipPercent = Number(adminVipPercentInput.value) || 45;
  meta.viewerFluctuate = adminViewerFluctuateCheck.checked;
  await saveMetaToSupabase(meta);
  await appendAdminLog("Kart, bildiriş və izləyici ayarları yeniləndi");
  showAdminFeedback("Məlumatlar uğurla yadda saxlanıldı!");
  renderAds();
});

addVipPackageForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const days = Number(pkgDaysInput.value);
  const price = Number(pkgPriceInput.value);
  const currency = pkgCurrencySelect.value;
  if (!days || !price) return;
  const meta = getSiteMeta();
  meta.vipPackages.push({ id: "pkg_" + Date.now(), days, price, currency });
  await saveMetaToSupabase(meta);
  addVipPackageForm.reset();
  renderAdminVipPackages();
  showAdminFeedback("Yeni VIP paket əlavə edildi!");
});

adminVipPackagesList.addEventListener("click", async (e) => {
  const delBtn = e.target.closest("[data-del-pkg]");
  if (!delBtn) return;
  const meta = getSiteMeta();
  if (meta.vipPackages.length <= 1) {
    alert("Ən azı 1 VIP paket qalmalıdır.");
    return;
  }
  meta.vipPackages = meta.vipPackages.filter((p) => p.id !== delBtn.dataset.delPkg);
  await saveMetaToSupabase(meta);
  renderAdminVipPackages();
});

adminAdsFilterSelect.addEventListener("change", renderAdminAdsList);

adminAdsList.addEventListener("click", async (e) => {
  const ads = getAds();
  const vipAppBtn = e.target.closest("[data-adm-vip-approve]");
  if (vipAppBtn) {
    const idx = ads.findIndex((a) => a.id === vipAppBtn.dataset.admVipApprove);
    if (idx !== -1) {
      const days = ads[idx].vipPendingDays || 7;
      ads[idx].vip = true;
      ads[idx].vipUntil = Date.now() + days * 86400000;
      ads[idx].vipPending = false;
      setSafeJson(ADS_KEY, ads);
      await upsertAdToSupabase(ads[idx]);
      await appendAdminLog(`VIP ödənişi təsdiqləndi (${days} gün): ${ads[idx].title}`);
      renderAdminPanel();
      renderAds();
    }
    return;
  }

  const vipRejBtn = e.target.closest("[data-adm-vip-reject]");
  if (vipRejBtn) {
    const idx = ads.findIndex((a) => a.id === vipRejBtn.dataset.admVipReject);
    if (idx !== -1) {
      ads[idx].vipPending = false;
      setSafeJson(ADS_KEY, ads);
      await upsertAdToSupabase(ads[idx]);
      await appendAdminLog(`VIP sorğusu rədd edildi: ${ads[idx].title}`);
      renderAdminPanel();
      renderAds();
    }
    return;
  }

  const togBtn = e.target.closest("[data-adm-toggle-approve]");
  if (togBtn) {
    const idx = ads.findIndex((a) => a.id === togBtn.dataset.admToggleApprove);
    if (idx !== -1) {
      ads[idx].approved = !ads[idx].approved;
      setSafeJson(ADS_KEY, ads);
      await upsertAdToSupabase(ads[idx]);
      await appendAdminLog(`Elan statusu dəyişdi (${ads[idx].approved ? "Dərc" : "Gizli"}): ${ads[idx].title}`);
      renderAdminPanel();
      renderAds();
    }
    return;
  }

  const vipSetBtn = e.target.closest("[data-adm-vip-set]");
  if (vipSetBtn) {
    const idx = ads.findIndex((a) => a.id === vipSetBtn.dataset.admVipSet);
    if (idx !== -1) {
      if (isAdVipActive(ads[idx])) {
        ads[idx].vip = false;
        ads[idx].vipUntil = null;
      } else {
        const dStr = prompt("Neçə günlük VIP aktiv edilsin?", "7");
        const days = Number(dStr);
        if (!days || days <= 0) return;
        ads[idx].vip = true;
        ads[idx].vipUntil = Date.now() + days * 86400000;
        ads[idx].vipPending = false;
      }
      setSafeJson(ADS_KEY, ads);
      await upsertAdToSupabase(ads[idx]);
      await appendAdminLog(`VIP yeniləndi: ${ads[idx].title}`);
      renderAdminPanel();
      renderAds();
    }
    return;
  }

  const viewBtn = e.target.closest("[data-adm-view]");
  if (viewBtn) {
    openAdDetail(viewBtn.dataset.admView);
    return;
  }

  const delBtn = e.target.closest("[data-adm-del]");
  if (delBtn) {
    const id = delBtn.dataset.admDel;
    const target = ads.find((a) => a.id === id);
    if (!target || !confirm("Elanı silmək istəyirsiniz?")) return;
    setSafeJson(ADS_KEY, ads.filter((a) => a.id !== id));
    await deleteAdFromSupabase(id);
    await appendAdminLog(`Admin elanı sildi: ${target.title}`);
    renderAdminPanel();
    renderAds();
  }
});

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

exportJsonBtn.addEventListener("click", () => {
  downloadFile("elanlar_backup.json", JSON.stringify(getAds(), null, 2), "application/json");
});

exportCsvBtn.addEventListener("click", () => {
  const ads = getAds();
  const headers = ["id", "title", "category", "price", "currency", "city", "phone", "owner", "description"];
  const rows = [headers.join(",")];
  ads.forEach((ad) => {
    const row = headers.map((h) => `"${String(ad[h] || "").replace(/"/g, '""')}"`);
    rows.push(row.join(","));
  });
  downloadFile("elanlar_backup.csv", rows.join("\n"), "text/csv;charset=utf-8;");
});

bulkImportFile.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = (ev) => (bulkImportTextarea.value = ev.target.result);
  r.readAsText(file);
});

runBulkImportBtn.addEventListener("click", async () => {
  const raw = bulkImportTextarea.value.trim();
  if (!raw) return;
  let items = [];
  try {
    if (raw.startsWith("[")) {
      items = JSON.parse(raw);
    } else {
      const lines = raw.split(/\r?\n/).filter(Boolean);
      const headers = lines[0].split(",").map((h) => h.replace(/^"|"$/g, "").trim());
      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(",").map((c) => c.replace(/^"|"$/g, "").trim());
        const obj = {};
        headers.forEach((h, idx) => (obj[h] = cols[idx] || ""));
        items.push(obj);
      }
    }
  } catch {
    alert("JSON və ya CSV formatı düzgün deyil!");
    return;
  }

  const ads = getAds();
  let added = 0;
  for (const item of items) {
    if (!item.title) continue;
    const newAd = {
      id: "ad_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      title: String(item.title),
      category: item.category || "Digər",
      price: Number(item.price) || 0,
      currency: item.currency || "AZN",
      city: item.city || "Bakı",
      phone: item.phone || "",
      description: item.description || "",
      imageUrl: item.imageUrl || "",
      owner: activeUser ? activeUser.username : "admin",
      approved: true,
      vip: false,
      vipUntil: null,
      vipPending: false,
      realClicks: 0,
      isDemo: false,
      createdAt: Date.now()
    };
    ads.unshift(newAd);
    await upsertAdToSupabase(newAd);
    added++;
  }
  setSafeJson(ADS_KEY, ads);
  await appendAdminLog(`Toplu idxal: ${added} elan əlavə edildi`);
  showAdminFeedback(`${added} elan uğurla idxal edildi!`);
  renderAdminPanel();
  renderAds();
});

adminUsersList.addEventListener("click", async (e) => {
  const blkBtn = e.target.closest("[data-adm-block]");
  if (blkBtn) {
    const users = getUsers();
    const idx = users.findIndex((u) => u.username === blkBtn.dataset.admBlock);
    if (idx !== -1) {
      users[idx].blocked = !users[idx].blocked;
      setSafeJson(USERS_KEY, users);
      await upsertUserToSupabase(users[idx]);
      await appendAdminLog(`İstifadəçi ${users[idx].blocked ? "bloklandı" : "açıldı"}: ${users[idx].username}`);
      renderAdminPanel();
    }
    return;
  }

  const delUserBtn = e.target.closest("[data-adm-del-user]");
  if (delUserBtn) {
    const uname = delUserBtn.dataset.admDelUser;
    if (!confirm(`${uname} istifadəçisini silmək istəyirsiniz?`)) return;
    setSafeJson(USERS_KEY, getUsers().filter((u) => u.username !== uname));
    await deleteUserFromSupabase(uname);
    await appendAdminLog(`İstifadəçi silindi: ${uname}`);
    renderAdminPanel();
  }
});

changeAdminPassForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const newPass = newAdminPasswordInput.value;
  if (newPass.length < 6) return;
  const users = getUsers();
  const idx = users.findIndex((u) => u.username === DEFAULT_ADMIN_USERNAME);
  if (idx !== -1) {
    users[idx].passwordHash = await sha256(newPass);
    setSafeJson(USERS_KEY, users);
    await upsertUserToSupabase(users[idx]);
    await appendAdminLog("Admin parolu yeniləndi");
    newAdminPasswordInput.value = "";
    showAdminFeedback("Admin parolu yeniləndi!");
  }
});

adminUnlockBtn.addEventListener("click", () => {
  saveAdminConfig({ failedAttempts: 0, lockUntil: 0 });
  showAdminFeedback("Giriş kilidi açıldı!");
  renderAdminPanel();
});

adminClearRememberedBtn.addEventListener("click", () => {
  localStorage.removeItem(REMEMBERED_KEY);
  showAdminFeedback("Yadda saxlanılan hesablar təmizləndi!");
  renderAdminPanel();
});

adminResetAllUsersBtn.addEventListener("click", async () => {
  if (!confirm("Bütün adi istifadəçilər silinsin? (Admin qalacaq)")) return;
  const users = getUsers();
  for (const u of users) {
    if (u.role !== "admin") await deleteUserFromSupabase(u.username);
  }
  setSafeJson(USERS_KEY, users.filter((u) => u.role === "admin"));
  await appendAdminLog("İstifadəçi bazası sıfırlandı");
  renderAdminPanel();
});

clearAdminLogsBtn.addEventListener("click", async () => {
  setSafeJson(LOGS_KEY, []);
  if (supabaseClient) {
    await supabaseClient.from("admin_logs").delete().neq("id", 0);
  }
  renderAdminLogs();
});

// ========== AYARLAR DRAWER ==========
openSettingsBtn.addEventListener("click", () => {
  settingsDrawer.classList.add("open");
  overlay.classList.add("active");
});

const closeSettings = () => {
  settingsDrawer.classList.remove("open");
  overlay.classList.remove("active");
};
closeSettingsBtn.addEventListener("click", closeSettings);
overlay.addEventListener("click", closeSettings);

languageSelect.addEventListener("change", (e) => saveSettings({ lang: e.target.value }));
fontSelect.addEventListener("change", (e) => saveSettings({ font: e.target.value }));
themeButtons.forEach((btn) => btn.addEventListener("click", () => saveSettings({ theme: btn.dataset.theme })));
sizeButtons.forEach((btn) => btn.addEventListener("click", () => saveSettings({ size: btn.dataset.size })));
resetSettingsBtn.addEventListener("click", () => {
  saveSettings({ lang: "az", theme: "theme-sky", font: "font-inter", size: "size-medium" });
});

// ========== İLKİN YÜKLƏMƏ (ANTI-FLASH) ==========
async function initApp() {
  loadSettings();

  // Səhifə yenilənəndə giriş pəncərəsi ani görünüb itməsin deyə əvvəlcə sessiyanı yoxlayırıq
  activeUser = getSafeJson(CURRENT_USER_KEY, null);
  updateAuthUI();

  await syncFromSupabase();
  await ensureDefaultAdmin();

  if (activeUser) {
    const freshUser = getUsers().find((u) => u.username === activeUser.username);
    if (!freshUser || freshUser.blocked) {
      activeUser = null;
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  }

  updateAuthUI();
  startViewerLoop();

  if (window.location.hash.startsWith("#elan=")) {
    const targetId = decodeURIComponent(window.location.hash.replace("#elan=", ""));
    if (targetId) openAdDetail(targetId, false);
  }
}

initApp();