const repo = require('../REPOSITORY/expenserepository');

module.exports = {
    getprocesseddata: (monthFilter) => {
        let expenses = repo.findAll();
        if (monthFilter) {
            expenses = expenses.filter(e => e.date.startsWith(monthFilter));
        }
        const total = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);
        return { expenses, total };
    },
    addexpense: (data) => {
        const newExpense = {
            id: Date.now().toString(),
            description: data.description,
            amount: parseFloat(data.amount),
            category: data.category,
            date: new Date().toISOString().split('T')[0]
        };
        return repo.save(newExpense);
    },
    deleteexpense: (id) => repo.remove(id)
};