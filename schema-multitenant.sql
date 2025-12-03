-- ============================================================
-- FACTORYSIGHT - MULTI-TENANT DATABASE SCHEMA
-- One database, multiple companies
-- All tables have company_id for data isolation
-- ============================================================

-- Drop existing tables
DROP TABLE IF EXISTS productionlog CASCADE;
DROP TABLE IF EXISTS roster CASCADE;
DROP TABLE IF EXISTS auditlog CASCADE;
DROP TABLE IF EXISTS machine CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS company CASCADE;

-- ==========================================
-- 1. Company (NEW!)
-- ==========================================
CREATE TABLE company (
    id              SERIAL PRIMARY KEY,
    company_code    VARCHAR(50) UNIQUE NOT NULL,    -- "zzj", "abc", etc.
    company_name    VARCHAR(100) NOT NULL,          -- "ZZJ Textile Factory"
    is_active       BOOLEAN DEFAULT TRUE,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 2. Users
-- ==========================================
CREATE TABLE users (
    id              SERIAL PRIMARY KEY,
    company_id      INTEGER NOT NULL REFERENCES company(id) ON DELETE CASCADE,
    account_number  VARCHAR(50) NOT NULL,
    password        VARCHAR(255) NOT NULL,
    name            VARCHAR(50),
    language        VARCHAR(10) DEFAULT 'zh',
    role            VARCHAR(20) CHECK (role IN ('STAR', 'OTHER')),
    team_type       VARCHAR(20) DEFAULT 'operator'
                    CHECK (team_type IN ('operator', 'maintenance')),
    permissions     JSONB DEFAULT '{}',
    is_active       BOOLEAN DEFAULT TRUE,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by      INTEGER REFERENCES users(id),
    UNIQUE(company_id, account_number)  -- Unique within company
);

-- ==========================================
-- 3. Machine
-- ==========================================
CREATE TABLE machine (
    id              SERIAL PRIMARY KEY,
    company_id      INTEGER NOT NULL REFERENCES company(id) ON DELETE CASCADE,
    machine_code    VARCHAR(50) NOT NULL,
    machine_name    VARCHAR(100),
    status          VARCHAR(20) DEFAULT 'active'
                    CHECK (status IN ('active', 'maintenance', 'offline')),
    alert_status    VARCHAR(20) DEFAULT 'none'
                    CHECK (alert_status IN ('none', 'blue_light', 'red_light')),
    alert_time      TIMESTAMP,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(company_id, machine_code)  -- Unique within company
);

-- ==========================================
-- 4. ProductionLog
-- ==========================================
CREATE TABLE productionlog (
    id              SERIAL PRIMARY KEY,
    company_id      INTEGER NOT NULL REFERENCES company(id) ON DELETE CASCADE,
    machine_id      INTEGER REFERENCES machine(id),
    log_date        DATE NOT NULL,
    log_time        TIME,
    shift           VARCHAR(10),
    custom_data     JSONB,
    uploaded_by     INTEGER REFERENCES users(id),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 5. Roster (One worker → Multiple machines)
-- ==========================================
CREATE TABLE roster (
    id              SERIAL PRIMARY KEY,
    company_id      INTEGER NOT NULL REFERENCES company(id) ON DELETE CASCADE,
    user_id         INTEGER REFERENCES users(id),
    shift           VARCHAR(10) CHECK (shift IN ('A', 'B', 'C')),
    position        VARCHAR(50),
    machine_codes   TEXT[],  -- Array of machine codes ["301", "302", "303"]
    start_date      DATE NOT NULL,
    end_date        DATE,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_by      INTEGER REFERENCES users(id)
);

-- ==========================================
-- 6. AuditLog
-- ==========================================
CREATE TABLE auditlog (
    id              SERIAL PRIMARY KEY,
    company_id      INTEGER NOT NULL REFERENCES company(id) ON DELETE CASCADE,
    user_id         INTEGER REFERENCES users(id),
    action          VARCHAR(50),
    table_name      VARCHAR(50),
    record_id       INTEGER,
    old_value       JSONB,
    new_value       JSONB,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- Indexes for Performance
-- ==========================================
CREATE INDEX idx_users_company ON users(company_id);
CREATE INDEX idx_machine_company ON machine(company_id);
CREATE INDEX idx_productionlog_company ON productionlog(company_id);
CREATE INDEX idx_productionlog_date ON productionlog(log_date);
CREATE INDEX idx_productionlog_machine ON productionlog(machine_id);
CREATE INDEX idx_roster_company ON roster(company_id);
CREATE INDEX idx_roster_user ON roster(user_id);
CREATE INDEX idx_auditlog_company ON auditlog(company_id);
CREATE INDEX idx_auditlog_user ON auditlog(user_id);
CREATE INDEX idx_auditlog_date ON auditlog(created_at);

-- ============================================================
-- DEMO DATA - 3 Companies
-- ============================================================

-- Companies
INSERT INTO company (id, company_code, company_name, is_active)
VALUES
    (1, 'zzj', 'ZZJ Textile Factory', true),
    (2, 'demo', 'Demo Factory Inc', true),
    (3, 'test', 'Test Manufacturing Co', true);

SELECT setval('company_id_seq', 3);

-- ============================================================
-- ZZJ COMPANY DATA (company_id = 1)
-- ============================================================

-- Users (Password: 123456 for all)
INSERT INTO users (id, company_id, account_number, password, name, role, team_type, permissions, language)
VALUES (
    1, 1, 'ceo001',
    '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
    '王董事長', 'STAR', 'operator',
    '{"can_manage_users": true, "can_manage_machines": true, "can_manage_roster": true, "can_upload_data": true, "can_delete_data": true, "can_view_audit": true, "can_view_all_data": true}',
    'zh'
);

INSERT INTO users (id, company_id, account_number, password, name, role, team_type, permissions, language, created_by)
VALUES
(2, 1, 'manager001', '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
 '李經理', 'OTHER', 'operator',
 '{"can_manage_users": false, "can_manage_machines": false, "can_manage_roster": true, "can_upload_data": true, "can_delete_data": false, "can_view_audit": true, "can_view_all_data": true}',
 'zh', 1),
(3, 1, 'worker001', '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
 '張三', 'OTHER', 'operator',
 '{"can_manage_users": false, "can_manage_machines": false, "can_manage_roster": false, "can_upload_data": true, "can_delete_data": false, "can_view_audit": false, "can_view_all_data": false}',
 'zh', 1),
(4, 1, 'worker002', '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
 '李四', 'OTHER', 'operator',
 '{"can_manage_users": false, "can_manage_machines": false, "can_manage_roster": false, "can_upload_data": true, "can_delete_data": false, "can_view_audit": false, "can_view_all_data": false}',
 'zh', 1),
(5, 1, 'worker003', '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
 '王五', 'OTHER', 'operator',
 '{"can_manage_users": false, "can_manage_machines": false, "can_manage_roster": false, "can_upload_data": true, "can_delete_data": false, "can_view_audit": false, "can_view_all_data": false}',
 'zh', 1),
(6, 1, 'maint001', '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
 '修理工A', 'OTHER', 'maintenance',
 '{"can_manage_users": false, "can_manage_machines": true, "can_manage_roster": false, "can_upload_data": false, "can_delete_data": false, "can_view_audit": false, "can_view_all_data": true}',
 'zh', 1);

-- Machines (45 total: 301-309, 401-409, 501-509, 601-609, 701-709)
INSERT INTO machine (company_id, machine_code, machine_name, status, alert_status)
SELECT 1, m.code, '喷气机台 ' || m.code, 'active', 'none'
FROM (
    SELECT generate_series(301, 309)::text AS code
    UNION ALL SELECT generate_series(401, 409)::text
    UNION ALL SELECT generate_series(501, 509)::text
    UNION ALL SELECT generate_series(601, 609)::text
    UNION ALL SELECT generate_series(701, 709)::text
) m;

-- Set some machines with alerts for demo
UPDATE machine SET status = 'maintenance', alert_status = 'blue_light', alert_time = NOW()
WHERE company_id = 1 AND machine_code = '306';

UPDATE machine SET status = 'active', alert_status = 'red_light', alert_time = NOW()
WHERE company_id = 1 AND machine_code = '404';

-- Sample Roster (One worker → Multiple machines)
INSERT INTO roster (company_id, user_id, shift, position, machine_codes, start_date, updated_by)
VALUES
    (1, 3, 'A', '一岗', ARRAY['301', '302', '303', '304', '305'], '2025-10-01', 2),
    (1, 4, 'B', '一岗', ARRAY['301', '302', '303', '304', '305'], '2025-10-01', 2),
    (1, 5, 'A', '一岗', ARRAY['401', '402', '403', '404', '405'], '2025-10-01', 2);

-- ProductionLog is EMPTY - ready for CSV upload!

-- ============================================================
-- DEMO COMPANY DATA (company_id = 2)
-- ============================================================

INSERT INTO users (company_id, account_number, password, name, role, team_type, permissions, language)
VALUES (
    2, 'admin',
    '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
    'Demo Admin', 'STAR', 'operator',
    '{"can_manage_users": true, "can_manage_machines": true, "can_manage_roster": true, "can_upload_data": true, "can_delete_data": true, "can_view_audit": true, "can_view_all_data": true}',
    'en'
);

INSERT INTO machine (company_id, machine_code, machine_name, status)
VALUES
    (2, 'M001', 'Machine 001', 'active'),
    (2, 'M002', 'Machine 002', 'active');

-- ============================================================
-- TEST COMPANY DATA (company_id = 3)
-- ============================================================

INSERT INTO users (company_id, account_number, password, name, role, team_type, permissions, language)
VALUES (
    3, 'test',
    '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
    'Test User', 'STAR', 'operator',
    '{"can_manage_users": true, "can_manage_machines": true, "can_manage_roster": true, "can_upload_data": true, "can_delete_data": true, "can_view_audit": true, "can_view_all_data": true}',
    'en'
);

-- Reset sequence
SELECT setval('users_id_seq', (SELECT MAX(id) FROM users));

-- ============================================================
-- VERIFY DATA
-- ============================================================
-- SELECT c.company_name, COUNT(u.id) as user_count
-- FROM company c
-- LEFT JOIN users u ON c.id = u.company_id
-- GROUP BY c.id, c.company_name;

-- SELECT c.company_name, COUNT(m.id) as machine_count
-- FROM company c
-- LEFT JOIN machine m ON c.id = m.company_id
-- GROUP BY c.id, c.company_name;
