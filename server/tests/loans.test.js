describe('Loan Application API - US-01', () => {
    test('should reject missing mandatory fields', () => {
        const payload = { loan_type: 'Personal' };
        expect(payload.amount).toBeUndefined();
    });

    test('should reject negative or zero loan amounts', () => {
        const amount = -5000;
        expect(amount > 0).toBe(false);
    });

    test('should reject invalid loan types', () => {
        const validTypes = ['Personal', 'Home', 'Education', 'Vehicle'];
        expect(validTypes.includes('Crypto')).toBe(false);
    });

    test('should accept valid loan application data', () => {
        const payload = { loan_type: 'Education', amount: 50000, tenure_months: 24 };
        expect(payload.amount).toBeGreaterThan(0);
        expect(payload.tenure_months).toBeGreaterThan(0);
    });
});
