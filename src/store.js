import fs from 'fs';

export class LeaseStore {
  constructor(path) {
    this.path = path;
    if (!fs.existsSync(path)) {
      fs.mkdirSync(path.split('/').slice(0, -1).join('/'), { recursive: true });
      fs.writeFileSync(path, JSON.stringify({ leases: [] }, null, 2));
    }
  }
  _read() {
    return JSON.parse(fs.readFileSync(this.path, 'utf8'));
  }
  _write(data) {
    fs.writeFileSync(this.path, JSON.stringify(data, null, 2));
  }
  list() { return this._read().leases; }
  get(name) { return this.list().find(l => l.name === name); }
  addLease({ name, monthly, start }) {
    const data = this._read();
    if (data.leases.some(l => l.name === name)) throw new Error('lease already exists');
    const entry = { name, monthly, start, payments: [] };
    data.leases.push(entry);
    this._write(data);
    return entry;
  }
  addPayment(name, payment) {
    const data = this._read();
    const lease = data.leases.find(l => l.name === name);
    if (!lease) throw new Error('not found');
    lease.payments.push(payment);
    this._write(data);
  }
}
