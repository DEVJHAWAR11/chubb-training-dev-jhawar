import { Injectable, signal } from '@angular/core';

export const claimStatuses = ['Submitted', 'Under review', 'Approved'] as const;
export type ClaimStatus = (typeof claimStatuses)[number];

export interface ClaimDraft {
  customer: string;
  policyId: string;
  description: string;
}

interface Claim extends ClaimDraft {
  id: string;
  status: ClaimStatus;
}

@Injectable({ providedIn: 'root' })
export class ClaimService {
  private nextId = 103;
  private readonly records = signal<Claim[]>([
    { id: 'CL-101', customer: 'Maya Patel', policyId: 'SL-104', description: 'Windshield damage', status: 'Under review' },
    { id: 'CL-102', customer: 'Jordan Lee', policyId: 'SL-102', description: 'Water damage in kitchen', status: 'Submitted' },
  ]);
  readonly claims = this.records.asReadonly();

  find(id: string) {
    return this.claims().find((claim) => claim.id === id);
  }

  addClaim(draft: ClaimDraft) {
    const id = `CL-${this.nextId++}`;
    this.records.update((claims) => [...claims, { ...draft, id, status: 'Submitted' }]);
    return id;
  }

  updateStatus(id: string, status: ClaimStatus) {
    this.records.update((claims) => claims.map((claim) => claim.id === id ? { ...claim, status } : claim));
  }
}
