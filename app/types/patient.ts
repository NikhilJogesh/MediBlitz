export interface Patient {
  _id: string;
  patientId: string;
  name: string;
  age: number;
  bloodGroup: string;
  bloodPressure: string;
  cholesterol: number;
  doctorReferred: string;
  diagnosis: string;
  riskLevel: 'low' | 'medium' | 'high';
  createdAt: string;
  lastUpdated: string;
}
