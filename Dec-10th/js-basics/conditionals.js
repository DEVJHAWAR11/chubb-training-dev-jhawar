const claimAmount = 1250;
const status = 'Submitted';
if (claimAmount > 1000) {
  console.log('Claim needs an extra review.');
} else {
  console.log('Claim follows the standard review.');
}
switch (status) {
  case 'Submitted': console.log('Waiting for review.'); break;
  case 'Approved': console.log('Ready for payment.'); break;
  default: console.log('Check the claim record.');
}
