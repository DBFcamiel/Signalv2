import { useQuery, useMutation } from '@tanstack/react-query';
import { ThumbsUp, ThumbsDown, ZoomIn, ZoomOut } from 'lucide-react';
import { Article } from '../../../shared/schema';
import { queryClient, apiRequest } from '../lib/queryClient';
import { useState } from 'react';

const categories = [
  'Technology', 'Urban Systems', 'Research', 'Latest AI', 'Memes', 'From DBF',
  'Climate', 'Energy', 'Transport', 'Housing', 'Policy', 'Data Analytics', 
  'Smart Cities', 'IoT', 'Sustainability', 'Innovation', 'Architecture', 'Planning',
  'Infrastructure', 'Mobility', 'Digital Twin', 'Sensors', 'Automation', 'Green Tech', 'Future Cities'
];

const loremTitles = [
  'Lorem Ipsum Dolor Sit Amet Consectetur',
  'Adipiscing Elit Sed Do Eiusmod Tempor',
  'Incididunt Ut Labore Et Dolore Magna',
  'Aliqua Enim Ad Minim Veniam Quis',
  'Nostrud Exercitation Ullamco Laboris',
  'Nisi Ut Aliquip Ex Ea Commodo',
  'Consequat Duis Aute Irure Dolor',
  'Reprehenderit Voluptate Velit Esse',
  'Cillum Dolore Eu Fugiat Nulla',
  'Pariatur Excepteur Sint Occaecat'
];

export default function HomePage() {
  const [zoomLevel, setZoomLevel] = useState(1); // 1 = normal, 0.5 = zoomed out, 2 = zoomed in

  const { data: articles = [], isLoading } = useQuery<Article[]>({
    queryKey: ['/api/articles'],
  });

  const voteMutation = useMutation({
    mutationFn: ({ articleId, type }: { articleId: string; type: 'up' | 'down' }) =>
      apiRequest(`/api/articles/${articleId}/vote`, {
        method: 'POST',
        body: JSON.stringify({ type }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/articles'] });
    },
  });

  const handleVote = (articleId: string, type: 'up' | 'down') => {
    voteMutation.mutate({ articleId, type });
  };

  const handleZoom = (direction: 'in' | 'out') => {
    if (direction === 'out' && zoomLevel > 0.2) {
      setZoomLevel(prev => Math.max(0.2, prev - 0.1));
    } else if (direction === 'in' && zoomLevel < 2) {
      setZoomLevel(prev => Math.min(2, prev + 0.1));
    }
  };

  // Generate lorem ipsum articles for the infinite newspaper
  const generateLoremArticles = () => {
    const allArticles = [...articles];
    for (let i = 0; i < 625; i++) { // 25x25 grid
      const titleIndex = i % loremTitles.length;
      allArticles.push({
        id: `lorem-${i}`,
        title: loremTitles[titleIndex],
        excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
        category: 'technology' as any,
        importance: Math.floor(Math.random() * 4) + 1,
        content: 'Lorem ipsum content',
        author: 'Lorem Author',
        publishedAt: new Date().toISOString(),
        upvotes: Math.floor(Math.random() * 50),
        downvotes: Math.floor(Math.random() * 10),
      });
    }
    return allArticles;
  };

  const allArticles = generateLoremArticles();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* DBF Top Navigation - Fixed */}
      <nav className="bg-white border-b border-gray-300 py-2">
        <div className="max-w-full mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-black text-white px-3 py-1 font-bold text-sm">
                DBF
              </div>
            </div>
            <div className="flex items-center space-x-8 text-sm">
              <a href="#" className="text-gray-700 hover:text-black">Capabilities</a>
              <a href="#" className="text-gray-700 hover:text-black">Learn DBF</a>
              <a href="#" className="text-gray-700 hover:text-black">Company</a>
              <a href="#" className="text-gray-700 hover:text-black">DBF Hikari</a>
              <a href="#" className="text-gray-700 hover:text-black">Enterprise</a>
              <div className="bg-black text-white px-3 py-1 text-xs">GET STARTED</div>
            </div>
          </div>
        </div>
      </nav>

      {/* Inverted Header Section - Fixed */}
      <header className="bg-black text-white py-6">
        <div className="max-w-full mx-auto px-4">
          <h1 className="text-5xl font-bold text-center mb-2 newspaper-title">
            UrbanTech Insight Platform
          </h1>
          <p className="text-center text-gray-300">
            The Leading Publication on Urban Technology
          </p>
          <div className="text-center text-sm text-gray-400 mt-2">
            Friday, August 29, 2025 | Issue No. 247
          </div>
          
          {/* Navigation Menu - Fixed */}
          <nav className="mt-4">
            <div className="flex justify-center space-x-8 text-sm">
              <a href="#" className="text-white hover:text-gray-300">Latest</a>
              <a href="#" className="text-white hover:text-gray-300">Research</a>
              <a href="#" className="text-white hover:text-gray-300">Technology</a>
              <a href="#" className="text-white hover:text-gray-300">Urban</a>
              <a href="#" className="text-white hover:text-gray-300">About</a>
              <div className="text-white">👤 Editor Login</div>
            </div>
          </nav>
        </div>
      </header>

      {/* Zoom Controls - Fixed */}
      <div className="fixed top-4 right-4 z-50 flex gap-2 bg-white shadow-lg rounded p-2">
        <button
          onClick={() => handleZoom('out')}
          className="p-2 hover:bg-gray-100 rounded"
          data-testid="button-zoom-out"
        >
          <ZoomOut size={16} />
        </button>
        <span className="px-2 py-2 text-sm">{Math.round(zoomLevel * 100)}%</span>
        <button
          onClick={() => handleZoom('in')}
          className="p-2 hover:bg-gray-100 rounded"
          data-testid="button-zoom-in"
        >
          <ZoomIn size={16} />
        </button>
      </div>

      {/* Main Layout - Fixed container */}
      <div className="flex">
        {/* Sections Sidebar - Fixed */}
        <div className="w-48 bg-white border-r border-gray-300 min-h-screen p-4">
          <h2 className="font-semibold text-lg mb-4 newspaper-title">Sections</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span>🔧</span>
              <span className="text-sm">Technology</span>
            </div>
            <div className="flex items-center gap-2">
              <span>🏢</span>
              <span className="text-sm">Urban</span>
            </div>
            <div className="flex items-center gap-2">
              <span>🔬</span>
              <span className="text-sm">Research</span>
            </div>
            <div className="flex items-center gap-2">
              <span>🤖</span>
              <span className="text-sm">Latest AI</span>
            </div>
            <div className="flex items-center gap-2">
              <span>😄</span>
              <span className="text-sm">Memes</span>
            </div>
            <div className="flex items-center gap-2">
              <span>📋</span>
              <span className="text-sm">From DBF</span>
            </div>
          </div>
        </div>

        {/* Scalable Articles Grid Area - This is the pink box area */}
        <div className="flex-1 overflow-hidden">
          <div 
            className="overflow-auto h-screen"
            style={{ 
              transform: `scale(${zoomLevel})`,
              transformOrigin: 'top left',
              width: `${100/zoomLevel}%`,
              height: `${100/zoomLevel}%`
            }}
          >
            <div className="grid grid-cols-25 gap-1 bg-gray-100 p-2" style={{ minWidth: '6000px', minHeight: '6000px' }}>
              {/* Generate 25x25 grid of articles */}
              {Array.from({ length: 625 }, (_, index) => {
                const article = allArticles[index];
                if (!article) {
                  return (
                    <div key={index} className="bg-white border border-gray-200 p-2 min-h-24">
                      <div className="w-full h-12 bg-gray-300 mb-2 halftone-image">
                        <div className="w-full h-full bg-gray-400"></div>
                      </div>
                      <div className="h-2 bg-gray-300 mb-1"></div>
                      <div className="h-2 bg-gray-200"></div>
                    </div>
                  );
                }

                return (
                  <div key={index} className="bg-white border border-gray-200 p-2">
                    {/* Gray box placeholder image with strong halftone */}
                    <div className="halftone-image halftone-strong w-full h-12 mb-2 bg-gray-300">
                      <div className="w-full h-full bg-gray-400"></div>
                    </div>

                    {/* Article content - readable even when zoomed out */}
                    <h4 
                      className="font-bold text-black mb-1 newspaper-title leading-tight"
                      style={{ fontSize: `${Math.max(10, 12/zoomLevel)}px` }}
                    >
                      {article.title}
                    </h4>
                    <p 
                      className="text-gray-700 mb-2 leading-tight"
                      style={{ fontSize: `${Math.max(8, 10/zoomLevel)}px` }}
                    >
                      {article.excerpt}
                    </p>
                    
                    {/* Voting and metadata */}
                    <div className="flex items-center justify-between" style={{ fontSize: `${Math.max(6, 8/zoomLevel)}px` }}>
                      <span className="text-gray-500">{article.author}</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleVote(article.id, 'up')}
                          className="flex items-center gap-1 hover:text-green-600"
                          data-testid={`button-upvote-${article.id}`}
                        >
                          <ThumbsUp size={Math.max(8, 10/zoomLevel)} />
                          <span data-testid={`text-upvotes-${article.id}`}>{article.upvotes}</span>
                        </button>
                        <button
                          onClick={() => handleVote(article.id, 'down')}
                          className="flex items-center gap-1 hover:text-red-600"
                          data-testid={`button-downvote-${article.id}`}
                        >
                          <ThumbsDown size={Math.max(8, 10/zoomLevel)} />
                          <span data-testid={`text-downvotes-${article.id}`}>{article.downvotes}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}