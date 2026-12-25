import { ProductData, Supplier, AuditLog, Complaint } from './types';

export const SUPPLIERS: Record<string, Supplier> = {
  s1: {
    id: 's1',
    name: 'Green Farm',
    location: 'Cao Lãnh, Đồng Tháp',
    founded: 2012,
    reputationScore: 97,
    responsibleParty: 'Trần Văn Sang, Coop Leader',
    governanceTier: 'Elite',
    bio: 'Green Farm specializes in high-quality seasonal tropical fruits, utilizing certified biological pest controls and transparent soil residue logs.'
  },
  s2: {
    id: 's2',
    name: 'An Phú Organics',
    location: 'Củ Chi, Ho Chi Minh City',
    founded: 2016,
    reputationScore: 95,
    responsibleParty: 'Nguyễn Thị Hoa, Chief Inspector',
    governanceTier: 'Elite',
    bio: 'A state-of-the-art cooperative dedicated to organic vegetables, leafy greens, and farm-fresh herbs irrigated with mineral-tested well water.'
  },
  s3: {
    id: 's3',
    name: 'Highland Fresh',
    location: 'Lạc Dương, Đà Lạt',
    founded: 2018,
    reputationScore: 94,
    responsibleParty: 'Phạm Minh Tuấn, Greenhouse Director',
    governanceTier: 'Standard',
    bio: 'High-altitude protected cultivation in the mist-filled highlands. Highland Fresh focuses on strawberries, temperate berries, and edible flowers.'
  },
  s4: {
    id: 's4',
    name: 'Mekong Farm',
    location: 'Bến Tre, Mekong Delta',
    founded: 2015,
    reputationScore: 91,
    responsibleParty: 'Lê Hoàng Minh, Livestock Lead',
    governanceTier: 'Standard',
    bio: 'Pasture-raised poultry and animal husbandry utilizing traditional medicinal herb-infused feed arrays instead of preventive chemical antibiotics.'
  },
  s5: {
    id: 's5',
    name: 'Terra Rice Mills',
    location: 'Long Xuyên, An Giang',
    founded: 2009,
    reputationScore: 98,
    responsibleParty: 'Võ Quốc Bảo, Mill Administrator',
    governanceTier: 'Elite',
    bio: 'Specialist organic grain mill preservation collective working with delta smallholders to bring heritage fragrant rice back to Vietnamese tables.'
  },
  s6: {
    id: 's6',
    name: 'BlueRiver Seafood',
    location: 'Rạch Giá, Kiên Giang',
    founded: 2020,
    reputationScore: 89,
    responsibleParty: 'Đặng Quốc Khánh, Safety Auditor',
    governanceTier: 'Provisional',
    bio: 'Coastal aquaculture and ocean trawling operations with direct vessel cold-chain tracking logs certified by local marine wardens.'
  }
};

export const CATEGORIES = [
  { 
    id: 'all', 
    name: 'All Products', 
    icon: 'Store' 
  },
  { 
    id: 'fresh-fruits', 
    name: 'Fresh Fruits', 
    subcategories: ['Mangoes', 'Berries', 'Bananas', 'Coconuts', 'Passion Fruit'],
    image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=400&q=80' 
  },
  { 
    id: 'viet-fruits', 
    name: 'Vietnamese Fruits', 
    subcategories: ['Đồng Tháp Mango', 'Đà Lạt Strawberries', 'Bến Tre Coconuts', 'Mekong Bananas'],
    image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=400&q=80' 
  },
  { 
    id: 'organic', 
    name: 'Organic Food', 
    subcategories: ['Organic Greens', 'Organic Grains', 'Organic Fruits'],
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80' 
  },
  { 
    id: 'vegetables', 
    name: 'Vegetables & Mushrooms', 
    subcategories: ['Spinach', 'Mushrooms', 'Herbs', 'Bok Choy'],
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80' 
  },
  { 
    id: 'meats', 
    name: 'Meat, Eggs & Seafood', 
    subcategories: ['Herbal Eggs', 'Chilled Fish', 'Seafood Fillet'],
    image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=400&q=80' 
  },
  { 
    id: 'dairy', 
    name: 'Dairy & Cheese', 
    subcategories: ['Goat Cheese', 'Fresh Milk', 'Yogurt'],
    image: 'https://images.unsplash.com/photo-1516448620398-c5f44bf9f441?auto=format&fit=crop&w=400&q=80' 
  },
  { 
    id: 'pantry', 
    name: 'Dry Food & Pantry', 
    subcategories: ['Fragrant Rice', 'Wild Honey', 'Sea Salt'],
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=400&q=80' 
  }
];

export const PRODUCTS: ProductData[] = [
  {
    id: 'p1',
    name: 'Đồng Tháp Cat Chu Mangoes',
    price: 69000,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80',
    category: 'viet-fruits',
    rating: 4.9,
    reviewCount: 248,
    stock: 180,
    supplierId: 's1',
    supplierName: 'Green Farm',
    description: 'Beautiful, fragrant Cat Chu mangoes from local Cao Lãnh groves. Famous for their smooth pulp, lack of fiber, and rich natural sweetness.',
    evidenceCoverage: 'Highest',
    originProvince: 'Đồng Tháp',
    isOrganic: false,
    hasPromo: true,
    subcategories: ['Mangoes', 'Đồng Tháp Mango'],
    images: [
      'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1591073113125-e46713c829ed?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80'
    ],
    storageAdvice: 'Store at room temperature until fully ripe. Once ripe, refrigerate in a breathable bag for up to 5 days.',
    nutritionNotes: 'High in Vitamin A and C. Excellent source of dietary fiber and natural energy.',
    relatedProductIds: ['p7', 'p10'],
    claims: [
      {
        id: 'c1_1',
        title: 'VietGAP Certified Orchard',
        description: 'Produced in strict accordance with Vietnamese Good Agricultural Practices, ensuring pesticide control.',
        evidence: {
          type: 'Government Certificate',
          level: 1,
          assurance: 'Dong Thap Dept of Ag, Cert ID: #VG-DT-2026-94',
          documentUrl: 'VG-DT-2026-94-LEDGER',
          date: '2026-04-12'
        },
        claimEvidenceFit: 'Strong',
        fitAnalysis: 'Government register supports that the farm is compliant with biological soil preparation and authorized fruit packaging rules.',
        limitations: 'VietGAP certification sets limits but does not test individual boxes for physical residue. Our separate lab screens handle that.'
      },
      {
        id: 'c1_2',
        title: 'Zero Chemical Ripening Agent',
        description: 'Naturally tree-ripened and harvested manually. Absolutely no ethephon or carbamate exposure.',
        evidence: {
          type: 'Third-Party Lab Test',
          level: 1,
          assurance: 'Eurofins Vietnam Testing, Chemical Screen #EVN-49012',
          documentUrl: 'EUR-EVN-49012-B',
          date: '2026-06-14'
        },
        claimEvidenceFit: 'Strong',
        fitAnalysis: 'Chromatography test screens for ethephon and general synthetic hormones. Detection is below instrument noise floor of <0.005 ppm.',
        limitations: 'Validation is valid for the harvested batch #MANGO-20260615-001. Ripening speed can still fluctuate based on weather.'
      }
    ]
  },
  {
    id: 'p2',
    name: 'Organic Morning Spinach (Rau Muống)',
    price: 32000,
    unit: 'bunch',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80',
    category: 'vegetables',
    rating: 4.7,
    reviewCount: 119,
    stock: 220,
    supplierId: 's2',
    supplierName: 'An Phú Organics',
    description: 'Vibrant, tender organic morning spinach (rau muống) hand-harvested daily in Củ Chi. Crisp stems and rich nutritional profile.',
    evidenceCoverage: 'Highest',
    originProvince: 'Củ Chi',
    isOrganic: true,
    hasPromo: false,
    subcategories: ['Spinach', 'Organic Greens'],
    images: [
      'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80'
    ],
    storageAdvice: 'Refrigerate wrapped in a damp paper towel or in a vegetable crisper drawer. Consume within 3 days.',
    nutritionNotes: 'Rich in iron, vitamins K, A, and C, and essential minerals for cardiovascular wellness.',
    relatedProductIds: ['p5', 'p9'],
    claims: [
      {
        id: 'c2_1',
        title: 'PGS Participatory Organic Certified',
        description: 'Inspected and screened under the Participatory Guarantee System for local clean-food cooperatives.',
        evidence: {
          type: 'Third-Party Lab Test',
          level: 1,
          assurance: 'PGS Vietnam Regional Board, Registration #PGS-AP-9921',
          documentUrl: 'PGS-AP-9921-X',
          date: '2026-05-10'
        },
        claimEvidenceFit: 'Strong',
        fitAnalysis: 'Active registry documents show cross-audits performed by neighboring group farmers and local consumers on May 10, 2026.',
        limitations: 'PGS relies heavily on peer review. While useful, it does not include laboratory mass-spectrometer sweeps for every single row.'
      },
      {
        id: 'c2_2',
        title: 'Arsenic-Free Aquifer Water Irrigated',
        description: 'Irrigated using pristine well water drawn from deep clay layers, certified free of industrial arsenic.',
        evidence: {
          type: 'Soil/Water Sample',
          level: 2,
          assurance: 'Quatest 3 Water Contamination Panel #QT3-WA-9011',
          documentUrl: 'QUATEST-WA-9011',
          date: '2026-03-22'
        },
        claimEvidenceFit: 'Strong',
        fitAnalysis: 'Test report indicates that heavy metals, mercury, and arsenic are beneath permissible safety standards by Quatest 3.',
        limitations: 'Water tests are updated bi-annually. Heavy rain events could theoretically cause temporary run-off variances in soil layers.'
      }
    ]
  },
  {
    id: 'p3',
    name: 'Đà Lạt Sweet Strawberries',
    price: 119000,
    unit: 'box',
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80',
    category: 'viet-fruits',
    rating: 4.8,
    reviewCount: 312,
    stock: 65,
    supplierId: 's3',
    supplierName: 'Highland Fresh',
    description: 'Juicy, fragrant Đà Lạt garden strawberries grown inside advanced climate greenhouses using sustainable drip technology.',
    evidenceCoverage: 'Medium',
    originProvince: 'Đà Lạt',
    isOrganic: false,
    hasPromo: true,
    subcategories: ['Berries', 'Đà Lạt Strawberries'],
    images: [
      'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1518635017498-87f514b751ba?auto=format&fit=crop&w=600&q=80'
    ],
    storageAdvice: 'Keep dry and refrigerated. Do not wash until immediately prior to consumption to maintain firmness.',
    nutritionNotes: 'Exceptional level of antioxidants, vitamin C, and manganese. Low-calorie treat.',
    relatedProductIds: ['p1', 'p8'],
    correctionHistory: [
      {
        field: 'Evidence Document Link',
        old: 'http://oldnode.ipfs/hlf-geo-coir-broken-link',
        new: 'HLF-GEO-COIR',
        reason: 'Fixed broken IPFS image URL that caused record-check errors on public peer nodes.',
        date: '2026-06-18',
        actor: 'Phạm Minh Tuấn (Highland Fresh)'
      }
    ],
    claims: [
      {
        id: 'c3_1',
        title: 'Soil-Less Coco Coir Cultured',
        description: 'Grown suspended in natural coconut coir fiber to completely isolate root structures from soil pathogens.',
        evidence: {
          type: 'Geotagged Photo/Video',
          level: 3,
          assurance: 'Visual Farm Inspect Logs & GPS coordinates (Lat 11.97, Long 108.43)',
          documentUrl: 'HLF-GEO-COIR',
          date: '2026-05-30'
        },
        claimEvidenceFit: 'Strong',
        fitAnalysis: 'Geotagged greenhouse photo logs clearly demonstrate vertical coir hanging lines, which limits ground-pesticide absorption.',
        limitations: 'Visual logs support physical placing but cannot confirm chemical nutrients injected into the watering network.'
      }
    ]
  },
  {
    id: 'p4',
    name: 'Free-Range Herbal Eggs',
    price: 58000,
    unit: '10 eggs',
    image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=600&q=80',
    category: 'meats',
    rating: 4.6,
    reviewCount: 94,
    stock: 90,
    supplierId: 's4',
    supplierName: 'Mekong Farm',
    description: 'Premium thick golden yolks from hens that forage in Bến Tre orchards, fed with a proprietary mix of fresh turmeric and ginger.',
    evidenceCoverage: 'Basic',
    originProvince: 'Bến Tre',
    isOrganic: false,
    hasPromo: false,
    isEvidenceReused: true, // Edge case 2: Evidence reused across many products
    subcategories: ['Herbal Eggs'],
    images: [
      'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1516448620398-c5f44bf9f441?auto=format&fit=crop&w=600&q=80'
    ],
    storageAdvice: 'Refrigerate immediately. Best consumed within 21 days of packing.',
    nutritionNotes: 'Higher omega-3 fatty acid levels and bright lutein-rich yolks due to turmeric medicinal diet arrays.',
    relatedProductIds: ['p6', 'p10'],
    claims: [
      {
        id: 'c4_1',
        title: 'No Antibiotics Administered',
        description: 'Flock is raised exclusively using preventative traditional herbs. No chemical antibiotics ever.',
        evidence: {
          type: 'Supplier Self-Declaration',
          level: 4,
          assurance: 'Mekong Farm Poultry Logbook #BEN-2026-EGGS',
          documentUrl: 'MKF-POULTRY-LOG',
          date: '2026-06-20'
        },
        claimEvidenceFit: 'Partial',
        fitAnalysis: 'The supplier logs show turmeric feeding routines but lack third-party laboratory tissue sweeps for confirmation. Currently undergoing an evidence review.',
        limitations: 'Self-declared farm logs. Currently marked "Under Review" due to a peer dispute over antibiotic exclusion.'
      }
    ]
  },
  {
    id: 'p5',
    name: 'Organic Fragrant Brown Rice Pack',
    price: 89000,
    unit: '2kg',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
    category: 'pantry',
    rating: 4.9,
    reviewCount: 167,
    stock: 140,
    supplierId: 's5',
    supplierName: 'Terra Rice Mills',
    description: 'Grown in rich alluvial soils of the Mekong Delta, this premium brown rice is processed lightly to preserve the nutritious bran coat.',
    evidenceCoverage: 'Highest',
    originProvince: 'An Giang',
    isOrganic: true,
    hasPromo: false,
    subcategories: ['Fragrant Rice', 'Organic Grains'],
    images: [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80'
    ],
    storageAdvice: 'Keep in a cool, dry pantry inside an airtight glass container to prevent moisture and insect access.',
    nutritionNotes: 'Excellent complex carbohydrates with intact selenium, thiamine, and iron.',
    relatedProductIds: ['p2', 'p10'],
    claims: [
      {
        id: 'c5_1',
        title: 'USDA Organic Certified Grain',
        description: 'Tested organic grain grown and milled without synthetic chemical exposure.',
        evidence: {
          type: 'Government Certificate',
          level: 1,
          assurance: 'Control Union Inspection, Certificate ID: #CU-8290-AG',
          documentUrl: 'CU-8290-AG-CERT',
          date: '2026-02-18'
        },
        claimEvidenceFit: 'Strong',
        fitAnalysis: 'Certificate matches Terra Rice acreage in An Giang province for organic paddy production.',
        limitations: 'Regulates milling and agricultural inputs but does not prevent potential airborne pesticide drift from neighboring conventional rice fields.'
      }
    ]
  },
  {
    id: 'p6',
    name: 'Chilled Sea Bass Fillet',
    price: 145000,
    unit: '500g',
    image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=600&q=80',
    category: 'meats',
    rating: 4.5,
    reviewCount: 52,
    stock: 40,
    supplierId: 's6',
    supplierName: 'BlueRiver Seafood',
    description: 'Fresh boneless sea bass fillet, immediately portioned and vacuum packed at a temperature-regulated Kiên Giang port facility.',
    evidenceCoverage: 'Basic',
    originProvince: 'Kiên Giang',
    isOrganic: false,
    hasPromo: false,
    evidenceDoesNotFitClaim: true, // Edge case 7: Evidence does not fit claim
    subcategories: ['Seafood Fillet', 'Chilled Fish'],
    images: [
      'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=600&q=80'
    ],
    storageAdvice: 'Keep under refrigerated conditions (0°C to 2°C). Prepare or freeze within 24 hours of delivery.',
    nutritionNotes: 'High-quality digestible protein with active EPA and DHA omega-3 essential oils.',
    relatedProductIds: ['p4'],
    claims: [
      {
        id: 'c6_1',
        title: 'Chilled Vessel Cold Chain',
        description: 'Fish kept at continuous temperatures between 0°C to 3°C from catch until final retail packing.',
        evidence: {
          type: 'Supplier Self-Declaration',
          level: 4,
          assurance: 'Vessel BR-920 Logbook Thermometer Records',
          documentUrl: 'BR920-TEMP-LOG',
          date: '2026-06-25'
        },
        claimEvidenceFit: 'Weak',
        fitAnalysis: 'The provided document is a basic visual logbook. It does not contain an actual linked digital sensor sweep or telemetry record.',
        limitations: 'Manual logs cannot independently substantiate a strict 24/7 cold chain timeline. Digital cold sensors are required.'
      }
    ]
  },
  {
    id: 'p7',
    name: 'Vietnamese Golden Sun Passion Fruit',
    price: 49000,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=600&q=80',
    category: 'viet-fruits',
    rating: 4.8,
    reviewCount: 156,
    stock: 120,
    supplierId: 's1',
    supplierName: 'Green Farm',
    description: 'Intensely fragrant passion fruit from the delta, famous for its high vitamin density and perfect sweet-tart culinary balance.',
    evidenceCoverage: 'Medium',
    originProvince: 'Đồng Tháp',
    isOrganic: false,
    hasPromo: false,
    subcategories: ['Passion Fruit', 'Đồng Tháp Mango'],
    images: [
      'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=600&q=80'
    ],
    storageAdvice: 'Store at room temperature until the skin begins to wrinkle (sweeter flavor), then keep cool.',
    nutritionNotes: 'Rich in dietary fiber, vitamin C, iron, and potassium to boost standard immune wellness.',
    relatedProductIds: ['p1', 'p10'],
    claims: [
      {
        id: 'c7_1',
        title: 'Heavy Metal Free Soil Profile',
        description: 'Orchard soil tested free from harmful residues of historical wartime chemicals or agrochemicals.',
        evidence: {
          type: 'Soil/Water Sample',
          level: 2,
          assurance: 'SGS Vietnam Soil Quality Scan #SGS-SO-902-X',
          documentUrl: 'SGS-SO-902-X-LEDGER',
          date: '2026-03-10'
        },
        claimEvidenceFit: 'Strong',
        fitAnalysis: 'Laboratory analysis confirms cadmium, lead, and arsenic levels are well below international health safety margins.',
        limitations: 'Soil testing represents composite orchard core samples, but minor subterranean pockets could theoretically vary.'
      }
    ]
  },
  {
    id: 'p8',
    name: 'Artisan Fresh Đà Lạt Goat Cheese',
    price: 185000,
    unit: '200g wheel',
    image: 'https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=600&q=80',
    category: 'dairy',
    rating: 4.9,
    reviewCount: 78,
    stock: 25,
    supplierId: 's3',
    supplierName: 'Highland Fresh',
    description: 'Rich, tangy goat milk cheese hand-crafted in small batches by independent cheesemakers, wrapped in natural local leaves.',
    evidenceCoverage: 'Medium',
    originProvince: 'Đà Lạt',
    isOrganic: false,
    hasPromo: false,
    subcategories: ['Goat Cheese', 'Artisan Cheese'],
    images: [
      'https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=600&q=80'
    ],
    storageAdvice: 'Keep fully wrapped in parchment or beeswax paper inside refrigerator. Bring to room temperature 30 minutes before serving.',
    nutritionNotes: 'Easier to digest than cow milk alternatives. Rich in short and medium-chain fatty acids.',
    relatedProductIds: ['p3'],
    claims: [
      {
        id: 'c8_1',
        title: 'Goat Milk Source Profile',
        description: 'Never blended with cow milk or reconstituted milk powders. Rich in essential probiotics.',
        evidence: {
          type: 'Third-Party Lab Test',
          level: 1,
          assurance: 'Pasteur Institute Dalat, Milk Identity Panel #PST-9921',
          documentUrl: 'PST-9921-MILK',
          date: '2026-05-15'
        },
        claimEvidenceFit: 'Strong',
        fitAnalysis: 'Milk protein chromatography is consistent with Capra hircus (goat) source proteins in the tested sample.',
        limitations: 'Ensures milk origin, but does not measure potential post-pasteurization airborne micro-organisms in the packing area.'
      }
    ]
  },
  {
    id: 'p9',
    name: 'Natural Highland Oyster Mushrooms',
    price: 45000,
    unit: '300g pack',
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=600&q=80',
    category: 'vegetables',
    rating: 4.6,
    reviewCount: 42,
    stock: 80,
    supplierId: 's3',
    supplierName: 'Highland Fresh',
    description: 'Delicate, premium oyster mushrooms cultivated on clean oak-wood organic substrate logs in Đà Lạt highlands. Velvety flavor profile.',
    evidenceCoverage: 'Self-declared',
    originProvince: 'Đà Lạt',
    isOrganic: false,
    hasPromo: false,
    isEvidenceMissing: true, // Edge case 1: Evidence missing
    subcategories: ['Mushrooms', 'Oyster Mushrooms'],
    images: [
      'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=600&q=80'
    ],
    storageAdvice: 'Store in a brown paper bag in the refrigerator to control humidity. Never store in airtight plastic.',
    nutritionNotes: 'Rich in dietary fiber, potassium, and copper. Acts as a valuable plant-based prebiotic.',
    relatedProductIds: ['p2', 'p8'],
    claims: [
      {
        id: 'c9_1',
        title: 'Grown on Pest-Free Substrate',
        description: 'Naturally cultivated with zero chemical fungicide added during spawn colonization.',
        evidence: {
          type: 'Supplier Self-Declaration',
          level: 4,
          assurance: 'Highland Fresh substrate record #MUSH-HLF-09',
          documentUrl: '', // EMPTY FOR MISSING
          date: '2026-06-12'
        },
        claimEvidenceFit: 'Weak',
        fitAnalysis: 'No corroborating external records are registered. This claim is based entirely on the supplier\'s internal declarations.',
        limitations: 'Evidence is missing. Consumer must rely on the supplier\'s direct brand pledge.'
      }
    ]
  },
  {
    id: 'p10',
    name: 'Premium Bến Tre Sweet Coconuts',
    price: 35000,
    unit: 'coconut',
    image: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=600&q=80',
    category: 'viet-fruits',
    rating: 4.8,
    reviewCount: 185,
    stock: 150,
    supplierId: 's4',
    supplierName: 'Mekong Farm',
    description: 'Fresh, organic sweet-water coconuts harvested manually from the coastal sands of Bến Tre. Extremely crisp, natural electrolyte beverage.',
    evidenceCoverage: 'Basic',
    originProvince: 'Bến Tre',
    isOrganic: false,
    hasPromo: false,
    integrityIssue: true, // Edge Case 3: Integrity issue detected
    subcategories: ['Bến Tre Coconuts', 'Coconuts'],
    images: [
      'https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=600&q=80'
    ],
    storageAdvice: 'Keep chilled. Best served cold. Punch open immediately before drinking.',
    nutritionNotes: 'A natural isotonic hydration powerhouse filled with active potassium and natural mineral electrolytes.',
    relatedProductIds: ['p1', 'p4', 'p7'],
    claims: [
      {
        id: 'c10_1',
        title: 'Untreated Coastline Soil',
        description: 'Coconuts harvested in groves protected against industrial fertilizer or run-off.',
        evidence: {
          type: 'Soil/Water Sample',
          level: 2,
          assurance: 'Soil salinity check #BEN-COCO-22',
          documentUrl: 'TAMPERED-DOC-HASH',
          date: '2026-04-18'
        },
        claimEvidenceFit: 'Partial',
        fitAnalysis: 'A record integrity alert was flagged because the local record fingerprint does not match the published reference.',
        limitations: 'Under structural investigation for a possible post-publication record change.'
      }
    ]
  },
  {
    id: 'p11',
    name: 'Premium GreenChain Fruit Gift Basket',
    price: 450000,
    unit: 'basket',
    image: 'https://images.unsplash.com/photo-1596368708356-6e1e1025d434?auto=format&fit=crop&w=600&q=80',
    category: 'viet-fruits',
    rating: 4.9,
    reviewCount: 42,
    stock: 25,
    supplierId: 's1',
    supplierName: 'Green Farm',
    description: 'An elegant hand-woven bamboo basket curated with premium tree-ripened Cat Chu mangoes, sweet Dalat strawberries, and pristine Ben Tre coconuts. Suitable for meaningful, evidence-backed gifting.',
    evidenceCoverage: 'Highest',
    originProvince: 'Đồng Tháp & Đà Lạt',
    isOrganic: false,
    hasPromo: true,
    subcategories: ['Fruit Baskets', 'Mangoes', 'Berries', 'Coconuts'],
    images: [
      'https://images.unsplash.com/photo-1596368708356-6e1e1025d434?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1543157148-f77e68651e44?auto=format&fit=crop&w=600&q=80'
    ],
    storageAdvice: 'Store in a cool dry place. Keep strawberries refrigerated immediately. Consume fresh fruits within 3-5 days.',
    nutritionNotes: 'A diverse compilation of vitamin-rich seasonal fruits offering exceptional antioxidant values and essential enzymes.',
    relatedProductIds: ['p1', 'p3'],
    claims: [
      {
        id: 'c11_1',
        title: 'Curated Fruit Basket With Residue Screening',
        description: 'Every fruit variety placed in the basket is selected from our strict biological control farms with certified pesticide scans.',
        evidence: {
          type: 'Third-Party Lab Test',
          level: 1,
          assurance: 'Combined Eurofins & Pasteur Institute Screen Dossier #GC-HAMP-2026',
          documentUrl: 'EUR-EVN-49012-B',
          date: '2026-06-25'
        },
        claimEvidenceFit: 'Strong',
        fitAnalysis: 'Multi-signature testing confirms each element has pesticide residues below instrument detection limits.',
        limitations: 'Validation covers pesticide limits on farm exit; store storage humidity may still affect visual appearance over time.'
      }
    ]
  }
];

/** Hai khiếu nại đang mở khi vào trang. Trạng thái "Đang rà soát" của hai sản phẩm này đến từ đây. */
export const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: 'kn-1',
    productId: 'p4',
    text: 'Trứng ghi “không dùng kháng sinh” nhưng hóa đơn đính kèm là của loại cám thông thường.',
    filedBy: 'Kiểm toán viên độc lập (mẫu)',
    filedAt: '2026-06-28',
    state: 'open',
  },
  {
    id: 'kn-2',
    productId: 'p10',
    text: 'Phiếu mẫu đất trên hồ sơ không khớp với bản đã công bố.',
    filedBy: 'Người mua (mẫu)',
    filedAt: '2026-06-25',
    state: 'open',
  },
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log1',
    complaintId: 'kn-1',
    productId: 'p4',
    productName: 'Free-Range Herbal Eggs',
    date: '2026-06-28',
    type: 'Dispute Filed',
    description: 'Trứng ghi “không dùng kháng sinh” nhưng hóa đơn đính kèm là của loại cám thông thường.',
    actor: 'Kiểm toán viên độc lập (mẫu)',
    hash: '8f793e82a92c30df2b7123aa12891d200e0b490d1f885e72b49bc3343c19bca4'
  },
  {
    id: 'log5',
    complaintId: 'kn-2',
    productId: 'p10',
    productName: 'Premium Bến Tre Sweet Coconuts',
    date: '2026-06-25',
    type: 'Dispute Filed',
    description: 'Phiếu mẫu đất trên hồ sơ không khớp với bản đã công bố.',
    actor: 'Người mua (mẫu)',
    hash: '51c7be0a4d3f92e86ab1470d2f9e65c3b8a04e17d6f2395ac08e7b41f3d62a90'
  },
  {
    id: 'log2',
    productId: 'p3',
    productName: 'Đà Lạt Sweet Strawberries',
    date: '2026-06-18',
    type: 'Correction Logged',
    description: 'Sửa link video nhà kính vì link cũ không mở được.',
    actor: 'Phạm Minh Tuấn (Highland Fresh)',
    hash: 'c8d42398e01da12cb102f9e1e90de2340dfba29103e0b29c92e1e0d3e23945bd'
  },
  {
    id: 'log3',
    productId: 'p1',
    productName: 'Đồng Tháp Cat Chu Mangoes',
    date: '2026-06-16',
    type: 'Evidence Updated',
    description: 'Uploaded Eurofins chemical screen EVN-49012 certifying ethephon & ripening agent-free status for harvested batch #MANGO-20260615-001.',
    actor: 'Trần Văn Sang (Green Farm)',
    hash: '3f23dae0f01de8390b1cde92a83e891a2a1b9c938d821389e023caef92a8b301'
  },
  {
    id: 'log4',
    productId: 'p5',
    productName: 'Organic Fragrant Brown Rice Pack',
    date: '2026-05-20',
    type: 'Claim Created',
    description: 'Registered official USDA Organic certificate by Control Union to the GreenChain proposed evidence registry.',
    actor: 'Võ Quốc Bảo (Terra Rice Mills)',
    hash: 'fa39d2c109de8239db10cde2901de2390defab8c1a9bc3829da1e2d93b92837d'
  }
];
