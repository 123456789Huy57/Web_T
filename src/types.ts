export type EvidenceType = 
  | 'Government Certificate' 
  | 'Third-Party Lab Test' 
  | 'Soil/Water Sample' 
  | 'Geotagged Photo/Video' 
  | 'Supplier Self-Declaration';

/** 'Pending' là lô vừa đăng, quản trị chưa đối chiếu. */
export type ClaimEvidenceFit = 'Pending' | 'Strong' | 'Partial' | 'Weak' | 'Not relevant';

export type GovernanceTier = 'Elite' | 'Standard' | 'Provisional';

export type EvidenceCoverage = 'Highest' | 'Medium' | 'Basic' | 'Self-declared';

export type IntegrityStatus = 'No changes' | 'Corrected' | 'Under Review';

export interface Evidence {
  type: EvidenceType;
  assurance: string; // e.g. "Phòng kiểm nghiệm Mẫu B, phiếu MAU-0004"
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
  /** Suy ra từ loại bằng chứng tốt nhất, xem coverageOf trong lib/lotRules.ts. */
  evidenceCoverage: EvidenceCoverage;
  /** Suy ra từ khiếu nại và nhật ký, xem recordStatus trong lib/governance.ts. */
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

/** Dữ liệu gốc của sản phẩm. Trạng thái hồ sơ và độ phủ không lưu ở đây để không ai đặt tay được. */
export type ProductData = Omit<Product, 'integrityStatus' | 'evidenceCoverage'>;

export type ComplaintOutcome = 'corrected' | 'evidence_added' | 'not_upheld';

export interface Complaint {
  id: string;
  productId: string;
  stage?: string;
  text: string;
  filedBy: string;
  filedAt: string;
  state: 'open' | 'resolved';
  /** Ba trường dưới chỉ có khi khiếu nại đã đóng. */
  outcome?: ComplaintOutcome;
  note?: string;
  resolvedBy?: string;
  resolvedAt?: string;
}

export type AuditType =
  | 'Claim Created'
  | 'Evidence Updated'
  | 'Dispute Filed'
  | 'Correction Logged'
  | 'Complaint Dismissed'
  | 'Commercial Updated';

export interface AuditLog {
  id: string;
  productId: string;
  productName: string;
  date: string;
  type: AuditType;
  description: string;
  actor: string;
  hash: string; // Chuỗi mẫu, không phải mã băm thật
  complaintId?: string;
  /** Trạng thái hồ sơ trước và sau thao tác này, nếu thao tác có làm đổi trạng thái. */
  change?: { from: IntegrityStatus; to: IntegrityStatus };
}
