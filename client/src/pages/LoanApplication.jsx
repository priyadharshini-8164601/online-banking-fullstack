import React, { useState } from 'react';

export default function LoanApplication() {
    const [form, setForm] = useState({ loan_type: 'Personal', amount: '', tenure_months: '' });
    const [status, setStatus] = useState('');

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.amount || !form.tenure_months) {
            setStatus('Please fill in all mandatory fields.');
            return;
        }
        setStatus('Loan application submitted successfully!');
    };

    return (
        <div className="container mt-4">
            <h3>Apply for a Loan</h3>
            {status && <div className="alert alert-info">{status}</div>}
            <form onSubmit={handleSubmit}>
                <select name="loan_type" className="form-select mb-3" value={form.loan_type} onChange={handleChange}>
                    <option value="Personal">Personal Loan</option>
                    <option value="Home">Home Loan</option>
                    <option value="Education">Education Loan</option>
                </select>
                <input name="amount" type="number" className="form-control mb-3" placeholder="Loan Amount (INR)" onChange={handleChange} />
                <input name="tenure_months" type="number" className="form-control mb-3" placeholder="Tenure (Months)" onChange={handleChange} />
                <button type="submit" className="btn btn-primary">Submit Application</button>
            </form>
        </div>
    );
}
