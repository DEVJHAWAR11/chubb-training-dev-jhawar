import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PolicyService {
  readonly policies = [
    { id: 'SL-101', name: 'Family Life', type: 'Life', premium: 420, description: 'Life cover for a nominated beneficiary.' },
    { id: 'SL-102', name: 'Starter Home', type: 'Home', premium: 550, description: 'Cover for your home and belongings.' },
    { id: 'SL-104', name: 'Everyday Auto', type: 'Auto', premium: 780, description: 'Cover for your daily vehicle.' },
  ];

  find(id: string) {
    return this.policies.find((policy) => policy.id === id);
  }
}
