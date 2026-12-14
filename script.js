// ========== SUPABASE KONFİQURASİYASI ==========
const SUPABASE_URL = "https://rgcfoxdzphivkoijvoqb.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_PlM2Qkoeld-s-CQcw2awEg_Gplmz7Gr";
const sb = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

// ========== 12 DİL ÜÇÜN TƏRCÜMƏ LÜĞƏTİ ==========
const translations = {
  az: {
    siteTitle: "Reklam & Elan Platforması",
    settingsBtn: "Ayarlar",
    loginBtn: "Daxil ol",
    registerBtn: "Qeydiyyatdan keç",
    logoutBtn: "Çıxış",
    viewersText: "izləyici",
    postAdBtn: "Elan yerləşdir",
    adsFeedTitle: "📢 Aktiv Elanlar və Reklamlar",
    tabAllAds: "Hamısı",
    tabVipAds: "⭐ VIP Elanlar",
    tabMyAds: "Mənim Elanlarım",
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
    adminRoleDesc: "Admin hesabınızla daxil olmusunuz. Yuxarıdakı «Admin Panel» düyməsi ilə elanları, istifadəçiləri və izləyici sayğacını idarə edə bilərsiniz.",
    errEmpty: "Zəhmət olmasa həm istifadəçi adını, həm də parolu daxil edin.",
    errUsernameTaken: "Bu istifadəçi adı artıq tutulub! Zəhmət olmasa başqa ad seçin.",
    errShortFields: "İstifadəçi adı ən azı 3, parol isə ən azı 4 simvol olmalıdır.",
    errInvalidLogin: "İstifadəçi adı və ya parol yanlışdır!",
    errBlocked: "Bu hesab admin tərəfindən bloklanıb!",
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
    viewersText: "izleyici",
    postAdBtn: "İlan Ver",
    adsFeedTitle: "📢 Aktif İlanlar ve Reklamlar",
    tabAllAds: "Tümü",
    tabVipAds: "⭐ VIP İlanlar",
    tabMyAds: "İlanlarım",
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
    adminRoleDesc: "Yönetici hesabıyla giriş yaptınız. Yukarıdaki «Admin Panel» butonu ile kullanıcıları ve ilanları yönetebilirsiniz.",
    errEmpty: "Lütfen hem kullanıcı adını hem de şifreyi girin.",
    errUsernameTaken: "Bu kullanıcı adı zaten alınmış! Lütfen başka bir ad seçin.",
    errShortFields: "Kullanıcı adı en az 3, şifre en az 4 karakter olmalıdır.",
    errInvalidLogin: "Kullanıcı adı veya şifre hatalı!",
    errBlocked: "Bu hesap yönetici tarafından engellendi!",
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
    viewersText: "viewers",
    postAdBtn: "Post Ad",
    adsFeedTitle: "📢 Active Ads & Listings",
    tabAllAds: "All",
    tabVipAds: "⭐ VIP Ads",
    tabMyAds: "My Ads",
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
    adminRoleDesc: "You are signed in as Administrator. Use the «Admin Panel» button above to manage ads and users.",
    errEmpty: "Please enter both username and password.",
    errUsernameTaken: "This username is already taken! Please choose a different username.",
    errShortFields: "Username must be at least 3 characters and password at least 4.",
    errInvalidLogin: "Invalid username or password!",
    errBlocked: "This account has been blocked by the administrator!",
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
    viewersText: "зрителей",
    postAdBtn: "Подать объявление",
    adsFeedTitle: "📢 Активные объявления",
    tabAllAds: "Все",
    tabVipAds: "⭐ VIP объявления",
    tabMyAds: "Мои объявления",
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
    errBlocked: "Этот аккаунт заблокирован администратором!",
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
    viewersText: "Zuschauer",
    postAdBtn: "Anzeige aufgeben",
    adsFeedTitle: "📢 Aktive Anzeigen",
    tabAllAds: "Alle",
    tabVipAds: "⭐ VIP-Anzeigen",
    tabMyAds: "Meine Anzeigen",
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
    errBlocked: "Dieses Konto wurde vom Administrator gesperrt!",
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
    viewersText: "visiteurs",
    postAdBtn: "Publier",
    adsFeedTitle: "📢 Annonces Actives",
    tabAllAds: "Toutes",
    tabVipAds: "⭐ VIP",
    tabMyAds: "Mes annonces",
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
    errBlocked: "Ce compte a été bloqué par l'administrateur !",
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
    viewersText: "espectadores",
    postAdBtn: "Publicar",
    adsFeedTitle: "📢 Anuncios Activos",
    tabAllAds: "Todos",
    tabVipAds: "⭐ VIP",
    tabMyAds: "Mis anuncios",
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
    errBlocked: "¡Esta cuenta ha sido bloqueada por el administrador!",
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
    viewersText: "spettatori",
    postAdBtn: "Pubblica",
    adsFeedTitle: "📢 Annunci Attivi",
    tabAllAds: "Tutti",
    tabVipAds: "⭐ VIP",
    tabMyAds: "I miei annunci",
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
    errBlocked: "Questo account è stato bloccato dall'amministratore!",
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
    viewersText: "مشاهد",
    postAdBtn: "نشر إعلان",
    adsFeedTitle: "📢 الإعلانات النشطة",
    tabAllAds: "الكل",
    tabVipAds: "⭐ إعلانات VIP",
    tabMyAds: "إعلاناتي",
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
    errBlocked: "تم حظر هذا الحساب من قبل المدير!",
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
    viewersText: "kuzatuvchi",
    postAdBtn: "E'lon berish",
    adsFeedTitle: "📢 Faol E'lonlar",
    tabAllAds: "Barchasi",
    tabVipAds: "⭐ VIP E'lonlar",
    tabMyAds: "Mening e'lonlarim",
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
    errBlocked: "Ushbu hisob admin tomonidan bloklangan!",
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
    viewersText: "көрермен",
    postAdBtn: "Хабарландыру беру",
    adsFeedTitle: "📢 Белсенді хабарландырулар",
    tabAllAds: "Барлығы",
    tabVipAds: "⭐ VIP",
    tabMyAds: "Менің хабарландыруларым",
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
    errBlocked: "Бұл аккаунт әкімші тарапынан бұғатталған!",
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
    viewersText: "მნახველი",
    postAdBtn: "განცხადების დამატება",
    adsFeedTitle: "📢 აქტიური განცხადებები",
    tabAllAds: "ყველა",
    tabVipAds: "⭐ VIP",
    tabMyAds: "ჩემი განცხადებები",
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
    errBlocked: "ეს ანგარიში დაბლოკილია ადმინისტრატორის მიერ!",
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

// ========== LOKAL YADDAŞ AÇARLARI (Cihaz sessiyası və görünüş üçün) ==========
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

const defaultDemoAds = [
  {
    id: "demo_ad_1",
    title: "iPhone 15 Pro 256GB — İdeal Vəziyyət",
    category: "Elektronika",
    price: 1890,
    currency: "AZN",
    city: "Bakı",
    phone: "+994 50 123 45 67",
    description: "Telefon tam ideal vəziyyətdədir, qutusu və orijinal kabeli var. Heç bir cızığı yoxdur.",
    imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=75",
    owner: "demo_user",
    approved: true,
    vip: true,
    vipUntil: Date.now() + 7 * 86400000,
    vipPending: false,
    vipPendingDays: 0,
    vipPendingPrice: 0,
    realClicks: 14,
    isDemo: true,
    createdAt: Date.now() - 3600000 * 5
  },
  {
    id: "demo_ad_2",
    title: "Veb Saytların və SMM Xidmətlərinin Hazırlanması",
    category: "Xidmətlər",
    price: 250,
    currency: "AZN",
    city: "Bakı",
    phone: "+994 55 765 43 21",
    description: "Biznesiniz üçün müasir veb sayt, SEO optimizasiya və sosial media reklamlarının idarə olunması.",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=75",
    owner: "demo_user",
    approved: true,
    vip: false,
    vipUntil: 0,
    vipPending: false,
    vipPendingDays: 0,
    vipPendingPrice: 0,
    realClicks: 6,
    isDemo: true,
    createdAt: Date.now() - 3600000 * 12
  },
  {
    id: "demo_ad_3",
    title: "2 Otaqlı Təmirli Mənzil — Nərimanov m/s yaxını",
    category: "Daşınmaz əmlak",
    price: 145000,
    currency: "AZN",
    city: "Bakı",
    phone: "+994 70 333 22 11",
    description: "Metroya 5 dəqiqəlik məsafədə, tam təmirli, kupçalı və əşyalı mənzil satılır.",
    imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=75",
    owner: "demo_user",
    approved: true,
    vip: false,
    vipUntil: 0,
    vipPending: false,
    vipPendingDays: 0,
    vipPendingPrice: 0,
    realClicks: 9,
    isDemo: true,
    createdAt: Date.now() - 3600000 * 24
  }
];

// ========== VƏZİYYƏT DƏYİŞƏNLƏRİ ==========
let currentSettings = JSON.parse(localStorage.getItem(SETTINGS_KEY)) || { ...defaultSettings };
let registeredUsers = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
let rememberedAccounts = JSON.parse(localStorage.getItem(REMEMBERED_KEY)) || [];
let activeUser = JSON.parse(localStorage.getItem(CURRENT_USER_KEY)) || null;
let adminConfig = JSON.parse(localStorage.getItem(ADMIN_CONFIG_KEY)) || null;
let siteMeta = JSON.parse(localStorage.getItem(META_KEY)) || JSON.parse(JSON.stringify(defaultSiteMeta));
let adsList = JSON.parse(localStorage.getItem(ADS_KEY)) || [];
let adminLogs = JSON.parse(localStorage.getItem(LOGS_KEY)) || [];

let currentFeedTab = "all";
let currentCompressedImageData = "";
let currentVipTargetAdId = null;
let selectedVipPackageId = null;
let currentAdminVipDaysAdId = null;

let failedAttempts = 0;
let lockUntilTimestamp = 0;
let lockTimerInterval = null;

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
const liveViewerCountDisplay = document.getElementById("liveViewerCountDisplay");
const cloudSyncBadge = document.getElementById("cloudSyncBadge");

const userRoleBadge = document.getElementById("userRoleBadge");
const roleDescriptionText = document.getElementById("roleDescriptionText");

// Elanlar və Filtrlər
const openPostAdBtn = document.getElementById("openPostAdBtn");
const feedTabAllBtn = document.getElementById("feedTabAllBtn");
const feedTabVipBtn = document.getElementById("feedTabVipBtn");
const feedTabMyBtn = document.getElementById("feedTabMyBtn");
const adSearchInput = document.getElementById("adSearchInput");
const adCategoryFilter = document.getElementById("adCategoryFilter");
const adCityFilter = document.getElementById("adCityFilter");
const adMinPriceInput = document.getElementById("adMinPriceInput");
const adMaxPriceInput = document.getElementById("adMaxPriceInput");
const adSortSelect = document.getElementById("adSortSelect");
const adsGrid = document.getElementById("adsGrid");

// Post/Edit Elan Modalı
const postAdModalOverlay = document.getElementById("postAdModalOverlay");
const postAdModalTitle = document.getElementById("postAdModalTitle");
const closePostAdModalBtn = document.getElementById("closePostAdModalBtn");
const postAdForm = document.getElementById("postAdForm");
const editAdIdInput = document.getElementById("editAdIdInput");
const adTitleInput = document.getElementById("adTitleInput");
const adCategoryInput = document.getElementById("adCategoryInput");
const adCityInput = document.getElementById("adCityInput");
const adPriceInput = document.getElementById("adPriceInput");
const adCurrencyInput = document.getElementById("adCurrencyInput");
const adPhoneInput = document.getElementById("adPhoneInput");
const adImageFileInput = document.getElementById("adImageFileInput");
const imageCompressStatus = document.getElementById("imageCompressStatus");
const adImageUrlInput = document.getElementById("adImageUrlInput");
const adDescriptionInput = document.getElementById("adDescriptionInput");
const postAdSubmitBtn = document.getElementById("postAdSubmitBtn");

// Elan Detal Modalı
const adDetailModalOverlay = document.getElementById("adDetailModalOverlay");
const detailModalTitle = document.getElementById("detailModalTitle");
const closeDetailModalBtn = document.getElementById("closeDetailModalBtn");
const adDetailBody = document.getElementById("adDetailBody");

// VIP Ödəniş Modalı
const vipModalOverlay = document.getElementById("vipModalOverlay");
const closeVipModalBtn = document.getElementById("closeVipModalBtn");
const vipTargetAdTitle = document.getElementById("vipTargetAdTitle");
const vipPackagesSelectGrid = document.getElementById("vipPackagesSelectGrid");
const vipDemoPayBtn = document.getElementById("vipDemoPayBtn");
const vipBankCardInfoText = document.getElementById("vipBankCardInfoText");
const vipTransferRequestBtn = document.getElementById("vipTransferRequestBtn");

// Admin Xüsusi VIP Gün Modalı
const adminVipDaysModalOverlay = document.getElementById("adminVipDaysModalOverlay");
const closeAdminVipDaysBtn = document.getElementById("closeAdminVipDaysBtn");
const adminVipDaysForm = document.getElementById("adminVipDaysForm");
const adminVipDaysAdTitle = document.getElementById("adminVipDaysAdTitle");
const adminVipDaysNumberInput = document.getElementById("adminVipDaysNumberInput");

// Admin Panel Elementləri
const openAdminPanelBtn = document.getElementById("openAdminPanelBtn");
const closeAdminPanelBtn = document.getElementById("closeAdminPanelBtn");
const adminDashboardSection = document.getElementById("adminDashboardSection");
const statTotalAds = document.getElementById("statTotalAds");
const statVipAds = document.getElementById("statVipAds");
const statTotalUsers = document.getElementById("statTotalUsers");
const statLockStatus = document.getElementById("statLockStatus");
const adminActionFeedback = document.getElementById("adminActionFeedback");
const adminAdsList = document.getElementById("adminAdsList");
const adminDeleteDemoAdsBtn = document.getElementById("adminDeleteDemoAdsBtn");
const adminDeleteAllAdsBtn = document.getElementById("adminDeleteAllAdsBtn");
const adminBulkImportInput = document.getElementById("adminBulkImportInput");
const adminBulkImportBtn = document.getElementById("adminBulkImportBtn");
const adminDownloadSampleCsvBtn = document.getElementById("adminDownloadSampleCsvBtn");
const adminExportJsonBtn = document.getElementById("adminExportJsonBtn");
const adminUsersList = document.getElementById("adminUsersList");
const adminResetAllUsersBtn = document.getElementById("adminResetAllUsersBtn");
const adminViewerSettingsForm = document.getElementById("adminViewerSettingsForm");
const adminViewerCountInput = document.getElementById("adminViewerCountInput");
const adminNormalPercentInput = document.getElementById("adminNormalPercentInput");
const adminVipPercentInput = document.getElementById("adminVipPercentInput");
const adminViewerFluctuateCheck = document.getElementById("adminViewerFluctuateCheck");
const adminVipCardForm = document.getElementById("adminVipCardForm");
const adminVipCardInfoInput = document.getElementById("adminVipCardInfoInput");
const adminVipPackageForm = document.getElementById("adminVipPackageForm");
const vipPkgDaysInput = document.getElementById("vipPkgDaysInput");
const vipPkgPriceInput = document.getElementById("vipPkgPriceInput");
const adminVipPackagesList = document.getElementById("adminVipPackagesList");
const changeAdminPassForm = document.getElementById("changeAdminPassForm");
const newAdminPasswordInput = document.getElementById("newAdminPasswordInput");
const adminUnlockBtn = document.getElementById("adminUnlockBtn");
const adminClearRememberedBtn = document.getElementById("adminClearRememberedBtn");
const adminLogsList = document.getElementById("adminLogsList");
const adminClearLogsBtn = document.getElementById("adminClearLogsBtn");

// Ayarlar Paneli Elementləri
const openSettingsBtn = document.getElementById("openSettingsBtn");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
const settingsDrawer = document.getElementById("settingsDrawer");
const overlay = document.getElementById("overlay");
const languageSelect = document.getElementById("languageSelect");
const fontSelect = document.getElementById("fontSelect");
const themeButtons = document.querySelectorAll(".theme-btn");
const sizeButtons = document.querySelectorAll(".size-btn");
const resetSettingsBtn = document.getElementById("resetSettingsBtn");

// SEO Elementləri
const metaDescription = document.getElementById("metaDescription");
const ogTitle = document.getElementById("ogTitle");
const ogDescription = document.getElementById("ogDescription");
const dynamicAdSchema = document.getElementById("dynamicAdSchema");

// ========== SUPABASE KÖMƏKÇİLƏRİ ==========
function setSyncStatus(text, isError = false) {
  if (!cloudSyncBadge) return;
  cloudSyncBadge.textContent = text;
  cloudSyncBadge.classList.toggle("error", isError);
}

function adToRow(ad) {
  return {
    id: ad.id,
    title: ad.title,
    category: ad.category || "Digər",
    price: Number(ad.price || 0),
    currency: ad.currency || "AZN",
    description: ad.description || "",
    phone: ad.phone || "",
    city: ad.city || "Bakı",
    image_url: ad.imageUrl || "",
    owner: ad.owner || "Qonaq",
    approved: Boolean(ad.approved),
    vip: Boolean(ad.vip),
    vip_until: Number(ad.vipUntil || 0),
    vip_pending: Boolean(ad.vipPending),
    vip_pending_days: Number(ad.vipPendingDays || 0),
    vip_pending_price: Number(ad.vipPendingPrice || 0),
    real_clicks: Number(ad.realClicks || 0),
    is_demo: Boolean(ad.isDemo),
    created_at: Number(ad.createdAt || Date.now())
  };
}

function rowToAd(row) {
  return {
    id: row.id,
    title: row.title,
    category: row.category || "Digər",
    price: Number(row.price || 0),
    currency: row.currency || "AZN",
    description: row.description || "",
    phone: row.phone || "",
    city: row.city || "Bakı",
    imageUrl: row.image_url || "",
    owner: row.owner || "Qonaq",
    approved: Boolean(row.approved),
    vip: Boolean(row.vip),
    vipUntil: Number(row.vip_until || 0),
    vipPending: Boolean(row.vip_pending),
    vipPendingDays: Number(row.vip_pending_days || 0),
    vipPendingPrice: Number(row.vip_pending_price || 0),
    realClicks: Number(row.real_clicks || 0),
    isDemo: Boolean(row.is_demo),
    createdAt: Number(row.created_at || Date.now())
  };
}

function saveLocalCache() {
  localStorage.setItem(ADS_KEY, JSON.stringify(adsList));
  localStorage.setItem(USERS_KEY, JSON.stringify(registeredUsers));
  localStorage.setItem(META_KEY, JSON.stringify(siteMeta));
  localStorage.setItem(LOGS_KEY, JSON.stringify(adminLogs));
}

async function dbUpsertAd(ad) {
  saveLocalCache();
  if (!sb) return;
  const { error } = await sb.from("ads").upsert(adToRow(ad), { onConflict: "id" });
  if (error) console.error("Supabase ad upsert error:", error);
}

async function dbDeleteAd(adId) {
  saveLocalCache();
  if (!sb) return;
  const { error } = await sb.from("ads").delete().eq("id", adId);
  if (error) console.error("Supabase ad delete error:", error);
}

async function dbSaveSiteMeta() {
  saveLocalCache();
  if (!sb) return;
  const { error } = await sb.from("site_meta").upsert({ id: "main", data: siteMeta }, { onConflict: "id" });
  if (error) console.error("Supabase meta error:", error);
}

async function dbUpsertUser(userObj) {
  saveLocalCache();
  if (!sb) return;
  const { error } = await sb.from("site_users").upsert({
    username: userObj.username,
    password_hash: userObj.passwordHash,
    role: userObj.role || "member",
    blocked: Boolean(userObj.blocked),
    created_at: Number(userObj.createdAt || Date.now())
  }, { onConflict: "username" });
  if (error) console.error("Supabase user upsert error:", error);
}

async function dbDeleteUser(username) {
  saveLocalCache();
  if (!sb) return;
  const { error } = await sb.from("site_users").delete().eq("username", username);
  if (error) console.error("Supabase user delete error:", error);
}

async function addLog(message) {
  const entry = { message, createdAt: Date.now() };
  adminLogs.unshift(entry);
  if (adminLogs.length > 100) adminLogs = adminLogs.slice(0, 100);
  saveLocalCache();
  if (sb) {
    await sb.from("admin_logs").insert({ message, created_at: entry.createdAt });
  }
  if (isCurrentUserAdmin()) updateAdminPanelData();
}

async function syncFromSupabase() {
  if (!sb) {
    setSyncStatus("⚠️ Lokal rejim (SDK yoxdur)", true);
    return;
  }
  try {
    setSyncStatus("☁️ Supabase: Yüklənir...");

    // 1. Site Meta
    const { data: metaRows, error: metaErr } = await sb.from("site_meta").select("*").eq("id", "main");
    if (metaErr) throw metaErr;
    if (metaRows && metaRows.length > 0 && metaRows[0].data) {
      siteMeta = { ...defaultSiteMeta, ...metaRows[0].data };
    } else {
      siteMeta = JSON.parse(JSON.stringify(defaultSiteMeta));
      await dbSaveSiteMeta();
    }

    // 2. İstifadəçilər və Admin
    const { data: userRows, error: userErr } = await sb.from("site_users").select("*");
    if (userErr) throw userErr;
    if (userRows) {
      const adminRow = userRows.find((u) => u.role === "admin");
      if (adminRow) {
        adminConfig = { username: adminRow.username, passwordHash: adminRow.password_hash };
        localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify(adminConfig));
      } else {
        await ensureAdminInitialized();
      }
      registeredUsers = userRows
        .filter((u) => u.role !== "admin")
        .map((u) => ({
          username: u.username,
          passwordHash: u.password_hash,
          blocked: Boolean(u.blocked),
          createdAt: Number(u.created_at || Date.now())
        }));
    }

    // 3. Elanlar
    const { data: adRows, error: adErr } = await sb
      .from("ads")
      .select("*")
      .order("created_at", { ascending: false });
    if (adErr) throw adErr;

    if (adRows && adRows.length > 0) {
      adsList = adRows.map(rowToAd);
    } else {
      adsList = JSON.parse(JSON.stringify(defaultDemoAds));
      await sb.from("ads").upsert(adsList.map(adToRow), { onConflict: "id" });
    }

    // 4. Loglar
    const { data: logRows, error: logErr } = await sb
      .from("admin_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(80);
    if (!logErr && logRows) {
      adminLogs = logRows.map((l) => ({ message: l.message, createdAt: Number(l.created_at) }));
    }

    saveLocalCache();
    setSyncStatus("☁️ Supabase: Canlı sinxronizasiya aktivdir");
  } catch (err) {
    console.error("Supabase sync error:", err);
    setSyncStatus("⚠️ Supabase xətası — lokal keş işləyir", true);
  }
}

// ========== SHA-256 ŞİFRƏLƏMƏ ==========
async function hashPassword(plainText) {
  const encoder = new TextEncoder();
  const data = encoder.encode(plainText + "_ReklamSaytiSalt2026");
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
    await dbUpsertUser({
      username: adminConfig.username,
      passwordHash: adminConfig.passwordHash,
      role: "admin",
      blocked: false,
      createdAt: Date.now()
    });
  }
}

function isCurrentUserAdmin() {
  return Boolean(activeUser && activeUser.role === "admin");
}

function isAdVipActive(ad) {
  return Boolean(ad.vip && Number(ad.vipUntil || 0) > Date.now());
}

function getAdViewCount(ad) {
  if (!ad.approved) return Number(ad.realClicks || 0);
  const viewers = Number(siteMeta.viewerCount || 300);
  const pct = isAdVipActive(ad) ? Number(siteMeta.vipPercent || 45) : Number(siteMeta.normalPercent || 15);
  let hash = 0;
  const s = String(ad.id || "");
  for (let i = 0; i < s.length; i++) {
    hash = (hash * 31 + s.charCodeAt(i)) % 100;
  }
  const jitter = (hash % 6) - 2; // -2 .. +3
  return Math.max(1, Math.round((viewers * pct) / 100) + jitter + Number(ad.realClicks || 0));
}

function buildWhatsAppShareUrl(ad) {
  const baseUrl = window.location.href.split("#")[0];
  const adLink = `${baseUrl}#elan=${encodeURIComponent(ad.id)}`;
  const msg = `📢 *${ad.title}*\n💰 Qiymət: ${ad.price} ${ad.currency}\n📍 Şəhər: ${ad.city}\n📞 Əlaqə: ${ad.phone}\n🔗 Ətraflı bax: ${adLink}`;
  return `https://wa.me/?text=${encodeURIComponent(msg)}`;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ========== DİNAMİK SEO VƏ JSON-LD ==========
function updateSeoForAd(ad) {
  if (!ad) return;
  document.title = `${ad.title} — ${ad.price} ${ad.currency} | Reklam Saytı`;
  const shortDesc = `${ad.title} (${ad.city}) - ${ad.price} ${ad.currency}. ${(ad.description || "").slice(0, 120)}`;
  if (metaDescription) metaDescription.setAttribute("content", shortDesc);
  if (ogTitle) ogTitle.setAttribute("content", `${ad.title} | ${ad.price} ${ad.currency}`);
  if (ogDescription) ogDescription.setAttribute("content", shortDesc);
  if (dynamicAdSchema) {
    dynamicAdSchema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      "name": ad.title,
      "description": ad.description,
      "category": ad.category,
      "offers": {
        "@type": "Offer",
        "price": ad.price,
        "priceCurrency": ad.currency || "AZN",
        "availability": "https://schema.org/InStock"
      }
    });
  }
}

function resetSeoMeta() {
  document.title = "Reklam & Elan Platforması | Reklam Saytı";
  if (metaDescription) {
    metaDescription.setAttribute("content", "Reklam, elan və xidmətlərin tanıtımı üçün çoxdilli, fərdiləşdirilə bilən veb platforma.");
  }
  if (ogTitle) ogTitle.setAttribute("content", "Reklam & Elan Platforması");
  if (ogDescription) {
    ogDescription.setAttribute("content", "12 dil, 8 fon mövzusu, 16 şrift və 3 yazı ölçüsü dəstəyi ilə reklam platforması.");
  }
  if (dynamicAdSchema) dynamicAdSchema.textContent = "{}";
}

// ========== CANLI İZLƏYİCİ SAYĞACI ==========
function updateViewerCounterUI() {
  const base = Number(siteMeta.viewerCount || 300);
  if (liveViewerCountDisplay) {
    liveViewerCountDisplay.textContent = String(base);
  }
}

setInterval(() => {
  if (!liveViewerCountDisplay) return;
  const base = Number(siteMeta.viewerCount || 300);
  if (siteMeta.viewerFluctuate) {
    const delta = Math.floor(Math.random() * 7) - 3; // -3 .. +3
    liveViewerCountDisplay.textContent = String(Math.max(1, base + delta));
  } else {
    liveViewerCountDisplay.textContent = String(base);
  }
}, 6000);

// ========== PAROL GÖSTƏR / GİZLƏT ==========
document.querySelectorAll(".toggle-pass").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetInput = document.getElementById(btn.dataset.target);
    targetInput.type = targetInput.type === "password" ? "text" : "password";
  });
});

// ========== AUTH MODAL ==========
function showAuthMessage(text, type = "error") {
  authMessage.textContent = text;
  authMessage.className = `auth-message ${type}`;
}

function clearAuthMessage() {
  authMessage.textContent = "";
  authMessage.className = "auth-message hidden";
}

function switchAuthTab(mode) {
  clearAuthMessage();
  if (mode === "login") {
    tabLoginBtn.classList.add("active");
    tabRegisterBtn.classList.remove("active");
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    renderRememberedAccounts();
  } else {
    tabRegisterBtn.classList.add("active");
    tabLoginBtn.classList.remove("active");
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
  }
}

tabLoginBtn.addEventListener("click", () => switchAuthTab("login"));
tabRegisterBtn.addEventListener("click", () => switchAuthTab("register"));

function openAuthModal(mode = "login") {
  switchAuthTab(mode);
  authModalOverlay.classList.add("active");
}

function closeAuthModal() {
  authModalOverlay.classList.remove("active");
}

headerLoginBtn.addEventListener("click", () => openAuthModal("login"));
headerRegisterBtn.addEventListener("click", () => openAuthModal("register"));

function saveToRemembered(username, passwordHash, role = "member") {
  const existsIndex = rememberedAccounts.findIndex(
    (acc) => acc.username.toLowerCase() === username.toLowerCase()
  );
  if (existsIndex !== -1) rememberedAccounts.splice(existsIndex, 1);
  rememberedAccounts.unshift({ username, passwordHash, role });
  localStorage.setItem(REMEMBERED_KEY, JSON.stringify(rememberedAccounts));
}

function renderRememberedAccounts() {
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

function startLockCountdown() {
  loginSubmitBtn.disabled = true;
  if (lockTimerInterval) clearInterval(lockTimerInterval);
  updateAdminPanelData();

  lockTimerInterval = setInterval(() => {
    const dict = translations[currentSettings.lang] || translations.az;
    const remainingSec = Math.ceil((lockUntilTimestamp - Date.now()) / 1000);
    if (remainingSec <= 0) {
      clearInterval(lockTimerInterval);
      loginSubmitBtn.disabled = false;
      failedAttempts = 0;
      clearAuthMessage();
      updateAdminPanelData();
    } else {
      showAuthMessage(`${dict.errLocked}${remainingSec}`, "error");
      updateAdminPanelData();
    }
  }, 500);
}

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  await ensureAdminInitialized();
  const dict = translations[currentSettings.lang] || translations.az;

  const username = regUsernameInput.value.trim();
  const password = regPasswordInput.value.trim();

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
  const newUser = { username, passwordHash, role: "member", blocked: false, createdAt: Date.now() };
  registeredUsers.push(newUser);
  await dbUpsertUser(newUser);
  await addLog(`Yeni istifadəçi qeydiyyatdan keçdi: ${username}`);

  if (regRememberCheck.checked) {
    saveToRemembered(username, passwordHash, "member");
  }

  regUsernameInput.value = "";
  regPasswordInput.value = "";
  completeLogin(username, "member");
});

function completeLogin(username, role) {
  failedAttempts = 0;
  activeUser = { username, role };
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(activeUser));
  loginUsernameInput.value = "";
  loginPasswordInput.value = "";
  if (role === "admin") {
    adminDashboardSection.classList.remove("hidden");
  } else {
    adminDashboardSection.classList.add("hidden");
  }
  updateAuthUI();
  renderAdsFeed();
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
    if (shouldRemember) saveToRemembered(adminConfig.username, passwordHash, "admin");
    completeLogin(adminConfig.username, "admin");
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
    showAuthMessage(dict.errBlocked || "Bu hesab bloklanıb!", "error");
    return;
  }

  if (shouldRemember) saveToRemembered(foundUser.username, foundUser.passwordHash, "member");
  completeLogin(foundUser.username, "member");
}

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  await ensureAdminInitialized();
  const dict = translations[currentSettings.lang] || translations.az;

  const username = loginUsernameInput.value.trim();
  const password = loginPasswordInput.value.trim();

  if (!username || !password) {
    showAuthMessage(dict.errEmpty, "error");
    return;
  }

  const passwordHash = await hashPassword(password);
  loginWithHash(username, passwordHash, rememberMeCheck.checked);
});

guestBrowseBtn.addEventListener("click", () => {
  activeUser = null;
  localStorage.removeItem(CURRENT_USER_KEY);
  adminDashboardSection.classList.add("hidden");
  updateAuthUI();
  renderAdsFeed();
  closeAuthModal();
});

logoutBtn.addEventListener("click", () => {
  activeUser = null;
  localStorage.removeItem(CURRENT_USER_KEY);
  adminDashboardSection.classList.add("hidden");
  if (currentFeedTab === "my") currentFeedTab = "all";
  updateAuthUI();
  renderAdsFeed();
  openAuthModal("login");
});

// ========== ŞƏKİL SIXILMA (CANVAS) ==========
adImageFileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) {
    currentCompressedImageData = "";
    imageCompressStatus.classList.add("hidden");
    return;
  }

  const originalKB = Math.round(file.size / 1024);
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const maxWidth = 900;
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

      let compressed = canvas.toDataURL("image/webp", 0.76);
      if (!compressed.startsWith("data:image/webp")) {
        compressed = canvas.toDataURL("image/jpeg", 0.76);
      }
      currentCompressedImageData = compressed;
      const newKB = Math.round((compressed.length * 3) / 4 / 1024);
      imageCompressStatus.textContent = `✅ Şəkil optimallaşdırıldı: ${originalKB} KB → ${newKB} KB`;
      imageCompressStatus.classList.remove("hidden");
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
});

// ========== ELAN YERLƏŞDİR / ÖZ ELANINI REDAKTƏ ET ==========
function openPostAdModal(adToEdit = null) {
  if (!activeUser) {
    openAuthModal("login");
    return;
  }
  currentCompressedImageData = "";
  imageCompressStatus.classList.add("hidden");
  adImageFileInput.value = "";

  if (adToEdit) {
    if (adToEdit.owner !== activeUser.username) return;
    postAdModalTitle.textContent = "✏️ Elanı Redaktə Et";
    editAdIdInput.value = adToEdit.id;
    adTitleInput.value = adToEdit.title;
    adCategoryInput.value = adToEdit.category;
    adCityInput.value = adToEdit.city;
    adPriceInput.value = adToEdit.price;
    adCurrencyInput.value = adToEdit.currency || "AZN";
    adPhoneInput.value = adToEdit.phone;
    adImageUrlInput.value = adToEdit.imageUrl && !adToEdit.imageUrl.startsWith("data:") ? adToEdit.imageUrl : "";
    currentCompressedImageData = adToEdit.imageUrl && adToEdit.imageUrl.startsWith("data:") ? adToEdit.imageUrl : "";
    adDescriptionInput.value = adToEdit.description;
    postAdSubmitBtn.textContent = "💾 Dəyişiklikləri Saxla";
  } else {
    postAdModalTitle.textContent = "➕ Yeni Elan Yerləşdir";
    editAdIdInput.value = "";
    postAdForm.reset();
    adCurrencyInput.value = "AZN";
    postAdSubmitBtn.textContent = "🚀 Elanı Göndər";
  }

  postAdModalOverlay.classList.add("active");
}

function closePostAdModal() {
  postAdModalOverlay.classList.remove("active");
}

openPostAdBtn.addEventListener("click", () => openPostAdModal(null));
closePostAdModalBtn.addEventListener("click", closePostAdModal);

postAdForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!activeUser) return;

  const editId = editAdIdInput.value.trim();
  const title = adTitleInput.value.trim();
  const category = adCategoryInput.value;
  const city = adCityInput.value.trim() || "Bakı";
  const price = parseFloat(adPriceInput.value || "0");
  const currency = adCurrencyInput.value || "AZN";
  const phone = adPhoneInput.value.trim();
  const description = adDescriptionInput.value.trim();
  const urlVal = adImageUrlInput.value.trim();
  const imageUrl =
    currentCompressedImageData ||
    urlVal ||
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=75";

  if (editId) {
    const existing = adsList.find((a) => a.id === editId);
    if (!existing || existing.owner !== activeUser.username) return;
    existing.title = title;
    existing.category = category;
    existing.city = city;
    existing.price = price;
    existing.currency = currency;
    existing.phone = phone;
    existing.description = description;
    existing.imageUrl = imageUrl;
    if (!isCurrentUserAdmin()) existing.approved = false;
    await dbUpsertAd(existing);
    await addLog(`Elan redaktə edildi: "${title}" (${activeUser.username})`);
  } else {
    const newAd = {
      id: "ad_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
      title,
      category,
      city,
      price,
      currency,
      phone,
      description,
      imageUrl,
      owner: activeUser.username,
      approved: isCurrentUserAdmin(),
      vip: false,
      vipUntil: 0,
      vipPending: false,
      vipPendingDays: 0,
      vipPendingPrice: 0,
      realClicks: 0,
      isDemo: false,
      createdAt: Date.now()
    };
    adsList.unshift(newAd);
    await dbUpsertAd(newAd);
    await addLog(`Yeni elan əlavə edildi: "${title}" (${activeUser.username})`);
  }

  closePostAdModal();
  renderAdsFeed();
  if (isCurrentUserAdmin()) updateAdminPanelData();
});

// ========== ELAN DETAL MODALI ==========
async function openAdDetailModal(adId) {
  const ad = adsList.find((a) => a.id === adId);
  if (!ad) return;

  ad.realClicks = Number(ad.realClicks || 0) + 1;
  await dbUpsertAd(ad);
  updateSeoForAd(ad);
  window.location.hash = `elan=${encodeURIComponent(ad.id)}`;

  const vipActive = isAdVipActive(ad);
  const views = getAdViewCount(ad);
  const isOwner = Boolean(activeUser && activeUser.username === ad.owner);
  const whatsappUrl = buildWhatsAppShareUrl(ad);

  detailModalTitle.textContent = ad.title;
  adDetailBody.innerHTML = `
    <img src="${escapeHtml(ad.imageUrl)}" alt="${escapeHtml(ad.title)}" class="detail-img" />
    <div class="detail-meta-grid">
      <div><strong>💰 Qiymət:</strong> ${escapeHtml(ad.price)} ${escapeHtml(ad.currency)}</div>
      <div><strong>📂 Kateqoriya:</strong> ${escapeHtml(ad.category)}</div>
      <div><strong>📍 Şəhər:</strong> ${escapeHtml(ad.city)}</div>
      <div><strong>👁️ Baxış sayı:</strong> ${views}</div>
      <div><strong>👤 Elan sahibi:</strong> ${escapeHtml(ad.owner)}</div>
      <div><strong>📞 Telefon:</strong> <a href="tel:${escapeHtml(ad.phone)}">${escapeHtml(ad.phone)}</a></div>
    </div>
    <p class="detail-desc">${escapeHtml(ad.description)}</p>
    <div class="detail-actions">
      <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="card-btn whatsapp-btn">
        💬 Bu elanı WhatsApp-da Paylaş
      </a>
      ${isOwner && !vipActive ? `<button type="button" id="detailVipBtn" class="card-btn vip-btn">⭐ Elanı VIP Et</button>` : ""}
      ${isOwner ? `<button type="button" id="detailEditBtn" class="card-btn">✏️ Redaktə et</button>` : ""}
    </div>
  `;

  const detailVipBtn = document.getElementById("detailVipBtn");
  if (detailVipBtn) {
    detailVipBtn.addEventListener("click", () => {
      closeAdDetailModal();
      openVipModal(ad.id);
    });
  }

  const detailEditBtn = document.getElementById("detailEditBtn");
  if (detailEditBtn) {
    detailEditBtn.addEventListener("click", () => {
      closeAdDetailModal();
      openPostAdModal(ad);
    });
  }

  adDetailModalOverlay.classList.add("active");
  renderAdsFeed();
}

function closeAdDetailModal() {
  adDetailModalOverlay.classList.remove("active");
  resetSeoMeta();
  if (window.location.hash.startsWith("#elan=")) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
}

closeDetailModalBtn.addEventListener("click", closeAdDetailModal);

// ========== İSTİFADƏÇİ VIP ÖDƏNİŞ MODALI ==========
function openVipModal(adId) {
  const ad = adsList.find((a) => a.id === adId);
  if (!ad || !activeUser || ad.owner !== activeUser.username) return;

  currentVipTargetAdId = adId;
  vipTargetAdTitle.textContent = `Seçilmiş elan: ${ad.title}`;
  vipBankCardInfoText.textContent = siteMeta.vipCardInfo || defaultSiteMeta.vipCardInfo;

  const pkgs = siteMeta.vipPackages && siteMeta.vipPackages.length > 0 ? siteMeta.vipPackages : defaultSiteMeta.vipPackages;
  selectedVipPackageId = pkgs[0].id;

  vipPackagesSelectGrid.innerHTML = "";
  pkgs.forEach((pkg) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `vip-pkg-btn ${pkg.id === selectedVipPackageId ? "active" : ""}`;
    btn.innerHTML = `<div>⭐ ${pkg.days} gün</div><div>${pkg.price} ${pkg.currency || "AZN"}</div>`;
    btn.addEventListener("click", () => {
      selectedVipPackageId = pkg.id;
      vipPackagesSelectGrid.querySelectorAll(".vip-pkg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
    vipPackagesSelectGrid.appendChild(btn);
  });

  vipModalOverlay.classList.add("active");
}

function closeVipModal() {
  vipModalOverlay.classList.remove("active");
}

closeVipModalBtn.addEventListener("click", closeVipModal);

vipDemoPayBtn.addEventListener("click", async () => {
  const ad = adsList.find((a) => a.id === currentVipTargetAdId);
  const pkgs = siteMeta.vipPackages || defaultSiteMeta.vipPackages;
  const pkg = pkgs.find((p) => p.id === selectedVipPackageId) || pkgs[0];
  if (!ad || !pkg) return;

  ad.vip = true;
  ad.vipUntil = Date.now() + Number(pkg.days) * 86400000;
  ad.vipPending = false;
  await dbUpsertAd(ad);
  await addLog(`Demo VIP aktivləşdirildi: "${ad.title}" (${pkg.days} gün)`);

  closeVipModal();
  renderAdsFeed();
  if (isCurrentUserAdmin()) updateAdminPanelData();
  alert(`Təbriklər! "${ad.title}" elanı ${pkg.days} günlük VIP edildi.`);
});

vipTransferRequestBtn.addEventListener("click", async () => {
  const ad = adsList.find((a) => a.id === currentVipTargetAdId);
  const pkgs = siteMeta.vipPackages || defaultSiteMeta.vipPackages;
  const pkg = pkgs.find((p) => p.id === selectedVipPackageId) || pkgs[0];
  if (!ad || !pkg) return;

  ad.vipPending = true;
  ad.vipPendingDays = Number(pkg.days);
  ad.vipPendingPrice = Number(pkg.price);
  await dbUpsertAd(ad);
  await addLog(`VIP köçürmə sorğusu: "${ad.title}" (${pkg.days} gün / ${pkg.price} AZN)`);

  closeVipModal();
  renderAdsFeed();
  if (isCurrentUserAdmin()) updateAdminPanelData();
  alert("VIP ödəniş sorğunuz Adminə göndərildi! Təsdiqləndikdən sonra VIP aktivləşəcək.");
});

// ========== ELAN LENTİ RENDER VƏ FİLTR ==========
function renderAdsFeed() {
  if (!adsGrid) return;

  const query = (adSearchInput.value || "").trim().toLowerCase();
  const cat = adCategoryFilter.value;
  const city = (adCityFilter.value || "").trim().toLowerCase();
  const minP = adMinPriceInput.value !== "" ? parseFloat(adMinPriceInput.value) : null;
  const maxP = adMaxPriceInput.value !== "" ? parseFloat(adMaxPriceInput.value) : null;
  const sortBy = adSortSelect.value;

  let filtered = adsList.filter((ad) => {
    const isOwner = Boolean(activeUser && ad.owner === activeUser.username);
    if (currentFeedTab === "my") {
      if (!isOwner) return false;
    } else {
      if (!ad.approved && !isOwner && !isCurrentUserAdmin()) return false;
      if (currentFeedTab === "vip" && !isAdVipActive(ad)) return false;
    }

    if (query) {
      const hay = `${ad.title} ${ad.description} ${ad.city} ${ad.category}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    if (cat !== "all" && ad.category !== cat) return false;
    if (city && !(ad.city || "").toLowerCase().includes(city)) return false;
    if (minP !== null && !isNaN(minP) && Number(ad.price) < minP) return false;
    if (maxP !== null && !isNaN(maxP) && Number(ad.price) > maxP) return false;

    return true;
  });

  filtered.sort((a, b) => {
    const vipA = isAdVipActive(a) ? 1 : 0;
    const vipB = isAdVipActive(b) ? 1 : 0;
    if (vipA !== vipB) return vipB - vipA;

    if (sortBy === "priceAsc") return Number(a.price) - Number(b.price);
    if (sortBy === "priceDesc") return Number(b.price) - Number(a.price);
    if (sortBy === "viewsDesc") return getAdViewCount(b) - getAdViewCount(a);
    return Number(b.createdAt || 0) - Number(a.createdAt || 0);
  });

  adsGrid.innerHTML = "";
  if (filtered.length === 0) {
    adsGrid.innerHTML = `<div class="preview-card" style="grid-column:1/-1;text-align:center;">Axtarışa uyğun elan tapılmadı.</div>`;
    return;
  }

  filtered.forEach((ad) => {
    const vipActive = isAdVipActive(ad);
    const isOwner = Boolean(activeUser && activeUser.username === ad.owner);
    const views = getAdViewCount(ad);
    const remDays = vipActive ? Math.max(1, Math.ceil((ad.vipUntil - Date.now()) / 86400000)) : 0;
    const whatsappUrl = buildWhatsAppShareUrl(ad);

    const card = document.createElement("article");
    card.className = `ad-card ${vipActive ? "vip-card" : ""}`;

    card.innerHTML = `
      <div class="ad-img-wrap">
        <img src="${escapeHtml(ad.imageUrl)}" alt="${escapeHtml(ad.title)}" loading="lazy" />
        ${vipActive ? `<span class="ad-vip-badge">⭐ VIP (${remDays} gün)</span>` : ""}
        ${(isOwner || isCurrentUserAdmin()) ? `<span class="ad-status-badge ${ad.approved ? "approved" : "pending"}">${ad.approved ? "Təsdiqli" : "Gözləmədə"}</span>` : ""}
      </div>
      <div class="ad-card-body">
        <div class="ad-price-row">
          <span class="ad-price">${escapeHtml(ad.price)} ${escapeHtml(ad.currency)}</span>
          <span class="ad-views">👁️ ${views}</span>
        </div>
        <h4 class="ad-title">${escapeHtml(ad.title)}</h4>
        <div class="ad-meta">📍 ${escapeHtml(ad.city)} • 📂 ${escapeHtml(ad.category)}</div>
        <div class="ad-card-actions">
          <button type="button" class="card-btn view-detail-btn">Ətraflı</button>
          <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="card-btn whatsapp-btn">💬 WhatsApp</a>
          ${isOwner && !vipActive ? `<button type="button" class="card-btn vip-btn owner-vip-btn">⭐ VIP et</button>` : ""}
          ${isOwner ? `<button type="button" class="card-btn owner-edit-btn">✏️</button>` : ""}
          ${(isOwner || isCurrentUserAdmin()) ? `<button type="button" class="card-btn danger-btn delete-ad-btn">🗑️</button>` : ""}
        </div>
      </div>
    `;

    card.querySelector(".ad-img-wrap").addEventListener("click", () => openAdDetailModal(ad.id));
    card.querySelector(".ad-title").addEventListener("click", () => openAdDetailModal(ad.id));
    card.querySelector(".view-detail-btn").addEventListener("click", () => openAdDetailModal(ad.id));

    const vipBtn = card.querySelector(".owner-vip-btn");
    if (vipBtn) vipBtn.addEventListener("click", () => openVipModal(ad.id));

    const editBtn = card.querySelector(".owner-edit-btn");
    if (editBtn) editBtn.addEventListener("click", () => openPostAdModal(ad));

    const delBtn = card.querySelector(".delete-ad-btn");
    if (delBtn) {
      delBtn.addEventListener("click", async () => {
        if (!confirm(`"${ad.title}" elanını silmək istədiyinizə əminsiniz?`)) return;
        adsList = adsList.filter((a) => a.id !== ad.id);
        await dbDeleteAd(ad.id);
        await addLog(`Elan silindi: "${ad.title}" (${activeUser.username})`);
        renderAdsFeed();
        if (isCurrentUserAdmin()) updateAdminPanelData();
      });
    }

    adsGrid.appendChild(card);
  });
}

[feedTabAllBtn, feedTabVipBtn, feedTabMyBtn].forEach((tabBtn) => {
  if (!tabBtn) return;
  tabBtn.addEventListener("click", () => {
    [feedTabAllBtn, feedTabVipBtn, feedTabMyBtn].forEach((b) => b.classList.remove("active"));
    tabBtn.classList.add("active");
    if (tabBtn === feedTabAllBtn) currentFeedTab = "all";
    else if (tabBtn === feedTabVipBtn) currentFeedTab = "vip";
    else currentFeedTab = "my";
    renderAdsFeed();
  });
});

[adSearchInput, adCategoryFilter, adCityFilter, adMinPriceInput, adMaxPriceInput, adSortSelect].forEach((el) => {
  if (el) el.addEventListener("input", renderAdsFeed);
});

// ========== ADMİN PANELİ VƏ TABLAR ==========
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

function showAdminFeedback(msg) {
  adminActionFeedback.textContent = msg;
  adminActionFeedback.classList.remove("hidden");
  setTimeout(() => {
    adminActionFeedback.classList.add("hidden");
  }, 3500);
}

function openAdminVipDaysModal(adId) {
  const ad = adsList.find((a) => a.id === adId);
  if (!ad || !isCurrentUserAdmin()) return;
  currentAdminVipDaysAdId = adId;
  adminVipDaysAdTitle.textContent = `Elan: ${ad.title}`;
  adminVipDaysNumberInput.value = ad.vipPendingDays > 0 ? ad.vipPendingDays : 7;
  adminVipDaysModalOverlay.classList.add("active");
}

closeAdminVipDaysBtn.addEventListener("click", () => adminVipDaysModalOverlay.classList.remove("active"));

adminVipDaysForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!isCurrentUserAdmin()) return;
  const ad = adsList.find((a) => a.id === currentAdminVipDaysAdId);
  const days = parseInt(adminVipDaysNumberInput.value || "7", 10);
  if (!ad || days < 1) return;

  ad.approved = true;
  ad.vip = true;
  ad.vipUntil = Date.now() + days * 86400000;
  ad.vipPending = false;
  await dbUpsertAd(ad);
  await addLog(`Admin VIP verdi: "${ad.title}" (${days} gün)`);

  adminVipDaysModalOverlay.classList.remove("active");
  renderAdsFeed();
  updateAdminPanelData();
  showAdminFeedback(`"${ad.title}" elanına ${days} günlük VIP statusu verildi!`);
});

function updateAdminPanelData() {
  if (!isCurrentUserAdmin()) {
    adminDashboardSection.classList.add("hidden");
    return;
  }

  const pendingCount = adsList.filter((a) => !a.approved).length;
  const activeVipCount = adsList.filter((a) => isAdVipActive(a)).length;
  const vipPendingCount = adsList.filter((a) => a.vipPending).length;

  statTotalAds.textContent = `${adsList.length} (${pendingCount} gözləyir)`;
  statVipAds.textContent = `${activeVipCount} (${vipPendingCount} sorğu)`;
  statTotalUsers.textContent = String(registeredUsers.length);

  const remainingSec = Math.ceil((lockUntilTimestamp - Date.now()) / 1000);
  statLockStatus.textContent = `${siteMeta.viewerCount} / ${remainingSec > 0 ? `${remainingSec}s kilid` : "Açıq"}`;

  // Admin Elan Siyahısı (Admin başqa istifadəçinin elanını redaktə edə bilməz!)
  adminAdsList.innerHTML = "";
  if (adsList.length === 0) {
    adminAdsList.innerHTML = `<div class="admin-empty-text">Bazasında heç bir elan yoxdur.</div>`;
  } else {
    adsList.forEach((ad) => {
      const vipActive = isAdVipActive(ad);
      const row = document.createElement("div");
      row.className = "admin-row-item";
      row.innerHTML = `
        <div>
          <strong>${escapeHtml(ad.title)}</strong> (${escapeHtml(ad.price)} ${escapeHtml(ad.currency)})
          <div style="font-size:0.82em;color:#64748b;">
            👤 ${escapeHtml(ad.owner)} • ${ad.approved ? "✅ Təsdiqli" : "⏳ Gözləyir"} • ${vipActive ? "⭐ VIP" : "Normal"}
            ${ad.vipPending ? ` • <strong style="color:#b45309;">💳 VIP Sorğusu (${ad.vipPendingDays} gün / ${ad.vipPendingPrice} AZN)</strong>` : ""}
          </div>
        </div>
        <div class="admin-actions-row">
          <button type="button" class="admin-action-btn approve-btn">${ad.approved ? "Gizlət" : "✅ Təsdiqlə"}</button>
          <button type="button" class="admin-action-btn vip-set-btn">${vipActive ? "VIP Ləğv et" : "⭐ VIP Gün Ver"}</button>
          <button type="button" class="admin-action-btn view-btn">👁️ Bax</button>
          <button type="button" class="admin-action-btn danger del-btn">🗑️ Sil</button>
        </div>
      `;

      row.querySelector(".approve-btn").addEventListener("click", async () => {
        ad.approved = !ad.approved;
        await dbUpsertAd(ad);
        await addLog(`Admin elan statusunu dəyişdi: "${ad.title}" -> ${ad.approved ? "Təsdiqli" : "Gizli"}`);
        renderAdsFeed();
        updateAdminPanelData();
      });

      row.querySelector(".vip-set-btn").addEventListener("click", async () => {
        if (vipActive) {
          ad.vip = false;
          ad.vipUntil = 0;
          await dbUpsertAd(ad);
          await addLog(`Admin VIP statusunu ləğv etdi: "${ad.title}"`);
          renderAdsFeed();
          updateAdminPanelData();
        } else {
          openAdminVipDaysModal(ad.id);
        }
      });

      row.querySelector(".view-btn").addEventListener("click", () => openAdDetailModal(ad.id));

      row.querySelector(".del-btn").addEventListener("click", async () => {
        if (!confirm(`"${ad.title}" elanını silmək istədiyinizə əminsiniz?`)) return;
        adsList = adsList.filter((a) => a.id !== ad.id);
        await dbDeleteAd(ad.id);
        await addLog(`Admin elanı sildi: "${ad.title}"`);
        renderAdsFeed();
        updateAdminPanelData();
      });

      adminAdsList.appendChild(row);
    });
  }

  // İstifadəçi Siyahısı
  adminUsersList.innerHTML = "";
  if (registeredUsers.length === 0) {
    adminUsersList.innerHTML = `<div class="admin-empty-text">Hələ qeydiyyatdan keçmiş istifadəçi yoxdur.</div>`;
  } else {
    registeredUsers.forEach((user) => {
      const row = document.createElement("div");
      row.className = "admin-row-item";
      row.innerHTML = `
        <span>👤 <strong>${escapeHtml(user.username)}</strong> ${user.blocked ? '<span style="color:#b91c1c;">(Bloklu)</span>' : ""}</span>
        <div class="admin-actions-row">
          <button type="button" class="admin-action-btn block-btn">${user.blocked ? "🔓 Bloku aç" : "🚫 Blokla"}</button>
          <button type="button" class="admin-action-btn danger del-user-btn">Sil</button>
        </div>
      `;
      row.querySelector(".block-btn").addEventListener("click", async () => {
        user.blocked = !user.blocked;
        await dbUpsertUser(user);
        await addLog(`İstifadəçi ${user.blocked ? "bloklandı" : "blokdan çıxarıldı"}: ${user.username}`);
        updateAdminPanelData();
      });
      row.querySelector(".del-user-btn").addEventListener("click", async () => {
        registeredUsers = registeredUsers.filter((u) => u.username !== user.username);
        await dbDeleteUser(user.username);
        await addLog(`İstifadəçi silindi: ${user.username}`);
        updateAdminPanelData();
      });
      adminUsersList.appendChild(row);
    });
  }

  // İzləyici və VIP Paket Formlarını Doldur
  adminViewerCountInput.value = siteMeta.viewerCount;
  adminNormalPercentInput.value = siteMeta.normalPercent;
  adminVipPercentInput.value = siteMeta.vipPercent;
  adminViewerFluctuateCheck.checked = Boolean(siteMeta.viewerFluctuate);
  adminVipCardInfoInput.value = siteMeta.vipCardInfo || "";

  adminVipPackagesList.innerHTML = "";
  (siteMeta.vipPackages || []).forEach((pkg) => {
    const row = document.createElement("div");
    row.className = "admin-row-item";
    row.innerHTML = `
      <span>⭐ <strong>${pkg.days} gün</strong> — ${pkg.price} ${pkg.currency || "AZN"}</span>
      <button type="button" class="admin-action-btn danger">Sil</button>
    `;
    row.querySelector("button").addEventListener("click", async () => {
      siteMeta.vipPackages = siteMeta.vipPackages.filter((p) => p.id !== pkg.id);
      await dbSaveSiteMeta();
      updateAdminPanelData();
    });
    adminVipPackagesList.appendChild(row);
  });

  // Jurnal
  adminLogsList.innerHTML = "";
  if (adminLogs.length === 0) {
    adminLogsList.innerHTML = `<div class="admin-empty-text">Jurnal boşdur.</div>`;
  } else {
    adminLogs.forEach((log) => {
      const row = document.createElement("div");
      row.className = "admin-row-item";
      const d = new Date(log.createdAt).toLocaleString("az-AZ");
      row.innerHTML = `<span>${escapeHtml(log.message)}</span><small style="color:#64748b;">${d}</small>`;
      adminLogsList.appendChild(row);
    });
  }
}

openAdminPanelBtn.addEventListener("click", () => {
  if (!isCurrentUserAdmin()) return;
  adminDashboardSection.classList.remove("hidden");
  updateAdminPanelData();
  adminDashboardSection.scrollIntoView({ behavior: "smooth" });
});

closeAdminPanelBtn.addEventListener("click", () => adminDashboardSection.classList.add("hidden"));

adminDeleteDemoAdsBtn.addEventListener("click", async () => {
  if (!isCurrentUserAdmin()) return;
  const demoAds = adsList.filter((a) => a.isDemo);
  adsList = adsList.filter((a) => !a.isDemo);
  saveLocalCache();
  if (sb && demoAds.length > 0) {
    await sb.from("ads").delete().eq("is_demo", true);
  }
  await addLog(`Yoxlama (demo) elanlar silindi (${demoAds.length} ədəd).`);
  renderAdsFeed();
  updateAdminPanelData();
  showAdminFeedback("Bütün yoxlama (demo) elanları silindi.");
});

adminDeleteAllAdsBtn.addEventListener("click", async () => {
  if (!isCurrentUserAdmin()) return;
  if (!confirm("BÜTÜN elanları bazadan silmək istədiyinizə əminsiniz?")) return;
  adsList = [];
  saveLocalCache();
  if (sb) {
    await sb.from("ads").delete().neq("id", "");
  }
  await addLog("Bütün elanlar admin tərəfindən silindi.");
  renderAdsFeed();
  updateAdminPanelData();
  showAdminFeedback("Bütün elanlar bazadan silindi.");
});

// Toplu İdxal / İxrac
adminBulkImportBtn.addEventListener("click", async () => {
  if (!isCurrentUserAdmin()) return;
  const raw = adminBulkImportInput.value.trim();
  if (!raw) return;

  let items = [];
  try {
    if (raw.startsWith("[")) {
      items = JSON.parse(raw);
    } else {
      const lines = raw.split(/\r?\n/).filter((l) => l.trim());
      const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(",").map((c) => c.trim());
        const obj = {};
        headers.forEach((h, idx) => {
          obj[h] = cols[idx] || "";
        });
        items.push(obj);
      }
    }
  } catch (err) {
    alert("Format xətası! Düzgün JSON və ya CSV daxil edin.");
    return;
  }

  let addedCount = 0;
  const rowsToUpsert = [];
  items.forEach((item, idx) => {
    if (!item.title) return;
    const newAd = {
      id: "imp_" + Date.now() + "_" + idx,
      title: String(item.title),
      category: item.category || "Digər",
      price: parseFloat(item.price || "0") || 0,
      currency: item.currency || "AZN",
      city: item.city || "Bakı",
      phone: item.phone || "+994 50 000 00 00",
      description: item.description || item.title,
      imageUrl: item.imageUrl || item.image_url || "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=75",
      owner: activeUser.username,
      approved: true,
      vip: Boolean(item.vip),
      vipUntil: item.vip ? Date.now() + 7 * 86400000 : 0,
      vipPending: false,
      vipPendingDays: 0,
      vipPendingPrice: 0,
      realClicks: 0,
      isDemo: false,
      createdAt: Date.now() - idx
    };
    adsList.unshift(newAd);
    rowsToUpsert.push(adToRow(newAd));
    addedCount++;
  });

  saveLocalCache();
  if (sb && rowsToUpsert.length > 0) {
    await sb.from("ads").upsert(rowsToUpsert, { onConflict: "id" });
  }
  await addLog(`Toplu idxal tamamlandı: ${addedCount} elan əlavə edildi.`);
  adminBulkImportInput.value = "";
  renderAdsFeed();
  updateAdminPanelData();
  showAdminFeedback(`${addedCount} elan uğurla bazaya əlavə edildi!`);
});

adminDownloadSampleCsvBtn.addEventListener("click", () => {
  const csv = "title,category,price,currency,city,phone,description\nSamsung Galaxy S24,Elektronika,1650,AZN,Bakı,+994501112233,Yeni bağlı qutuda\nOfis İcarəsi,Daşınmaz əmlak,850,AZN,Bakı,+994552223344,Şəhər mərkəzində 60 kv.m";
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "numune_elanlar.csv";
  a.click();
});

adminExportJsonBtn.addEventListener("click", () => {
  const payload = { exportedAt: new Date().toISOString(), siteMeta, ads: adsList };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "reklam_sayti_baza.json";
  a.click();
});

adminViewerSettingsForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!isCurrentUserAdmin()) return;
  siteMeta.viewerCount = Math.max(1, parseInt(adminViewerCountInput.value || "300", 10));
  siteMeta.normalPercent = Math.min(100, Math.max(1, parseInt(adminNormalPercentInput.value || "15", 10)));
  siteMeta.vipPercent = Math.min(100, Math.max(1, parseInt(adminVipPercentInput.value || "45", 10)));
  siteMeta.viewerFluctuate = adminViewerFluctuateCheck.checked;
  await dbSaveSiteMeta();
  await addLog(`İzləyici parametrləri yeniləndi (${siteMeta.viewerCount} izləyici).`);
  updateViewerCounterUI();
  renderAdsFeed();
  updateAdminPanelData();
  showAdminFeedback("İzləyici sayı və baxış faizləri saxlanıldı!");
});

adminVipCardForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!isCurrentUserAdmin()) return;
  siteMeta.vipCardInfo = adminVipCardInfoInput.value.trim();
  await dbSaveSiteMeta();
  showAdminFeedback("VIP ödəniş kartı məlumatı yeniləndi!");
});

adminVipPackageForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!isCurrentUserAdmin()) return;
  const days = parseInt(vipPkgDaysInput.value || "0", 10);
  const price = parseFloat(vipPkgPriceInput.value || "0");
  if (days < 1 || price < 0) return;

  if (!siteMeta.vipPackages) siteMeta.vipPackages = [];
  siteMeta.vipPackages.push({ id: "pkg_" + Date.now(), days, price, currency: "AZN" });
  await dbSaveSiteMeta();
  vipPkgDaysInput.value = "";
  vipPkgPriceInput.value = "";
  updateAdminPanelData();
  showAdminFeedback(`${days} günlük VIP paketi əlavə edildi!`);
});

changeAdminPassForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!isCurrentUserAdmin()) return;
  await ensureAdminInitialized();
  const newPass = newAdminPasswordInput.value.trim();
  if (newPass.length < 6) return;

  const newHash = await hashPassword(newPass);
  adminConfig.passwordHash = newHash;
  localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify(adminConfig));
  await dbUpsertUser({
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
  newAdminPasswordInput.value = "";
  await addLog("Admin parolu yeniləndi.");
  showAdminFeedback("Admin parolu uğurla yeniləndi!");
});

adminUnlockBtn.addEventListener("click", () => {
  if (!isCurrentUserAdmin()) return;
  failedAttempts = 0;
  lockUntilTimestamp = 0;
  if (lockTimerInterval) clearInterval(lockTimerInterval);
  loginSubmitBtn.disabled = false;
  updateAdminPanelData();
  showAdminFeedback("Giriş kilidi sıfırlandı.");
});

adminClearRememberedBtn.addEventListener("click", () => {
  if (!isCurrentUserAdmin()) return;
  rememberedAccounts = [];
  localStorage.setItem(REMEMBERED_KEY, JSON.stringify(rememberedAccounts));
  updateAdminPanelData();
  showAdminFeedback("Yadda saxlanılan girişlər təmizləndi.");
});

adminResetAllUsersBtn.addEventListener("click", async () => {
  if (!isCurrentUserAdmin()) return;
  if (!confirm("Bütün adi istifadəçiləri silmək istədiyinizə əminsiniz?")) return;
  registeredUsers = [];
  saveLocalCache();
  if (sb) {
    await sb.from("site_users").delete().neq("role", "admin");
  }
  await addLog("İstifadəçi bazası sıfırlandı.");
  updateAdminPanelData();
  showAdminFeedback("İstifadəçi bazası sıfırlandı.");
});

adminClearLogsBtn.addEventListener("click", async () => {
  if (!isCurrentUserAdmin()) return;
  adminLogs = [];
  saveLocalCache();
  if (sb) {
    await sb.from("admin_logs").delete().gte("id", 0);
  }
  updateAdminPanelData();
  showAdminFeedback("Jurnal təmizləndi.");
});

// ========== EKRANI İSTİFADƏÇİ REJİMİNƏ GÖRƏ YENİLƏ ==========
function updateAuthUI() {
  const dict = translations[currentSettings.lang] || translations.az;

  if (activeUser && activeUser.username) {
    guestHeaderControls.classList.add("hidden");
    loggedUserControls.classList.remove("hidden");
    activeUsernameDisplay.textContent = activeUser.username;
    if (feedTabMyBtn) feedTabMyBtn.classList.remove("hidden");

    if (isCurrentUserAdmin()) {
      openAdminPanelBtn.classList.remove("hidden");
      userRoleBadge.setAttribute("data-i18n", "adminModeBadge");
      userRoleBadge.textContent = `${dict.adminModeBadge} (${activeUser.username})`;
      roleDescriptionText.setAttribute("data-i18n", "adminRoleDesc");
      roleDescriptionText.textContent = dict.adminRoleDesc;
      updateAdminPanelData();
    } else {
      openAdminPanelBtn.classList.add("hidden");
      adminDashboardSection.classList.add("hidden");
      userRoleBadge.setAttribute("data-i18n", "memberModeBadge");
      userRoleBadge.textContent = `${dict.memberModeBadge} (${activeUser.username})`;
      roleDescriptionText.setAttribute("data-i18n", "memberRoleDesc");
      roleDescriptionText.textContent = dict.memberRoleDesc;
    }
  } else {
    guestHeaderControls.classList.remove("hidden");
    loggedUserControls.classList.add("hidden");
    openAdminPanelBtn.classList.add("hidden");
    adminDashboardSection.classList.add("hidden");
    if (feedTabMyBtn) feedTabMyBtn.classList.add("hidden");

    userRoleBadge.setAttribute("data-i18n", "guestModeBadge");
    userRoleBadge.textContent = dict.guestModeBadge;
    roleDescriptionText.setAttribute("data-i18n", "guestRoleDesc");
    roleDescriptionText.textContent = dict.guestRoleDesc;
  }
}

// ========== AYARLAR PANELİ ==========
function openDrawer() {
  settingsDrawer.classList.add("open");
  overlay.classList.add("active");
}

function closeDrawer() {
  settingsDrawer.classList.remove("open");
  overlay.classList.remove("active");
}

openSettingsBtn.addEventListener("click", openDrawer);
closeSettingsBtn.addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);

function applySettings(settings) {
  const dict = translations[settings.lang] || translations.az;
  document.documentElement.lang = settings.lang;
  document.documentElement.dir = settings.lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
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
  applySettings(currentSettings);
  updateViewerCounterUI();
  renderAdsFeed();

  await syncFromSupabase();
  await ensureAdminInitialized();

  updateViewerCounterUI();
  updateAuthUI();
  renderRememberedAccounts();
  renderAdsFeed();

  if (activeUser && activeUser.username) {
    closeAuthModal();
  } else {
    openAuthModal("login");
  }

  // Deep-link (#elan=ID) yoxlaması
  if (window.location.hash.startsWith("#elan=")) {
    const targetId = decodeURIComponent(window.location.hash.replace("#elan=", ""));
    if (adsList.some((a) => a.id === targetId)) {
      closeAuthModal();
      openAdDetailModal(targetId);
    }
  }
})();