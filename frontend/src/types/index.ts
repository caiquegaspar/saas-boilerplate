// Interfaces compartilhadas entre services, stores e componentes.
// Espelham os models do Prisma — mantê-las em sync ao alterar o schema.

export interface Creator {
  id: string;
  name: string;
  email: string;
  niche: string | null;
  audience: number | null;
  platform: string | null;
  currentRevenue: string | null;
  monetization: string[];
  availability: string | null;
  goal: string | null;
  commitment: string | null;
  refCode: string;
  status: string;
  createdAt: string;
}

export interface CreateCreatorDto {
  name: string;
  email: string;
  phone?: string;
  platform?: string;
  audience?: number;
  niche?: string;
  currentRevenue?: string;
  monetization?: string[];
  availability?: string;
  goal?: string;
  commitment?: string;
}

export interface TrackEventPayload {
  refCode?: string | null;
  eventType: string;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  utmContent?: string | null;
  utmTerm?: string | null;
  metadata?: Record<string, unknown>;
}

export interface AnalyticsOverview {
  totalCreators: number;
  totalViews: number;
  totalFormStarts: number;
  totalConversions: number;
  conversionRate: number;
}

export interface UtmRow {
  source: string;
  medium: string | null;
  campaign: string | null;
  views: number;
  formStarts: number;
  conversions: number;
  conversionRate: number;
}

export interface SectionData {
  type: string;
  enabled: boolean;
  order: number;
  data: Record<string, string | number | boolean | string[]>;
}

export interface LandingConfig {
  id: string;
  slug: string;
  content: { sections: SectionData[] };
  published: boolean;
}

export interface AuthResponse {
  access_token: string;
}
