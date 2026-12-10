const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

router.post('/apply', auth, async (req, res) => {
    const { loan_type, amount, tenure_months } = req.body;
    if (!loan_type || !amount || !tenure_months) {
        return res.status(400).json({ message: 'All fields are required' });
    }
    if (Number(amount) <= 0 || Number(tenure_months) <= 0) {
        return res.status(400).json({ message: 'Amount and tenure must be positive' });
    }
    return res.status(201).json({
        message: 'Loan application submitted successfully',
        application: { loan_type, amount, tenure_months, status: 'Pending' }
    });
});

module.exports = router;
