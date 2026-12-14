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
    welcomeTitle: "Reklam & Elan Platformasına xoş gəlmisiniz!",
    guestRoleDesc: "Məhsul və xidmətlərinizi saniyələr içində paylaşın, minlərlə alıcıya çatdırın və 💎 VIP bölməsi ilə elanınızı önə çıxarın.",
    memberRoleDesc: "Xoş gördük! Artıq öz elanlarınızı paylaşa, şəkillər əlavə edə və 💎 VIP ilə daha çox alıcıya çata bilərsiniz.",
    adminRoleDesc: "Admin hesabınız aktivdir. «Admin Panel» düyməsi ilə elanları, VIP ödəniş sorğularını və istifadəçiləri idarə edə bilərsiniz.",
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
const SITE_CANONICAL_URL = "https://muhasibfeyziyev-eng.github.io/Reklam-sayti/";

const supabaseClient =
  typeof window !== "undefined" && window.supabase && typeof window.supabase.createClient === "function"
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

// ========== YADDAŞ AÇARLARI ==========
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

// ========== İLKİN AYARLAR VƏ META ==========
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
  vipCardInfo: "4169 7388 0000 0000 (Kapital Bank)",
  waNotifyPhone: "",
  waNotifyApiKey: "",
  vipPackages: [
    { id: "pkg_1", days: 3, price: 3, currency: "AZN" },
    { id: "pkg_2", days: 7, price: 6, currency: "AZN" },
    { id: "pkg_3", days: 30, price: 15, currency: "AZN" }
  ]
};

function safeParseJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

let currentSettings = { ...defaultSettings, ...(safeParseJSON(SETTINGS_KEY, {}) || {}) };
let registeredUsers = safeParseJSON(USERS_KEY, []);
let rememberedAccounts = safeParseJSON(REMEMBERED_KEY, []);
let activeUser = safeParseJSON(CURRENT_USER_KEY, null);
let adminConfig = safeParseJSON(ADMIN_CONFIG_KEY, null);
let adsList = safeParseJSON(ADS_KEY, []);
let adminLogs = safeParseJSON(LOGS_KEY, []);
let siteMeta = { ...defaultSiteMeta, ...(safeParseJSON(META_KEY, {}) || {}) };
if (!Array.isArray(siteMeta.vipPackages) || siteMeta.vipPackages.length === 0) {
  siteMeta.vipPackages = [...defaultSiteMeta.vipPackages];
}

let failedAttempts = 0;
let lockUntilTimestamp = 0;
let lockTimerInterval = null;
let viewerTimerInterval = null;
let toastTimer = null;
let currentLiveViewers = Number(siteMeta.viewerCount) || 300;
let selectedVipAdId = null;
let selectedVipPackageId = siteMeta.vipPackages[0]?.id || "pkg_1";
let currentAdImageData = "";

// ========== DOM ELEMENTLƏRİ ==========
const $ = (id) => document.getElementById(id);

const toastNotification = $("toastNotification");

const authModalOverlay = $("authModalOverlay");
const tabLoginBtn = $("tabLoginBtn");
const tabRegisterBtn = $("tabRegisterBtn");
const loginForm = $("loginForm");
const registerForm = $("registerForm");
const authMessage = $("authMessage");
const guestBrowseBtn = $("guestBrowseBtn");

const savedAccountsBox = $("savedAccountsBox");
const savedAccountsList = $("savedAccountsList");

const loginUsernameInput = $("loginUsername");
const loginPasswordInput = $("loginPassword");
const rememberMeCheck = $("rememberMeCheck");
const loginSubmitBtn = $("loginSubmitBtn");

const regUsernameInput = $("regUsername");
const regPasswordInput = $("regPassword");
const regRememberCheck = $("regRememberCheck");

const guestHeaderControls = $("guestHeaderControls");
const loggedUserControls = $("loggedUserControls");
const activeUsernameDisplay = $("activeUsernameDisplay");
const headerLoginBtn = $("headerLoginBtn");
const headerRegisterBtn = $("headerRegisterBtn");
const logoutBtn = $("logoutBtn");

const openAdminPanelBtn = $("openAdminPanelBtn");
const closeAdminPanelBtn = $("closeAdminPanelBtn");
const adminDashboardSection = $("adminDashboardSection");
const statTotalUsers = $("statTotalUsers");
const statRememberedCount = $("statRememberedCount");
const statLockStatus = $("statLockStatus");
const adminUsersList = $("adminUsersList");
const changeAdminPassForm = $("changeAdminPassForm");
const newAdminPasswordInput = $("newAdminPasswordInput");
const adminActionFeedback = $("adminActionFeedback");
const adminUnlockBtn = $("adminUnlockBtn");
const adminClearRememberedBtn = $("adminClearRememberedBtn");
const adminResetAllUsersBtn = $("adminResetAllUsersBtn");

const userRoleBadge = $("userRoleBadge");
const roleDescriptionText = $("roleDescriptionText");
const heroGreetingTitle = $("heroGreetingTitle");
const heroAddAdBtn = $("heroAddAdBtn");
const heroBrowseBtn = $("heroBrowseBtn");
const heroTotalAdsStat = $("heroTotalAdsStat");
const heroVipAdsStat = $("heroVipAdsStat");

const openSettingsBtn = $("openSettingsBtn");
const closeSettingsBtn = $("closeSettingsBtn");
const settingsDrawer = $("settingsDrawer");
const overlay = $("overlay");

const languageSelect = $("languageSelect");
const fontSelect = $("fontSelect");
const themeButtons = document.querySelectorAll(".theme-btn");
const sizeButtons = document.querySelectorAll(".size-btn");
const resetSettingsBtn = $("resetSettingsBtn");

// Elan və filtr elementləri
const liveViewerCount = $("liveViewerCount");
const openAddAdBtn = $("openAddAdBtn");
const quickCategoryChips = $("quickCategoryChips");
const adsSection = $("adsSection");
const searchInput = $("searchInput");
const categoryFilter = $("categoryFilter");
const cityFilter = $("cityFilter");
const minPriceInput = $("minPriceInput");
const maxPriceInput = $("maxPriceInput");
const sortSelect = $("sortSelect");
const onlyMyAdsCheck = $("onlyMyAdsCheck");
const onlyMyAdsWrapper = $("onlyMyAdsWrapper");
const clearFiltersBtn = $("clearFiltersBtn");
const adsGrid = $("adsGrid");
const adsCountBadge = $("adsCountBadge");
const emptyAdsState = $("emptyAdsState");

// Elan əlavə/redaktə modalı
const adModalOverlay = $("adModalOverlay");
const adModalTitle = $("adModalTitle");
const closeAdModalBtn = $("closeAdModalBtn");
const adForm = $("adForm");
const adIdInput = $("adIdInput");
const adTitleInput = $("adTitleInput");
const adCategoryInput = $("adCategoryInput");
const adPriceInput = $("adPriceInput");
const adCurrencyInput = $("adCurrencyInput");
const adCityInput = $("adCityInput");
const adPhoneInput = $("adPhoneInput");
const adDescInput = $("adDescInput");
const adImageFileInput = $("adImageFileInput");
const adImageUrlInput = $("adImageUrlInput");
const adImagePreview = $("adImagePreview");
const adImagePreviewBox = $("adImagePreviewBox");
const clearAdImageBtn = $("clearAdImageBtn");
const adFormMessage = $("adFormMessage");
const adSubmitBtn = $("adSubmitBtn");

// Detal modalı
const detailModalOverlay = $("detailModalOverlay");
const closeDetailModalBtn = $("closeDetailModalBtn");
const detailModalBody = $("detailModalBody");

// VIP modalı
const vipModalOverlay = $("vipModalOverlay");
const closeVipModalBtn = $("closeVipModalBtn");
const vipAdTitle = $("vipAdTitle");
const vipPackagesList = $("vipPackagesList");
const vipCardInfoDisplay = $("vipCardInfoDisplay");
const copyVipCardBtn = $("copyVipCardBtn");
const vipConfirmBtn = $("vipConfirmBtn");
const vipPaymentContent = $("vipPaymentContent");
const vipSuccessBox = $("vipSuccessBox");

// Admin panel əlavə elementləri (5 tab)
const adminTabButtons = document.querySelectorAll(".admin-tab-btn");
const adminTabPanels = document.querySelectorAll(".admin-tab-panel");
const adminPendingVipBadge = $("adminPendingVipBadge");
const adminAdsList = $("adminAdsList");
const adminVipRequestsList = $("adminVipRequestsList");
const vipCardInput = $("vipCardInput");
const waNotifyPhoneInput = $("waNotifyPhoneInput");
const waNotifyApiKeyInput = $("waNotifyApiKeyInput");
const adminViewerCountInput = $("adminViewerCountInput");
const adminNormalPercentInput = $("adminNormalPercentInput");
const adminVipPercentInput = $("adminVipPercentInput");
const adminViewerFluctuateCheck = $("adminViewerFluctuateCheck");
const saveSiteMetaBtn = $("saveSiteMetaBtn");

const bulkImportTextarea = $("bulkImportTextarea");
const bulkImportFileInput = $("bulkImportFileInput");
const bulkImportBtn = $("bulkImportBtn");
const exportJsonBtn = $("exportJsonBtn");
const exportCsvBtn = $("exportCsvBtn");

const adminLogsList = $("adminLogsList");
const clearLogsBtn = $("clearLogsBtn");

// ========== KÖMƏKÇİ FUNKSİYALAR ==========
function escapeHTML(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(message, type = "success") {
  if (!toastNotification) return;
  toastNotification.textContent = message;
  toastNotification.className = `toast ${type}`;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastNotification.classList.add("hidden");
  }, 3200);
}

function generateId(prefix = "ad") {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function formatDate(ts) {
  if (!ts) return "";
  try {
    return new Date(Number(ts)).toLocaleString("az-AZ", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return "";
  }
}

function timeAgo(ts) {
  if (!ts) return "";
  const diffSec = Math.max(0, Math.floor((Date.now() - Number(ts)) / 1000));
  if (diffSec < 60) return "İndicə";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins} dəq əvvəl`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} saat əvvəl`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Dünən";
  if (days < 7) return `${days} gün əvvəl`;
  return formatDate(ts).split(",")[0] || "";
}

function isAdVipActive(ad) {
  if (!ad || !ad.vip) return false;
  if (!ad.vipUntil) return true;
  return Number(ad.vipUntil) > Date.now();
}

function getDisplayedViews(ad) {
  const realClicks = Number(ad?.realClicks) || 0;
  const pct = isAdVipActive(ad)
    ? Number(siteMeta.vipPercent ?? 45)
    : Number(siteMeta.normalPercent ?? 15);
  const base = Math.round((currentLiveViewers * Math.max(0, pct)) / 100);
  return Math.max(1, base + realClicks);
}

function updateHeroStats() {
  const visibleAds = adsList.filter((a) => a.approved);
  const vipCount = visibleAds.filter((a) => isAdVipActive(a)).length;
  if (heroTotalAdsStat) heroTotalAdsStat.textContent = String(visibleAds.length);
  if (heroVipAdsStat) heroVipAdsStat.textContent = String(vipCount);
}

async function addAdminLog(message) {
  const entry = {
    id: Date.now(),
    message: String(message),
    created_at: Date.now()
  };
  adminLogs.unshift(entry);
  if (adminLogs.length > 200) adminLogs = adminLogs.slice(0, 200);
  localStorage.setItem(LOGS_KEY, JSON.stringify(adminLogs));

  if (supabaseClient) {
    try {
      await supabaseClient.from("admin_logs").insert({
        message: entry.message,
        created_at: entry.created_at
      });
    } catch (err) {
      console.warn("Log Supabase xətası:", err);
    }
  }
  renderAdminLogs();
}

// ========== SHA-256 ŞİFRƏLƏMƏ ==========
async function hashPassword(plainText) {
  const encoder = new TextEncoder();
  const data = encoder.encode(plainText + HASH_SALT);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function ensureAdminInitialized() {
  if (!adminConfig) {
    const defaultHash = await hashPassword(DEFAULT_ADMIN_PLAIN_PASS);
    adminConfig = {
      username: DEFAULT_ADMIN_USERNAME,
      passwordHash: defaultHash
    };
    localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify(adminConfig));
  }
}

function isCurrentUserAdmin() {
  return Boolean(activeUser && activeUser.role === "admin");
}

// ========== SUPABASE SİNXRONİZASİYASI ==========
function mapAdToRow(ad) {
  return {
    id: ad.id,
    title: ad.title,
    category: ad.category || "Digər",
    price: Number(ad.price) || 0,
    currency: ad.currency || "AZN",
    description: ad.description || "",
    phone: ad.phone || "",
    city: ad.city || "Bakı",
    image_url: ad.imageUrl || "",
    owner: ad.owner || "qonaq",
    approved: Boolean(ad.approved),
    vip: Boolean(ad.vip),
    vip_until: ad.vipUntil ? Number(ad.vipUntil) : null,
    vip_pending: Boolean(ad.vipPending),
    vip_pending_days: ad.vipPendingDays ? Number(ad.vipPendingDays) : null,
    vip_pending_price: ad.vipPendingPrice ? Number(ad.vipPendingPrice) : null,
    real_clicks: Number(ad.realClicks) || 0,
    is_demo: Boolean(ad.isDemo),
    created_at: Number(ad.createdAt) || Date.now()
  };
}

function mapRowToAd(row) {
  return {
    id: row.id,
    title: row.title || "",
    category: row.category || "Digər",
    price: Number(row.price) || 0,
    currency: row.currency || "AZN",
    description: row.description || "",
    phone: row.phone || "",
    city: row.city || "Bakı",
    imageUrl: row.image_url || "",
    owner: row.owner || "",
    approved: Boolean(row.approved),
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

async function upsertAdToSupabase(ad) {
  if (!supabaseClient) return;
  try {
    await supabaseClient.from("ads").upsert(mapAdToRow(ad), { onConflict: "id" });
  } catch (err) {
    console.warn("Elan Supabase-ə yazıla bilmədi:", err);
  }
}

async function deleteAdFromSupabase(adId) {
  if (!supabaseClient) return;
  try {
    await supabaseClient.from("ads").delete().eq("id", adId);
  } catch (err) {
    console.warn("Elan Supabase-dən silinə bilmədi:", err);
  }
}

async function upsertUserToSupabase(user) {
  if (!supabaseClient) return;
  try {
    await supabaseClient.from("site_users").upsert(
      {
        username: user.username,
        password_hash: user.passwordHash,
        role: user.role || "member",
        blocked: Boolean(user.blocked),
        created_at: Number(user.createdAt) || Date.now()
      },
      { onConflict: "username" }
    );
  } catch (err) {
    console.warn("İstifadəçi Supabase-ə yazıla bilmədi:", err);
  }
}

async function deleteUserFromSupabase(username) {
  if (!supabaseClient) return;
  try {
    await supabaseClient.from("site_users").delete().eq("username", username);
  } catch (err) {
    console.warn("İstifadəçi Supabase-dən silinə bilmədi:", err);
  }
}

async function saveSiteMetaToSupabase() {
  localStorage.setItem(META_KEY, JSON.stringify(siteMeta));
  if (!supabaseClient) return;
  try {
    await supabaseClient.from("site_meta").upsert(
      {
        id: "main",
        data: siteMeta
      },
      { onConflict: "id" }
    );
  } catch (err) {
    console.warn("Site meta Supabase-ə yazıla bilmədi:", err);
  }
}

async function syncFromSupabase() {
  if (!supabaseClient) return;
  try {
    const [adsRes, usersRes, metaRes, logsRes] = await Promise.all([
      supabaseClient.from("ads").select("*").order("created_at", { ascending: false }),
      supabaseClient.from("site_users").select("*").order("created_at", { ascending: false }),
      supabaseClient.from("site_meta").select("*").eq("id", "main").maybeSingle(),
      supabaseClient.from("admin_logs").select("*").order("created_at", { ascending: false }).limit(100)
    ]);

    if (adsRes && Array.isArray(adsRes.data)) {
      adsList = adsRes.data.map(mapRowToAd);
      localStorage.setItem(ADS_KEY, JSON.stringify(adsList));
    }

    if (usersRes && Array.isArray(usersRes.data)) {
      registeredUsers = usersRes.data
        .filter((u) => u.role !== "admin")
        .map((u) => ({
          username: u.username,
          passwordHash: u.password_hash,
          role: u.role || "member",
          blocked: Boolean(u.blocked),
          createdAt: Number(u.created_at) || Date.now()
        }));
      localStorage.setItem(USERS_KEY, JSON.stringify(registeredUsers));

      const remoteAdmin = usersRes.data.find(
        (u) => u.role === "admin" || u.username.toLowerCase() === DEFAULT_ADMIN_USERNAME
      );
      if (remoteAdmin) {
        adminConfig = {
          username: remoteAdmin.username,
          passwordHash: remoteAdmin.password_hash
        };
        localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify(adminConfig));
      }
    }

    if (metaRes && metaRes.data && metaRes.data.data) {
      siteMeta = { ...defaultSiteMeta, ...metaRes.data.data };
      if (!Array.isArray(siteMeta.vipPackages) || siteMeta.vipPackages.length === 0) {
        siteMeta.vipPackages = [...defaultSiteMeta.vipPackages];
      }
      currentLiveViewers = Number(siteMeta.viewerCount) || 300;
      localStorage.setItem(META_KEY, JSON.stringify(siteMeta));
    }

    if (logsRes && Array.isArray(logsRes.data)) {
      adminLogs = logsRes.data.map((l) => ({
        id: l.id,
        message: l.message,
        created_at: Number(l.created_at) || Date.now()
      }));
      localStorage.setItem(LOGS_KEY, JSON.stringify(adminLogs));
    }
  } catch (err) {
    console.warn("Supabase sinxronizasiya xətası:", err);
  }
}

// ========== PAROL GÖSTƏR / GİZLƏT ==========
document.querySelectorAll(".toggle-pass").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetInput = $(btn.dataset.target);
    if (!targetInput) return;
    targetInput.type = targetInput.type === "password" ? "text" : "password";
  });
});

// ========== AUTH MODAL ==========
function showAuthMessage(text, type = "error") {
  if (!authMessage) return;
  authMessage.textContent = text;
  authMessage.className = `auth-message ${type}`;
}

function clearAuthMessage() {
  if (!authMessage) return;
  authMessage.textContent = "";
  authMessage.className = "auth-message hidden";
}

function switchAuthTab(mode) {
  clearAuthMessage();
  if (mode === "login") {
    tabLoginBtn?.classList.add("active");
    tabRegisterBtn?.classList.remove("active");
    loginForm?.classList.remove("hidden");
    registerForm?.classList.add("hidden");
    renderRememberedAccounts();
  } else {
    tabRegisterBtn?.classList.add("active");
    tabLoginBtn?.classList.remove("active");
    registerForm?.classList.remove("hidden");
    loginForm?.classList.add("hidden");
  }
}

tabLoginBtn?.addEventListener("click", () => switchAuthTab("login"));
tabRegisterBtn?.addEventListener("click", () => switchAuthTab("register"));

function openAuthModal(mode = "login") {
  switchAuthTab(mode);
  authModalOverlay?.classList.add("active");
}

function closeAuthModal() {
  authModalOverlay?.classList.remove("active");
}

headerLoginBtn?.addEventListener("click", () => openAuthModal("login"));
headerRegisterBtn?.addEventListener("click", () => openAuthModal("register"));

// ========== MƏNİ XATIRLA SİYAHISI ==========
function saveToRemembered(username, passwordHash, role = "member") {
  const existsIndex = rememberedAccounts.findIndex(
    (acc) => acc.username.toLowerCase() === username.toLowerCase()
  );
  if (existsIndex !== -1) {
    rememberedAccounts.splice(existsIndex, 1);
  }
  rememberedAccounts.unshift({ username, passwordHash, role });
  localStorage.setItem(REMEMBERED_KEY, JSON.stringify(rememberedAccounts));
}

function renderRememberedAccounts() {
  if (!savedAccountsList || !savedAccountsBox) return;
  savedAccountsList.innerHTML = "";
  if (rememberedAccounts.length === 0) {
    savedAccountsBox.classList.add("hidden");
    return;
  }

  savedAccountsBox.classList.remove("hidden");
  rememberedAccounts.forEach((acc, index) => {
    const item = document.createElement("div");
    item.className = "saved-account-item";

    const fillBtn = document.createElement("button");
    fillBtn.type = "button";
    fillBtn.className = "saved-fill-btn";
    fillBtn.textContent = acc.role === "admin" ? `🛡️ ${acc.username} (Admin)` : `👤 ${acc.username}`;
    fillBtn.addEventListener("click", async () => {
      await ensureAdminInitialized();
      if (acc.role === "admin" && adminConfig && acc.passwordHash === adminConfig.passwordHash) {
        completeLogin(acc.username, "admin");
        return;
      }
      loginWithHash(acc.username, acc.passwordHash, false);
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "saved-remove-btn";
    removeBtn.textContent = "✕";
    removeBtn.title = "Yaddaşdan sil";
    removeBtn.addEventListener("click", () => {
      rememberedAccounts.splice(index, 1);
      localStorage.setItem(REMEMBERED_KEY, JSON.stringify(rememberedAccounts));
      renderRememberedAccounts();
    });

    item.appendChild(fillBtn);
    item.appendChild(removeBtn);
    savedAccountsList.appendChild(item);
  });
}

// ========== KİLİDLƏNMƏ SAYĞACI ==========
function startLockCountdown() {
  if (loginSubmitBtn) loginSubmitBtn.disabled = true;
  if (lockTimerInterval) clearInterval(lockTimerInterval);
  updateAdminPanelData();

  lockTimerInterval = setInterval(() => {
    const dict = translations[currentSettings.lang] || translations.az;
    const remainingSec = Math.ceil((lockUntilTimestamp - Date.now()) / 1000);
    if (remainingSec <= 0) {
      clearInterval(lockTimerInterval);
      if (loginSubmitBtn) loginSubmitBtn.disabled = false;
      failedAttempts = 0;
      clearAuthMessage();
      updateAdminPanelData();
    } else {
      showAuthMessage(`${dict.errLocked}${remainingSec}`, "error");
      updateAdminPanelData();
    }
  }, 500);
}

// ========== QEYDİYYAT MƏNTİQİ ==========
registerForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  await ensureAdminInitialized();
  const dict = translations[currentSettings.lang] || translations.az;

  const username = regUsernameInput?.value.trim() || "";
  const password = regPasswordInput?.value.trim() || "";

  if (!username || !password) {
    showAuthMessage(dict.errEmpty, "error");
    return;
  }

  if (username.length < 3 || password.length < 4) {
    showAuthMessage(dict.errShortFields, "error");
    return;
  }

  const isAdminName = adminConfig && username.toLowerCase() === adminConfig.username.toLowerCase();
  const usernameExists = registeredUsers.some(
    (u) => u.username.toLowerCase() === username.toLowerCase()
  );

  if (isAdminName || usernameExists) {
    showAuthMessage(dict.errUsernameTaken, "error");
    return;
  }

  const passwordHash = await hashPassword(password);
  const newUser = {
    username,
    passwordHash,
    role: "member",
    blocked: false,
    createdAt: Date.now()
  };
  registeredUsers.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(registeredUsers));
  await upsertUserToSupabase(newUser);
  await addAdminLog(`Yeni istifadəçi qeydiyyatdan keçdi: ${username}`);

  if (regRememberCheck?.checked) {
    saveToRemembered(username, passwordHash, "member");
  }

  if (regUsernameInput) regUsernameInput.value = "";
  if (regPasswordInput) regPasswordInput.value = "";
  completeLogin(username, "member");
  showToast(`🎉 Xoş gəlmisiniz, ${username}!`);
});

// ========== DAXİL OL MƏNTİQİ ==========
function completeLogin(username, role) {
  failedAttempts = 0;
  activeUser = { username, role };
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(activeUser));
  if (loginUsernameInput) loginUsernameInput.value = "";
  if (loginPasswordInput) loginPasswordInput.value = "";
  if (role === "admin") {
    adminDashboardSection?.classList.remove("hidden");
  } else {
    adminDashboardSection?.classList.add("hidden");
  }
  updateAuthUI();
  renderAds();
  closeAuthModal();
}

function loginWithHash(username, passwordHash, shouldRemember = false) {
  const dict = translations[currentSettings.lang] || translations.az;

  if (Date.now() < lockUntilTimestamp) {
    startLockCountdown();
    return;
  }

  if (
    adminConfig &&
    username.toLowerCase() === adminConfig.username.toLowerCase() &&
    passwordHash === adminConfig.passwordHash
  ) {
    if (shouldRemember) {
      saveToRemembered(adminConfig.username, passwordHash, "admin");
    }
    completeLogin(adminConfig.username, "admin");
    showToast(`🛡️ Admin kimi daxil oldunuz!`);
    return;
  }

  const foundUser = registeredUsers.find(
    (u) => u.username.toLowerCase() === username.toLowerCase() && u.passwordHash === passwordHash
  );

  if (!foundUser) {
    failedAttempts++;
    if (failedAttempts >= 5) {
      lockUntilTimestamp = Date.now() + 30000;
      startLockCountdown();
    } else {
      showAuthMessage(dict.errInvalidLogin, "error");
    }
    return;
  }

  if (foundUser.blocked) {
    showAuthMessage("Bu hesab admin tərəfindən bloklanıb.", "error");
    return;
  }

  if (shouldRemember) {
    saveToRemembered(foundUser.username, foundUser.passwordHash, "member");
  }
  completeLogin(foundUser.username, "member");
  showToast(`👋 Xoş gördük, ${foundUser.username}!`);
}

loginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  await ensureAdminInitialized();
  const dict = translations[currentSettings.lang] || translations.az;

  const username = loginUsernameInput?.value.trim() || "";
  const password = loginPasswordInput?.value.trim() || "";

  if (!username || !password) {
    showAuthMessage(dict.errEmpty, "error");
    return;
  }

  const passwordHash = await hashPassword(password);
  loginWithHash(username, passwordHash, Boolean(rememberMeCheck?.checked));
});

guestBrowseBtn?.addEventListener("click", () => {
  activeUser = null;
  localStorage.removeItem(CURRENT_USER_KEY);
  adminDashboardSection?.classList.add("hidden");
  updateAuthUI();
  renderAds();
  closeAuthModal();
});

logoutBtn?.addEventListener("click", () => {
  activeUser = null;
  localStorage.removeItem(CURRENT_USER_KEY);
  adminDashboardSection?.classList.add("hidden");
  if (onlyMyAdsCheck) onlyMyAdsCheck.checked = false;
  updateAuthUI();
  renderAds();
  openAuthModal("login");
});

// ========== ŞƏKİL SIXILMA (CANVAS) ==========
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

adImageFileInput?.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    currentAdImageData = await compressImageFile(file, 900, 0.76);
    if (adImageUrlInput) adImageUrlInput.value = "";
    if (adImagePreview) adImagePreview.src = currentAdImageData;
    adImagePreviewBox?.classList.remove("hidden");
  } catch {
    showAdFormMessage("Şəkil emal edilə bilmədi.", "error");
  }
});

adImageUrlInput?.addEventListener("input", () => {
  const url = adImageUrlInput.value.trim();
  if (url) {
    currentAdImageData = url;
    if (adImagePreview) adImagePreview.src = url;
    adImagePreviewBox?.classList.remove("hidden");
  } else if (!adImageFileInput?.files?.length) {
    currentAdImageData = "";
    adImagePreviewBox?.classList.add("hidden");
  }
});

clearAdImageBtn?.addEventListener("click", () => {
  currentAdImageData = "";
  if (adImageFileInput) adImageFileInput.value = "";
  if (adImageUrlInput) adImageUrlInput.value = "";
  if (adImagePreview) adImagePreview.src = "";
  adImagePreviewBox?.classList.add("hidden");
});

// ========== ELAN ƏLAVƏ ETMƏ / REDAKTƏ MODALI ==========
function showAdFormMessage(msg, type = "error") {
  if (!adFormMessage) return;
  adFormMessage.textContent = msg;
  adFormMessage.className = `auth-message ${type}`;
}

function clearAdFormMessage() {
  if (!adFormMessage) return;
  adFormMessage.textContent = "";
  adFormMessage.className = "auth-message hidden";
}

function openAddAdModal() {
  if (!activeUser || !activeUser.username) {
    openAuthModal("login");
    showAuthMessage("Elan yerləşdirmək üçün daxil olun və ya qeydiyyatdan keçin.", "error");
    return;
  }
  clearAdFormMessage();
  if (adModalTitle) adModalTitle.textContent = "➕ Yeni Elan Yerləşdir";
  if (adSubmitBtn) adSubmitBtn.textContent = "Elanı paylaş";
  if (adIdInput) adIdInput.value = "";
  adForm?.reset();
  currentAdImageData = "";
  adImagePreviewBox?.classList.add("hidden");
  adModalOverlay?.classList.add("active");
}

function openEditAdModal(adId) {
  const ad = adsList.find((item) => item.id === adId);
  if (!ad || !activeUser) return;

  // QƏTİ QAYDA: Admin başqasının elanını redaktə edə bilməz!
  if (ad.owner.toLowerCase() !== activeUser.username.toLowerCase()) {
    return;
  }

  clearAdFormMessage();
  if (adModalTitle) adModalTitle.textContent = "✏️ Elanı Redaktə Et";
  if (adSubmitBtn) adSubmitBtn.textContent = "Dəyişiklikləri yadda saxla";
  if (adIdInput) adIdInput.value = ad.id;
  if (adTitleInput) adTitleInput.value = ad.title;
  if (adCategoryInput) adCategoryInput.value = ad.category || "Digər";
  if (adPriceInput) adPriceInput.value = ad.price;
  if (adCurrencyInput) adCurrencyInput.value = ad.currency || "AZN";
  if (adCityInput) adCityInput.value = ad.city || "Bakı";
  if (adPhoneInput) adPhoneInput.value = ad.phone || "";
  if (adDescInput) adDescInput.value = ad.description || "";
  currentAdImageData = ad.imageUrl || "";

  if (currentAdImageData) {
    if (adImageUrlInput && !currentAdImageData.startsWith("data:")) {
      adImageUrlInput.value = currentAdImageData;
    } else if (adImageUrlInput) {
      adImageUrlInput.value = "";
    }
    if (adImagePreview) adImagePreview.src = currentAdImageData;
    adImagePreviewBox?.classList.remove("hidden");
  } else {
    if (adImageUrlInput) adImageUrlInput.value = "";
    adImagePreviewBox?.classList.add("hidden");
  }

  adModalOverlay?.classList.add("active");
}

function closeAdModal() {
  adModalOverlay?.classList.remove("active");
}

openAddAdBtn?.addEventListener("click", openAddAdModal);
heroAddAdBtn?.addEventListener("click", openAddAdModal);
heroBrowseBtn?.addEventListener("click", () => {
  adsSection?.scrollIntoView({ behavior: "smooth" });
});
closeAdModalBtn?.addEventListener("click", closeAdModal);

adForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!activeUser || !activeUser.username) {
    openAuthModal("login");
    return;
  }

  const editingId = adIdInput?.value.trim() || "";
  const title = adTitleInput?.value.trim() || "";
  const category = adCategoryInput?.value || "Digər";
  const price = Number(adPriceInput?.value || 0);
  const currency = adCurrencyInput?.value || "AZN";
  const city = adCityInput?.value.trim() || "Bakı";
  const phone = adPhoneInput?.value.trim() || "";
  const description = adDescInput?.value.trim() || "";
  const imageUrl = currentAdImageData || adImageUrlInput?.value.trim() || "";

  if (!title || !description || !phone) {
    showAdFormMessage("Başlıq, təsvir və əlaqə nömrəsi mütləqdir.", "error");
    return;
  }

  if (editingId) {
    const existing = adsList.find((item) => item.id === editingId);
    if (!existing || existing.owner.toLowerCase() !== activeUser.username.toLowerCase()) {
      showAdFormMessage("Yalnız öz elanınızı redaktə edə bilərsiniz.", "error");
      return;
    }
    existing.title = title;
    existing.category = category;
    existing.price = price;
    existing.currency = currency;
    existing.city = city;
    existing.phone = phone;
    existing.description = description;
    existing.imageUrl = imageUrl;

    localStorage.setItem(ADS_KEY, JSON.stringify(adsList));
    await upsertAdToSupabase(existing);
    await addAdminLog(`Elan redaktə edildi: "${title}" (${activeUser.username})`);
    showToast("✅ Elan yeniləndi!");
  } else {
    const newAd = {
      id: generateId("ad"),
      title,
      category,
      price,
      currency,
      city,
      phone,
      description,
      imageUrl,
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
    adsList.unshift(newAd);
    localStorage.setItem(ADS_KEY, JSON.stringify(adsList));
    await upsertAdToSupabase(newAd);
    await addAdminLog(`Yeni elan əlavə edildi: "${title}" (${activeUser.username})`);
    showToast("🎉 Elanınız uğurla paylaşıldı!");
  }

  closeAdModal();
  renderAds();
  updateAdminPanelData();
});

// ========== ELAN SİYAHISI VƏ FİLTRLƏR ==========
function syncCategoryChips(val) {
  if (!quickCategoryChips) return;
  quickCategoryChips.querySelectorAll(".cat-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.cat === val);
  });
}

quickCategoryChips?.addEventListener("click", (e) => {
  const chip = e.target.closest(".cat-chip");
  if (!chip) return;
  const cat = chip.dataset.cat || "all";
  if (categoryFilter) categoryFilter.value = cat;
  syncCategoryChips(cat);
  renderAds();
});

categoryFilter?.addEventListener("change", () => {
  syncCategoryChips(categoryFilter.value);
});

function populateCityFilter() {
  if (!cityFilter) return;
  const currentVal = cityFilter.value;
  const cities = Array.from(
    new Set(adsList.map((a) => (a.city || "").trim()).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b, "az"));

  cityFilter.innerHTML = `<option value="all">Bütün şəhərlər</option>`;
  cities.forEach((city) => {
    const opt = document.createElement("option");
    opt.value = city;
    opt.textContent = city;
    cityFilter.appendChild(opt);
  });
  if (cities.includes(currentVal)) {
    cityFilter.value = currentVal;
  }
}

function getFilteredAds() {
  const q = (searchInput?.value || "").trim().toLowerCase();
  const cat = categoryFilter?.value || "all";
  const city = cityFilter?.value || "all";
  const minPrice = minPriceInput?.value !== "" ? Number(minPriceInput?.value) : null;
  const maxPrice = maxPriceInput?.value !== "" ? Number(maxPriceInput?.value) : null;
  const sortMode = sortSelect?.value || "vip_newest";
  const onlyMine = Boolean(onlyMyAdsCheck?.checked && activeUser?.username);

  let filtered = adsList.filter((ad) => {
    const isOwner = activeUser && ad.owner.toLowerCase() === activeUser.username.toLowerCase();
    if (!ad.approved && !isCurrentUserAdmin() && !isOwner) return false;
    if (onlyMine && !isOwner) return false;
    if (cat !== "all" && ad.category !== cat) return false;
    if (city !== "all" && (ad.city || "") !== city) return false;
    if (minPrice !== null && Number(ad.price) < minPrice) return false;
    if (maxPrice !== null && Number(ad.price) > maxPrice) return false;
    if (q) {
      const hay = `${ad.title} ${ad.description} ${ad.category} ${ad.city} ${ad.owner}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  filtered.sort((a, b) => {
    const aVip = isAdVipActive(a) ? 1 : 0;
    const bVip = isAdVipActive(b) ? 1 : 0;

    if (sortMode === "price_asc") {
      return Number(a.price) - Number(b.price);
    }
    if (sortMode === "price_desc") {
      return Number(b.price) - Number(a.price);
    }
    if (sortMode === "newest") {
      return Number(b.createdAt) - Number(a.createdAt);
    }
    if (bVip !== aVip) return bVip - aVip;
    return Number(b.createdAt) - Number(a.createdAt);
  });

  return filtered;
}

function buildWhatsAppShareUrl(ad) {
  const adUrl = `${SITE_CANONICAL_URL}#elan=${encodeURIComponent(ad.id)}`;
  const text = `${ad.title} — ${ad.price} ${ad.currency}\n📍 ${ad.city}\n📞 ${ad.phone}\n${adUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

function buildSellerWhatsAppUrl(ad) {
  const digits = String(ad.phone || "").replace(/[^\d]/g, "");
  if (digits.length < 7) return "";
  const msg = encodeURIComponent(`Salam! "${ad.title}" elanı ilə maraqlanıram.`);
  return `https://wa.me/${digits}?text=${msg}`;
}

function renderAds() {
  populateCityFilter();
  updateHeroStats();
  if (!adsGrid) return;

  const filtered = getFilteredAds();
  if (adsCountBadge) adsCountBadge.textContent = `${filtered.length} elan`;

  adsGrid.innerHTML = "";
  if (filtered.length === 0) {
    emptyAdsState?.classList.remove("hidden");
    return;
  }
  emptyAdsState?.classList.add("hidden");

  filtered.forEach((ad) => {
    const vipActive = isAdVipActive(ad);
    const isOwner = Boolean(activeUser && ad.owner.toLowerCase() === activeUser.username.toLowerCase());
    const card = document.createElement("article");
    card.className = `ad-card${vipActive ? " vip-card" : ""}${!ad.approved ? " hidden-ad-card" : ""}`;

    const imgHtml = ad.imageUrl
      ? `<img src="${escapeHTML(ad.imageUrl)}" alt="${escapeHTML(ad.title)}" loading="lazy" />`
      : `<div class="ad-no-image">🖼️ Şəkil yoxdur</div>`;

    const badgeHtml = `
      <div class="ad-badges">
        ${vipActive ? `<span class="badge-vip">💎 VIP</span>` : ""}
        ${ad.vipPending && !vipActive ? `<span class="badge-pending">⏳ VIP gözləyir</span>` : ""}
        ${!ad.approved ? `<span class="badge-hidden">🙈 Gizli</span>` : ""}
      </div>
    `;

    card.innerHTML = `
      <div class="ad-image-wrap">
        ${imgHtml}
        ${badgeHtml}
      </div>
      <div class="ad-body">
        <div class="ad-price-row">
          <div class="ad-price">${escapeHTML(ad.price)} ${escapeHTML(ad.currency || "AZN")}</div>
          <span class="ad-time">${escapeHTML(timeAgo(ad.createdAt))}</span>
        </div>
        <h3 class="ad-title">${escapeHTML(ad.title)}</h3>
        <div class="ad-meta">
          <span>📍 ${escapeHTML(ad.city || "Bakı")}</span>
          <span>📂 ${escapeHTML(ad.category || "Digər")}</span>
          <span>👁️ ${getDisplayedViews(ad)}</span>
        </div>
        <div class="ad-card-actions">
          <button type="button" class="ad-btn primary view-detail-btn">Ətraflı bax</button>
          <a href="${buildWhatsAppShareUrl(ad)}" target="_blank" rel="noopener noreferrer" class="ad-btn whatsapp-btn" title="WhatsApp-da paylaş">💬 Paylaş</a>
          ${isOwner ? `<button type="button" class="ad-btn vip-trigger-btn">💎 VIP et</button>` : ""}
          ${isOwner ? `<button type="button" class="ad-btn edit-ad-btn" title="Redaktə et">✏️</button>` : ""}
        </div>
      </div>
    `;

    card.querySelector(".ad-image-wrap")?.addEventListener("click", () => openAdDetail(ad.id));
    card.querySelector(".ad-title")?.addEventListener("click", () => openAdDetail(ad.id));
    card.querySelector(".view-detail-btn")?.addEventListener("click", () => openAdDetail(ad.id));
    card.querySelector(".vip-trigger-btn")?.addEventListener("click", () => openVipModal(ad.id));
    card.querySelector(".edit-ad-btn")?.addEventListener("click", () => openEditAdModal(ad.id));

    adsGrid.appendChild(card);
  });
}

[searchInput, categoryFilter, cityFilter, minPriceInput, maxPriceInput, sortSelect, onlyMyAdsCheck].forEach(
  (el) => {
    el?.addEventListener("input", renderAds);
    el?.addEventListener("change", renderAds);
  }
);

clearFiltersBtn?.addEventListener("click", () => {
  if (searchInput) searchInput.value = "";
  if (categoryFilter) categoryFilter.value = "all";
  if (cityFilter) cityFilter.value = "all";
  if (minPriceInput) minPriceInput.value = "";
  if (maxPriceInput) maxPriceInput.value = "";
  if (sortSelect) sortSelect.value = "vip_newest";
  if (onlyMyAdsCheck) onlyMyAdsCheck.checked = false;
  syncCategoryChips("all");
  renderAds();
});

// ========== ELAN DETAL MODALI VƏ DEEP-LINKING (#elan=ID) ==========
function updatePageSeoForAd(ad) {
  if (!ad) {
    document.title = "Reklam & Elan Platforması | Reklam Saytı";
    return;
  }
  document.title = `${ad.title} — ${ad.price} ${ad.currency} | Reklam & Elan Platforması`;
}

async function openAdDetail(adId, updateHash = true) {
  const ad = adsList.find((item) => item.id === adId);
  if (!ad || !detailModalOverlay || !detailModalBody) return;

  ad.realClicks = (Number(ad.realClicks) || 0) + 1;
  localStorage.setItem(ADS_KEY, JSON.stringify(adsList));
  upsertAdToSupabase(ad);

  if (updateHash) {
    history.replaceState(null, "", `#elan=${encodeURIComponent(ad.id)}`);
  }
  updatePageSeoForAd(ad);

  const vipActive = isAdVipActive(ad);
  const isOwner = Boolean(activeUser && ad.owner.toLowerCase() === activeUser.username.toLowerCase());
  const canDelete = isOwner || isCurrentUserAdmin();
  const sellerWaUrl = buildSellerWhatsAppUrl(ad);

  detailModalBody.innerHTML = `
    <div class="detail-image-box">
      ${
        ad.imageUrl
          ? `<img src="${escapeHTML(ad.imageUrl)}" alt="${escapeHTML(ad.title)}" />`
          : `<div class="ad-no-image">🖼️ Şəkil yoxdur</div>`
      }
    </div>
    <div class="detail-info">
      <div class="detail-badges">
        ${vipActive ? `<span class="badge-vip">💎 VIP Elan</span>` : ""}
        <span class="tag">${escapeHTML(ad.category || "Digər")}</span>
        <span class="tag">📍 ${escapeHTML(ad.city || "Bakı")}</span>
        <span class="tag">👁️ ${getDisplayedViews(ad)} baxış</span>
      </div>
      <h2>${escapeHTML(ad.title)}</h2>
      <div class="detail-price">${escapeHTML(ad.price)} ${escapeHTML(ad.currency || "AZN")}</div>
      <p class="detail-desc">${escapeHTML(ad.description)}</p>
      <div class="detail-meta-box">
        <div><strong>👤 Elan sahibi:</strong> ${escapeHTML(ad.owner)}</div>
        <div><strong>📞 Əlaqə:</strong> <a href="tel:${escapeHTML(ad.phone)}">${escapeHTML(ad.phone)}</a></div>
        <div><strong>🕒 Tarix:</strong> ${escapeHTML(formatDate(ad.createdAt))}</div>
      </div>
      <div class="detail-actions">
        <a href="tel:${escapeHTML(ad.phone)}" class="ad-btn primary">📞 Zəng et</a>
        ${sellerWaUrl ? `<a href="${sellerWaUrl}" target="_blank" rel="noopener noreferrer" class="ad-btn whatsapp-btn">💬 Satıcıya yaz</a>` : ""}
        <a href="${buildWhatsAppShareUrl(ad)}" target="_blank" rel="noopener noreferrer" class="ad-btn whatsapp-btn">🔗 Paylaş</a>
        ${isOwner ? `<button type="button" id="detailVipBtn" class="ad-btn vip-trigger-btn">💎 VIP et</button>` : ""}
        ${isOwner ? `<button type="button" id="detailEditBtn" class="ad-btn">✏️ Redaktə et</button>` : ""}
        ${canDelete ? `<button type="button" id="detailDeleteBtn" class="ad-btn danger">🗑️ Sil</button>` : ""}
      </div>
    </div>
  `;

  $("detailVipBtn")?.addEventListener("click", () => {
    closeDetailModal();
    openVipModal(ad.id);
  });

  $("detailEditBtn")?.addEventListener("click", () => {
    closeDetailModal();
    openEditAdModal(ad.id);
  });

  $("detailDeleteBtn")?.addEventListener("click", async () => {
    if (!confirm("Bu elanı silmək istədiyinizə əminsiniz?")) return;
    adsList = adsList.filter((item) => item.id !== ad.id);
    localStorage.setItem(ADS_KEY, JSON.stringify(adsList));
    await deleteAdFromSupabase(ad.id);
    await addAdminLog(`Elan silindi: "${ad.title}" (${activeUser?.username || "admin"})`);
    closeDetailModal();
    renderAds();
    updateAdminPanelData();
    showToast("🗑️ Elan silindi.");
  });

  detailModalOverlay.classList.add("active");
  renderAds();
}

function closeDetailModal() {
  detailModalOverlay?.classList.remove("active");
  if (window.location.hash.startsWith("#elan=")) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  updatePageSeoForAd(null);
}

closeDetailModalBtn?.addEventListener("click", closeDetailModal);

function checkHashForAd() {
  const hash = window.location.hash || "";
  if (hash.startsWith("#elan=")) {
    const id = decodeURIComponent(hash.slice(6));
    if (id) openAdDetail(id, false);
  }
}

window.addEventListener("hashchange", checkHashForAd);

// ========== VIP ÖDƏNİŞ MODALI (YOL 1 — KART) ==========
function renderVipPackages() {
  if (!vipPackagesList) return;
  vipPackagesList.innerHTML = "";
  const packages = siteMeta.vipPackages || defaultSiteMeta.vipPackages;

  if (!packages.some((p) => p.id === selectedVipPackageId)) {
    selectedVipPackageId = packages[0]?.id || "pkg_1";
  }

  packages.forEach((pkg) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `vip-pkg-btn${pkg.id === selectedVipPackageId ? " active" : ""}`;
    btn.innerHTML = `
      <strong>💎 ${pkg.days} gün VIP</strong>
      <span>${pkg.price} ${escapeHTML(pkg.currency || "AZN")}</span>
    `;
    btn.addEventListener("click", () => {
      selectedVipPackageId = pkg.id;
      renderVipPackages();
    });
    vipPackagesList.appendChild(btn);
  });
}

function openVipModal(adId) {
  const ad = adsList.find((item) => item.id === adId);
  if (!ad || !vipModalOverlay) return;
  selectedVipAdId = ad.id;

  if (vipAdTitle) vipAdTitle.textContent = ad.title;
  if (vipCardInfoDisplay) {
    vipCardInfoDisplay.textContent = siteMeta.vipCardInfo || defaultSiteMeta.vipCardInfo;
  }

  vipPaymentContent?.classList.remove("hidden");
  vipSuccessBox?.classList.add("hidden");
  renderVipPackages();
  vipModalOverlay.classList.add("active");
}

function closeVipModal() {
  vipModalOverlay?.classList.remove("active");
  selectedVipAdId = null;
}

closeVipModalBtn?.addEventListener("click", closeVipModal);

copyVipCardBtn?.addEventListener("click", async () => {
  const cardText = (siteMeta.vipCardInfo || defaultSiteMeta.vipCardInfo).trim();
  try {
    await navigator.clipboard.writeText(cardText);
    const oldText = copyVipCardBtn.textContent;
    copyVipCardBtn.textContent = "✅ Kopyalandı";
    showToast("💳 Kart nömrəsi kopyalandı!");
    setTimeout(() => {
      copyVipCardBtn.textContent = oldText;
    }, 2000);
  } catch {
    showToast(`Kart: ${cardText}`, "success");
  }
});

async function sendCallMeBotNotification(ad, pkg) {
  const phone = (siteMeta.waNotifyPhone || "").replace(/[^\d+]/g, "").trim();
  const apiKey = (siteMeta.waNotifyApiKey || "").trim();
  if (!phone || !apiKey) return;

  const text = encodeURIComponent(
    `🔔 Yeni VIP ödəniş sorğusu!\nElan: ${ad.title}\nSahib: ${ad.owner}\nPaket: ${pkg.days} gün (${pkg.price} ${pkg.currency || "AZN"})\nAdmin Paneldən təsdiqləyin.`
  );
  const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(phone)}&text=${text}&apikey=${encodeURIComponent(apiKey)}`;
  try {
    await fetch(url, { mode: "no-cors" });
  } catch (err) {
    console.warn("CallMeBot bildiriş xətası:", err);
  }
}

vipConfirmBtn?.addEventListener("click", async () => {
  if (!selectedVipAdId) return;
  const ad = adsList.find((item) => item.id === selectedVipAdId);
  if (!ad) return;

  const packages = siteMeta.vipPackages || defaultSiteMeta.vipPackages;
  const pkg = packages.find((p) => p.id === selectedVipPackageId) || packages[0];

  ad.vipPending = true;
  ad.vipPendingDays = Number(pkg.days);
  ad.vipPendingPrice = Number(pkg.price);

  localStorage.setItem(ADS_KEY, JSON.stringify(adsList));
  await upsertAdToSupabase(ad);
  await addAdminLog(
    `VIP ödəniş sorğusu: "${ad.title}" (${ad.owner}) — ${pkg.days} gün / ${pkg.price} ${pkg.currency || "AZN"}`
  );

  sendCallMeBotNotification(ad, pkg);

  vipPaymentContent?.classList.add("hidden");
  if (vipSuccessBox) {
    vipSuccessBox.textContent =
      "Ödəniş sorğunuz qəbul edildi! Elanınız yoxlanıldıqdan sonra qısa zaman ərzində 💎 VIP olacaq.";
    vipSuccessBox.classList.remove("hidden");
  }

  renderAds();
  updateAdminPanelData();
  showToast("💎 VIP sorğunuz göndərildi!");
});

// ========== MODAL BAĞLAMA (ARXA FON VƏ ESC) ==========
[
  [adModalOverlay, closeAdModal],
  [detailModalOverlay, closeDetailModal],
  [vipModalOverlay, closeVipModal]
].forEach(([overlayEl, closeFn]) => {
  overlayEl?.addEventListener("click", (e) => {
    if (e.target === overlayEl) closeFn();
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeAdModal();
    closeDetailModal();
    closeVipModal();
    closeDrawer();
  }
});

// ========== CANLI İZLƏYİCİ SAYĞACI ==========
function startLiveViewerCounter() {
  if (viewerTimerInterval) clearInterval(viewerTimerInterval);
  currentLiveViewers = Number(siteMeta.viewerCount) || 300;
  if (liveViewerCount) liveViewerCount.textContent = String(currentLiveViewers);

  viewerTimerInterval = setInterval(() => {
    const base = Number(siteMeta.viewerCount) || 300;
    if (siteMeta.viewerFluctuate) {
      const delta = Math.floor(Math.random() * 11) - 5;
      currentLiveViewers = Math.max(10, base + delta);
    } else {
      currentLiveViewers = base;
    }
    if (liveViewerCount) liveViewerCount.textContent = String(currentLiveViewers);
  }, 5000);
}

// ========== ADMİN PANELİ (5 TAB) ==========
function showAdminFeedback(msg) {
  if (!adminActionFeedback) return;
  adminActionFeedback.textContent = msg;
  adminActionFeedback.classList.remove("hidden");
  setTimeout(() => {
    adminActionFeedback.classList.add("hidden");
  }, 3500);
}

adminTabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetTab = btn.dataset.tab;
    adminTabButtons.forEach((b) => b.classList.toggle("active", b === btn));
    adminTabPanels.forEach((panel) => {
      panel.classList.toggle("hidden", panel.dataset.tabPanel !== targetTab);
    });
  });
});

function renderAdminLogs() {
  if (!adminLogsList) return;
  adminLogsList.innerHTML = "";
  if (adminLogs.length === 0) {
    adminLogsList.innerHTML = `<div class="admin-empty-text">Hələ sistem loqu yoxdur.</div>`;
    return;
  }
  adminLogs.slice(0, 80).forEach((log) => {
    const row = document.createElement("div");
    row.className = "admin-log-row";
    row.innerHTML = `<span>${escapeHTML(log.message)}</span><small>${escapeHTML(formatDate(log.created_at))}</small>`;
    adminLogsList.appendChild(row);
  });
}

function renderAdminAdsAndVip() {
  const pendingAds = adsList.filter((a) => a.vipPending);
  if (adminPendingVipBadge) {
    adminPendingVipBadge.textContent = String(pendingAds.length);
    adminPendingVipBadge.classList.toggle("hidden", pendingAds.length === 0);
  }

  if (adminVipRequestsList) {
    adminVipRequestsList.innerHTML = "";
    if (pendingAds.length === 0) {
      adminVipRequestsList.innerHTML = `<div class="admin-empty-text">Gözləyən VIP ödəniş sorğusu yoxdur.</div>`;
    } else {
      pendingAds.forEach((ad) => {
        const row = document.createElement("div");
        row.className = "admin-user-row";
        const days = ad.vipPendingDays || 7;
        const price = ad.vipPendingPrice || 6;

        row.innerHTML = `
          <div>
            <strong>💎 ${escapeHTML(ad.title)}</strong>
            <div class="admin-subtext">Sahib: ${escapeHTML(ad.owner)} • ${days} gün (${price} AZN)</div>
          </div>
          <div class="admin-row-btns">
            <button type="button" class="admin-action-btn primary approve-vip-btn">✅ Təsdiqlə</button>
            <button type="button" class="admin-delete-user-btn reject-vip-btn">✕ Rədd et</button>
          </div>
        `;

        row.querySelector(".approve-vip-btn")?.addEventListener("click", async () => {
          ad.vip = true;
          ad.vipUntil = Date.now() + days * 24 * 60 * 60 * 1000;
          ad.vipPending = false;
          ad.vipPendingDays = null;
          ad.vipPendingPrice = null;
          localStorage.setItem(ADS_KEY, JSON.stringify(adsList));
          await upsertAdToSupabase(ad);
          await addAdminLog(`VIP sorğusu təsdiqləndi: "${ad.title}" (${days} gün)`);
          showAdminFeedback(`"${ad.title}" elanı ${days} günlük VIP edildi.`);
          renderAds();
          updateAdminPanelData();
        });

        row.querySelector(".reject-vip-btn")?.addEventListener("click", async () => {
          ad.vipPending = false;
          ad.vipPendingDays = null;
          ad.vipPendingPrice = null;
          localStorage.setItem(ADS_KEY, JSON.stringify(adsList));
          await upsertAdToSupabase(ad);
          await addAdminLog(`VIP sorğusu rədd edildi: "${ad.title}"`);
          showAdminFeedback(`"${ad.title}" üçün VIP sorğusu rədd edildi.`);
          renderAds();
          updateAdminPanelData();
        });

        adminVipRequestsList.appendChild(row);
      });
    }
  }

  if (adminAdsList) {
    adminAdsList.innerHTML = "";
    if (adsList.length === 0) {
      adminAdsList.innerHTML = `<div class="admin-empty-text">Hələ elan yoxdur.</div>`;
      return;
    }

    adsList.forEach((ad) => {
      const vipActive = isAdVipActive(ad);
      const row = document.createElement("div");
      row.className = "admin-user-row";

      // QƏTİ QAYDA: Admin başqasının elanını redaktə edə bilməz (burada redaktə düyməsi YOXDUR)
      row.innerHTML = `
        <div>
          <strong>${vipActive ? "💎 " : ""}${escapeHTML(ad.title)}</strong>
          <div class="admin-subtext">${escapeHTML(ad.owner)} • ${escapeHTML(ad.price)} ${escapeHTML(ad.currency || "AZN")} • ${ad.approved ? "Görünür" : "Gizlidir"}</div>
        </div>
        <div class="admin-row-btns">
          <button type="button" class="admin-action-btn view-ad-btn">👁️ Bax</button>
          <button type="button" class="admin-action-btn toggle-approve-btn">${ad.approved ? "🙈 Gizlət" : "✅ Təsdiqlə"}</button>
          <button type="button" class="admin-action-btn toggle-vip-btn">${vipActive ? "VIP ləğv et" : "💎 7 gün VIP"}</button>
          <button type="button" class="admin-delete-user-btn delete-ad-btn">Sil</button>
        </div>
      `;

      row.querySelector(".view-ad-btn")?.addEventListener("click", () => openAdDetail(ad.id));

      row.querySelector(".toggle-approve-btn")?.addEventListener("click", async () => {
        ad.approved = !ad.approved;
        localStorage.setItem(ADS_KEY, JSON.stringify(adsList));
        await upsertAdToSupabase(ad);
        await addAdminLog(`Elan statusu dəyişdi (${ad.approved ? "Təsdiq" : "Gizli"}): "${ad.title}"`);
        renderAds();
        updateAdminPanelData();
      });

      row.querySelector(".toggle-vip-btn")?.addEventListener("click", async () => {
        if (vipActive) {
          ad.vip = false;
          ad.vipUntil = null;
        } else {
          ad.vip = true;
          ad.vipUntil = Date.now() + 7 * 24 * 60 * 60 * 1000;
          ad.vipPending = false;
        }
        localStorage.setItem(ADS_KEY, JSON.stringify(adsList));
        await upsertAdToSupabase(ad);
        await addAdminLog(`Admin VIP dəyişikliyi: "${ad.title}" -> ${ad.vip ? "VIP" : "Normal"}`);
        renderAds();
        updateAdminPanelData();
      });

      row.querySelector(".delete-ad-btn")?.addEventListener("click", async () => {
        if (!confirm(`"${ad.title}" elanını silmək istəyirsiniz?`)) return;
        adsList = adsList.filter((item) => item.id !== ad.id);
        localStorage.setItem(ADS_KEY, JSON.stringify(adsList));
        await deleteAdFromSupabase(ad.id);
        await addAdminLog(`Admin elanı sildi: "${ad.title}"`);
        renderAds();
        updateAdminPanelData();
      });

      adminAdsList.appendChild(row);
    });
  }
}

function updateAdminPanelData() {
  if (!isCurrentUserAdmin()) {
    adminDashboardSection?.classList.add("hidden");
    return;
  }

  if (statTotalUsers) statTotalUsers.textContent = String(registeredUsers.length);
  if (statRememberedCount) statRememberedCount.textContent = String(rememberedAccounts.length);

  const remainingSec = Math.ceil((lockUntilTimestamp - Date.now()) / 1000);
  if (statLockStatus) {
    statLockStatus.textContent = remainingSec > 0 ? `${remainingSec} san kilidli` : "Aktiv deyil";
  }

  if (vipCardInput) vipCardInput.value = siteMeta.vipCardInfo || "";
  if (waNotifyPhoneInput) waNotifyPhoneInput.value = siteMeta.waNotifyPhone || "";
  if (waNotifyApiKeyInput) waNotifyApiKeyInput.value = siteMeta.waNotifyApiKey || "";
  if (adminViewerCountInput) adminViewerCountInput.value = String(siteMeta.viewerCount ?? 300);
  if (adminNormalPercentInput) adminNormalPercentInput.value = String(siteMeta.normalPercent ?? 15);
  if (adminVipPercentInput) adminVipPercentInput.value = String(siteMeta.vipPercent ?? 45);
  if (adminViewerFluctuateCheck) adminViewerFluctuateCheck.checked = Boolean(siteMeta.viewerFluctuate);

  if (adminUsersList) {
    adminUsersList.innerHTML = "";
    if (registeredUsers.length === 0) {
      const emptyEl = document.createElement("div");
      emptyEl.className = "admin-empty-text";
      emptyEl.textContent = "Hələ qeydiyyatdan keçmiş istifadəçi yoxdur.";
      adminUsersList.appendChild(emptyEl);
    } else {
      registeredUsers.forEach((user, idx) => {
        const row = document.createElement("div");
        row.className = "admin-user-row";

        const nameSpan = document.createElement("span");
        nameSpan.textContent = user.blocked ? `🚫 ${user.username} (Bloklu)` : `👤 ${user.username}`;

        const btns = document.createElement("div");
        btns.className = "admin-row-btns";

        const blockBtn = document.createElement("button");
        blockBtn.type = "button";
        blockBtn.className = "admin-action-btn";
        blockBtn.textContent = user.blocked ? "Bloku aç" : "Blokla";
        blockBtn.addEventListener("click", async () => {
          if (!isCurrentUserAdmin()) return;
          user.blocked = !user.blocked;
          localStorage.setItem(USERS_KEY, JSON.stringify(registeredUsers));
          await upsertUserToSupabase(user);
          await addAdminLog(`İstifadəçi ${user.blocked ? "bloklandı" : "blokdan çıxarıldı"}: ${user.username}`);
          updateAdminPanelData();
          showAdminFeedback(`"${user.username}" ${user.blocked ? "bloklandı" : "aktiv edildi"}.`);
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "admin-delete-user-btn";
        delBtn.textContent = "Sil";
        delBtn.addEventListener("click", async () => {
          if (!isCurrentUserAdmin()) return;
          registeredUsers.splice(idx, 1);
          localStorage.setItem(USERS_KEY, JSON.stringify(registeredUsers));
          await deleteUserFromSupabase(user.username);
          await addAdminLog(`İstifadəçi silindi: ${user.username}`);
          updateAdminPanelData();
          showAdminFeedback(`"${user.username}" hesabı silindi.`);
        });

        btns.appendChild(blockBtn);
        btns.appendChild(delBtn);
        row.appendChild(nameSpan);
        row.appendChild(btns);
        adminUsersList.appendChild(row);
      });
    }
  }

  renderAdminAdsAndVip();
  renderAdminLogs();
}

openAdminPanelBtn?.addEventListener("click", () => {
  if (!isCurrentUserAdmin()) return;
  adminDashboardSection?.classList.remove("hidden");
  updateAdminPanelData();
  adminDashboardSection?.scrollIntoView({ behavior: "smooth" });
});

closeAdminPanelBtn?.addEventListener("click", () => {
  adminDashboardSection?.classList.add("hidden");
});

saveSiteMetaBtn?.addEventListener("click", async () => {
  if (!isCurrentUserAdmin()) return;
  siteMeta.vipCardInfo = (vipCardInput?.value || "").trim() || defaultSiteMeta.vipCardInfo;
  siteMeta.waNotifyPhone = (waNotifyPhoneInput?.value || "").trim();
  siteMeta.waNotifyApiKey = (waNotifyApiKeyInput?.value || "").trim();
  siteMeta.viewerCount = Math.max(10, Number(adminViewerCountInput?.value || 300));
  siteMeta.normalPercent = Math.max(1, Math.min(100, Number(adminNormalPercentInput?.value || 15)));
  siteMeta.vipPercent = Math.max(1, Math.min(100, Number(adminVipPercentInput?.value || 45)));
  siteMeta.viewerFluctuate = Boolean(adminViewerFluctuateCheck?.checked);

  await saveSiteMetaToSupabase();
  await addAdminLog("Admin kart, CallMeBot və izləyici parametrlərini yenilədi.");
  startLiveViewerCounter();
  renderAds();
  showAdminFeedback("VIP kart, WhatsApp bildiriş və izləyici parametrləri yadda saxlanıldı!");
});

changeAdminPassForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!isCurrentUserAdmin()) return;
  await ensureAdminInitialized();

  const newPass = newAdminPasswordInput?.value.trim() || "";
  if (newPass.length < 6) return;

  const newHash = await hashPassword(newPass);
  adminConfig.passwordHash = newHash;
  localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify(adminConfig));
  await upsertUserToSupabase({
    username: adminConfig.username,
    passwordHash: newHash,
    role: "admin",
    blocked: false,
    createdAt: Date.now()
  });

  rememberedAccounts = rememberedAccounts.map((acc) =>
    acc.role === "admin" ? { ...acc, passwordHash: newHash } : acc
  );
  localStorage.setItem(REMEMBERED_KEY, JSON.stringify(rememberedAccounts));

  if (newAdminPasswordInput) newAdminPasswordInput.value = "";
  await addAdminLog("Admin parolu yeniləndi.");
  showAdminFeedback("Admin parolu uğurla yeniləndi!");
});

adminUnlockBtn?.addEventListener("click", () => {
  if (!isCurrentUserAdmin()) return;
  failedAttempts = 0;
  lockUntilTimestamp = 0;
  if (lockTimerInterval) clearInterval(lockTimerInterval);
  if (loginSubmitBtn) loginSubmitBtn.disabled = false;
  updateAdminPanelData();
  showAdminFeedback("Giriş kilidi sıfırlandı.");
});

adminClearRememberedBtn?.addEventListener("click", () => {
  if (!isCurrentUserAdmin()) return;
  rememberedAccounts = [];
  localStorage.setItem(REMEMBERED_KEY, JSON.stringify(rememberedAccounts));
  updateAdminPanelData();
  showAdminFeedback("Bütün yadda saxlanılan girişlər təmizləndi.");
});

adminResetAllUsersBtn?.addEventListener("click", async () => {
  if (!isCurrentUserAdmin()) return;
  if (!confirm("Bütün adi istifadəçiləri silmək istədiyinizə əminsiniz?")) return;
  const oldUsers = [...registeredUsers];
  registeredUsers = [];
  localStorage.setItem(USERS_KEY, JSON.stringify(registeredUsers));
  for (const u of oldUsers) {
    await deleteUserFromSupabase(u.username);
  }
  await addAdminLog("İstifadəçi bazası sıfırlandı.");
  updateAdminPanelData();
  showAdminFeedback("İstifadəçi bazası sıfırlandı.");
});

clearLogsBtn?.addEventListener("click", () => {
  if (!isCurrentUserAdmin()) return;
  adminLogs = [];
  localStorage.setItem(LOGS_KEY, JSON.stringify(adminLogs));
  renderAdminLogs();
  showAdminFeedback("Yerli loqlar təmizləndi.");
});

// ========== TOPLU İMPORT / EKSPORT ==========
function parseCsvToAds(csvText) {
  const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
  const results = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(",").map((c) => c.trim());
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = cols[idx] || "";
    });
    if (!obj.title) continue;
    results.push({
      id: generateId("imp"),
      title: obj.title,
      category: obj.category || "Digər",
      price: Number(obj.price) || 0,
      currency: obj.currency || "AZN",
      city: obj.city || "Bakı",
      phone: obj.phone || "+994 50 000 00 00",
      description: obj.description || obj.title,
      imageUrl: obj.imageurl || obj.image_url || "",
      owner: activeUser?.username || DEFAULT_ADMIN_USERNAME,
      approved: true,
      vip: false,
      vipUntil: null,
      vipPending: false,
      realClicks: 0,
      isDemo: false,
      createdAt: Date.now()
    });
  }
  return results;
}

bulkImportFileInput?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    if (bulkImportTextarea) bulkImportTextarea.value = String(ev.target.result || "");
  };
  reader.readAsText(file);
});

bulkImportBtn?.addEventListener("click", async () => {
  if (!isCurrentUserAdmin()) return;
  const raw = (bulkImportTextarea?.value || "").trim();
  if (!raw) return;

  let imported = [];
  if (raw.startsWith("[") || raw.startsWith("{")) {
    try {
      const parsed = JSON.parse(raw);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      imported = arr
        .filter((item) => item && item.title)
        .map((item) => ({
          id: item.id || generateId("imp"),
          title: String(item.title),
          category: item.category || "Digər",
          price: Number(item.price) || 0,
          currency: item.currency || "AZN",
          city: item.city || "Bakı",
          phone: item.phone || "+994 50 000 00 00",
          description: item.description || item.title,
          imageUrl: item.imageUrl || item.image_url || "",
          owner: item.owner || activeUser?.username || DEFAULT_ADMIN_USERNAME,
          approved: item.approved !== false,
          vip: Boolean(item.vip),
          vipUntil: item.vipUntil || null,
          vipPending: false,
          realClicks: Number(item.realClicks) || 0,
          isDemo: Boolean(item.isDemo),
          createdAt: Number(item.createdAt) || Date.now()
        }));
    } catch {
      showAdminFeedback("JSON formatı yanlışdır.");
      return;
    }
  } else {
    imported = parseCsvToAds(raw);
  }

  if (imported.length === 0) {
    showAdminFeedback("İmport ediləcək uyğun elan tapılmadı.");
    return;
  }

  adsList = [...imported, ...adsList];
  localStorage.setItem(ADS_KEY, JSON.stringify(adsList));
  for (const ad of imported) {
    await upsertAdToSupabase(ad);
  }
  await addAdminLog(`${imported.length} elan toplu import edildi.`);
  if (bulkImportTextarea) bulkImportTextarea.value = "";
  renderAds();
  updateAdminPanelData();
  showAdminFeedback(`${imported.length} elan uğurla əlavə edildi!`);
});

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

exportJsonBtn?.addEventListener("click", () => {
  if (!isCurrentUserAdmin()) return;
  downloadFile("reklam-elanlar.json", JSON.stringify(adsList, null, 2), "application/json");
});

exportCsvBtn?.addEventListener("click", () => {
  if (!isCurrentUserAdmin()) return;
  const header = "id,title,category,price,currency,city,phone,owner,approved,vip";
  const rows = adsList.map((a) =>
    [a.id, a.title, a.category, a.price, a.currency, a.city, a.phone, a.owner, a.approved, a.vip]
      .map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`)
      .join(",")
  );
  downloadFile("reklam-elanlar.csv", [header, ...rows].join("\n"), "text/csv;charset=utf-8;");
});

// ========== EKRANI İSTİFADƏÇİ REJİMİNƏ GÖRƏ YENİLƏ ==========
function updateAuthUI() {
  const dict = translations[currentSettings.lang] || translations.az;

  if (activeUser && activeUser.username) {
    guestHeaderControls?.classList.add("hidden");
    loggedUserControls?.classList.remove("hidden");
    if (activeUsernameDisplay) activeUsernameDisplay.textContent = activeUser.username;
    onlyMyAdsWrapper?.classList.remove("hidden");

    if (isCurrentUserAdmin()) {
      openAdminPanelBtn?.classList.remove("hidden");
      if (userRoleBadge) {
        userRoleBadge.setAttribute("data-i18n", "adminModeBadge");
        userRoleBadge.textContent = `${dict.adminModeBadge} (${activeUser.username})`;
      }
      if (heroGreetingTitle) {
        heroGreetingTitle.textContent = `Xoş gəlmisiniz, ${activeUser.username}!`;
      }
      if (roleDescriptionText) {
        roleDescriptionText.setAttribute("data-i18n", "adminRoleDesc");
        roleDescriptionText.textContent = dict.adminRoleDesc;
      }
      updateAdminPanelData();
    } else {
      openAdminPanelBtn?.classList.add("hidden");
      adminDashboardSection?.classList.add("hidden");
      if (userRoleBadge) {
        userRoleBadge.setAttribute("data-i18n", "memberModeBadge");
        userRoleBadge.textContent = `${dict.memberModeBadge} (${activeUser.username})`;
      }
      if (heroGreetingTitle) {
        heroGreetingTitle.textContent = `Xoş gəlmisiniz, ${activeUser.username}!`;
      }
      if (roleDescriptionText) {
        roleDescriptionText.setAttribute("data-i18n", "memberRoleDesc");
        roleDescriptionText.textContent = dict.memberRoleDesc;
      }
    }
  } else {
    guestHeaderControls?.classList.remove("hidden");
    loggedUserControls?.classList.add("hidden");
    openAdminPanelBtn?.classList.add("hidden");
    adminDashboardSection?.classList.add("hidden");
    onlyMyAdsWrapper?.classList.add("hidden");

    if (userRoleBadge) {
      userRoleBadge.setAttribute("data-i18n", "guestModeBadge");
      userRoleBadge.textContent = dict.guestModeBadge;
    }
    if (heroGreetingTitle) {
      heroGreetingTitle.setAttribute("data-i18n", "welcomeTitle");
      heroGreetingTitle.textContent = dict.welcomeTitle;
    }
    if (roleDescriptionText) {
      roleDescriptionText.setAttribute("data-i18n", "guestRoleDesc");
      roleDescriptionText.textContent = dict.guestRoleDesc;
    }
  }
}

// ========== AYARLAR PANELİ ==========
function openDrawer() {
  settingsDrawer?.classList.add("open");
  overlay?.classList.add("active");
}

function closeDrawer() {
  settingsDrawer?.classList.remove("open");
  overlay?.classList.remove("active");
}

openSettingsBtn?.addEventListener("click", openDrawer);
closeSettingsBtn?.addEventListener("click", closeDrawer);
overlay?.addEventListener("click", closeDrawer);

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
  if (languageSelect) languageSelect.value = settings.lang;

  document.body.className = `${settings.theme} ${settings.font} ${settings.size}`;

  themeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.theme === settings.theme);
  });

  if (fontSelect) fontSelect.value = settings.font;

  sizeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.size === settings.size);
  });

  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  updateAuthUI();
}

languageSelect?.addEventListener("change", (e) => {
  currentSettings.lang = e.target.value;
  applySettings(currentSettings);
});

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentSettings.theme = btn.dataset.theme;
    applySettings(currentSettings);
  });
});

fontSelect?.addEventListener("change", (e) => {
  currentSettings.font = e.target.value;
  applySettings(currentSettings);
});

sizeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentSettings.size = btn.dataset.size;
    applySettings(currentSettings);
  });
});

resetSettingsBtn?.addEventListener("click", () => {
  currentSettings = { ...defaultSettings };
  applySettings(currentSettings);
});

// ========== İLKİN YÜKLƏMƏ (ANTİ-FLASH) ==========
(async function initApp() {
  await ensureAdminInitialized();
  applySettings(currentSettings);
  renderRememberedAccounts();

  if (activeUser && activeUser.username) {
    closeAuthModal();
  } else {
    openAuthModal("login");
  }

  startLiveViewerCounter();
  renderAds();

  await syncFromSupabase();

  // Bloklanmış istifadəçi yoxlanışı
  if (activeUser && activeUser.role !== "admin") {
    const matched = registeredUsers.find(
      (u) => u.username.toLowerCase() === activeUser.username.toLowerCase()
    );
    if (matched && matched.blocked) {
      activeUser = null;
      localStorage.removeItem(CURRENT_USER_KEY);
      updateAuthUI();
      openAuthModal("login");
      showAuthMessage("Bu hesab admin tərəfindən bloklanıb.", "error");
    }
  }

  startLiveViewerCounter();
  renderAds();
  updateAuthUI();
  checkHashForAd();
})();