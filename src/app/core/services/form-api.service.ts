import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';

const API_BASE = 'https://space-1.space/api';

export interface RegistrationPayload {
  registrationType: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  state: string;
  city: string;
  address: string;
  organisation: string;
  programmeInterests: string;
}

export interface EnquiryPayload {
  enquiryType: string;
  fullName: string;
  email: string;
  phone: string;
  occupation: string;
  message: string;
}

export interface ApiResponse {
  message?: string;
  [key: string]: unknown;
}

@Injectable({ providedIn: 'root' })
export class FormApiService {
  private readonly http = inject(HttpClient);

submitRegistration(payload: RegistrationPayload): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${API_BASE}/submit-registration.php`, payload);
  }

  submitEnquiry(payload: EnquiryPayload): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${API_BASE}/submit-enquiry.php`, payload);
  }
}

