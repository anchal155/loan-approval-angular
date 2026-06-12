export interface LoanAmendmentRequest {
  applicationId: string;
  newRequestedAmount: number;
  reason: string;
}