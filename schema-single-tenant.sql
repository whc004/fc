-- ============================================================
-- FACTORYSIGHT - SINGLE-TENANT DATABASE SCHEMA
-- Each deployment = One company = One database
-- NO company_id needed!
-- ============================================================

-- Drop existing tables
DROP TABLE IF EXISTS productionlog CASCADE;
DROP TABLE IF EXISTS roster CASCADE;
DROP TABLE IF EXISTS auditlog CASCADE;
DROP TABLE IF EXISTS machine CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ==========================================
-- 1. Users
-- ==========================================
CREATE TABLE users (
    id              SERIAL PRIMARY KEY,
    account_number  VARCHAR(50) UNIQUE NOT NULL,
    password        VARCHAR(255) NOT NULL,
    name            VARCHAR(50),
    language        VARCHAR(10) DEFAULT 'zh',
    role            VARCHAR(20) CHECK (role IN ('STAR', 'OTHER')),
    team_type       VARCHAR(20) DEFAULT 'operator'
                    CHECK (team_type IN ('operator', 'maintenance')),
    permissions     JSONB DEFAULT '{}',
    is_active       BOOLEAN DEFAULT TRUE,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by      INTEGER REFERENCES users(id)
);

-- ==========================================
-- 2. Machine
-- ==========================================
CREATE TABLE machine (
    id              SERIAL PRIMARY KEY,
    machine_code    VARCHAR(50) UNIQUE NOT NULL,
    machine_name    VARCHAR(100),
    status          VARCHAR(20) DEFAULT 'active'
                    CHECK (status IN ('active', 'maintenance', 'offline')),
    alert_status    VARCHAR(20) DEFAULT 'none'
                    CHECK (alert_status IN ('none', 'blue_light', 'red_light')),
    alert_time      TIMESTAMP,
    metadata        JSONB DEFAULT '{}',  -- Flexible machine-specific data
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 3. ProductionLog
-- ==========================================
CREATE TABLE productionlog (
    id              SERIAL PRIMARY KEY,
    machine_id      INTEGER REFERENCES machine(id),
    log_date        DATE NOT NULL,
    log_time        TIME,
    shift           VARCHAR(10),
    custom_data     JSONB,
    uploaded_by     INTEGER REFERENCES users(id),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 4. Roster (One worker → Multiple machines)
-- ==========================================
CREATE TABLE roster (
    id              SERIAL PRIMARY KEY,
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
-- 5. AuditLog
-- ==========================================
CREATE TABLE auditlog (
    id              SERIAL PRIMARY KEY,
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
CREATE INDEX idx_productionlog_date ON productionlog(log_date);
CREATE INDEX idx_productionlog_machine ON productionlog(machine_id);
CREATE INDEX idx_roster_user ON roster(user_id);
CREATE INDEX idx_auditlog_user ON auditlog(user_id);
CREATE INDEX idx_auditlog_date ON auditlog(created_at);

-- ============================================================
-- ZZJ SAMPLE DATA
-- ============================================================

-- Users (Password: 123456 for all)
INSERT INTO users (id, account_number, password, name, role, team_type, permissions, language)
VALUES (
    1, 'ceo001',
    '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
    '王董事長', 'STAR', 'operator',
    '{"can_manage_users": true, "can_manage_machines": true, "can_manage_roster": true, "can_upload_data": true, "can_delete_data": true, "can_view_audit": true, "can_view_all_data": true}',
    'zh'
);

INSERT INTO users (id, account_number, password, name, role, team_type, permissions, language, created_by)
VALUES
(2, 'manager001', '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
 '李經理', 'OTHER', 'operator',
 '{"can_manage_users": false, "can_manage_machines": false, "can_manage_roster": true, "can_upload_data": true, "can_delete_data": false, "can_view_audit": true, "can_view_all_data": true}',
 'zh', 1),
(3, 'worker001', '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
 '張三', 'OTHER', 'operator',
 '{"can_manage_users": false, "can_manage_machines": false, "can_manage_roster": false, "can_upload_data": true, "can_delete_data": false, "can_view_audit": false, "can_view_all_data": false}',
 'zh', 1),
(4, 'worker002', '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
 '李四', 'OTHER', 'operator',
 '{"can_manage_users": false, "can_manage_machines": false, "can_manage_roster": false, "can_upload_data": true, "can_delete_data": false, "can_view_audit": false, "can_view_all_data": false}',
 'zh', 1),
(5, 'worker003', '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
 '王五', 'OTHER', 'operator',
 '{"can_manage_users": false, "can_manage_machines": false, "can_manage_roster": false, "can_upload_data": true, "can_delete_data": false, "can_view_audit": false, "can_view_all_data": false}',
 'zh', 1),
(6, 'maint001', '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
 '修理工A', 'OTHER', 'maintenance',
 '{"can_manage_users": false, "can_manage_machines": true, "can_manage_roster": false, "can_upload_data": false, "can_delete_data": false, "can_view_audit": false, "can_view_all_data": true}',
 'zh', 1);

SELECT setval('users_id_seq', 6);

-- Machines (45 total: 301-309, 401-409, 501-509, 601-609, 701-709)
INSERT INTO machine (machine_code, machine_name, status, alert_status)
SELECT m.code, '喷气机台 ' || m.code, 'active', 'none'
FROM (
    SELECT generate_series(301, 309)::text AS code
    UNION ALL SELECT generate_series(401, 409)::text
    UNION ALL SELECT generate_series(501, 509)::text
    UNION ALL SELECT generate_series(601, 609)::text
    UNION ALL SELECT generate_series(701, 709)::text
) m;

-- Set some machines with alerts for demo
UPDATE machine SET status = 'maintenance', alert_status = 'blue_light', alert_time = NOW()
WHERE machine_code = '306';

UPDATE machine SET status = 'active', alert_status = 'red_light', alert_time = NOW()
WHERE machine_code = '404';

-- Sample Roster (One worker → Multiple machines)
INSERT INTO roster (user_id, shift, position, machine_codes, start_date, updated_by)
VALUES
    (3, 'A', '一岗', ARRAY['301', '302', '303', '304', '305', '401', '402', '403', '404', '405', '501', '502', '503', '504', '505'], '2025-10-01', 2),
    (4, 'B', '一岗', ARRAY['301', '302', '303', '304', '305', '401', '402', '403', '404', '405', '501', '502', '503', '504', '505'], '2025-10-01', 2),
    (5, 'C', '一岗', ARRAY['601', '602', '603', '604', '605', '701', '702', '703', '704', '705'], '2025-10-01', 2);

-- ProductionLog is EMPTY - ready for CSV upload!

-- ============================================================
-- VERIFY DATA
-- ============================================================
-- SELECT COUNT(*) as user_count FROM users;
-- SELECT COUNT(*) as machine_count FROM machine;
-- SELECT COUNT(*) as roster_count FROM roster;
