// Common types for Kollin Email Marketing project

export interface EmailTemplate {
  id: string;
  name: string;
  description: string;
  category: 'onboarding' | 'conversion' | 'engagement' | 'retention' | 'transactional';
  filePath: string;
  lastModified: Date;
}

export interface UserSegment {
  id: string;
  name: string;
  description: string;
  criteria: Record<string, any>;
}

export interface PersonalizationData {
  first_name?: string;
  last_name?: string;
  school_name?: string;
  program_name?: string;
  enrollment_year?: number;
  credits?: number;
  premium?: boolean;
  onboarded?: boolean;
  study_streak?: number;
  study_sessions_completed?: number;
  [key: string]: any;
}

export interface EmailConfig {
  from: string;
  to: string;
  subject: string;
  html: string;
  text?: string;
  attachments?: Array<{
    filename: string;
    path: string;
  }>;
}

export interface CustomerIOConfig {
  apiKey: string;
  siteId: string;
  region?: 'us' | 'eu';
}

export interface DeploymentResult {
  success: boolean;
  templateId?: string;
  message: string;
  errors?: string[];
}
