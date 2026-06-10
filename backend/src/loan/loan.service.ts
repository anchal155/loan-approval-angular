import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { LoanDecisionDto, LoanRequestDto } from './loan.dto';

@Injectable()
export class LoanService {
  private readonly logger = new Logger(LoanService.name);

  /**
   * Evaluates a loan request based on credit score and other factors.
   * @param request The loan request to evaluate
   * @returns LoanDecisionDto with approval status and interest rate if approved
   * @throws BadRequestException if credit score is missing
   */
  evaluate(request: LoanRequestDto): LoanDecisionDto {
    this.logger.log(`Evaluating loan for applicantId: ${request.applicantId}`);

    if (!request.creditScore) {
      throw new BadRequestException('Credit score is required');
    }

    if (request.creditScore >= 750) {
      return {
        applicantId: request.applicantId,
        status: 'APPROVED',
        interestRate: 7.5,
        reason: 'Excellent profile'
      };
    }

    if (request.creditScore >= 600) {
      return {
        applicantId: request.applicantId,
        status: 'APPROVED',
        interestRate: 12.0,
        reason: 'Standard profile'
      };
    }

    return {
      applicantId: request.applicantId,
      status: 'REJECTED',
      interestRate: null,
      reason: 'Credit score too low'
    };
  }
}