import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Upload, FileText } from 'lucide-react';
import { apiRequest, queryClient } from '../lib/queryClient';

export default function AdminPage() {
  const [file, setFile] = useState<File | null>(null);

  const uploadMutation = useMutation({
    mutationFn: (formData: FormData) =>
      fetch('/api/import-csv', {
        method: 'POST',
        body: formData,
      }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/articles'] });
      setFile(null);
      alert('CSV imported successfully!');
    },
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === 'text/csv') {
      setFile(selectedFile);
    }
  };

  const handleImport = () => {
    if (file) {
      const formData = new FormData();
      formData.append('csvFile', file);
      uploadMutation.mutate(formData);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 newspaper-title">
          Admin Panel - Content Management
        </h1>

        {/* CSV Upload Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 newspaper-title">
            Import Articles from CSV
          </h2>
          
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Upload className="mx-auto mb-4 text-gray-400" size={48} />
            <p className="text-gray-600 mb-4">Upload a CSV file with articles</p>
            
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="mb-4"
              data-testid="input-csv-file"
            />
            
            {file && (
              <div className="flex items-center justify-center gap-2 text-green-600 mb-4">
                <FileText size={20} />
                <span data-testid="text-selected-file">{file.name}</span>
              </div>
            )}
            
            <button
              onClick={handleImport}
              disabled={!file || uploadMutation.isPending}
              className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 disabled:opacity-50"
              data-testid="button-import-csv"
            >
              {uploadMutation.isPending ? 'Importing...' : 'Import Articles'}
            </button>
          </div>
        </div>

        {/* CSV Format Guide */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 newspaper-title">
            CSV Format Example
          </h2>
          <p className="text-gray-600 mb-4">
            Your CSV file should include the following columns:
          </p>
          <div className="bg-gray-100 p-4 rounded font-mono text-sm overflow-x-auto">
            <div>title,excerpt,category,importance,imageUrl,content,author,publishedAt</div>
            <div className="mt-2 text-gray-600">
              "Smart Cities Protocol","New urban tech framework","technology",4,"","Full content here","Tech Team","2025-08-29T00:00:00Z"
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-600">
            <p><strong>Categories:</strong> technology, urban, research, latest-ai, memes, dbf</p>
            <p><strong>Importance:</strong> 1-4 (4 = big headline spanning multiple columns, 1 = small article)</p>
          </div>
        </div>
      </div>
    </div>
  );
}