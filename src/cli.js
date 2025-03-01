#!/usr/bin/env node
import { LeaseStore } from "./store.js";
import { formatMoney, nextReminder } from "./utils.js";

const store = new LeaseStore("./data/leases.json");
const [,, cmd, ...args] = process.argv;

function printUsage() {
  console.log("Examples: lease add <name> <monthly> <YYYY-MM-DD>")
  console.log("          lease list")
  console.log("          lease pay <name> <YYYY-MM-DD> <amount>")
  console.log("          lease due <name> [from]")
  console.log("Usage: lease <add|list|pay|due>");
}

switch (cmd) {
  case "add": {
    const [name, monthly, start] = args;
    if (!name || !monthly || !start) return printUsage();
    store.addLease({ name, monthly: Number(monthly), start });
    console.log(`added ${name}`);
    break;
  }
  case "list": {
    const leases = store.list();
    leases.forEach(l => console.log(`${l.name} $${formatMoney(l.monthly)} start=${l.start}`));
    break;
  }
  case "pay": {
    const [name, date, amount] = args;
    if (!name || !date || !amount) return printUsage();
    store.addPayment(name, { date, amount: Number(amount) });
    console.log(`payment recorded for ${name}`);
    break;
  }
  case "due": {
    const [name, from] = args;
    if (!name) return printUsage();
    const lease = store.get(name);
    if (!lease) { console.error("not found"); process.exit(1); }
    console.log(nextReminder(lease, from));
    break;
  }
  default:
    printUsage();
}
