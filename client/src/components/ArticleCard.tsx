import { useMutation } from '@tanstack/react-query';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { Article } from '../../../shared/schema';
import { apiRequest, queryClient } from '../lib/queryClient';

interface ArticleCardProps {
  article?: Article;
  index: number;
  zoomLevel: number;
}

const loremTitles = [
  'Smart Cities Protocol Transforms Infrastructure',
  'AI Revolutionizes Traffic Flow Systems',
  'Green Building Standards Achieve Milestones',
  'Digital Twin Technology Advances Planning',
  'IoT Sensors Enable Real-Time Monitoring',
  'Renewable Energy Enhances Smart Grids',
  'Autonomous Vehicles Progress in Cities',
  'Data Analytics Improves Resource Management',
  'Blockchain Secures Municipal Systems',
  'Machine Learning Optimizes Transportation'
];

const loremExcerpts = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.',
  'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.',
  'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.'
];

export default function ArticleCard({ article, index, zoomLevel }: ArticleCardProps) {
  const voteMutation = useMutation({
    mutationFn: ({ articleId, type }: { articleId: string; type: 'up' | 'down' }) =>
      apiRequest('POST', `/api/articles/${articleId}/vote`, { type }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/articles'] });
    },
  });

  const handleVote = (articleId: string, type: 'up' | 'down') => {
    voteMutation.mutate({ articleId, type });
  };


  // Generate lorem ipsum content if no article provided
  const displayArticle = article || {
    id: `placeholder-${index}`,
    title: loremTitles[index % loremTitles.length],
    excerpt: loremExcerpts[index % loremExcerpts.length],
    category: 'technology',
    importance: Math.floor(Math.random() * 4) + 1,
    author: 'Lorem Author',
    upvotes: Math.floor(Math.random() * 100) + 10,
    downvotes: Math.floor(Math.random() * 10) + 1,
    content: '',
    publishedAt: new Date().toISOString(),
    imageUrl: null,
    columnPosition: null,
    rowPosition: null,
  };

  // Calculate content-based sizing
  const getContentBasedSize = (article: typeof displayArticle) => {
    const titleLength = article.title?.length || 0;
    const excerptLength = article.excerpt?.length || 0;
    const totalContentLength = titleLength + excerptLength;
    
    // Content thresholds for sizing including half-column support
    if (totalContentLength > 250) return 4;   // 2x2 - Large feature articles
    if (totalContentLength > 180) return 3.5; // 2x1.5 - Medium-large 
    if (totalContentLength > 120) return 3;   // 2x1 - Medium articles
    if (totalContentLength > 80) return 2.5;  // 1.5x1 - Medium-small
    if (totalContentLength > 40) return 2;    // 1x2 - Small but tall
    if (totalContentLength > 20) return 1.5;  // 1x1.5 - Small-medium
    return 1; // 1x1 - Smallest articles
  };

  // Use content-based sizing combined with importance (take the higher value)
  const effectiveSize = Math.max(
    displayArticle.importance, 
    getContentBasedSize(displayArticle)
  );

  const getColumnSpan = (size: number) => {
    if (size >= 4) return 'col-span-2 row-span-2';     // 2x2 - Large feature
    if (size >= 3.5) return 'col-span-2 row-span-1';   // 2x1 - Wide medium
    if (size >= 3) return 'col-span-2 row-span-1';     // 2x1 - Medium-large
    if (size >= 2.5) return 'col-span-1 row-span-2';   // 1x2 - Tall medium
    if (size >= 2) return 'col-span-1 row-span-2';     // 1x2 - Tall
    if (size >= 1.5) return 'col-span-1 row-span-1';   // 1x1 - Small-medium
    return 'col-span-1 row-span-1';                    // 1x1 - Small
  };

  const getImageHeight = (size: number) => {
    if (size >= 4) return 'h-48';      // Large feature images
    if (size >= 3.5) return 'h-36';    // Medium-large images  
    if (size >= 3) return 'h-32';      // Medium images
    if (size >= 2.5) return 'h-40';    // Tall medium images
    if (size >= 2) return 'h-32';      // Standard tall images
    if (size >= 1.5) return 'h-24';    // Small-medium images
    return 'h-20';                     // Small images
  };

  const getTitleSize = (size: number) => {
    if (size >= 4) return 'text-xl';      // Large headlines
    if (size >= 3) return 'text-lg';      // Medium headlines
    if (size >= 2) return 'text-base';    // Standard headlines
    if (size >= 1.5) return 'text-sm';    // Small headlines
    return 'text-xs';                     // Tiny headlines
  };

  const getPadding = (size: number) => {
    if (size >= 4) return 'p-4';      // Generous padding for large articles
    if (size >= 3) return 'p-3';      // Medium padding
    if (size >= 2) return 'p-3';      // Standard padding
    if (size >= 1.5) return 'p-2';    // Compact padding
    return 'p-2';                     // Minimal padding
  };

  const getTextSize = (size: number) => {
    if (size >= 4) return 'text-sm leading-relaxed';      // Large body text
    if (size >= 3) return 'text-sm leading-normal';       // Medium body text
    if (size >= 2) return 'text-xs leading-normal';       // Standard body text
    if (size >= 1.5) return 'text-xs leading-tight';      // Compact body text
    return 'text-xs leading-tight';                       // Minimal body text
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      technology: 'bg-blue-100 text-blue-800',
      urban: 'bg-green-100 text-green-800',
      research: 'bg-purple-100 text-purple-800',
      'latest-ai': 'bg-orange-100 text-orange-800',
      memes: 'bg-pink-100 text-pink-800',
      dbf: 'bg-gray-100 text-gray-800',
    };
    return colors[category] || 'bg-secondary';
  };

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: string } = {
      technology: '🔧',
      urban: '🏙️',
      research: '🔬',
      'latest-ai': '🤖',
      memes: '😄',
      dbf: '📰',
    };
    return icons[category] || '📄';
  };

  return (
    <article 
      className={`bg-white border border-gray-300 ${getColumnSpan(effectiveSize)} hover:shadow-sm transition-shadow`}
      data-testid={`article-card-${displayArticle.id}`}
      style={{ minHeight: 'fit-content' }}
    >
      {/* Image or halftone placeholder */}
      {displayArticle.imageUrl ? (
        <div className="dot-matrix-overlay">
          <img 
            src={displayArticle.imageUrl}
            alt={displayArticle.title}
            className={`w-full ${getImageHeight(effectiveSize)} object-cover`}
            data-testid={`image-${displayArticle.id}`}
          onError={(e) => {
            // Hide the failed image and show halftone instead
            (e.target as HTMLImageElement).style.display = 'none';
            const parent = (e.target as HTMLImageElement).parentElement;
            if (parent) {
              const fallback = document.createElement('div');
              fallback.className = `halftone-effect halftone-strong w-full ${getImageHeight(effectiveSize)}`;
              fallback.style.backgroundSize = `${Math.max(3, 5/zoomLevel)}px ${Math.max(3, 5/zoomLevel)}px`;
              parent.appendChild(fallback);
            }
          }}
          />
        </div>
      ) : (
        <div className="dot-matrix-overlay">
          <div 
            className={`halftone-effect halftone-strong w-full ${getImageHeight(effectiveSize)}`}
            style={{
              backgroundSize: `${Math.max(3, 5/zoomLevel)}px ${Math.max(3, 5/zoomLevel)}px`
            }}
          ></div>
        </div>
      )}
      
      {/* Article content */}
      <div className={getPadding(effectiveSize)}>
        <h2 
          className={`font-newspaper font-bold ${getTitleSize(effectiveSize)} mb-2 leading-tight`}
          style={{ fontSize: `${Math.max(10, 12/zoomLevel)}px` }}
          data-testid={`text-title-${displayArticle.id}`}
        >
          {displayArticle.title}
        </h2>
        
        <p 
          className={`font-body text-gray-600 mb-3 ${getTextSize(effectiveSize)}`}
          style={{ fontSize: `${Math.max(8, 10/zoomLevel)}px` }}
          data-testid={`text-excerpt-${displayArticle.id}`}
        >
          {displayArticle.excerpt}
        </p>
        
        <div className="flex items-center justify-between">
          <span 
            className={`text-xs px-2 py-1 rounded ${getCategoryColor(displayArticle.category)}`}
            data-testid={`badge-category-${displayArticle.id}`}
          >
            {getCategoryIcon(displayArticle.category)} {displayArticle.category}
          </span>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleVote(displayArticle.id, 'up')}
              className="vote-btn hover:text-green-600"
              disabled={!article || voteMutation.isPending}
              data-testid={`button-upvote-${displayArticle.id}`}
            >
              <ThumbsUp size={Math.max(8, 12/zoomLevel)} />
              <span data-testid={`text-upvotes-${displayArticle.id}`}>{displayArticle.upvotes}</span>
            </button>
            
            <button
              onClick={() => handleVote(displayArticle.id, 'down')}
              className="vote-btn hover:text-red-600"
              disabled={!article || voteMutation.isPending}
              data-testid={`button-downvote-${displayArticle.id}`}
            >
              <ThumbsDown size={Math.max(8, 12/zoomLevel)} />
              <span data-testid={`text-downvotes-${displayArticle.id}`}>{displayArticle.downvotes}</span>
            </button>
          </div>
        </div>
        
        <div className="mt-2 text-xs text-gray-500 font-body" data-testid={`text-author-${displayArticle.id}`}>
          By {displayArticle.author}
        </div>
      </div>
    </article>
  );
}