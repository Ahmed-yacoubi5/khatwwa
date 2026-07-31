import { Language } from '../types';

export const translations: Record<Language, Record<string, string>> = {
  fr: {
    // Brand & Header
    appName: 'خطوة',
    appSlogan: 'خطوة تغيّر، خطوة تربح',
    subSlogan: 'Un pas pour changer, un pas pour gagner',
    ecoPoints: 'Éco-Points',
    co2Saved: 'kg CO₂ Évités',
    myBalance: 'Mon solde',
    rankCitizen: 'Citoyen Éco-Engagé',

    // Nav Tabs
    tabSavoirs: 'Savoirs Ancestraux',
    tabCulture: 'Billets Culturels',
    tabMarket: 'Éco-Marketplace',
    tabWorkshops: 'Ateliers & Formations',
    tabCommunity: 'Impact & Carte',

    // Categories
    catAll: 'Tous',
    catWater: 'Eau & Majel',
    catHabitat: 'Habitat & Terre Crue',
    catAgriculture: 'Semences & Compost',
    catCrafts: 'Produits Naturels & Artisanal',
    catEnergy: 'Panneaux Solaires',
    catConstruction: 'Éco-Matériaux',
    catCosmetic: 'Cosmétique DIY',
    catCleaning: 'Nettoyage Éco',

    // Actions & Buttons
    applyAction: 'J\'ai appliqué ce geste !',
    declareProof: 'Valider mon action avec preuve',
    earnedPoints: 'Points gagnés !',
    convertPoints: 'Convertir mes points',
    convertNow: 'Obtenir mon billet gratuit / réduit',
    viewDetails: 'Détails & Histoire',
    addToCart: 'Ajouter au panier',
    buyWithPointsBonus: 'Acheter & Gagner des Points',
    bookSeat: 'Réserver ma place',
    freeTicket: 'Billet 100% Gratuit',
    discount: 'Réduction',
    remainingSeats: 'places restantes',
    availableCities: 'Villes disponibles',

    // Modals
    proofModalTitle: 'Validation de votre geste écologique',
    uploadPhotoPrompt: 'Téléversez une photo de votre réalisation (Majel, compost, produit naturel, etc.)',
    proofDescriptionPlaceholder: 'Racontez-nous brièvement comment vous avez appliqué cette pratique chez vous...',
    submitProofBtn: 'Envoyer pour validation (+Points instantanés)',
    ticketRedeemedTitle: 'Félicitations ! Votre pass culturel est généré',
    presentAtEntrance: 'Présentez ce QR Code à l\'entrée de l\'établissement culturel',
    downloadTicket: 'Télécharger le pass PDF',

    // Marketplace & Commission
    solarEnergyTitle: 'Énergie Solaire & Indépendance',
    ecoBuildTitle: 'Matériaux de Construction Écologiques',
    artisanalTitle: 'Artisanat Patrimonial & Zéro Déchet',
    bonusPointsEarnable: 'Bonus Éco-Points offerts',
    affiliateNote: 'Transparence : 5% du montant soutient la communauté et l\'organisation d\'ateliers gratuits.',
    artisanProducer: 'Artisan / Producteur',

    // Workshops
    workshopSubtext: 'Formations pratiques pour fabriquer vos propres cosmétiques et nettoyants naturels',
    instructor: 'Formateur(trice)',
    duration: 'Durée',
    outcome: 'Acquis de la formation',

    // Community
    liveImpact: 'Impact Citoyen en Direct en Tunisie',
    recentActions: 'Dernières actions validées',
    topCitizens: 'Classement des Éco-Citoyens',
    ecoMapTunisia: 'Carte Interactive du Patrimoine Éco',
    verifyBadge: 'Action Vérifiée',

    // Cart
    myCart: 'Mon Panier Éco',
    totalTND: 'Total',
    bonusPointsGained: 'Points bonus que vous allez gagner',
    checkoutBtn: 'Valider la commande',
    emptyCart: 'Votre panier est vide',

    // Filters & Search
    searchPlaceholder: 'Rechercher un savoir, un produit, un festival...',
    deviceFrameToggle: 'Vue Mobile',
    desktopFrameToggle: 'Vue Grand Écran',

    // Auth & Account
    login: 'Se connecter',
    register: 'Créer un compte',
    logout: 'Se déconnecter',
    welcomeBack: 'خطوة ',
    createAccountTitle: 'خطوة',
    emailOrPhone: 'E-mail ou Téléphone',
    fullName: 'Nom et Prénom',
    cityLocation: 'Gouvernorat / Ville',
    password: 'Mot de passe',
    confirmPassword: 'Confirmer le mot de passe',
    rememberMe: 'Se souvenir de moi (rester connecté)',
    loginBtn: 'Se connecter',
    registerBtn: 'S\'inscrire',
    noAccountYet: 'Vous n\'avez pas encore de compte ?',
    alreadyHaveAccount: 'Vous avez déjà un compte ?',
    quickDemoUser: 'Connexion rapide Démo',
    loggedInAs: 'Connecté en tant que',
    myAccount: 'Mon Compte',
    sessionSaved: 'Session enregistrée',
  },
  ar: {
    // Brand & Header
    appName: 'خطوة',
    appSlogan: 'خطوة تغيّر، خطوة تربح',
    subSlogan: 'خطوة تغيّر، خطوة تربح',
    ecoPoints: 'نقاط بيئية',
    co2Saved: 'كغ ثنائي أكسيد الكربون المقتصد',
    myBalance: 'رصيدي',
    rankCitizen: 'مواطن ملزم بيئياً',

    // Nav Tabs
    tabSavoirs: 'المعارف الأجدادية',
    tabCulture: 'تذاكر ثقافية',
    tabMarket: 'السوق البيئي',
    tabWorkshops: 'ورشات وتدريبات',
    tabCommunity: 'الأثر والخريطة',

    // Categories
    catAll: 'الكل',
    catWater: 'المياه والمواجل',
    catHabitat: 'البناء بالتراب والبناء البيئي',
    catAgriculture: 'البذور والسماد',
    catCrafts: 'منتجات طبيعية وصناعات تقليدية',
    catEnergy: 'الطاقة الشمسية',
    catConstruction: 'مواد البناء البيئية',
    catCosmetic: 'مستحضرات تجميل طبيعية',
    catCleaning: 'منتجات تنظيف بيئية',

    // Actions & Buttons
    applyAction: 'طبّقت هذه الممارسة!',
    declareProof: 'تأكيد ممارستي بالدليل',
    earnedPoints: 'نقاط مكتسبة!',
    convertPoints: 'تحويل نقاطي',
    convertNow: 'الحصول على تذكرتي المجانية / المخفضة',
    viewDetails: 'التفاصيل والتاريخ',
    addToCart: 'إضافة إلى السلة',
    buyWithPointsBonus: 'شراء وكسب نقاط إضافية',
    bookSeat: 'حجز مقعدي',
    freeTicket: 'تذكرة مجانية 100%',
    discount: 'تخفيض',
    remainingSeats: 'مقاعد متبقية',
    availableCities: 'المدن المتاحة',

    // Modals
    proofModalTitle: 'تأكيد خطوتك البيئية',
    uploadPhotoPrompt: 'حمل صورة لإنجازك (ماجل، سماد عضوي، منتج طبيعي...)',
    proofDescriptionPlaceholder: 'حدثنا باختصار كيف طبقت هذه الممارسة في بيتك...',
    submitProofBtn: 'إرسال للتأكيد (كسب نقاط فورية)',
    ticketRedeemedTitle: 'مبروك! تم إنشاء تذكرتك الثقافية',
    presentAtEntrance: 'أظهر رمز QR هذا عند مدخل المؤسسة الثقافية',
    downloadTicket: 'تحميل التذكرة PDF',

    // Marketplace & Commission
    solarEnergyTitle: 'الطاقة الشمسية والاستقلالية',
    ecoBuildTitle: 'مواد البناء البيئية',
    artisanalTitle: 'صناعات تقليدية وبدون نفايات',
    bonusPointsEarnable: 'نقاط بيئية إضافية مهداة',
    affiliateNote: 'شفافية: 5% من المبلغ يدعم المجتمع وتنظيم ورشات مجانية.',
    artisanProducer: 'الحرفي / المنتج',

    // Workshops
    workshopSubtext: 'دورات تدريبية تطبيقية لصناعة مستحضرات التجميل ومواد التنظيف الطبيعية',
    instructor: 'المدرب(ة)',
    duration: 'المدة',
    outcome: 'مكتسبات الدورة',

    // Community
    liveImpact: 'الأثر المواطني المباشر في تونس',
    recentActions: 'آخر الممارسات المؤكدة',
    topCitizens: 'ترتيب المواطنين البيئيين',
    ecoMapTunisia: 'خريطة التراث البيئي التفاعلية',
    verifyBadge: 'ممارسة موثقة',

    // Cart
    myCart: 'سلتي البيئية',
    totalTND: 'المجموع',
    bonusPointsGained: 'النقاط الإضافية التي ستكسبها',
    checkoutBtn: 'تأكيد الطلب',
    emptyCart: 'سلتك فارغة حالياً',

    // Filters & Search
    searchPlaceholder: 'بحث عن ممارسة، منتج، مهرجان...',
    deviceFrameToggle: 'عرض جوال',
    desktopFrameToggle: 'عرض شاشة كاملة',

    // Auth & Account
    login: 'تسجيل الدخول',
    register: 'إنشاء حساب جديد',
    logout: 'تسجيل الخروج',
    welcomeBack: 'مرحباً بك مجدداً في خطوة!',
    createAccountTitle: 'انضم إلى حركة خطوة البيئية',
    emailOrPhone: 'البريد الإلكتروني أو الهاتف',
    fullName: 'الاسم واللقب',
    cityLocation: 'الولاية / المدينة',
    password: 'كلمة السر',
    confirmPassword: 'تأكيد كلمة السر',
    rememberMe: 'تذكرني (البقاء قيد تسجيل الدخول)',
    loginBtn: 'تسجيل الدخول',
    registerBtn: 'إنشاء الحساب',
    noAccountYet: 'ليس لديك حساب بعد؟',
    alreadyHaveAccount: 'لديك حساب بالفعل؟',
    quickDemoUser: 'دخول سريع تجريبي',
    loggedInAs: 'مسجل كـ',
    myAccount: 'حسابي',
    sessionSaved: 'تم حفظ الجلسة',
  },
};
