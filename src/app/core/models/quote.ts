export interface VehicleDetails {
  make: string;
  model: string;
  year: string;
  registrationNumber: string;
  marketValue: string;
}

export interface DriverDetails {
  fullName: string;
  age: string;
  licenceNumber: string;
  drivingExperience: string;
  mobile: string;
}

export interface CoveragePlan {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface QuoteFormData {
  vehicle: VehicleDetails | null;
  driver: DriverDetails | null;
  coverage: CoveragePlan | null;
  totalPremium: number;
}

export interface FieldValidationEvent {
  fieldName: string;
  value: string;
  isValid: boolean;
  errors?: Record<string, any> | null;
}
