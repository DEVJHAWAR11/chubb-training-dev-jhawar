const policies = JSON.parse(document.querySelector('#policy-data').textContent);
const filter = document.querySelector('#type');
const rows = document.querySelector('#rows');
const total = document.querySelector('#total');
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

for (const type of new Set(policies.map((policy) => policy.type))) {
  filter.add(new Option(type, type));
}

function render() {
  const visible = policies.filter((policy) => !filter.value || policy.type === filter.value);
  rows.replaceChildren();
  for (const policy of visible) {
    const row = rows.insertRow();
    for (const value of [policy.id, policy.name, policy.type, currency.format(policy.premium)]) {
      row.insertCell().textContent = value;
    }
  }
  const premium = visible.reduce((sum, policy) => sum + policy.premium, 0);
  total.textContent = `Total annual premium: ${currency.format(premium)}`;
}

filter.addEventListener('change', render);
render();
