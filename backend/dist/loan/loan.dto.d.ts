export declare class LoanRequestDto {
    applicantId: string | undefined;
    requestedAmount: number | undefined;
    creditScore: number | undefined;
    annualIncome: number | undefined;
    employmentStatus: string | undefined;
}
export declare class LoanDecisionDto {
    applicantId: string | undefined;
    status: 'APPROVED' | 'REJECTED' | undefined;
    interestRate: number | null | undefined;
    reason: string | undefined;
}
