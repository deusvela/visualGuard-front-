import { ReqResType } from '@api/core/MainTypes.type.ts';

type IssueSeverity = 'low' | 'medium' | 'critical';

type BoundingBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type VisualIssue = {
  id: number;
  title: string;
  description: string;
  severity: IssueSeverity;
  confidence: number;
  bbox: BoundingBox | null;
};

type ScanPageTypeRequest = {
  screenshot: File;
  pageUrl?: string;
};

type ScanPageTypeResponse = {
  status: 'success' | 'error';
  isBaselineCreated: boolean;
  baselineId: string | null;
  similarity: number | null;
  ssimScore: number | null;
  embeddingDistance: number | null;
  issuesCount: number;
  issues: VisualIssue[];
  diffImageUrl: string | null;
};

type ScanPageType = ReqResType<ScanPageTypeRequest, ScanPageTypeResponse>;

type BaselineStatusTypeRequest = {
  pageUrl?: string;
};

type BaselineStatusTypeResponse = {
  status: 'success' | 'error';
  exists: boolean;
  baselineId: string | null;
  pageUrl?: string | null;
};

type BaselineStatusType = ReqResType<
  BaselineStatusTypeRequest,
  BaselineStatusTypeResponse
>;

type SaveBaselineTypeRequest = {
  screenshot: File;
  pageUrl?: string;
};

type SaveBaselineTypeResponse = {
  status: 'success' | 'error';
  message: string;
  baselineId: string;
  pageUrl?: string | null;
};

type SaveBaselineType = ReqResType<
  SaveBaselineTypeRequest,
  SaveBaselineTypeResponse
>;

type DeleteBaselineTypeRequest = {
  baselineId: string;
};

type DeleteBaselineTypeResponse = {
  status: 'success' | 'error';
  message: string;
  baselineId?: string | null;
  pageUrl?: string | null;
};

type DeleteBaselineType = ReqResType<
  DeleteBaselineTypeRequest,
  DeleteBaselineTypeResponse
>;

export type {
  BaselineStatusType,
  DeleteBaselineType,
  SaveBaselineType,
  ScanPageType,
  VisualIssue,
};
