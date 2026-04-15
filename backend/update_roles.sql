-- Update existing user roles in the database to match the new enum values
UPDATE users SET role = 'ROLE_PATIENT' WHERE role = 'PATIENT';
UPDATE users SET role = 'ROLE_DOCTOR' WHERE role = 'DOCTOR';
UPDATE users SET role = 'ROLE_ADMIN' WHERE role = 'ADMIN';
