-- Fix user passwords to work with "123456"
-- Hash generated with: bcrypt.hash('123456', 10)

UPDATE users
SET password = '$2b$10$l4iWK5Y.7Kg7SOjFebNVCeefXyNjgp4mVetYKPDsNWEgrZuzzg3VO'
WHERE account_number IN ('ceo001', 'manager001', 'worker001', 'worker002', 'worker003', 'maint001');

-- Verify update
SELECT account_number, name, role,
       substring(password, 1, 20) || '...' as password_hash
FROM users
ORDER BY id;
