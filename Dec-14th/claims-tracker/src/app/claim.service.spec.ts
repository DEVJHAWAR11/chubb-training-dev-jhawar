import { ClaimService } from './claim.service';

describe('ClaimService', () => {
  it('adds a submitted claim and updates its status in the list', () => {
    const service = new ClaimService();
    const previousCount = service.claims().length;
    const id = service.addClaim({ customer: 'Maya Patel', policyId: 'SL-104', description: 'Side mirror damage' });

    expect(service.claims().length).toBe(previousCount + 1);
    expect(service.find(id)?.status).toBe('Submitted');
    service.updateStatus(id, 'Approved');
    expect(service.claims().find((claim) => claim.id === id)?.status).toBe('Approved');
  });
});
