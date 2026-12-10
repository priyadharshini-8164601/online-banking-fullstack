USE online_banking;

CREATE TABLE IF NOT EXISTS loan_applications (
    loan_id INT PRIMARY KEY AUTO_INCREMENT,
    account_id INT NOT NULL,
    loan_type ENUM('Personal', 'Home', 'Education', 'Vehicle') NOT NULL,
    amount DECIMAL(14, 2) NOT NULL,
    tenure_months INT NOT NULL,
    status ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (account_id) REFERENCES accounts(account_id)
);
