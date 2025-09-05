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

  // Debug: Log article data
  if (article && index < 5) {
    console.log(`Article ${index}:`, {
      title: article.title?.substring(0, 30),
      imageUrl: article.imageUrl,
      hasImage: !!article.imageUrl
    });
  }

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

  const getColumnSpan = (importance: number) => {
    switch (importance) {
      case 4: return 'article-span-4';
      case 3: return 'article-span-3';
      case 2: return 'article-span-2';
      default: return 'article-span-1';
    }
  };

  const getImageHeight = (importance: number) => {
    switch (importance) {
      case 4: return 'h-64';
      case 3: return 'h-40';
      case 2: return 'h-32';
      default: return 'h-24';
    }
  };

  const getTitleSize = (importance: number) => {
    switch (importance) {
      case 4: return 'text-2xl';
      case 3: return 'text-xl';
      case 2: return 'text-lg';
      default: return 'text-sm';
    }
  };

  const getPadding = (importance: number) => {
    switch (importance) {
      case 4: return 'p-4';
      case 3: return 'p-4';
      case 2: return 'p-3';
      default: return 'p-2';
    }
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
      className={`bg-white border border-gray-300 ${getColumnSpan(displayArticle.importance)} hover:shadow-sm transition-shadow`}
      data-testid={`article-card-${displayArticle.id}`}
    >
      {/* Image or halftone placeholder */}
      {displayArticle.imageUrl ? (
        <img 
          src={displayArticle.imageUrl}
          alt={displayArticle.title}
          className={`w-full ${getImageHeight(displayArticle.importance)} object-cover`}
          data-testid={`image-${displayArticle.id}`}
          onLoad={() => console.log('Image loaded successfully:', displayArticle.imageUrl)}
          onError={(e) => console.error('Image failed to load:', displayArticle.imageUrl, e)}
        />
      ) : (
        <div 
          className={`halftone-effect halftone-strong w-full ${getImageHeight(displayArticle.importance)}`}
          style={{
            backgroundSize: `${Math.max(3, 5/zoomLevel)}px ${Math.max(3, 5/zoomLevel)}px`
          }}
        ></div>
      )}
      
      {/* Debug info */}
      {displayArticle.imageUrl && (
        <div className="absolute top-1 left-1 bg-red-500 text-white text-xs p-1 z-10">
          IMG: {displayArticle.imageUrl.substring(0, 20)}...
        </div>
      )}
      
      {/* Article content */}
      <div className={getPadding(displayArticle.importance)}>
        <h2 
          className={`font-newspaper font-bold ${getTitleSize(displayArticle.importance)} mb-2 leading-tight`}
          style={{ fontSize: `${Math.max(10, 12/zoomLevel)}px` }}
          data-testid={`text-title-${displayArticle.id}`}
        >
          {displayArticle.title}
        </h2>
        
        <p 
          className="font-body text-gray-600 mb-3 leading-tight"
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