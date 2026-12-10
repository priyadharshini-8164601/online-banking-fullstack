import React, { useState } from 'react';

export default function LoanApplication() {
    const [form, setForm] = useState({ loan_type: 'Personal', amount: '', tenure_months: '' });
    const [alert, setAlert] = useState({ type: '', message: '' });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.amount || !form.tenure_months || Number(form.amount) <= 0 || Number(form.tenure_months) <= 0) {
            setAlert({ type: 'danger', message: 'Please enter positive values for all mandatory fields.' });
            return;
        }
        setAlert({ type: 'success', message: 'Loan application submitted successfully!' });
    };

    return (
        <div className="container mt-4">
            <h3>Apply for a Loan</h3>
            {alert.message && <div className={`alert alert-${alert.type}`}>{alert.message}</div>}
            <form onSubmit={handleSubmit}>
                <select name="loan_type" className="form-select mb-3" value={form.loan_type} onChange={handleChange}>
                    <option value="Personal">Personal Loan</option>
                    <option value="Home">Home Loan</option>
                    <option value="Education">Education Loan</option>
                    <option value="Vehicle">Vehicle Loan</option>
                </select>
                <input name="amount" type="number" className="form-control mb-3" placeholder="Loan Amount (INR)" onChange={handleChange} />
                <input name="tenure_months" type="number" className="form-control mb-3" placeholder="Tenure (Months)" onChange={handleChange} />
                <button type="submit" className="btn btn-primary">Submit Application</button>
            </form>
        </div>
    );
}
