// app/dashboard/upload/page.tsx
// CSV Upload Page

import { auth } from '@/auth';
import { lusitana } from '@/app/ui/fonts';
import CSVUploadForm from '@/app/ui/csv-upload-form';
import { content } from '@/app/lib/content';

export default async function UploadPage() {
  const session = await auth();
  const companyId = (session?.user as any)?.companyId || 1;
  const userId = Number((session?.user as any)?.id) || 1;
  const language = (session?.user as any)?.language || 'zh';
  const t = content[language];

  return (
    <main className="p-6">
      <div className="mb-8">
        <h1 className={`${lusitana.className} text-2xl font-bold text-gray-900`}>
          {t.upload.title}
        </h1>
        <p className="text-gray-500 mt-1">
          {t.upload.subtitle}
        </p>
      </div>

      <div className="max-w-2xl">
        <CSVUploadForm companyId={companyId} userId={userId} language={language} />

        {/* CSV Format Guide */}
        <div className="mt-8 bg-gray-50 rounded-xl p-6">
          <h3 className="font-semibold text-gray-900 mb-4">{t.upload.format}</h3>
          <p className="text-sm text-gray-600 mb-4">
            {t.upload.headers}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-3 py-2 text-left">{language === 'zh' ? '列名' : 'Column'}</th>
                  <th className="px-3 py-2 text-left">{language === 'zh' ? '示例' : 'Example'}</th>
                  <th className="px-3 py-2 text-left">{language === 'zh' ? '必填' : 'Required'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr><td className="px-3 py-2">机台号</td><td className="px-3 py-2">301</td><td className="px-3 py-2">✓</td></tr>
                <tr><td className="px-3 py-2">开始日期</td><td className="px-3 py-2">2025-10-27</td><td className="px-3 py-2">✓</td></tr>
                <tr><td className="px-3 py-2">时间</td><td className="px-3 py-2">07:00</td><td className="px-3 py-2">✓</td></tr>
                <tr><td className="px-3 py-2">班次</td><td className="px-3 py-2">A</td><td className="px-3 py-2">✓</td></tr>
                <tr><td className="px-3 py-2">岗位</td><td className="px-3 py-2">一岗</td><td className="px-3 py-2"></td></tr>
                <tr><td className="px-3 py-2">产量</td><td className="px-3 py-2">118.02</td><td className="px-3 py-2">✓</td></tr>
                <tr><td className="px-3 py-2">纬数（k）</td><td className="px-3 py-2">315.98</td><td className="px-3 py-2"></td></tr>
                <tr><td className="px-3 py-2">效率％</td><td className="px-3 py-2">63.9</td><td className="px-3 py-2"></td></tr>
                <tr><td className="px-3 py-2">短纬</td><td className="px-3 py-2">68</td><td className="px-3 py-2"></td></tr>
                <tr><td className="px-3 py-2">长纬</td><td className="px-3 py-2">7</td><td className="px-3 py-2"></td></tr>
                <tr><td className="px-3 py-2">断经</td><td className="px-3 py-2">7</td><td className="px-3 py-2"></td></tr>
                <tr><td className="px-3 py-2">左绞边</td><td className="px-3 py-2">0</td><td className="px-3 py-2"></td></tr>
                <tr><td className="px-3 py-2">右绞边</td><td className="px-3 py-2">0</td><td className="px-3 py-2"></td></tr>
                <tr><td className="px-3 py-2">废边</td><td className="px-3 py-2">0</td><td className="px-3 py-2"></td></tr>
                <tr><td className="px-3 py-2">储纬器</td><td className="px-3 py-2">2</td><td className="px-3 py-2"></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
