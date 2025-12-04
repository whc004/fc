// app/ui/csv-upload-form.tsx
'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowUpTrayIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';
import { content, Language } from '@/app/lib/content';

export default function CSVUploadForm({
  companyId,
  userId,
  language = 'zh'
}: {
  companyId: number;
  userId: number;
  language?: Language;
}) {
  const t = content[language];
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState<{
    success?: boolean;
    message?: string;
    rowsInserted?: number;
  } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.name.endsWith('.csv')) {
      setFile(droppedFile);
      setResult(null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('companyId', String(companyId));
    formData.append('userId', String(userId));

    try {
      const response = await fetch('/api/upload-csv', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      setResult(data);

      if (data.success) {
        // Refresh the page data
        router.refresh();
      }
    } catch (error) {
      setResult({
        success: false,
        message: language === 'zh' ? '上传失败，请重试。' : 'Upload failed. Please try again.',
      });
    } finally {
      setUploading(false);
    }
  };

  const clearFile = () => {
    setFile(null);
    setResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Drop Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => fileInputRef.current?.click()}
        className={`
          border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all
          ${file ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'}
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="hidden"
        />

        {file ? (
          <div className="flex flex-col items-center">
            <DocumentTextIcon className="w-12 h-12 text-blue-500 mb-3" />
            <p className="font-medium text-gray-900">{file.name}</p>
            <p className="text-sm text-gray-500 mt-1">
              {(file.size / 1024).toFixed(1)} KB
            </p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                clearFile();
              }}
              className="mt-3 text-sm text-red-600 hover:underline"
            >
              {language === 'zh' ? '移除文件' : 'Remove file'}
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <ArrowUpTrayIcon className="w-12 h-12 text-gray-400 mb-3" />
            <p className="font-medium text-gray-900">
              {t.upload.dragDrop}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {t.upload.or} {t.upload.browse.toLowerCase()}
            </p>
          </div>
        )}
      </div>

      {/* Result Message */}
      {result && (
        <div className={`mt-4 p-4 rounded-lg flex items-start gap-3 ${
          result.success ? 'bg-green-50' : 'bg-red-50'
        }`}>
          {result.success ? (
            <CheckCircleIcon className="w-6 h-6 text-green-500 flex-shrink-0" />
          ) : (
            <XCircleIcon className="w-6 h-6 text-red-500 flex-shrink-0" />
          )}
          <div>
            <p className={result.success ? 'text-green-700' : 'text-red-700'}>
              {result.message}
            </p>
            {result.rowsInserted !== undefined && (
              <p className="text-sm text-green-600 mt-1">
                {language === 'zh'
                  ? `成功导入 ${result.rowsInserted} 行数据`
                  : `${result.rowsInserted} rows imported successfully`}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={!file || uploading}
        className={`
          w-full mt-6 py-3 px-4 rounded-lg font-medium transition-all
          flex items-center justify-center gap-2
          ${file && !uploading
            ? 'bg-blue-600 text-white hover:bg-blue-700'
            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
          }
        `}
      >
        {uploading ? (
          <>
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            {t.upload.uploading}
          </>
        ) : (
          <>
            <ArrowUpTrayIcon className="w-5 h-5" />
            {t.upload.uploadButton}
          </>
        )}
      </button>
    </form>
  );
}
