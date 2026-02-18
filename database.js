const Datastore = require('nedb-promises');
const path = require('path');

const dbPath = process.env.DB_PATH || path.join(__dirname, 'data');

// Create data directory path
const db = {
  sales:       Datastore.create({ filename: path.join(dbPath, 'sales.db'),       autoload: true }),
  expenses:    Datastore.create({ filename: path.join(dbPath, 'expenses.db'),    autoload: true }),
  bills:       Datastore.create({ filename: path.join(dbPath, 'bills.db'),       autoload: true }),
  lottery:     Datastore.create({ filename: path.join(dbPath, 'lottery.db'),     autoload: true }),
  payroll:     Datastore.create({ filename: path.join(dbPath, 'payroll.db'),     autoload: true }),
  owner:       Datastore.create({ filename: path.join(dbPath, 'owner.db'),       autoload: true }),
  accounts:    Datastore.create({ filename: path.join(dbPath, 'accounts.db'),    autoload: true }),
  settings:    Datastore.create({ filename: path.join(dbPath, 'settings.db'),    autoload: true }),
};

module.exports = db;
