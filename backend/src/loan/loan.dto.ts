import { IsString, IsNumber, IsEnum } from 'class-validator';

export class LoanRequestDto {
  @IsString()
  applicantId!: string;

  @IsNumber()
  requestedAmount!: number;

  @IsNumber()
  creditScore!: number;

  @IsNumber()
  annualIncome!: number;

  @IsEnum(['SALARIED', 'SELF_EMPLOYED', 'UNEMPLOYED', 'RETIRED'])
  employmentStatus!: string;
}

export class LoanDecisionDto {
  @IsString()
  applicantId!: string;

  @IsEnum(['APPROVED', 'REJECTED'])
  status!: 'APPROVED' | 'REJECTED';

  @IsNumber({ allowNaN: false, allowInfinity: false }, { nullable: true })
  interestRate!: number | null;

  @IsString()
  reason!: string;
}