const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../../API/db.json');

const readdb = () => {
    try {
        return JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
    } catch (e) {
        return { expenses: [] };
    }
};

const writedb = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

module.exports = {
    findAll: () => readdb().expenses,
    save: (expense) => {
        const db = readdb();
        db.expenses.push(expense);
        writedb(db);
        return expense;
    },
    remove: (id) => {
        const db = readdb();
        db.expenses = db.expenses.filter(e => e.id !== id);
        writedb(db);
    }
};