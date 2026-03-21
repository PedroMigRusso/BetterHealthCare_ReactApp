// Patient types
export interface Patient {
  id: number
  name: string
  healthNumber: string
  dateOfBirth?: string
  email?: string
  phone?: string
  address?: string
  createdAt?: string
  updatedAt?: string
}

export interface CreatePatientDto {
  name: string
  healthNumber: string
}

// Medical File types
export interface MedicalFile {
  id: number
  patientId: number
  fileName: string
  fileUrl?: string
  uploadedAt?: string
  patient?: Patient
}

export interface CreateMedicalFileDto {
  patientId: number
  fileName: string
}

// Patient Action types
export interface PatientAction {
  id: number
  patientId: number
  procedureId: number
  dateOfProcedure: string
  filesId?: number[]
  procedure?: Procedure
  patient?: Patient
  patientName?: string
  procedureName?: string
  actionType?: string // For backward compatibility
  actionDate?: string // For backward compatibility
  description?: string // For backward compatibility
  medicalFiles?: MedicalFile[]
}

export interface CreatePatientActionDto {
  patientId: number
  procedureId: number
  dateOfProcedure: string
}

// Procedure types (independent templates, not tied to patients)
export interface Procedure {
  id: number
  name: string
  type: string // "Operation", "Analysis", etc.
}

export interface CreateProcedureDto {
  name: string
  type: string
}

// API Response types
export interface ApiResponse<T> {
  data?: T
  message?: string
  success: boolean
}

export interface ApiErrorResponse {
  message: string
  errors?: Record<string, string[]>
}
