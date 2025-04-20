import { formatMoney, nextReminder } from '../src/utils.js';
console.log(formatMoney(12) === '12.00' ? 'ok' : 'bad');
console.log(nextReminder({ start: '2024-01-31' }, '2024-02-01'));
