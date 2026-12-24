export type EvidenceType = 
  | 'Government Certificate' 
  | 'Third-Party Lab Test' 
  | 'Soil/Water Sample' 
  | 'Geotagged Photo/Video' 
  | 'Supplier Self-Declaration';

export type ClaimEvidenceFit = 'Strong' | 'Partial' | 'Weak' | 'Not relevant';

export type GovernanceTier = 'Elite' | 'Standard' | 'Provisional';

export type EvidenceCoverage = 'Highest' | 'Medium' | 'Basic' | 'Self-declared';

export type IntegrityStatus = 'No changes' | 'Corrected' | 'Under Review';

export interface Evidence {
  type: EvidenceType;
  level: 1 | 2 | 3 | 4; // 1 = Highest (Certificate/Lab), 2 = Sample/Water, 3 = Geotagged Visual, 4 = Self-Declaration
  assurance: string; // e.g. "USDA Organic Auditor ID: #920-F", "SGS Soil Analysis Report #1129"
  documentUrl: string; // Fake credential or record reference
  date: string;
}

export interface Claim {
  id: string;
  title: string; // e.g., "100% Organic", "Antibiotic-Free", "Water Neutral"
  description: string;
  evidence: Evidence;
  claimEvidenceFit: ClaimEvidenceFit;
  fitAnalysis: string; // Narrative of why it fits or where it falls short
  limitations: string; // What the evidence does NOT prove
}

export interface Supplier {
  id: string;
  name: string;
  location: string;
  founded: number;
  reputationScore: number; // Percentage
  disputesCount: number;
  responsibleParty: string; // Contact person and role
  governanceTier: GovernanceTier;
  bio: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  unit: string; // e.g. "1 lb", "doz", "bunch"
  image: string; // High-quality Unsplash image
  category: string;
  rating: number;
  reviewCount: number;
  stock: number;
  supplierId: string;
  supplierName: string;
  claims: Claim[];
  evidenceCoverage: EvidenceCoverage;
  integrityStatus: IntegrityStatus;
  description: string;
  
  // Phase 2 extension fields
  originProvince?: string; // e.g. "Đồng Tháp", "Đà Lạt", "Củ Chi"
  isOrganic?: boolean;
  hasPromo?: boolean;
  isEvidenceReused?: boolean;
  isEvidenceMissing?: boolean;
  evidenceDoesNotFitClaim?: boolean;
  integrityIssue?: boolean;
  correctionHistory?: Array<{
    field: string;
    old: string;
    new: string;
    reason: string;
    date: string;
    actor: string;
  }>;
  subcategories?: string[];
  images?: string[]; // for product image gallery
  storageAdvice?: string;
  nutritionNotes?: string;
  relatedProductIds?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface AuditLog {
  id: string;
  productId: string;
  productName: string;
  date: string;
  type: 'Claim Created' | 'Evidence Updated' | 'Dispute Filed' | 'Correction Logged' | 'Status Changed';
  description: string;
  actor: string;
  hash: string; // Mock SHA-256 record fingerprint
  /** Trạng thái hồ sơ trước và sau thao tác này, nếu thao tác có làm đổi trạng thái. */
  change?: { from: IntegrityStatus; to: IntegrityStatus };
}
