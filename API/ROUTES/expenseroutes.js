const express = require('express');
const router = express.Router();
const ctrl = require('../CONTROLERS/expensecontroler');

router.get('/', ctrl.getExpenses);
router.post('/', ctrl.createExpense);
router.delete('/:id', ctrl.deleteExpense);

module.exports = router;