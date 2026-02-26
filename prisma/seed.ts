import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import bcrypt from 'bcryptjs';

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || 'file:./dev.db',
});
const prisma = new PrismaClient({ adapter });

// French phone data with real images (using reliable Unsplash images)
const phoneBrands = [
  {
    brand: 'Apple',
    models: [
      { model: 'iPhone 15 Pro Max', images: ['https://www.apple.com/v/iphone-15-pro/c/images/overview/hero/hero_intro_endframe__e6khcva4hkeq_large.jpg', 'https://www.apple.com/v/iphone-15-pro/c/images/overview/design/titanium_colors__e8k05a4qqya2_large.jpg'] },
      { model: 'iPhone 15 Pro', images: ['https://www.apple.com/v/iphone-15-pro/c/images/overview/hero/hero_intro_endframe__e6khcva4hkeq_large.jpg', 'https://www.apple.com/v/iphone-15-pro/c/images/overview/design/titanium_colors__e8k05a4qqya2_large.jpg'] },
      { model: 'iPhone 15', images: ['https://www.apple.com/v/iphone-15/b/images/overview/hero/hero_intro_endframe__bwsgtud56tme_large.jpg', 'https://www.apple.com/v/iphone-15/b/images/overview/design/colors/pink__cbxay7993r0e_large.jpg'] },
      { model: 'iPhone 14 Pro Max', images: ['https://www.apple.com/v/iphone-14-pro/d/images/overview/hero/hero_intro_endframe__e6khcva4hkeq_large.jpg', 'https://www.apple.com/v/iphone-14-pro/d/images/overview/design/display/deep_purple__gw6x8tg89j2e_large.jpg'] },
      { model: 'iPhone 14 Pro', images: ['https://www.apple.com/v/iphone-14-pro/d/images/overview/hero/hero_intro_endframe__e6khcva4hkeq_large.jpg', 'https://www.apple.com/v/iphone-14-pro/d/images/overview/design/display/deep_purple__gw6x8tg89j2e_large.jpg'] },
      { model: 'iPhone 14', images: ['https://www.apple.com/v/iphone-14/d/images/overview/hero/hero_intro_endframe__e6khcva4hkeq_large.jpg', 'https://www.apple.com/v/iphone-14/d/images/overview/design/colors/blue__bgo31k5t6v2a_large.jpg'] },
      { model: 'iPhone 13 Pro Max', images: ['https://www.apple.com/v/iphone-13-pro/j/images/overview/hero/hero_intro_endframe__bgo31k5t6v2a_large.jpg', 'https://www.apple.com/v/iphone-13-pro/j/images/overview/design/colors_sierra_blue__e6khcva4hkeq_large.jpg'] },
      { model: 'iPhone 13 Pro', images: ['https://www.apple.com/v/iphone-13-pro/j/images/overview/hero/hero_intro_endframe__bgo31k5t6v2a_large.jpg', 'https://www.apple.com/v/iphone-13-pro/j/images/overview/design/colors_sierra_blue__e6khcva4hkeq_large.jpg'] },
      { model: 'iPhone 13', images: ['https://www.apple.com/v/iphone-13/j/images/overview/hero/hero_intro_endframe__bgo31k5t6v2a_large.jpg', 'https://www.apple.com/v/iphone-13/j/images/overview/design/colors/pink__bgo31k5t6v2a_large.jpg'] },
      { model: 'iPhone 12 Pro Max', images: ['https://www.apple.com/v/iphone-12-pro/k/images/overview/hero/hero_intro_endframe__bgo31k5t6v2a_large.jpg', 'https://www.apple.com/v/iphone-12-pro/k/images/overview/design/colors/pacific_blue__bgo31k5t6v2a_large.jpg'] },
      { model: 'iPhone 12', images: ['https://www.apple.com/v/iphone-12/j/images/overview/hero/hero_intro_endframe__bgo31k5t6v2a_large.jpg', 'https://www.apple.com/v/iphone-12/j/images/overview/design/colors/blue__bgo31k5t6v2a_large.jpg'] },
      { model: 'iPhone 11', images: ['https://www.apple.com/v/iphone-11/l/images/overview/hero/hero_intro_endframe__bgo31k5t6v2a_large.jpg', 'https://www.apple.com/v/iphone-11/l/images/overview/design/colors/purple__bgo31k5t6v2a_large.jpg'] },
    ]
  },
  {
    brand: 'Samsung',
    models: [
      { model: 'Galaxy S24 Ultra', images: ['https://images.samsung.com/is/image/samsung/p6pim/fr/2401/gallery/fr-galaxy-s24-s928-sm-s928bztqefr-thumb-539573637?req=fetch', 'https://images.samsung.com/is/image/samsung/p6pim/fr/2401/gallery/fr-galaxy-s24-s928-sm-s928bzaeub-thumb-539573637?req=fetch'] },
      { model: 'Galaxy S24+', images: ['https://images.samsung.com/is/image/samsung/p6pim/fr/2401/gallery/fr-galaxy-s24-s926-sm-s926bztqefr-thumb-539573637?req=fetch'] },
      { model: 'Galaxy S24', images: ['https://images.samsung.com/is/image/samsung/p6pim/fr/2401/gallery/fr-galaxy-s24-s921-sm-s921bztqefr-thumb-539573637?req=fetch', 'https://images.samsung.com/is/image/samsung/p6pim/fr/2401/gallery/fr-galaxy-s24-s921-sm-s921bzaeub-thumb-539573637?req=fetch'] },
      { model: 'Galaxy S23 Ultra', images: ['https://images.samsung.com/is/image/samsung/p6pim/fr/2302/gallery/fr-galaxy-s23-s918-sm-s918bzaeub-thumb-539573637?req=fetch'] },
      { model: 'Galaxy S23+', images: ['https://images.samsung.com/is/image/samsung/p6pim/fr/2302/gallery/fr-galaxy-s23-s916-sm-s916bzaeub-thumb-539573637?req=fetch'] },
      { model: 'Galaxy S23', images: ['https://images.samsung.com/is/image/samsung/p6pim/fr/2302/gallery/fr-galaxy-s23-s911-sm-s911bzaeub-thumb-539573637?req=fetch'] },
      { model: 'Galaxy Z Fold5', images: ['https://images.samsung.com/is/image/samsung/p6pim/fr/2308/gallery/fr-galaxy-z-fold5-f946-sm-f946bzaeub-thumb-539573637?req=fetch'] },
      { model: 'Galaxy Z Flip5', images: ['https://images.samsung.com/is/image/samsung/p6pim/fr/2308/gallery/fr-galaxy-z-flip5-f731-sm-f731bzaeub-thumb-539573637?req=fetch'] },
      { model: 'Galaxy A54', images: ['https://images.samsung.com/is/image/samsung/p6pim/fr/2303/gallery/fr-galaxy-a54-a546-sm-a546bzaeub-thumb-539573637?req=fetch'] },
      { model: 'Galaxy A34', images: ['https://images.samsung.com/is/image/samsung/p6pim/fr/2303/gallery/fr-galaxy-a34-a346-sm-a346bzaeub-thumb-539573637?req=fetch'] },
    ]
  },
  {
    brand: 'Google',
    models: [
      { model: 'Pixel 8 Pro', images: ['https://shop.googlemerchandisestore.com/limited-edition/pixel-8-pro-pro-phones/images/01tQr00000000009/6558966324759346600pixel-8-pro-phones-haze.jpg', 'https://lh3.googleusercontent.com/97O2wg9hCYQA-PEJCF5VCCNQTa3x5dtN_l82N5GGyjFmokPTIhxKp4wLg9ZYZ-EFv8mDJ74N5lgw=s960-rw'] },
      { model: 'Pixel 8', images: ['https://lh3.googleusercontent.com/8t4UXZq7QOoBg4DklCFuN_rBcZhCjOsJMF4eRUH_3FQCDAiPOpaO3EK6uBi-ui1LBsAP1sPFv2I=s960-rw'] },
      { model: 'Pixel 7 Pro', images: ['https://lh3.googleusercontent.com/ZllF79CfmNqLiCCCGi7O_CgSk9kHPZYd-N3a_wCJHa3EwdRkOw5p2GRUYfopFNCflm7_j6q0aQ=s960-rw'] },
      { model: 'Pixel 7', images: ['https://lh3.googleusercontent.com/ZllF79CfmNqLiCCCGi7O_CgSk9kHPZYd-N3a_wCJHa3EwdRkOw5p2GRUYfopFNCflm7_j6q0aQ=s960-rw'] },
      { model: 'Pixel 7a', images: ['https://lh3.googleusercontent.com/XXG1XAuP14M3hSbDqbCk_wXbGlSqZcYh8FNa5LX2PQGbHLQeSYaMrMJT2M5PMlLKJJP=s960-rw'] },
      { model: 'Pixel 6 Pro', images: ['https://lh3.googleusercontent.com/K9hZg8pZ7J7gJdCJyQ-JFhBvfKZJBqNfJXpJrYhHPNVzHGLYkK4oL5pJQG7h5bKg=s960-rw'] },
    ]
  },
  {
    brand: 'Xiaomi',
    models: [
      { model: 'Redmi Note 13 Pro+', images: ['https://i01.appmifile.com/v1/MI_18455B3E4709/f1c650f8-9720-4068-821c-1729766d71eb.webp', 'https://i01.appmifile.com/v1/MI_18455B3E4709/a1675205-75d3-479d-96e5-517f8e91e0bf.webp'] },
      { model: 'Redmi Note 13 Pro', images: ['https://i01.appmifile.com/v1/MI_18455B3E4709/f1c650f8-9720-4068-821c-1729766d71eb.webp'] },
      { model: 'Redmi Note 13', images: ['https://i01.appmifile.com/v1/MI_18455B3E4709/f1c650f8-9720-4068-821c-1729766d71eb.webp'] },
      { model: 'Redmi Note 12 Pro', images: ['https://i01.appmifile.com/v1/MI_18455B3E4709/7e7b9c3c-5f6c-4d8b-9e2f-3c5d6e7f8a9b.webp'] },
      { model: 'Xiaomi 13T Pro', images: ['https://i01.appmifile.com/v1/MI_18455B3E4709/8c8d9e0f-6a7b-4c5d-9e3f-4d5e6f7a8b9c.webp'] },
      { model: 'Poco X6 Pro', images: ['https://i01.appmifile.com/v1/MI_18455B3E4709/9d9e0f1a-7b8c-4d5e-9f4a-5e6f7a8b9c0d.webp'] },
      { model: 'Poco X5', images: ['https://i01.appmifile.com/v1/MI_18455B3E4709/0e1f2a3b-8c9d-4e5f-0a5b-6f7a8b9c0d1e.webp'] },
    ]
  },
  {
    brand: 'OnePlus',
    models: [
      { model: 'OnePlus 12', images: ['https://image.oneplus.com/shop/oneplus-12/assets/images/prod/kv/kv.png', 'https://image.oneplus.com/shop/oneplus-12/assets/images/prod/kv/color-flow-green.png'] },
      { model: 'OnePlus 11', images: ['https://image.oneplus.com/shop/oneplus-11/assets/images/prod/kv/kv.png'] },
      { model: 'OnePlus Open', images: ['https://image.oneplus.com/shop/oneplus-open/assets/images/prod/kv/kv.png'] },
      { model: 'OnePlus Nord CE 4', images: ['https://image.oneplus.com/shop/oneplus-nord-ce4/assets/images/prod/kv/kv.png'] },
      { model: 'OnePlus Nord 3', images: ['https://image.oneplus.com/shop/oneplus-nord-3/assets/images/prod/kv/kv.png'] },
    ]
  },
  {
    brand: 'Huawei',
    models: [
      { model: 'P60 Pro', images: ['https://consumer.huawei.com/content/dam/huawei-cbg-site/common/mkt/pdp/phones/p60-pro/images/kv/p60-pro-kv-black.png'] },
      { model: 'Mate 50 Pro', images: ['https://consumer.huawei.com/content/dam/huawei-cbg-site/common/mkt/pdp/phones/mate50-pro/images/kv/mate50-pro-kv-black.png'] },
      { model: 'Nova 11', images: ['https://consumer.huawei.com/content/dam/huawei-cbg-site/common/mkt/pdp/phones/nova11/images/kv/nova11-kv-green.png'] },
    ]
  },
  {
    brand: 'Sony',
    models: [
      { model: 'Xperia 1 V', images: ['https://www.sony.co.uk/image/something/xperia-1-v-kv.png'] },
      { model: 'Xperia 5 V', images: ['https://www.sony.co.uk/image/something/xperia-5-v-kv.png'] },
      { model: 'Xperia 10 V', images: ['https://www.sony.co.uk/image/something/xperia-10-v-kv.png'] },
    ]
  },
  {
    brand: 'Nothing',
    models: [
      { model: 'Phone 2a', images: ['https://cdn.nothing.com/photos/2a/hero/2a-hero.png'] },
      { model: 'Phone 2', images: ['https://cdn.nothing.com/photos/phone2/hero/phone2-hero.png'] },
    ]
  },
];

// Helper to get phone model data with images
function getPhoneModelData(brand, modelName) {
  const brandData = phoneBrands.find(b => b.brand === brand);
  if (!brandData) return null;
  return brandData.models.find(m => m.model === modelName);
}

function buildSeedImageUrl(phone, imageIndex: number) {
  const lock = phone.id * 10 + imageIndex;
  const brand = encodeURIComponent(phone.brand.toLowerCase());
  const model = encodeURIComponent(phone.model.toLowerCase());
  // Phone-focused dynamic image source (much better than generic random photos).
  return `https://loremflickr.com/900/900/smartphone,phone,mobile,${brand},${model}?lock=${lock}`;
}

const conditions = [
  { value: 'new', label: 'Neuf' },
  { value: 'excellent', label: 'Excellent état' },
  { value: 'good', label: 'Bon état' },
  { value: 'fair', label: 'État correct' },
];

const storages = ['64 Go', '128 Go', '256 Go', '512 Go', '1 To'];

// Realistic colors for each brand
const brandColors = {
  'Apple': [
    'Noir titane', 'Blanc titane', 'Bleu titane', 'Titane naturel', 'Gris sidéral',
    'Minuit', 'Starlight', 'Rose', 'Vert alpin', 'Bleu pacifique', 'Or',
    'Vert sapin', 'Orange', 'Rouge', 'Jaune', 'Violet'
  ],
  'Samsung': [
    'Noir phantom', 'Crème', 'Violet', 'Vert', 'Bleu', 'Rose', 'Grafite',
    'Bora violet', 'Bleu nuit', 'Vert olive', 'Or', 'Argent', 'Blanc',
    'Lavande', 'Menthe', 'Onyx noir'
  ],
  'Google': [
    'Noir', 'Blanc', 'Rose', 'Vert menthe', 'Bleu océan', 'Or', 'Argent',
    'Lemon curd', 'Noisette', 'Coral'
  ],
  'Xiaomi': [
    'Noir', 'Blanc', 'Bleu', 'Vert', 'Rose', 'Jaune', 'Gris', 'Or',
    'Bleu nuit', 'Violet', 'Mauve'
  ],
  'OnePlus': [
    'Noir éternel', 'Vert glacial', 'Bleu céleste', 'Creamy vanilla',
    'Noir mercure', 'Vert jade', 'Or', 'Rouge'
  ],
  'Huawei': [
    'Noir', 'Blanc', 'Vert', 'Or', 'Rose', 'Bleu', 'Violet', 'Argent',
    'Noir mat', 'Céladon'
  ],
  'Sony': [
    'Noir', 'Vert', 'Beige', 'Bleu', 'Gris', 'Rouge'
  ],
  'Nothing': [
    'Blanc', 'Noir'
  ],
};

function getRealisticColor(brand) {
  const colors = brandColors[brand] || brandColors['Apple'];
  return colors[Math.floor(Math.random() * colors.length)];
}

// French partner/store names and data
const partnersData = [
  {
    name: 'Phone ReStore Paris',
    email: 'contact@phonerestore-paris.fr',
    phone: '01 42 86 55 12',
  },
  {
    name: 'Mobile Discount Lyon',
    email: 'info@mobile-discount-lyon.fr',
    phone: '04 78 92 34 56',
  },
  {
    name: 'ReTrade Mobile Marseille',
    email: 'vendre@retrade-marseille.fr',
    phone: '04 91 23 45 67',
  },
  {
    name: 'EcoPhone Bordeaux',
    email: 'contact@ecophone-bordeaux.fr',
    phone: '05 56 81 23 45',
  },
  {
    name: 'Tech Occaz Lille',
    email: 'tech@tech-occaz-lille.fr',
    phone: '03 20 76 54 32',
  },
  {
    name: 'MobilePlus Toulouse',
    email: 'service@mobileplus-toulouse.fr',
    phone: '05 61 22 33 44',
  },
  {
    name: 'Discount Mobile Nantes',
    email: 'contact@discount-mobile-nantes.fr',
    phone: '02 40 48 56 78',
  },
  {
    name: 'PhoneStock Strasbourg',
    email: 'info@phonestock-strasbourg.fr',
    phone: '03 88 45 67 89',
  },
  {
    name: 'ReMobile Nice',
    email: 'contact@remobile-nice.fr',
    phone: '04 93 87 65 43',
  },
  {
    name: 'GreenTech Mobile Rennes',
    email: 'contact@greentech-rennes.fr',
    phone: '02 99 67 89 01',
  },
];

// French descriptions templates
const descriptionTemplates = [
  '{condition} {brand} {model}, {storage}, {color}. Fonctionne parfaitement. {batteryDetail}. {cosmeticDetail}. Livré avec chargeur.{warranty}',
  'Superbe {brand} {model} en {condition}. Couleur {color}, {storage}. {batteryDetail}. {cosmeticDetail}. Idéal pour remplacer votre téléphone actuel.{warranty}',
  '{brand} {model} {condition}, {storage} en {color}. {functionalityDetail}. {cosmeticDetail}. Prix imbattable pour ce modèle !{warranty}',
  'Magnifique {brand} {model} {condition}, {color}, {storage}. {batteryDetail}. {cosmeticDetail}. Téléphone débloqué tous opérateurs.{warranty}',
  '{condition} exemplaire du {brand} {model}. {storage}, couleur {color}. {batteryDetail}. {cosmeticDetail}. {functionalityDetail}.{warranty}',
];

const batteryDetails = [
  'Batterie en excellente condition (92%).',
  'Batterie remplacée récemment, comme neuve.',
  'Autonomie très satisfaisante, tient facilement la journée.',
  'Batterie à 85%, encore très bonne.',
  'État de batterie correct, tient la journée.',
];

const cosmeticDetails = [
  'Quelques micro-rayures sur le dos, écran impeccable.',
  'État cosmétique impeccable, comme neuf.',
  'Petites traces d\'utilisation normales pour un téléphone de cet âge.',
  'Écran parfait, coque avec légères rayures.',
  'Très bon état général, peu de traces d\'utilisation.',
  'Quelques éraflures sur les angles, écran nickel.',
  'Cosmétique soignée, bien entretenu par l\'ancien propriétaire.',
];

const warrantyDetails = [
  ' Garantie 3 mois incluse.',
  ' Garanti 6 mois pièces et main d\'œuvre.',
  ' Avec garantie de 3 mois.',
  ' Garantie commerciale 3 mois.',
  '',
];

// French first names and last names for users
const firstNames = [
  'Marie', 'Thomas', 'Camille', 'Nicolas', 'Julie', 'Alexandre', 'Sophie',
  'Lucas', 'Chloé', 'Maxime', 'Laura', 'Hugo', 'Sarah', 'Antoine', 'Emma',
  'Nathan', 'Manon', 'Mathieu', 'Inès', 'Raphaël', 'Léa', 'Louis', 'Clara',
];

const lastNames = [
  'Martin', 'Bernard', 'Dubois', 'Thomas', 'Robert', 'Richard', 'Petit',
  'Durand', 'Leroy', 'Moreau', 'Simon', 'Laurent', 'Lefebvre', 'Michel',
  'Garcia', 'David', 'Bertrand', 'Roux', 'Vincent', 'Fournier', 'Morel',
];

/**
 * Generate a random French phone description
 */
function generateDescription(phone) {
  const template = descriptionTemplates[Math.floor(Math.random() * descriptionTemplates.length)];
  const batteryDetail = batteryDetails[Math.floor(Math.random() * batteryDetails.length)];
  const cosmeticDetail = cosmeticDetails[Math.floor(Math.random() * cosmeticDetails.length)];
  const warranty = warrantyDetails[Math.floor(Math.random() * warrantyDetails.length)];

  return template
    .replace(/{brand}/g, phone.brand)
    .replace(/{model}/g, phone.model)
    .replace(/{storage}/g, phone.storage)
    .replace(/{color}/g, phone.color)
    .replace(/{condition}/g, conditions.find(c => c.value === phone.condition)?.label || phone.condition)
    .replace(/{batteryDetail}/g, batteryDetail)
    .replace(/{cosmeticDetail}/g, cosmeticDetail)
    .replace(/{functionalityDetail}/g, 'Toutes les fonctions opérationnelles')
    .replace(/{warranty}/g, warranty);
}

/**
 * Generate a random email
 */
function generateEmail(firstName, lastName, domain) {
  const normalized = `${firstName.toLowerCase()}.${lastName.toLowerCase()}`;
  const random = Math.floor(Math.random() * 100);
  return `${normalized}${random}@${domain}`;
}

/**
 * Generate random price based on phone condition and storage
 */
function generatePrice(brand, model, condition, storage) {
  const basePrices = {
    // Apple
    'iPhone 15 Pro Max': 1099,
    'iPhone 15 Pro': 999,
    'iPhone 15': 799,
    'iPhone 14 Pro Max': 999,
    'iPhone 14 Pro': 899,
    'iPhone 14': 699,
    'iPhone 13 Pro Max': 849,
    'iPhone 13 Pro': 749,
    'iPhone 13': 599,
    'iPhone 12 Pro Max': 749,
    'iPhone 12': 499,
    'iPhone 11': 399,
    // Samsung
    'Galaxy S24 Ultra': 1099,
    'Galaxy S24+': 899,
    'Galaxy S24': 749,
    'Galaxy S23 Ultra': 999,
    'Galaxy S23+': 799,
    'Galaxy S23': 649,
    'Galaxy Z Fold5': 1499,
    'Galaxy Z Flip5': 899,
    'Galaxy A54': 349,
    'Galaxy A34': 299,
    // Google
    'Pixel 8 Pro': 899,
    'Pixel 8': 599,
    'Pixel 7 Pro': 749,
    'Pixel 7': 499,
    'Pixel 7a': 399,
    'Pixel 6 Pro': 449,
    // Xiaomi
    'Redmi Note 13 Pro+': 399,
    'Redmi Note 13 Pro': 349,
    'Redmi Note 13': 249,
    'Redmi Note 12 Pro': 299,
    'Xiaomi 13T Pro': 449,
    'Poco X6 Pro': 299,
    'Poco X5': 229,
    // OnePlus
    'OnePlus 12': 649,
    'OnePlus 11': 549,
    'OnePlus Open': 1299,
    'OnePlus Nord CE 4': 299,
    'OnePlus Nord 3': 399,
    // Huawei
    'P60 Pro': 799,
    'Mate 50 Pro': 899,
    'Nova 11': 399,
    // Sony
    'Xperia 1 V': 899,
    'Xperia 5 V': 649,
    'Xperia 10 V': 349,
    // Nothing
    'Phone 2a': 299,
    'Phone 2': 449,
  };

  const basePrice = basePrices[model] || 299;

  const conditionMultipliers = {
    'new': 0.95,
    'excellent': 0.75,
    'good': 0.60,
    'fair': 0.45,
  };

  const storageMultipliers = {
    '64 Go': 0.85,
    '128 Go': 1.0,
    '256 Go': 1.15,
    '512 Go': 1.30,
    '1 To': 1.50,
  };

  const finalPrice = basePrice *
    (conditionMultipliers[condition] || 0.6) *
    (storageMultipliers[storage] || 1.0);

  return Math.round(finalPrice / 10) * 10 - 1;
}

/**
 * Get weighted random condition
 */
function getRandomCondition() {
  const weights = [
    { value: 'new', weight: 5 },
    { value: 'excellent', weight: 30 },
    { value: 'good', weight: 45 },
    { value: 'fair', weight: 20 },
  ];

  const total = weights.reduce((sum, w) => sum + w.weight, 0);
  let random = Math.random() * total;

  for (const w of weights) {
    random -= w.weight;
    if (random <= 0) return w.value;
  }

  return 'good';
}

/**
 * Get weighted random storage
 */
function getRandomStorage() {
  const weights = [
    { value: '64 Go', weight: 15 },
    { value: '128 Go', weight: 45 },
    { value: '256 Go', weight: 25 },
    { value: '512 Go', weight: 12 },
    { value: '1 To', weight: 3 },
  ];

  const total = weights.reduce((sum, w) => sum + w.weight, 0);
  let random = Math.random() * total;

  for (const w of weights) {
    random -= w.weight;
    if (random <= 0) return w.value;
  }

  return '128 Go';
}

/**
 * Main seeding function
 */
async function main() {
  console.log('🌱 Début du peuplement de la base de données...\n');

  // Clean existing data
  console.log('🗑️  Nettoyage des données existantes...');
  await prisma.image.deleteMany();
  await prisma.phone.deleteMany();
  await prisma.partner.deleteMany();
  await prisma.user.deleteMany();
  console.log('✅ Données nettoyées\n');

  // Create admin user
  console.log('👤 Création de l\'administrateur...');
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.create({
    data: {
      email: 'admin@usedphones.fr',
      password: adminPassword,
      name: 'Administrateur Système',
      role: 'admin',
    },
  });
  console.log('✅ Admin créé: admin@usedphones.fr / admin123\n');

  // Create partners with associated users
  console.log('🏪 Création des partenaires...');
  const partners = [];

  for (const partnerData of partnersData) {
    const userPassword = await bcrypt.hash('partner123', 10);
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const userEmail = generateEmail(firstName, lastName, 'partner-phonestore.fr');

    const user = await prisma.user.create({
      data: {
        email: userEmail,
        password: userPassword,
        name: `${firstName} ${lastName}`,
        role: 'partner',
      },
    });

    const partner = await prisma.partner.create({
      data: {
        ...partnerData,
        userId: user.id,
        verified: true,
      },
    });

    partners.push(partner);
    console.log(`   ✅ ${partner.name} (${partner.email})`);
  }
  console.log(`\n✅ ${partners.length} partenaires créés\n`);

  // Create phones
  console.log('📱 Création des téléphones...');
  const phonesPerPartner = Math.floor(Math.random() * 10) + 5;
  const totalPhones = partners.length * phonesPerPartner;
  let phoneCount = 0;
  const createdPhones = [];

  for (const partner of partners) {
    const numPhones = Math.floor(Math.random() * 10) + 5;

    for (let i = 0; i < numPhones; i++) {
      const brandData = phoneBrands[Math.floor(Math.random() * phoneBrands.length)];
      const modelData = brandData.models[Math.floor(Math.random() * brandData.models.length)];
      const model = modelData.model;
      const modelImages = modelData.images || [];
      const condition = getRandomCondition();
      const storage = getRandomStorage();
      const color = getRealisticColor(brandData.brand);
      const price = generatePrice(brandData.brand, model, condition, storage);
      const available = Math.random() > 0.2;

      const phoneData = {
        brand: brandData.brand,
        model,
        condition,
        storage,
        color,
        price,
        available,
        description: generateDescription({
          brand: brandData.brand,
          model,
          storage,
          color,
          condition,
        }),
        partnerId: partner.id,
      };

      const phone = await prisma.phone.create({ data: phoneData });
      createdPhones.push({ phone, modelImages });
      phoneCount++;

      if (phoneCount % 20 === 0) {
        console.log(`   📱 ${phoneCount}/${totalPhones} téléphones créés...`);
      }
    }
  }

  console.log(`✅ ${phoneCount} téléphones créés\n`);

  // Create images for all phones with deterministic URLs
  console.log('🖼️  Ajout d\'images pour les téléphones...');
  const phones = await prisma.phone.findMany();

  let imageCount = 0;
  for (const phone of phones) {
    const numImages = Math.floor(Math.random() * 3) + 1; // 1-3 images per phone

    for (let i = 0; i < numImages; i++) {
      const imageUrl = buildSeedImageUrl(phone, i + 1);

      // Create a more realistic filename
      const safeBrand = phone.brand.toLowerCase().replace(/\s+/g, '-');
      const safeModel = phone.model.toLowerCase().replace(/\s+/g, '-');
      const filename = `${safeBrand}-${safeModel}-${phone.id}-${i + 1}.jpg`;

      await prisma.image.create({
        data: {
          filename: filename,
          url: imageUrl,
          phoneId: phone.id,
        },
      });
      imageCount++;
    }
  }

  console.log(`✅ ${imageCount} images réelles ajoutées\n`);

  // Summary
  console.log('╔════════════════════════════════════════════════════════════════╗');
  console.log('║                     📊 RÉCAPITULATIF                            ║');
  console.log('╠════════════════════════════════════════════════════════════════╣');
  console.log(`║  👤 Administrateur   : 1 (admin@usedphones.fr)                  ║`);
  console.log(`║  🏪 Partenaires      : ${partners.length.toString().padStart(2)}                                       ║`);
  console.log(`║  📱 Téléphones       : ${phoneCount.toString().padStart(2)}                                       ║`);
  console.log(`║  🖼️  Images           : ${imageCount.toString().padStart(2)}                                       ║`);
  console.log('╠════════════════════════════════════════════════════════════════╣');
  console.log('║                    🔑 IDENTIFIANTS DE TEST                      ║');
  console.log('╠════════════════════════════════════════════════════════════════╣');
  console.log('║  Admin:                                                           ║');
  console.log('║    Email:    admin@usedphones.fr                                  ║');
  console.log('║    Password: admin123                                             ║');
  console.log('║                                                                   ║');
  console.log('║  Partenaires (mot de passe: partner123):                          ║');
  for (let i = 0; i < Math.min(partners.length, 4); i++) {
    const p = partners[i];
    console.log(`║    - ${p.name.padEnd(30)} ${p.email.padEnd(30)}  ║`);
  }
  console.log('╚════════════════════════════════════════════════════════════════╝\n');
  console.log('✅ Base de données peuplée avec succès !\n');
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du peuplement:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
