import { LeaseStore } from '../src/store.js';
import { nextReminder } from '../src/utils.js';

const store = new LeaseStore('./data/test.json');
store.addLease({ name: 'tmp', monthly: 1000, start: '2024-01-10' });
store.addPayment('tmp', { date: '2024-02-10', amount: 1000 });
console.log('next', nextReminder(store.get('tmp'), '2024-02-11'));
