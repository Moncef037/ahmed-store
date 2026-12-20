export interface ProductColor {
  name: string;
  hex: string;
  image: string;
}

export interface ProductBundle {
  id: string;
  label: string;
  price: number;
  qty: number;
  badge?: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: 'classic-sport' | 'winter-jak' | 'jogging' | 'bundles';
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  sizes: string[];
  colors: ProductColor[];
  bundles?: ProductBundle[];
  descriptionLines: string[];
  hasFabricDetail?: boolean;
}

export interface CategoryItem {
  id: 'all' | Product['category'];
  name: string;
  sublabel: string;
}

export const CATEGORIES: CategoryItem[] = [
  { id: 'all', name: 'كل المنتجات', sublabel: 'انقر للاختيار' },
  { id: 'classic-sport', name: 'كلاسيك سبور', sublabel: 'انقر للاختيار' },
  { id: 'winter-jak', name: 'أطقم شتوية', sublabel: 'انقر للاختيار' },
  { id: 'jogging', name: 'جوغينغ و سبور', sublabel: 'انقر للاختيار' },
  { id: 'bundles', name: 'عروض خاصة', sublabel: 'انقر للاختيار' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    slug: 'ensvctr',
    title: 'انصومبل كلاسيك سبور ثلاث قطع 🌟',
    subtitle: 'قماش مريح و أنيق للخرجات اليومية و المناسبات',
    category: 'classic-sport',
    price: 6500,
    rating: 5.0,
    reviewCount: 48,
    images: [
      '/images/classic-mandarin-black.jpg',
      '/images/beige-bomber-set.jpg',
      '/images/navy-flatlay.jpg',
      '/images/ensemble-grey.jpg',
      '/images/ensemble-green.jpg',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'noir', hex: '#111827', image: '/images/classic-mandarin-black.jpg' },
      { name: 'bleu marine', hex: '#14213D', image: '/images/navy-flatlay.jpg' },
      { name: 'beige', hex: '#D6CFC2', image: '/images/beige-bomber-set.jpg' },
      { name: 'bleu vert', hex: '#1D5B79', image: '/images/ensemble-4piece-combo.jpg' },
      { name: 'gris souris', hex: '#6B7280', image: '/images/ensemble-grey.jpg' },
    ],
    bundles: [
      { id: 'b1', label: 'انصومبل واحد 650 الف', price: 6500, qty: 1 },
      { id: 'b2', label: 'زوج ب 12000 da (توصيل أرخص)', price: 12000, qty: 2, badge: 'وفر 1000 دج' },
    ],
    descriptionLines: [
      'الجديد من Ahmed Store',
      'انصومبل ثلاث قطع كلاسيك سبور (قمجة + سروال + تريكو) ✅',
      'سعر 650 الف | زوج 12000 da',
      'لباس للخرجات اليومية، خدمة، جامعة و حتا مناسبة ولا خطبة',
      'قماش رطب ماشي حرش و يخليك مرتاح طول النهار',
    ],
    hasFabricDetail: true,
  },
  {
    id: '2',
    slug: 'jak',
    title: '🌟 Ensemble Jak 3 piece',
    subtitle: 'قماش خشين و مقطن . حطة و يدفي في نفس الوقت',
    category: 'winter-jak',
    price: 6900,
    oldPrice: 7800,
    rating: 5.0,
    reviewCount: 36,
    images: [
      '/images/ensemble-green.jpg',
      '/images/camel-winter-set.jpg',
      '/images/ensemble-black.jpg',
      '/images/ensemble-navy.jpg',
      '/images/fabric-detail.jpg',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'vert bouteille', hex: '#14532D', image: '/images/ensemble-green.jpg' },
      { name: 'noir', hex: '#111827', image: '/images/ensemble-black.jpg' },
      { name: 'camel', hex: '#A98467', image: '/images/camel-winter-set.jpg' },
      { name: 'bleu marine', hex: '#1E3A5F', image: '/images/ensemble-navy.jpg' },
      { name: 'gris nardo', hex: '#64748B', image: '/images/slate-double-zip.jpg' },
    ],
    descriptionLines: [
      'بتقنية MOLTONI HP الفاخرة ✨',
      'قماش كثيف وخشن نوعاً ما — متين ومقاوم للاستهلاك',
      'مقطن من الداخل دافئ ومريح على الجلد طوال اليوم',
      'لقفالي كرومي متين وعالي الجودة مع ثبات عالي للون',
    ],
    hasFabricDetail: true,
  },
  {
    id: '3',
    slug: 'classique-sport-3-piece-beige',
    title: 'Classique sport 3 piece 🌟',
    subtitle: 'تصميم عصري بلون بيج أنيق يناسب كل الأوقات',
    category: 'classic-sport',
    price: 6500,
    rating: 5.0,
    reviewCount: 29,
    images: [
      '/images/beige-bomber-set.jpg',
      '/images/classic-mandarin-black.jpg',
      '/images/navy-flatlay.jpg',
      '/images/ensemble-grey.jpg',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'beige', hex: '#D6CFC2', image: '/images/beige-bomber-set.jpg' },
      { name: 'noir', hex: '#111827', image: '/images/classic-mandarin-black.jpg' },
      { name: 'bleu marine', hex: '#14213D', image: '/images/navy-flatlay.jpg' },
    ],
    bundles: [
      { id: 'b1', label: 'قطعة واحدة (3 قطع)', price: 6500, qty: 1 },
      { id: 'b2', label: 'عرض الزوج (طقمين)', price: 12000, qty: 2, badge: 'الأكثر طلباً' },
    ],
    descriptionLines: [
      'انصومبل كلاسيك سبور ثلاث قطع (فيستا + سروال + تريكو قطني)',
      'قصة عصرية مضبوطة و مريحة للحركة',
      'خياطة متينة و تشطيب عالي الجودة',
    ],
  },
  {
    id: '4',
    slug: 'ensemble-3-piece-the-champ',
    title: 'Ensemble 3 piece (the champ 🌟)',
    subtitle: 'نسخة فاخرة مع تفاصيل أزرار معدنية و قماش راقي',
    category: 'classic-sport',
    price: 6800,
    oldPrice: 7800,
    rating: 5.0,
    reviewCount: 41,
    images: [
      '/images/ensemble-grey.jpg',
      '/images/slate-double-zip.jpg',
      '/images/navy-flatlay.jpg',
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'gris souris', hex: '#6B7280', image: '/images/ensemble-grey.jpg' },
      { name: 'noir', hex: '#111827', image: '/images/classic-mandarin-black.jpg' },
      { name: 'bleu marine', hex: '#14213D', image: '/images/navy-flatlay.jpg' },
    ],
    descriptionLines: [
      'تشكيلة The Champ الحصرية للرجال',
      'يشمل جاكيت أنيق + سروال كلاسيك سبور + تيشرت أبيض قطن 100%',
      'مناسب للعمل، الجامعة و المناسبات',
    ],
  },
  {
    id: '5',
    slug: 'ensemble-4-piece-hiver',
    title: 'Ensemble jak 4 piece 🎁',
    subtitle: 'فيستا + سروال + زوج تريكوات دومي كول مجاناً',
    category: 'bundles',
    price: 6900,
    oldPrice: 8400,
    rating: 5.0,
    reviewCount: 64,
    images: [
      '/images/winter-4piece-sweaters.jpg',
      '/images/ensemble-rack.jpg',
      '/images/ensemble-green.jpg',
      '/images/fabric-detail.jpg',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'vert olive', hex: '#4B5842', image: '/images/winter-4piece-sweaters.jpg' },
      { name: 'bleu marine', hex: '#14213D', image: '/images/ensemble-navy.jpg' },
      { name: 'noir', hex: '#111827', image: '/images/ensemble-black.jpg' },
    ],
    descriptionLines: [
      'عرض الموسم من Ahmed Store 🔥',
      'انصومبل أنيق دافئ + زوج تريكوات دومي كول (أبيض و أسود) هدية',
      'قماش مقطن فاخر يحافظ على الدفء و الأناقة في الشتاء',
    ],
    hasFabricDetail: true,
  },
  {
    id: '6',
    slug: 'jogging-surpiqure-oversize',
    title: 'Jogging surpiqûre oversize 2026 🌟',
    subtitle: 'جوغينغ أوفرسايز بخياطة بارزة و قصة ستريت وير',
    category: 'jogging',
    price: 6800,
    rating: 5.0,
    reviewCount: 22,
    images: [
      '/images/jogging-beige.jpg',
      '/images/olive-jogging-set.jpg',
      '/images/fabric-detail.jpg',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'beige', hex: '#D6CFC2', image: '/images/jogging-beige.jpg' },
      { name: 'vert sauge', hex: '#7A8471', image: '/images/olive-jogging-set.jpg' },
    ],
    descriptionLines: [
      'جوغينغ أوفرسايز موديل 2026 بتفاصيل Surpiqûre سوداء بارزة',
      'قماش مولتون قطني سميك و ناعم من الداخل',
      'سحاب أمامي متين و جيوب عملية',
    ],
    hasFabricDetail: true,
  },
  {
    id: '7',
    slug: 'ensemble-moulten-hiver-3p',
    title: 'انصومبل مقطن (فيستا + سروال + تريكو مجاني 🎁)',
    subtitle: 'دفء الشتاء مع أناقة الكلاسيك سبور',
    category: 'winter-jak',
    price: 6900,
    oldPrice: 8400,
    rating: 5.0,
    reviewCount: 53,
    images: [
      '/images/camel-winter-set.jpg',
      '/images/ensemble-green.jpg',
      '/images/fabric-detail.jpg',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'camel', hex: '#A98467', image: '/images/camel-winter-set.jpg' },
      { name: 'vert bouteille', hex: '#14532D', image: '/images/ensemble-green.jpg' },
      { name: 'noir', hex: '#111827', image: '/images/ensemble-black.jpg' },
    ],
    descriptionLines: [
      'انصومبل شتوي مقطن ثلاث قطع بتصميم عصري',
      'يشمل فيستا مبطنة + سروال متناسق + تريكو دومي كول مجاني',
      'متوفر بجميع المقاسات مع التوصيل السريع لـ 58 ولاية',
    ],
    hasFabricDetail: true,
  },
  {
    id: '8',
    slug: 'classique-sport-double-zip',
    title: 'Classique sport double zip 🌟 3 piece',
    subtitle: 'سحاب مزدوج عصري بلمسة شبابية أنيقة',
    category: 'classic-sport',
    price: 6800,
    rating: 5.0,
    reviewCount: 19,
    images: [
      '/images/slate-double-zip.jpg',
      '/images/beige-bomber-set.jpg',
      '/images/classic-mandarin-black.jpg',
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'gris ardoise', hex: '#4B5563', image: '/images/slate-double-zip.jpg' },
      { name: 'beige', hex: '#D6CFC2', image: '/images/beige-bomber-set.jpg' },
      { name: 'noir', hex: '#111827', image: '/images/classic-mandarin-black.jpg' },
    ],
    descriptionLines: [
      'انصومبل بسحاب مزدوج (Double Zip) عملي و أنيق',
      'قماش ثابت لا يتجعد بسهولة و مناسب للارتداء اليومي',
    ],
  },
  {
    id: '9',
    slug: 'ensemble-3-pieces-moltoni',
    title: 'Ensemble 3 Pièces بقماش مقطن فاخر',
    subtitle: 'خامة عالية الجودة تحافظ على الشكل و اللون',
    category: 'winter-jak',
    price: 6900,
    rating: 5.0,
    reviewCount: 31,
    images: [
      '/images/navy-flatlay.jpg',
      '/images/ensemble-navy.jpg',
      '/images/fabric-detail.jpg',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'bleu marine', hex: '#14213D', image: '/images/navy-flatlay.jpg' },
      { name: 'gris souris', hex: '#6B7280', image: '/images/ensemble-grey.jpg' },
    ],
    descriptionLines: [
      'طقم 3 قطع شتوي مقطن فائق النعومة من الداخل',
      'مثالي للأجواء الباردة مع إطلالة رسمية غير متكلفة',
    ],
    hasFabricDetail: true,
  },
  {
    id: '10',
    slug: 'pack-duo-hiver-4p',
    title: 'انصومبل انيق دافئ + زوج تريكوات دومي كول مجانا 🎁',
    subtitle: 'عرض التوفير: 5 ألوان فاخرة للتنسيق اليومي',
    category: 'bundles',
    price: 6900,
    oldPrice: 8400,
    rating: 5.0,
    reviewCount: 44,
    images: [
      '/images/ensemble-rack.jpg',
      '/images/winter-4piece-sweaters.jpg',
      '/images/camel-winter-set.jpg',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'noir', hex: '#111827', image: '/images/ensemble-rack.jpg' },
      { name: 'bleu vert', hex: '#1D5B79', image: '/images/ensemble-4piece-combo.jpg' },
      { name: 'beige', hex: '#D6CFC2', image: '/images/beige-bomber-set.jpg' },
    ],
    bundles: [
      { id: 'b1', label: 'طقم واحد (4 قطع كاملة)', price: 6900, qty: 1 },
      { id: 'b2', label: 'طقمين (8 قطع كاملة)', price: 12900, qty: 2, badge: 'وفر 900 دج' },
    ],
    descriptionLines: [
      'احصل على فيستا + سروال + تريكوين دومي كول (أبيض + أسود)',
      'تشكيلة متكاملة للتنسيق اليومي بأعلى جودة',
    ],
    hasFabricDetail: true,
  },
  {
    id: '11',
    slug: 'ensemble-noir-officiel',
    title: 'انصومبل أسود كلاسيكي ثلاث قطع',
    subtitle: 'إطلالة رجالية راقية باللون الأسود الملكي',
    category: 'classic-sport',
    price: 6500,
    oldPrice: 7500,
    rating: 5.0,
    reviewCount: 37,
    images: [
      '/images/ensemble-black.jpg',
      '/images/classic-mandarin-black.jpg',
      '/images/ensemble-grey.jpg',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'noir', hex: '#111827', image: '/images/ensemble-black.jpg' },
      { name: 'gris souris', hex: '#6B7280', image: '/images/ensemble-grey.jpg' },
    ],
    descriptionLines: [
      'طقم أسود كلاسيك سبور يناسب كل المناسبات',
      'ياقة مرتفعة أنيقة و سروال مريح برباط مخفي',
    ],
  },
  {
    id: '12',
    slug: 'jogging-street-comfort',
    title: 'طقم جوغينغ قطني مريح للخرجات الرياضية',
    subtitle: 'خفة و حرية حركة مع قصة أوفرسايز عصرية',
    category: 'jogging',
    price: 5900,
    oldPrice: 6800,
    rating: 5.0,
    reviewCount: 15,
    images: [
      '/images/olive-jogging-set.jpg',
      '/images/jogging-beige.jpg',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'vert sauge', hex: '#7A8471', image: '/images/olive-jogging-set.jpg' },
      { name: 'beige', hex: '#D6CFC2', image: '/images/jogging-beige.jpg' },
    ],
    descriptionLines: [
      'طقم رياضي عصري مناسب للخرجات اليومية و السفر',
      'قطن 100% ناعم على البشرة و قابل للتنفس',
    ],
  },
];
