const policies = [
  { type: 'Life', premium: 420 },
  { type: 'Home', premium: 550 },
  { type: 'Auto', premium: 780 },
];
console.log('Policy types:', policies.map((policy) => policy.type));
console.log('Under $600:', policies.filter((policy) => policy.premium < 600));
console.log('Total:', policies.reduce((total, policy) => total + policy.premium, 0));
console.log('Auto policy:', policies.find((policy) => policy.type === 'Auto'));
