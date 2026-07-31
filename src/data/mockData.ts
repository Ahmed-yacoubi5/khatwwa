import { AncestralPractice, CulturalReward, Product, Workshop, CommunityPost, UserProfile } from '../types';
import majelImg from '../assets/images/majel_faskia_water_1785529092254.jpg';
import jarraImg from '../assets/images/jarra_clay_pottery_1785529105227.jpg';
import tobiaImg from '../assets/images/tobia_earth_brick_1785529118665.jpg';
import compostImg from '../assets/images/compost_fritou_olives_1785529133706.jpg';
import semencesImg from '../assets/images/semences_paysannes_seeds_1785529146183.jpg';
import sabounImg from '../assets/images/saboun_tfal_skincare_1785529159621.jpg';

export const initialUserProfile: UserProfile = {
  name: 'Amine Mansouri',
  city: 'Tunis',
  pointsBalance: 420,
  totalPointsEarned: 850,
  co2SavedKg: 185,
  completedActionsCount: 6,
  redeemedTicketsCount: 2,
  badges: [
    { id: '1', name: { fr: 'Gardien de l\'Eau', ar: 'حارس المياه' }, icon: 'Droplets' },
    { id: '2', name: { fr: 'Bâtisseur Éco', ar: 'بناء بيئي' }, icon: 'Home' },
    { id: '3', name: { fr: 'Abonné Culturel', ar: 'مشترك ثقافي' }, icon: 'Ticket' },
  ],
};

export const ancestralPractices: AncestralPractice[] = [
  {
    id: 'majel-faskia',
    title: {
      fr: 'Collecte d\'Eau de Pluie : Le Majel et la Faskia',
      ar: 'تجميع مياه الأمطار: المجل والفسقية',
    },
    arabicTerm: 'مجل وفسقية',
    category: 'water',
    region: { fr: 'Toute la Tunisie (Médina, Sahel, Cap Bon)', ar: 'كامل الجمهورية (المدينة العتيقة، الساحل، الوطن القبلي)' },
    points: 120,
    co2SavedKg: 450,
    summary: {
      fr: 'Technique millénaire tunisienne pour récolter l\'eau des toits et la filtrer naturellement dans une citerne fraîche enterrée.',
      ar: 'تقنية تونسية أجدادية لجمع مياه الأمطار من الأسطح وتصفيتها طبيعياً في ماجل أرضي بارد.',
    },
    description: {
      fr: 'Le Majel (مجل) est un ouvrage hydraulique sous-terrain omniprésent dans l\'architecture traditionnelle tunisienne. Il récolte l\'eau de pluie ruisselant sur la skifa et les terrasses (stah) nettoyées à la chaux. L\'eau passe par un filtre à gravier et charbon naturel, offrant une eau pure, sans consommation d\'énergie.',
      ar: 'المجل هو منشأة مائية تحت الأرض متواجدة في المعمار التونسي التقليدي. يجمع مياه الأمطار المتدفقة من السقيفة والسطوح المبيضة بالجيّر. تمر المياه عبر مصفاة من الحصى والفحم الطبيعي لتوفير مياه عذبة ونقية دون استهلاك طاقة.',
    },
    steps: {
      fr: [
        'Installer un collecteur ou gouttière connecté à la terrasse nettoyée.',
        'Ajouter un premier bac de décantation à gravier fin et sable pour retenir les feuilles.',
        'Conserver l\'eau à l\'abri de la lumière dans un réservoir fermé pour garantir sa fraîcheur.',
        'Utiliser pour l\'arrosage des plantes, le nettoyage ou la consommation après bouillotte.',
      ],
      ar: [
        'تنظيف السطح وتكليسه بالجيّر الطبيعي قبل موسم الأمطار.',
        'تركيب قمع مصفاة مبدئي يحتوي على الحصى والرمال لحجز الشوائب.',
        'توجيه المياه للمجل المغلق لحمايته من الضوء والحفاظ على برودته.',
        'استعمال المياه للري والغسيل والاستهلاك البشري.',
      ],
    },
    climateImpact: {
      fr: 'Réduit de 40% la pression sur le réseau national d\'eau douce lors des sécheresses en Tunisie.',
      ar: 'يخفض بنسبة 40% الضغط على شبكة المياه الصالحة للشرب خلال فترات الجفاف في تونس.',
    },
    image: majelImg,
    difficulty: 'facile',
  },
  {
    id: 'jarra-terre-cuite',
    title: {
      fr: 'Rafraîchissement Naturel : La Jarra en Terre Cuite',
      ar: 'التبريد الطبيعي: الجرّة الفخارية',
    },
    arabicTerm: 'جرّة فخار',
    category: 'water',
    region: { fr: 'Sejnane, Nabeul, Moknine, Djerba', ar: 'سجنان، نابل، مكنين، جربة' },
    points: 60,
    co2SavedKg: 120,
    summary: {
      fr: 'Refroidir et purifier l\'eau potable par évaporation poreuse sans utiliser de réfrigérateur.',
      ar: 'تبريد وتنقية مياه الشرب عبر التبخير المسامي دون الحاجة للثلاجة والكهرباء.',
    },
    description: {
      fr: 'La Jarra ou Qolla en argile poreuse non émaillée permet une micro-évaporation à la surface qui refroidit l\'eau intérieure de 5°C à 8°C par rapport à la température ambiante. L\'argile alcalinise également l\'eau et retient les résidus lourds.',
      ar: 'الجرّة أو القلة الفخارية المصنوعة من الطين التونسي المسامي تسمح بتبخر مجهري على السطح يبرد الماء الداخلي بـ 5 إلى 8 درجات مقارنة بحرارة الغرفة، مع تعديل حموضة الماء.',
    },
    steps: {
      fr: [
        'Acheter une jarra en argile naturelle non vernie d\'un artisan local (Moknine/Sejnane).',
        'Rincer la jarra à l\'eau claire et la laisser tremper 24h avant la première utilisation.',
        'Placer la jarra dans un endroit aéré à l\'ombre.',
        'Remplir d\'eau du robinet et savourer une eau fraîche et vivante.',
      ],
      ar: [
        'اختيار جرّة فخارية من الطين الطبيعي غير المطلي من حرفيي مكنين أو سجنان.',
        'غسل الجرّة بالماء النقاط ونقعها 24 ساعة قبل أول استعمال.',
        'وضع الجرّة في مكان متجدد الهواء وفي الظل.',
        'ملؤها بماء الحنفية والتمتع بماء بارد وصحي.',
      ],
    },
    climateImpact: {
      fr: 'Économise jusqu\'à 150 kWh d\'électricité par an en évitant le refroidissement mécanique.',
      ar: 'يوفر حتى 150 كيلوواط/ساعة من الكهرباء سنوياً بتجنب التبريد الآلي.',
    },
    image: jarraImg,
    difficulty: 'facile',
  },
  {
    id: 'tobia-brique-terre',
    title: {
      fr: 'Habitat Bioclimatique : La Tobia et la Terre Crue',
      ar: 'البناء البيئي: الطبية والآجر النيء',
    },
    arabicTerm: 'طابية وآجر ترابي',
    category: 'habitat',
    region: { fr: 'Tozeur, Kairouan, Matmata, Tataouine', ar: 'توزر، القيروان، مطماطة، تطاوين' },
    points: 150,
    co2SavedKg: 620,
    summary: {
      fr: 'Utilisation de la terre crue tassée et de la chaux pour des murs isolants été comme hiver.',
      ar: 'استعمال التربة المكبوسة والجيّر لبناء جدران عازلة للحرارة صيفاً وشتاءً.',
    },
    description: {
      fr: 'La Tobia (طابية) est la technique ancestrale de pisé et de blocs de terre compressée. Grâce à sa forte inertie thermique, elle maintient l\'intérieur frais pendant les canicules du Sud tunisien et garde la chaleur en hiver, réduisant le besoin en climatisation.',
      ar: 'الطبية هي تقنية البناء بالتراب المكبوس والجيّر الطبيعي. بفضل قدرتها العالية على العزل الحراري، تحافظ على برودة المنزل في حر الصيف ودفئه في الشتاء.',
    },
    steps: {
      fr: [
        'Mélanger terre locale, argile, paille hachée et eau.',
        'Compresser dans un coffrage bois ou utiliser des briques BTC.',
        'Appliquer un enduit de chaux naturelle extérieure respirant.',
      ],
      ar: [
        'خلط التربة المحلية مع الطين والتبن والماء.',
        'كبس الخلطة في قالب خشبي أو استخدام آجر التراب المكبوس.',
        'طلاء الجدران بطبقة جيّر طبيعي خارجية تسمح بالتنفس.',
      ],
    },
    climateImpact: {
      fr: 'Réduit les émissions de carbone de la construction de 70% par rapport au béton armé.',
      ar: 'يقلل انبعاثات الكربون الناجمة عن البناء بنسبة 70% مقارنة بالخرسانة المسلحة.',
    },
    image: tobiaImg,
    difficulty: 'avance',
  },
  {
    id: 'compost-fritou-olives',
    title: {
      fr: 'Compostage Bio avec Grignon d\'Olive (Fritou)',
      ar: 'التسميد العضوي بفيتور الزيتون (الفيتور)',
    },
    arabicTerm: 'فيتور الزيتون',
    category: 'agriculture',
    region: { fr: 'Sfax, Sahel, Zaghouan, Mahdia', ar: 'صفاقس، الساحل، زغوان، المهدية' },
    points: 80,
    co2SavedKg: 180,
    summary: {
      fr: 'Transformer les résidus de trituration des olives et épluchures ménagères en engrais naturel fécond.',
      ar: 'تحويل بقايا عصائر الزيتون والمخلفات العضوية إلى سماد طبيعي غني للتربة.',
    },
    description: {
      fr: 'Après la récolte des olives dans les huileries tunisiennes, le Fritou (فيتور) riche en matière organique est mélangé aux déchets organiques de cuisine et feuilles sèches pour créer un compost bio régénérateur de la terre tunisienne.',
      ar: 'بعد عصر الزيتون في المعاصر التونسية، يتم خلط فيتور الزيتون الغني بالمواد العضوية مع بقايا المطبخ والأوراق الجافة لإنتاج سماد طبيعي يحيي التربة التونسية.',
    },
    steps: {
      fr: [
        'Récupérer du grignon d\'olive frais après la saison de presse.',
        'Alterner des couches de grignon, déchets verts et feuilles mortes.',
        'Aérer et humidifier une fois par semaine pendant 3 mois.',
      ],
      ar: [
        'جمع فيتور الزيتون من المعاصر التونسية.',
        'خلط طبقات متناوبة من الفيتور وبقايا الخضار والأوراق اليابسة.',
        'تقليب الخلطة وترطيبها أسبوعياً لمدة 3 أشهر.',
      ],
    },
    climateImpact: {
      fr: 'Évite l\'utilisation d\'engrais chimiques azotés polluants pour les nappes phréatiques.',
      ar: 'يتجنب استعمال الأسمدة الكيميائية الملوثة للمائدة المائية التونسية.',
    },
    image: compostImg,
    difficulty: 'moyen',
  },
  {
    id: 'semences-paysannes',
    title: {
      fr: 'Conservation des Semences Autochtones (Blé Mahmudi, Piment Baklouti)',
      ar: 'حفظ البذور المحلية الأصلية (قمح محمودي، فلفل بقلوطي)',
    },
    arabicTerm: 'بذور أصيلة',
    category: 'agriculture',
    region: { fr: 'Béja, Le Kef, Cap Bon, Sidi Bouzid', ar: 'باجة، الكاف، الوطن القبلي، سيدي بوزيد' },
    points: 100,
    co2SavedKg: 210,
    summary: {
      fr: 'Multiplier et échanger des graines traditionnelles tunisiennes ultra-résistantes au stress hydrique.',
      ar: 'إكثار وتبادل البذور التونسية الأصيلة المقاومة للجفاف وقلة الأمطار.',
    },
    description: {
      fr: 'Les variétés anciennes tunisiennes comme le blé Mahmudi (محمودي), la tomate de Tebourba ou le piment Baklouti ont développé au fil des siècles une résistance naturelle à la chaleur et nécessitent très peu d\'eau.',
      ar: 'الأصناف التونسية القديمة مثل قمح محمودي وطماطم طبربة وفلفل البقلوطي طوّرت عبر القرون مناعة طبيعية ضد الحرارة العالية واستهلاكاً أدنى للمياه.',
    },
    steps: {
      fr: [
        'Récolter les graines sur les plus beaux fruits mûrs de la saison.',
        'Faire sécher à l\'ombre dans un endroit sec.',
        'Conserver dans des bocaux en verre fermés hermétiquement avec de la cendre.',
      ],
      ar: [
        'جني البذور من أفضل الثمار الناضجة في الموسم.',
        'تجفيفها في الظل في مكان جاف.',
        'حفظها في أواني زجاجية مغلقة مع قليل من الرماد الطبيعي.',
      ],
    },
    climateImpact: {
      fr: 'Garantit la souveraineté alimentaire et la biodiversité face au réchauffement.',
      ar: 'يضمن السيادة الغذائية والتنوع البيولوجي أمام التغيرات المناخية.',
    },
    image: semencesImg,
    difficulty: 'moyen',
  },
  {
    id: 'saboun-tfal-soins',
    title: {
      fr: 'Soin Naturel : Saboun Akhdar, Tfal & Eau de Zhar',
      ar: 'العناية الطبيعية: الصابون الأخضر، الطفَال وماء الزهر',
    },
    arabicTerm: 'صابون أخضر وطفَال',
    category: 'crafts',
    region: { fr: 'Sousse, Nabeul, Sfax, Hammamet', ar: 'سوسة، نابل، صفاقس، الحمامات' },
    points: 50,
    co2SavedKg: 85,
    summary: {
      fr: 'Hygiène zéro déchet à base d\'huile d\'olive saponifiée, argile minérale et distillats locaux.',
      ar: 'عناية بالبشرة بدون نفايات بلاستيكية باستخدام زيت الزيتون الصافي والطين التونسي.',
    },
    description: {
      fr: 'Le Saboun Akhdar (الصابون الأخضر) saponifié à froid avec de l\'huile d\'olive tunisienne et le Tfal (argile naturelle nettoyante) remplacent avantageusement les gels douche industriels en emballage plastique.',
      ar: 'الصابون الأخضر المصنوع من زيت الزيتون التونسي والطفَال (الصلصال التونسي) يعوضان الشامبو ومستحضرات التجميل الكيميائية المغلفة بالبلاستيك.',
    },
    steps: {
      fr: [
        'Remplacer les gels synthétiques par un pain de Saboun Akhdar artisanal.',
        'Préparer un masque capillaire au Tfal mélangé à de l\'eau de fleur d\'oranger.',
        'Utiliser de l\'huile d\'amande douce locale en soin hydratant.',
      ],
      ar: [
        'تعويض هواء الدوش الكيميائي بقطعة صابون أخضر تقليدي.',
        'إعداد خلطة الطفَال للحد من القشرة وتقوية الشعر.',
        'الترطيب بماء الزهر التونسي الطبيعي.',
      ],
    },
    climateImpact: {
      fr: 'Élimine 24 bouteilles en plastique par personne et par an.',
      ar: 'يقضي على 24 قارورة بلاستيكية لكل شخص سنوياً.',
    },
    image: sabounImg,
    difficulty: 'facile',
  },
];

export const culturalRewards: CulturalReward[] = [
  {
    id: 'rew-theatre-1',
    title: {
      fr: 'Pièce de Théâtre "El Boussla" (البوصلة)',
      ar: 'مسرحية "البوصلة" - المسرح البلدي بتونس',
    },
    type: 'theatre',
    location: { fr: 'Théâtre Municipal de Tunis (Avenue Habib Bourguiba)', ar: 'المسرح البلدي بتونس (شارع الحبيب بورقيبة)' },
    date: { fr: 'Samedi 15 Août 2026 - 20h30', ar: 'السبت 15 أوت 2026 - 20:30' },
    pointsRequired: 300,
    discountPercentage: 100,
    originalPriceTND: 35,
    image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=800&q=80',
    organizer: { fr: 'Théâtre Municipal de Tunis & Ministère de la Culture', ar: 'المسرح البلدي بتونس ووزارة الشؤون الثقافية' },
    description: {
      fr: 'Une comédie dramatique poignante sur la mémoire de la Médina et l\'harmonie avec la nature. Billet d\'entrée 100% offert contre 300 Éco-Points !',
      ar: 'عرض مسرحي رائع حول ذاكرة المدينة العتيقة والتناغم مع الطبيعة. تذكرة دمج مجانية 100% مقابل 300 نقطة بيئية!',
    },
    seatsRemaining: 14,
  },
  {
    id: 'rew-carthage-2',
    title: {
      fr: 'Festival Int. de Carthage : Soirée Patrimoine & Jazz',
      ar: 'مهرجان قرطاج الدولي: سهرة التراث والجاز',
    },
    type: 'festival',
    location: { fr: 'Théâtre Antique de Carthage', ar: 'المسرح الأثري بقرطاج' },
    date: { fr: 'Vendredi 22 Août 2026 - 21h00', ar: 'الجمعة 22 أوت 2026 - 21:00' },
    pointsRequired: 450,
    discountPercentage: 50,
    originalPriceTND: 60,
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
    organizer: { fr: 'Comité du Festival International de Carthage', ar: 'إدارة مهرجان قرطاج الدولي' },
    description: {
      fr: 'Découvrez la fusion entre le Malouf tunisien et les rythmes afro-jazz dans le cadre majestueux du théâtre antique. 50% de réduction garantie.',
      ar: 'اكتشف الامتزاج بين المالوف التونسي وإيقاعات الجاز في المسرح الأثري بقرطاج. تخفيض 50% مضمون بنقاطك.',
    },
    seatsRemaining: 28,
  },
  {
    id: 'rew-bardo-3',
    title: {
      fr: 'Pass Pass-Culturel : Musée National du Bardo',
      ar: 'تذكرة دخول: المتحف الوطني بباردو',
    },
    type: 'museum',
    location: { fr: 'Musée du Bardo, Le Bardo, Tunis', ar: 'المتحف الوطني بباردو، تونس' },
    date: { fr: 'Valable tout le mois d\'Août 2026', ar: 'صالحة طيلة شهر أوت 2026' },
    pointsRequired: 200,
    discountPercentage: 100,
    originalPriceTND: 15,
    image: 'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=800&q=80',
    organizer: { fr: 'Agence de Mise en Valeur du Patrimoine (AMVPPC)', ar: 'وكالة إحياء التراث والتنمية الثقافية' },
    description: {
      fr: 'Visite exclusive de la plus grande collection de mosaïques romaines du monde, y compris l\'espace Mosaïque Écologique et Agricole antique.',
      ar: 'زيارة خاصة لأكبر مجموعة فسيفساء رومانية في العالم، بما في ذلك جناح الفسيفساء الفلاحية القديمة.',
    },
    seatsRemaining: 50,
  },
  {
    id: 'rew-hammamet-4',
    title: {
      fr: 'Festival Int. de Hammamet : Concert Stambali & Oud',
      ar: 'مهرجان الحمامات الدولي: حفل الإسطمبالي والعود',
    },
    type: 'festival',
    location: { fr: 'Centre Culturel International de Hammamet (Dar Sébastian)', ar: 'المركز الثقافي الدولي بالحمامات (دار سيباستيان)' },
    date: { fr: 'Mercredi 26 Août 2026 - 21h00', ar: 'الأربعاء 26 أوت 2026 - 21:00' },
    pointsRequired: 350,
    discountPercentage: 40,
    originalPriceTND: 45,
    image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80',
    organizer: { fr: 'Maison de la Culture Hammamet', ar: 'دار الثقافة بالحمامات' },
    description: {
      fr: 'Un voyage sonore magique au bord de la mer dans les jardins de Dar Sébastian.',
      ar: 'رحلة موسيقية ساحرة على ضفاف البحر في حدائق دار سيباستيان بالحمامات.',
    },
    seatsRemaining: 19,
  },
  {
    id: 'rew-eljem-5',
    title: {
      fr: 'Nuits Symphoniques à l\'Amphithéâtre d\'El Jem',
      ar: 'الليالي السمفونية بالقصر الروماني بالجم',
    },
    type: 'heritage',
    location: { fr: 'Amphithéâtre Romain d\'El Jem, Mahdia', ar: 'القصر الروماني بالجم، المهدية' },
    date: { fr: 'Samedi 29 Août 2026 - 21h30', ar: 'السبت 29 أوت 2026 - 21:30' },
    pointsRequired: 400,
    discountPercentage: 50,
    originalPriceTND: 50,
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
    organizer: { fr: 'Festival International de Musique Symphonique d\'El Jem', ar: 'المهرجان الدولي للموسيقى السمفونية بالجم' },
    description: {
      fr: 'Concert symphonique dans un colisée romain éclairé aux mille bougies.',
      ar: 'حفل سمفوني بداخل القصر الروماني بالجم المضاء بآلاف الشموع الطبيعية.',
    },
    seatsRemaining: 10,
  },
];

export const marketplaceProducts: Product[] = [
  {
    id: 'prod-solar-1',
    name: {
      fr: 'Kit Panneau Solaire Autonome 3kWp Khatawa-Solar',
      ar: 'طقم لوحات طاقة شمسية مستقلة 3 كيلوواط',
    },
    category: 'solar',
    priceTND: 1890,
    bonusPoints: 250,
    rating: 4.9,
    reviewsCount: 38,
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
    description: {
      fr: 'Système complet photovoltaïque haute performance adapté au climat tunisien. Inclut onduleur hybride, panneaux monocristallins et pose garantie par technicien certifié STEG.',
      ar: 'نظام كهرودوئي كامل عالي الكفاءة مصمم للمناخ التونسي. يشمل محول هجين ولوحات شمسية مع تركيب معتمد.',
    },
    ecoBenefits: {
      fr: 'Économise jusqu\'à 80% de votre facture d\'électricité mensuelle et évite 2,4 tonnes de CO2/an.',
      ar: 'يوفر حتى 80% من فاتورة الكهرباء الشهرية ويقلل 2.4 طن من ثاني أكسيد الكربون سنوياً.',
    },
    inStock: true,
    artisanOrBrand: { fr: 'EcoSol Tunisie Partner', ar: 'شريك إيكوسول تونس' },
    commissionPercent: 5,
  },
  {
    id: 'prod-solar-2',
    name: {
      fr: 'Chauffe-eau Solaire Inox 200 Litres Cap-Bon',
      ar: 'سخان ماء شمسي غير قابل للصدأ 200 لتر',
    },
    category: 'solar',
    priceTND: 1250,
    bonusPoints: 180,
    rating: 4.8,
    reviewsCount: 52,
    image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=800&q=80',
    description: {
      fr: 'Capteur solaire thermique haute efficacité avec ballon en acier inoxydable. Eau chaude sanitaire gratuite toute l\'année.',
      ar: 'سخان ماء شمسي حراري بخزان من الفولاذ المقاوم للصدأ. ماء ساخن مجاني طيلة السنة.',
    },
    ecoBenefits: {
      fr: 'Indépendance thermique totale du printemps à l\'automne.',
      ar: 'استقلالية حرارية كاملة من الربيع إلى الخريف.',
    },
    inStock: true,
    artisanOrBrand: { fr: 'Solaire Tunisie Cap Bon', ar: 'سولار تونس الوطن القبلي' },
    commissionPercent: 5,
  },
  {
    id: 'prod-build-1',
    name: {
      fr: 'Palette 500 Briques Terre Compressée (BTC)',
      ar: 'مجموعة 500 آجر تراب مكبوس للبناء البيئي',
    },
    category: 'construction',
    priceTND: 420,
    bonusPoints: 70,
    rating: 4.9,
    reviewsCount: 19,
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80',
    description: {
      fr: 'Briques d\'argile locale stabilisées sans cuisson. Excellente isolation acoustique et régulation thermique naturelle pour votre maison.',
      ar: 'آجر من الطين التونسي المحلي المكبوس بدون حرق. عزل حراري وصوتي ممتازة للبيوت.',
    },
    ecoBenefits: {
      fr: 'Énergie grise divisée par 10 par rapport à la brique rouge cuite.',
      ar: 'طاقة تصنيع أقل بـ 10 مرات مقارنة بالأجر الأحمر المقلي.',
    },
    inStock: true,
    artisanOrBrand: { fr: 'Terre Bâtisse Zaghouan', ar: 'تير باتيس زغوان' },
    commissionPercent: 4,
  },
  {
    id: 'prod-build-2',
    name: {
      fr: 'Sac 25kg Chaux Hydraulique Naturelle NHL-3.5',
      ar: 'كيس 25 كغ جيّر طبيعي للبناء وطلاء الجدران',
    },
    category: 'construction',
    priceTND: 48,
    bonusPoints: 15,
    rating: 4.7,
    reviewsCount: 29,
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    description: {
      fr: 'Chaux naturelle respirante antibactérienne idéale pour les enduits intérieurs et extérieurs traditionnels (Jiir).',
      ar: 'جير طبيعي صحي ومطهر ممتاز للطلاء التقليدي الخارجي والداخلي للبيوت التونسية.',
    },
    ecoBenefits: {
      fr: 'Assainit l\'air intérieur et empêche l\'humidité et les moisissures.',
      ar: 'ينقي الهواء الداخلي ويمنع الرطوبة والتعفن.',
    },
    inStock: true,
    artisanOrBrand: { fr: 'Chaux du Sud Gabès', ar: 'جير الجنوب قابس' },
    commissionPercent: 5,
  },
  {
    id: 'prod-craft-1',
    name: {
      fr: 'Jarre en Poterie de Sejnane (Patrimoine UNESCO)',
      ar: 'جرة فخار سجنان مصنوعة يدويًا (تراث يونيسكو)',
    },
    category: 'artisanal',
    priceTND: 65,
    bonusPoints: 25,
    rating: 5.0,
    reviewsCount: 64,
    image: jarraImg,
    description: {
      fr: 'Modelée à la main par les femmes potières de Sejnane selon des techniques vieilles de 3000 ans. Décorée aux pigments naturels d\'entisque.',
      ar: 'مصنوعة يدوياً من طرف حرفيات سجنان بأساليب تمتد لـ 3000 سنة ومزخرفة بملونات نباتية طبيعية.',
    },
    ecoBenefits: {
      fr: 'Soutien direct à l\'autonomie des femmes potières de Sejnane et zéro plastique.',
      ar: 'دعم مباشر لحرفيات سجنان ومنتج طبيعي 100% بدون بلاستيك.',
    },
    inStock: true,
    artisanOrBrand: { fr: 'Coopérative Potières de Sejnane', ar: 'تعاونية حرفيات سجنان' },
    commissionPercent: 6,
  },
  {
    id: 'prod-craft-2',
    name: {
      fr: 'Pack Zéro Déchet : Saboun Akhdar + Tfal Pur (1kg)',
      ar: 'مجموعة النظافة الطبيعية: صابون أخضر وطفال نقي (1 كغ)',
    },
    category: 'artisanal',
    priceTND: 32,
    bonusPoints: 12,
    rating: 4.9,
    reviewsCount: 88,
    image: sabounImg,
    description: {
      fr: 'Savon vert 100% huile d\'olive tunisienne cuit au chaudron et sachet de Tfal naturel aux vertus purifiantes.',
      ar: 'صابون أخضر طبيعي 100% بزيت الزيتون التونسي مع طفَال نقّي من جبال تونس.',
    },
    ecoBenefits: {
      fr: 'Biodégradable à 100%, emballage réutilisable en lin.',
      ar: 'قابلة للتحلل الطبيعي 100% مع غلاف قماشي قابل للاستعمال.',
    },
    inStock: true,
    artisanOrBrand: { fr: 'Savonnerie Bio Sfax', ar: 'معصرة وصابونية صفاقس' },
    commissionPercent: 5,
  },
  {
    id: 'prod-craft-3',
    name: {
      fr: 'Couffin Traditionnel Tressé en Alfa & Bois d\'Olivier',
      ar: 'قفة تقليدية من الحلفاء مع ملاعق خشب الزيتون',
    },
    category: 'artisanal',
    priceTND: 28,
    bonusPoints: 10,
    rating: 4.8,
    reviewsCount: 41,
    image: 'https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=800&q=80',
    description: {
      fr: 'Le couffin tunisien classique réinventé pour vos courses écologiques au marché (Souk).',
      ar: 'القفة التونسية الأصيلة المصنوعة يدوياً من الحلفاء للتسوق البيئي في السوق.',
    },
    ecoBenefits: {
      fr: 'Remplace définitivement les sacs plastiques à usage unique.',
      ar: 'تعوض الأكياس البلاستيكية كلياً.',
    },
    inStock: true,
    artisanOrBrand: { fr: 'Artisanat Kasserine & Cap Bon', ar: 'حرفي القصرين والوطن القبلي' },
    commissionPercent: 5,
  },
];

export const workshopsList: Workshop[] = [
  {
    id: 'ws-cosmétique-1',
    title: {
      fr: 'Atelier DIY Cosmétiques Naturels : Tfal, Huiles & Sérums',
      ar: 'ورشة تطبيقة: صناعة مستحضرات التجميل الطبيعية (الطفال والزيوت)',
    },
    category: 'cosmetic',
    instructor: { fr: 'Dr. Sonia Ben Salem (Biologiste)', ar: 'د. سنية بن سالم (أخصائية بيولوجيا)' },
    priceTND: 85,
    durationHours: 3.5,
    bonusPoints: 50,
    city: { fr: 'Tunis (La Marsa)', ar: 'تونس (المرسى)' },
    date: 'Samedi 22 Août 2026 (09h30 - 13h00)',
    seatsTotal: 12,
    seatsBooked: 8,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
    description: {
      fr: 'Apprenez à confectionner vos propres crèmes et masques à base de Tfal tunisien, huile de pépins de figue de barbarie et distillat de fleur d\'oranger. Repartez avec vos 3 créations !',
      ar: 'تعلمي وتعلّم صناعة الكريمات والأقنعة من الطفَال التونسي وزيت الهندي وماء الزهر. تغادر الورشة بـ 3 منتجات من صنع يديك!',
    },
    learningOutcome: {
      fr: 'Formuler un shampoing solide bio, un sérum anti-âge et un masque purifiant.',
      ar: 'تركيب شامبو صلب حيوي، سيروم مضاد للتجاعيد وقناع منقي.',
    },
  },
  {
    id: 'ws-cleaning-2',
    title: {
      fr: 'Atelier DIY Produits de Nettoyage Éco : Saboun Akhdar & Savon Noir',
      ar: 'ورشة تطبيقية: صناعة منتجات التنظيف البيئية والمنزلية',
    },
    category: 'cleaning',
    instructor: { fr: 'Karim Trabelsi (Maître Savonnier)', ar: 'كريم الطرابلسي (حرفي صابون)' },
    priceTND: 65,
    durationHours: 3,
    bonusPoints: 40,
    city: { fr: 'Sousse (Sahloul)', ar: 'سوسة (سهلول)' },
    date: 'Dimanche 23 Août 2026 (10h00 - 13h00)',
    seatsTotal: 15,
    seatsBooked: 11,
    image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=800&q=80',
    description: {
      fr: 'Fabrication artisanale de lessive maison au savon d\'olive, nettoyant multi-surfaces au vinaigre de grenade et produit vaisselle écologique.',
      ar: 'صناعة سائل الغسيل المنزلي بصابون الزيتون، ومطهر الأسطح بخل الرمان ومنظف الأواني البيئي.',
    },
    learningOutcome: {
      fr: 'Remplacer 100% des détergents chimiques ménagers par des formules économiques.',
      ar: 'تعويض 100% من المنظفات الكيميائية المنزلية بخلطات اقتصادية.',
    },
  },
  {
    id: 'ws-build-3',
    title: {
      fr: 'Masterclass : Enduits à la Chaux & Terre Crue pour l\'Habitat',
      ar: 'دورة احترافية: طلاء الجيّر والتراب المكبوس للبناء البيئي',
    },
    category: 'construction',
    instructor: { fr: 'Arch. Walid Karray (Spécialiste Bioclimatique)', ar: 'المعماري وليد الكراي (مختص معمار بيئي)' },
    priceTND: 140,
    durationHours: 6,
    bonusPoints: 100,
    city: { fr: 'Nabeul (Hammamet East)', ar: 'نابل (الحمامات)' },
    date: 'Samedi 29 Août 2026 (09h00 - 16h00)',
    seatsTotal: 10,
    seatsBooked: 6,
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    description: {
      fr: 'Formation sur chantier école : préparation du mortier de chaux, application du Jiir traditionnel et finitions décoratives respirantes.',
      ar: 'تدريب ميداني: إعداد ملاط الجيّر والطلاء بالجيّر التقليدي واللمسات الزخرفية للبيوت.',
    },
    learningOutcome: {
      fr: 'Capacité à réaliser soi-même la rénovation écologique de ses murs.',
      ar: 'القدرة على ترميم وجدران بيتك بأسلوب بيئي بنفسك.',
    },
  },
];

export const communityPosts: CommunityPost[] = [
  {
    id: 'post-1',
    author: 'Sarra Chaabane',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    city: 'Nabeul',
    actionTitle: {
      fr: 'a nettoyé son Majel et récolté 300L d\'eau de pluie !',
      ar: 'قامت بتنظيف مجلها وجمعت 300 لتر من ماء المطر!',
    },
    pointsEarned: 120,
    co2SavedKg: 450,
    timeAgo: { fr: 'Il y a 2 heures', ar: 'منذ ساعتين' },
    likes: 42,
    comments: 8,
    image: majelImg,
    verified: true,
  },
  {
    id: 'post-2',
    author: 'Youssef Trabelsi',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    city: 'Kairouan',
    actionTitle: {
      fr: 'a installé un kit solaire Khatawa 3kWp sur son toit.',
      ar: 'قام بتركيب طقم طاقة شمسية 3 كيلوواط على سطحه.',
    },
    pointsEarned: 250,
    co2SavedKg: 890,
    timeAgo: { fr: 'Il y a 5 heures', ar: 'منذ 5 ساعات' },
    likes: 89,
    comments: 15,
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
    verified: true,
  },
  {
    id: 'post-3',
    author: 'Meriem Ben Ammar',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    city: 'Sfax',
    actionTitle: {
      fr: 'a fabriqué 2kg de Saboun Akhdar naturel en atelier.',
      ar: 'صنعت 2 كغ من الصابون الأخضر الطبيعي في الورشة.',
    },
    pointsEarned: 50,
    co2SavedKg: 80,
    timeAgo: { fr: 'Hier', ar: 'البارحة' },
    likes: 64,
    comments: 6,
    verified: true,
  },
];
