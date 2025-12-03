# FactorySight - Single-Tenant Architecture

## Architecture Choice: Option E (Hybrid) ⭐

**Same codebase, different deployments per company**

```
┌─────────────────────────────────────────────────────────┐
│  Deployment         Database           Who Uses It      │
├─────────────────────────────────────────────────────────┤
│  Vercel (demo)      neondb/demo        Interviewers     │
│  Neon (zzj)         neondb/zzj         ZZJ Factory      │
│  AWS China          aws-cn/toyota      Toyota (future)  │
└─────────────────────────────────────────────────────────┘
```

### Key Benefits

✅ **Simple**: No company_id in queries, fast performance
✅ **Secure**: Complete data isolation (separate databases)
✅ **Scalable**: Clone repo for new company, new deployment
✅ **Flexible**: Small companies share your Vercel, large companies get their own server
✅ **Resume-worthy**: Shows you understand deployment architecture

---

## Database Schema

**File**: `schema-single-tenant.sql`

### Tables (NO company_id)

1. **users** - Account auth, roles, permissions
2. **machine** - Factory machines with blue/red light alerts
3. **productionlog** - Daily production data (JSONB for flexibility)
4. **roster** - Worker assignments (1 worker → 15 machines per shift)
5. **auditlog** - Track all system changes

### Key Features

- ✅ **One worker manages ~15 machines** (machine_codes array)
- ✅ **Alert system** (blue_light/red_light for maintenance)
- ✅ **Team types** (operator vs maintenance staff)
- ✅ **JSONB custom_data** for flexible production metrics

---

## Deployment Setup

### For Each New Company:

1. **Create database**
   ```sql
   -- Run schema-single-tenant.sql on new database
   ```

2. **Create `.env` file**
   ```env
   POSTGRES_URL="postgresql://..."
   AUTH_SECRET="random-secret"
   NEXT_PUBLIC_APP_NAME="ZZJ Textile Factory"
   NEXT_PUBLIC_DEFAULT_LANGUAGE="zh"
   ```

3. **Deploy**
   - Small company: Deploy to your Vercel with unique subdomain
   - Large company: Give them the code, they deploy themselves

4. **No code changes needed!** Same code works for all

---

## File Structure

```
/app
  ├── page.tsx              # Redirects to /login
  ├── login/page.tsx        # Login page (uses NEXT_PUBLIC_APP_NAME)
  ├── dashboard/
  │   ├── layout.tsx        # Sidebar navigation
  │   ├── page.tsx          # Dashboard home (cards + charts)
  │   ├── production/       # Production logs table
  │   ├── machines/         # Machine list with alerts
  │   ├── roster/           # Worker assignments
  │   ├── upload/           # CSV upload
  │   ├── users/            # User management (STAR only)
  │   └── audit/            # Audit logs (STAR only)
  ├── lib/
  │   ├── definitions.ts    # TypeScript types (NO company_id)
  │   ├── data.ts           # Database queries (NO company_id filter)
  │   ├── content.ts        # Multi-language (EN/ZH)
  │   └── actions.ts        # Server actions
  └── ui/                   # Reusable components
```

---

## Multi-Language Support

All UI text is in `lib/content.ts`:

```typescript
content['en'].login.title    // "Sign In"
content['zh'].login.title    // "登录"
```

Supports English and Chinese throughout the app.

---

## Test Accounts (Password: 123456)

| Account    | Name    | Role  | Permissions                    |
|------------|---------|-------|--------------------------------|
| ceo001     | 王董事長 | STAR  | Full access                    |
| manager001 | 李經理   | OTHER | Can manage roster, upload data |
| worker001  | 張三     | OTHER | Upload data only               |
| worker002  | 李四     | OTHER | Upload data only               |
| maint001   | 修理工A  | OTHER | View all, manage machines      |

---

## CSV Upload Format

Expected columns (Chinese headers):
```
机台号, 开始日期, 时间, 班次, 岗位, 产量, 纬数（k）, 效率％,
短纬, 长纬, 断经, 左绞边, 右绞边, 废边, 储纬器
```

Parsed into JSONB `custom_data` field.

---

## Next Steps

1. ✅ Run `schema-single-tenant.sql` on your Neon database
2. ⏳ Test login page at `http://localhost:3000`
3. ⏳ Build dashboard pages
4. ⏳ Implement CSV upload parsing
5. ⏳ Upload `factory input.csv` data
6. ⏳ Deploy to Vercel

---

## Resume Highlights

You can say:

- ✅ "Built production management SaaS with **multi-deployment architecture**"
- ✅ "Implemented **bilingual (EN/ZH) enterprise application**"
- ✅ "Designed **scalable roster system** (1 worker → 15 machines)"
- ✅ "Used **PostgreSQL JSONB** for flexible data schemas"
- ✅ "Created **row-level alert system** for real-time machine monitoring"
- ✅ "Built with **Next.js 15 App Router**, TypeScript, and Tailwind CSS"

This is a **professional-grade architecture** suitable for real production use!
