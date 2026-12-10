const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const db = require('../db');

const VALID_LOAN_TYPES = ['Personal', 'Home', 'Education', 'Vehicle'];

router.post('/apply', auth, async (req, res) => {
    const { loan_type, amount, tenure_months } = req.body;
    if (!loan_type || !amount || !tenure_months) {
        return res.status(400).json({ message: 'All fields are required' });
    }
    if (!VALID_LOAN_TYPES.includes(loan_type)) {
        return res.status(400).json({ message: 'Invalid loan type' });
    }
    if (Number(amount) <= 0 || Number(amount) > 5000000 || Number(tenure_months) <= 0 || Number(tenure_months) > 360) {
        return res.status(400).json({ message: 'Amount (1-50,00,000) or tenure (1-360 months) out of valid range' });
    }
    try {
        await db.query(
            'INSERT INTO loan_applications (account_id, loan_type, amount, tenure_months) VALUES (?, ?, ?, ?)',
            [req.user.accountId, loan_type, amount, tenure_months]
        );
        return res.status(201).json({
            message: 'Loan application submitted successfully',
            application: { loan_type, amount, tenure_months, status: 'Pending' }
        });
    } catch (err) {
        return res.status(500).json({ message: 'Database error while submitting loan application' });
    }
});

module.exports = router;
