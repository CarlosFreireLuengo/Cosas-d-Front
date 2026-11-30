export type IncidentSeverity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export interface Incident {
  id?: string;
  title: string;
  severity: IncidentSeverity | string;
  sourceIp: string;
  affectedAsset: string;
  resolved: boolean;
}