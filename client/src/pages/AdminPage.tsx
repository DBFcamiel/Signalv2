import { useState, useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Upload, FileText, ArrowLeft } from 'lucide-react';
import { queryClient } from '../lib/queryClient';
import { Link } from 'wouter';

export default function AdminPage() {
  const [file, setFile] = useState<File | null>(null);
  const [authStatus, setAuthStatus] = useState<string>('');

  // Handle OAuth callback on page load
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    const state = urlParams.get('state');
    const error = urlParams.get('error');

    if (error) {
      setAuthStatus(`Authentication failed: ${error}`);
    } else if (code && state) {
      // In a production app, you would:
      // 1. Send the code to your backend 
      // 2. Backend exchanges code for access token with OAuth provider
      // 3. Backend creates user session
      // 4. Frontend receives confirmation
      
      const provider = state.replace('-login', '');
      setAuthStatus(`Successfully authenticated with ${provider}! Welcome to the admin dashboard.`);
      
      // Clean up URL parameters
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const uploadMutation = useMutation({
    mutationFn: (formData: FormData) =>
      fetch('/api/import-csv', {
        method: 'POST',
        body: formData,
      }).then(res => res.json()),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/articles'] });
      setFile(null);
      alert(`Successfully imported ${data.articles?.length || 0} articles!`);
    },
    onError: (error) => {
      console.error('Import failed:', error);
      alert('Failed to import CSV. Please check the file format.');
    }
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === 'text/csv') {
      setFile(selectedFile);
    } else {
      alert('Please select a valid CSV file');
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
    <div className="min-h-screen bg-background">
      {/* Fixed DBF Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-border z-50 h-12">
        <div className="flex items-center justify-between px-6 h-full">
          <div className="flex items-center space-x-8">
            <Link href="/" className="font-newspaper font-bold text-lg" data-testid="logo-dbf">
              DBF
            </Link>
            <div className="hidden md:flex space-x-6 text-sm font-body">
              <a href="#" className="hover:text-gray-600">Capabilities</a>
              <a href="#" className="hover:text-gray-600">Learn DBF</a>
              <a href="#" className="hover:text-gray-600">Company</a>
              <a href="#" className="hover:text-gray-600">DBF Hikari</a>
              <a href="#" className="hover:text-gray-600">Enterprise</a>
            </div>
          </div>
          <button className="bg-black text-white px-4 py-2 text-sm font-medium rounded" data-testid="button-get-started">
            GET STARTED
          </button>
        </div>
      </nav>

      {/* Admin Header */}
      <header className="fixed top-12 left-0 right-0 bg-black text-white z-40 h-24">
        <div className="px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-newspaper font-bold text-3xl mb-1" data-testid="heading-admin-title">
              Chief Editor Dashboard
            </h1>
            <p className="font-body text-gray-300 text-sm" data-testid="text-admin-subtitle">
              Content Management & Grid Orchestration
            </p>
          </div>
          <Link 
            href="/" 
            className="flex items-center gap-2 text-white hover:text-gray-300 text-sm"
            data-testid="link-back-to-platform"
          >
            <ArrowLeft size={16} />
            Back to Platform
          </Link>
        </div>
      </header>

      {/* Admin Content */}
      <div className="pt-36 max-w-4xl mx-auto px-6 py-8">
        {/* Authentication Status */}
        {authStatus && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8">
            <p className="font-body text-green-800 text-sm" data-testid="text-auth-status">
              {authStatus}
            </p>
          </div>
        )}

        {/* CSV Upload Section */}
        <div className="bg-white rounded-lg shadow-md border border-border p-6 mb-8">
          <h2 className="font-newspaper text-xl font-semibold mb-4" data-testid="heading-csv-upload">
            Import Articles from CSV
          </h2>
          <p className="font-body text-muted-foreground mb-6" data-testid="text-upload-description">
            Upload a CSV file to add articles to the newspaper grid. Articles will be positioned automatically or according to specified coordinates.
          </p>
          
          <div className="border-2 border-dashed border-muted rounded-lg p-8 text-center">
            <Upload className="mx-auto mb-4 text-muted-foreground" size={48} />
            <p className="font-body text-muted-foreground mb-4" data-testid="text-upload-instruction">
              Drag and drop your CSV file here, or click to browse
            </p>
            
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="mb-4 font-body"
              data-testid="input-csv-file"
            />
            
            {file && (
              <div className="flex items-center justify-center gap-2 text-green-600 mb-4">
                <FileText size={20} />
                <span className="font-body" data-testid="text-selected-file">{file.name}</span>
              </div>
            )}
            
            <button
              onClick={handleImport}
              disabled={!file || uploadMutation.isPending}
              className="bg-black text-white px-6 py-3 rounded font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed font-body"
              data-testid="button-import-csv"
            >
              {uploadMutation.isPending ? 'Importing Articles...' : 'Import to Grid'}
            </button>
          </div>
        </div>

        {/* CSV Format Guide */}
        <div className="bg-white rounded-lg shadow-md border border-border p-6">
          <h2 className="font-newspaper text-xl font-semibold mb-4" data-testid="heading-csv-format">
            CSV Format Guide
          </h2>
          <p className="font-body text-muted-foreground mb-4" data-testid="text-format-description">
            Your CSV file should include the following columns in this exact order:
          </p>
          
          <div className="bg-muted p-4 rounded font-mono text-sm overflow-x-auto mb-4">
            <div className="font-semibold mb-2" data-testid="text-csv-headers">
              title,excerpt,category,importance,imageUrl,content,author,publishedAt
            </div>
            <div className="text-muted-foreground" data-testid="text-csv-example">
              "Smart Cities Protocol","New urban tech framework","technology",4,"","Full content here","Tech Team","2025-08-29T00:00:00Z"
            </div>
          </div>
          
          <div className="space-y-3 font-body text-sm">
            <div>
              <strong className="font-semibold" data-testid="label-categories">Categories:</strong>
              <span className="text-muted-foreground ml-2" data-testid="text-category-options">
                technology, urban, research, latest-ai, memes, dbf
              </span>
            </div>
            <div>
              <strong className="font-semibold" data-testid="label-importance">Importance:</strong>
              <span className="text-muted-foreground ml-2" data-testid="text-importance-guide">
                1-4 (4 = major headline spanning 4 columns, 3 = spanning 3 columns, 2 = spanning 2 columns, 1 = single column)
              </span>
            </div>
            <div>
              <strong className="font-semibold" data-testid="label-positioning">Grid Positioning:</strong>
              <span className="text-muted-foreground ml-2" data-testid="text-positioning-guide">
                Articles are automatically arranged in the 25×25 grid based on importance and availability
              </span>
            </div>
          </div>

          {/* Sample CSV download */}
          <div className="mt-6 p-4 bg-accent rounded">
            <h4 className="font-newspaper font-semibold text-sm mb-2" data-testid="heading-sample-csv">
              Download Sample CSV Template
            </h4>
            <p className="font-body text-xs text-muted-foreground mb-3" data-testid="text-sample-description">
              Use this template to ensure proper formatting for your article imports
            </p>
            <button 
              className="bg-black text-white px-4 py-2 text-xs font-medium rounded hover:bg-gray-800"
              onClick={() => {
                const csvContent = `title,excerpt,category,importance,imageUrl,content,author,publishedAt
"Smart Cities Protocol","Revolutionary framework for urban technology","technology",4,"","Lorem ipsum dolor sit amet, consectetur adipiscing elit...","Tech Reporter","2025-08-29T00:00:00Z"
"Green Building Standards","New sustainability benchmarks achieved","urban",2,"","Ut enim ad minim veniam, quis nostrud...","Urban Correspondent","2025-08-29T01:00:00Z"
"AI Traffic Management","35% reduction in congestion reported","latest-ai",3,"","Duis aute irure dolor in reprehenderit...","AI Research Team","2025-08-29T02:00:00Z"`;
                
                const blob = new Blob([csvContent], { type: 'text/csv' });
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'urbantech-articles-template.csv';
                a.click();
                window.URL.revokeObjectURL(url);
              }}
              data-testid="button-download-template"
            >
              Download Template
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
