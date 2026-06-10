import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { LoanDecision, LoanRequest } from './loan.model';

@Injectable({ providedIn: 'root' })
export class LoanService {
  private readonly apiUrl = 'http://localhost:3000/api/loans';

  constructor(private http: HttpClient) {}

  /**
   * Evaluates a loan request and returns the decision.
   * @param request The loan request to evaluate
   * @returns Observable of LoanDecision
   */
  evaluate(request: LoanRequest): Observable<LoanDecision> {
    return this.http.post<LoanDecision>(`${this.apiUrl}/evaluate`, request).pipe(
      catchError(error => throwError(() => new Error('Failed to evaluate loan request')))
    );
  }

  /**
   * Retrieves loan request history for an applicant.
   * @param applicantId The ID of the applicant
   * @returns Observable of array of LoanRequest
   */
  getHistory(applicantId: string): Observable<LoanRequest[]> {
    return this.http.get<LoanRequest[]>(`${this.apiUrl}/history/${applicantId}`).pipe(
      catchError(error => throwError(() => new Error('Failed to retrieve loan history')))
    );
  }
}