-- Insert admin user: Khetesh Choudhary, age 60
-- Password: admin123 (BCrypt encoded)

INSERT INTO users (first_name, last_name, email, password, phone, dob, role, reg_amount, created_on, last_updated)
VALUES (
    'Khetesh',
    'Choudhary',
    'khetesh@admin.com',
    '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVymGe07xd00DMxs.AowpcvS',
    '9876543210',
    '1964-01-01',
    'ROLE_ADMIN',
    0,
    NOW(),
    NOW()
);
