const loaddata = async () => {
    const searchTerm = document.getElementById('filter').value.toLowerCase();
    const res = await fetch(`/api/expenses`);
    const data = await res.json();
    
    let filteredExpenses = data.expenses;
    
    if (searchTerm) {
        filteredExpenses = data.expenses.filter(exp => 
            exp.description.toLowerCase().includes(searchTerm)
        );
    }

    const newTotal = filteredExpenses.reduce((sum, exp) => sum + parseFloat(exp.amount), 0);
    
    document.getElementById('total').innerText = `$${newTotal.toFixed(2)}`;
    render(filteredExpenses);
};

const render = (items) => {
    const list = document.getElementById('list');
    list.innerHTML = items.map(i => `
        <div class="item">
            <span>${i.description} ($${parseFloat(i.amount).toFixed(2)}) - <strong>${i.category}</strong></span>
            <button onclick="deleteItem('${i.id}')">Delete</button>
        </div>
    `).join('');
};

document.getElementById('form').onsubmit = async (e) => {
    e.preventDefault();
    
    const newExpense = {
        description: document.getElementById('desc').value,
        amount: document.getElementById('amt').value,
        category: document.getElementById('cat').value
    };

    await fetch('/api/expenses', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(newExpense)
    });

    e.target.reset();
    loadData();
};

const deleteItem = async (id) => {
    await fetch(`/api/expenses/${id}`, { method: 'DELETE' });
    loadData();
};

loadData();