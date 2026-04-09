const service = require('../SERVICES/expenseservice');

exports.getexpenses = (req, res) => res.json(service.getProcessedData(req.query.month));

exports.createexpense = (req, res) => {
    
    if (!req.body.description || !req.body.amount) {
        return res.status(400).json({ error: "Missing description or amount" });
    }
    res.status(201).json(service.addexpense(req.body));
};

exports.deleteexpense = (req, res) => {
    service.deleteexpense(req.params.id);
    res.status(204).send();
};