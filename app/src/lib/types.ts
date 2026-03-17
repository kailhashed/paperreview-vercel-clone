export type ReviewStatus = "PENDING" | "REVIEWING" | "COMPLETED" | "FAILED";

export type ReviewSections = {
  summary: string;
  strengths: string[];
  weaknesses: string[];
  detailedComments: string[];
  questionsForAuthors: string[];
  overallAssessment: string;
  fullReview: string;
  aggregateMetrics: {
    novelty: number;
    clarity: number;
    method: number;
    impact: number;
  };
};

export type ReviewRecord = {
  token: string;
  createdAt: string; // ISO
  updatedAt: string; // ISO
  email: string;
  venue?: string;
  title?: string;
  status: ReviewStatus;
  error?: string;
  sections?: ReviewSections;
};

