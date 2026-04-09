const express = require('express');
const cors = require('cors');

const expenseRoutes = require('./API/ROUTES/expenseroutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('UI')); 

app.use('/api/expenses', expenseRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));