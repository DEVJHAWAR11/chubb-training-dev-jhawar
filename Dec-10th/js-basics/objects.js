const claim = { id: 'CL-101', customer: 'Maya Patel', status: 'Submitted' };
const { id, customer } = claim;
const reviewed = { ...claim, status: 'Under review' };
console.log('Claim', id, 'belongs to', customer);
console.log('Original:', claim.status, '| Updated copy:', reviewed.status);
