export type EvaluationOption = "Sí" | "Parcialmente" | "No";

export interface UserResponse {
  sectionId: string;
  questionId: number;
  option: EvaluationOption;
  evidenceUrl?: string;
}

export interface EvaluationState {
  responses: UserResponse[];
}
