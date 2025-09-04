import { useMutation } from '@tanstack/react-query';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { Article } from '../../../shared/schema';
import { apiRequest, queryClient } from '../lib/queryClient';

// Import generated images
import aiWorkspaceImage from '@assets/generated_images/AI_AEC_workspace_technology_e47ff6b2.png';
import digitalConstructionImage from '@assets/generated_images/Digital_construction_site_technology_fbd4f1ae.png';
import aiArchitectureImage from '@assets/generated_images/AI_generative_architecture_design_4ef61352.png';
import bimSoftwareImage from '@assets/generated_images/BIM_software_market_interface_3e9318a1.png';
import sketchToArchImage from '@assets/generated_images/Sketch_to_architecture_AI_be820792.png';

interface ArticleCardProps {
  article?: Article;
  index: number;
  zoomLevel: number;
}

// Function to get appropriate image for article based on category and content
const getArticleImage = (article: Article): string | null => {
  // Map articles to appropriate images based on their content
  if (article.title.toLowerCase().includes('generative ai') || 
      article.category === 'latest-ai' || 
      article.title.toLowerCase().includes('ai')) {
    return aiArchitectureImage;
  }
  if (article.title.toLowerCase().includes('digital transformation') ||
      article.title.toLowerCase().includes('digital twin')) {
    return digitalConstructionImage;
  }
  if (article.title.toLowerCase().includes('sketch') && 
      article.title.toLowerCase().includes('architecture')) {
    return sketchToArchImage;
  }
  if (article.title.toLowerCase().includes('software') ||
      article.title.toLowerCase().includes('bim')) {
    return bimSoftwareImage;
  }
  if (article.category === 'technology' || 
      article.category === 'research') {
    return aiWorkspaceImage;
  }
  return null;
};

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

  // Use actual article data when available, show empty placeholder otherwise
  const displayArticle = article;
  const articleImage = article ? getArticleImage(article) : null;
  
  // If no article, render empty grid cell
  if (!article) {
    return <div className="bg-gray-100 border border-gray-300 min-h-[100px]"></div>;
  }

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
      {/* Article image or halftone placeholder */}
      {articleImage ? (
        <img
          src={articleImage}
          alt={displayArticle.title}
          className={`w-full ${getImageHeight(displayArticle.importance)} object-cover`}
          data-testid={`img-article-${displayArticle.id}`}
        />
      ) : (
        <div 
          className={`halftone-effect halftone-strong w-full ${getImageHeight(displayArticle.importance)}`}
          style={{
            backgroundSize: `${Math.max(3, 5/zoomLevel)}px ${Math.max(3, 5/zoomLevel)}px`
          }}
        ></div>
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