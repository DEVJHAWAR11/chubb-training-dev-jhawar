const policies = require('./policies.json');
const text = JSON.stringify(policies[0], null, 2);
const restored = JSON.parse(text);
console.log('JSON text:', text);
console.log('Restored policy:', restored.name, '| Premium:', restored.premium);
