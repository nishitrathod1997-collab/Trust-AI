export type ClaimStatus =
  | 'SUPPORTED'
  | 'PARTIALLY_SUPPORTED'
  | 'CONTRADICTS'
  | 'UNSUPPORTED'
  | 'INSUFFICIENT_EVIDENCE';

export type ClaimCategory = 'numeric' | 'date' | 'entity' | 'research' | 'assertion';

export type ReliabilityLabel = 'CERTAIN' | 'UNCERTAIN' | 'NEEDS VERIFICATION';

export type SourceType =
  | 'GOVERNMENT'
  | 'ACADEMIC'
  | 'ORGANIZATION'
  | 'RESEARCH_PAPER'
  | 'OFFICIAL_DOCS'
  | 'NEWS'
  | 'REFERENCE'
  | 'USER_PROVIDED'
  | 'OTHER';

export type SourceQuality = 'HIGH' | 'MEDIUM' | 'LOW' | 'UNKNOWN';

export type EvidenceStatus = 'SUPPORTS' | 'PARTIALLY_SUPPORTS' | 'CONTRADICTS' | 'INSUFFICIENT' | 'IRRELEVANT';

export interface FactualClaim {
  id: string;
  claim: string;
  category: ClaimCategory;
  status: ClaimStatus;
  confidence: number; // 0 to 100
  reason: string;
  supportingSourceIds: string[];
  contradictingSourceIds: string[];
  numericalMismatch?: {
    expected: string;
    found: string;
    details: string;
  };
  dateMismatch?: {
    expected: string;
    found: string;
    details: string;
  };
  entityStatus?: {
    entity: string;
    exists: boolean;
    details: string;
  };
  researchStatus?: {
    paperClaimed: string;
    found: boolean;
    overstatement: boolean;
    details: string;
  };
}

export interface EvidenceSource {
  id: string;
  title: string;
  publisher: string;
  domain: string;
  url: string;
  sourceType: SourceType;
  quality: SourceQuality;
  qualityReason: string;
  qualityScore?: number;
  relevanceScore?: number;
  evidenceStatus: EvidenceStatus;
  evidenceStrength: 'STRONG' | 'MODERATE' | 'WEAK';
  snippet: string;
  isUserProvided: boolean;
  pubDate?: string;
  publicationDate?: string;
  claimsSupported?: string[];
}

export interface Contradiction {
  id: string;
  claimId: string;
  claimText: string;
  sourceAId: string;
  sourceBId: string;
  sourceAName: string;
  sourceBName: string;
  description: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
}

export interface UserEvidenceItem {
  id: string;
  type: 'pdf' | 'url' | 'text';
  title: string;
  content: string; // text or url
  fileName?: string;
}

export interface ReliabilityBreakdown {
  score: number;
  label: ReliabilityLabel;
  claimSupport: number;
  evidenceCoverage: number;
  sourceQuality: number;
  sourceAgreement: number;
  independentSourceStrength: number;
  contradictionPenalty: number;
}

export interface VerificationStep {
  stepNumber: number;
  title: string;
  description: string;
  status: 'COMPLETE' | 'WARNING' | 'FAILED';
}

export interface DebugInfo {
  question: string;
  geminiRequestStatus: 'SUCCESS' | 'FAILED' | '429_RATE_LIMITED';
  geminiResponseStatus: string;
  model: string;
  groundingEnabled: boolean;
  groundingChunksCount: number;
  sourcesExtracted: number;
  claimsExtracted: number;
  supportingClaims: number;
  partialClaims: number;
  contradictedClaims: number;
  unsupportedClaims: number;
  finalScore: number;
  finalVerificationStatus: string;
}

export interface AnalysisResult {
  id: string;
  question: string;
  answer: string;
  reliabilityScore: number; // 0-100
  reliabilityLabel: ReliabilityLabel;
  evidenceCoverage: number; // 0-100
  sourceAgreement: number; // 0-100
  sourceCount: number;
  supportingSources: number;
  contradictingSources: number;
  sourceQuality: SourceQuality;
  reliability: ReliabilityBreakdown;
  claims: FactualClaim[];
  sources: EvidenceSource[];
  contradictions: Contradiction[];
  reason: string; // Why this score
  whyTrust: string; // Human readable why trust
  whyNotTrust: string; // Human readable why not trust
  verificationRecommended: boolean;
  recommendationText: string;
  verificationSteps?: VerificationStep[];
  debugInfo?: DebugInfo;
  warning?: string;
  timestamp: string;
}

export interface AnalyzeRequest {
  question: string;
  userEvidence?: UserEvidenceItem[];
  urls?: string[];
}

export interface AnalyzeResponse {
  success: boolean;
  data?: AnalysisResult;
  error?: string;
}
