import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Article } from '../../../shared/schema';
import NewspaperGrid from '../components/NewspaperGrid';
import ZoomControls from '../components/ZoomControls';

const loremTitles = [
  'Smart Cities Protocol Transforms Urban Infrastructure Management Systems',
  'Artificial Intelligence Revolutionizes Traffic Flow Optimization Across Metropolitan Areas',
  'Green Building Standards Achieve New Sustainability Milestones in Construction Industry',
  'Digital Twin Technology Advances Urban Planning and Development Processes',
  'IoT Sensor Networks Enable Real-Time Environmental Monitoring Solutions',
  'Renewable Energy Integration Enhances Smart Grid Efficiency and Reliability',
  'Autonomous Vehicle Testing Progresses in Controlled Urban Environments',
  'Data Analytics Platform Improves City Resource Allocation and Management',
  'Blockchain Implementation Secures Municipal Transaction Processing Systems',
  'Machine Learning Algorithms Optimize Public Transportation Scheduling Systems',
  'Vertical Farming Solutions Address Urban Food Security Challenges',
  'Waste Management Technology Reduces Environmental Impact Through Innovation',
  'Smart Lighting Systems Reduce Energy Consumption in Urban Centers',
  'Air Quality Monitoring Networks Provide Real-Time Pollution Data',
  'Public Wi-Fi Infrastructure Enhances Digital Connectivity Across Cities'
];

const loremExcerpts = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
  'Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt.',
  'Explicabo nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.',
  'Sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt neque porro.',
  'Quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.',
  'Sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam.'
];

const categories = ['technology', 'urban', 'research', 'latest-ai', 'memes', 'dbf'];
const authors = ['Tech Reporter', 'Urban Correspondent', 'Research Team', 'AI Analyst', 'Meme Editor', 'DBF Staff'];

export default function HomePage() {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [selectedSection, setSelectedSection] = useState('all');

  const { data: articles = [], isLoading } = useQuery<Article[]>({
    queryKey: ['/api/articles'],
  });

  // Generate lorem ipsum articles to fill the 25x25 grid
  const generateLoremArticles = (): Article[] => {
    const allArticles = [...articles];
    
    // Fill remaining slots up to 625 (25x25)
    for (let i = articles.length; i < 625; i++) {
      const titleIndex = i % loremTitles.length;
      const excerptIndex = i % loremExcerpts.length;
      const categoryIndex = i % categories.length;
      const authorIndex = i % authors.length;
      
      allArticles.push({
        id: `lorem-${i}`,
        title: loremTitles[titleIndex],
        excerpt: loremExcerpts[excerptIndex],
        category: categories[categoryIndex],
        importance: Math.floor(Math.random() * 4) + 1,
        content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        author: authors[authorIndex],
        publishedAt: new Date().toISOString(),
        upvotes: Math.floor(Math.random() * 300) + 10,
        downvotes: Math.floor(Math.random() * 30) + 1,
        imageUrl: null,
        columnPosition: null,
        rowPosition: null,
      });
    }
    return allArticles;
  };

  const allArticles = generateLoremArticles();

  const filteredArticles = selectedSection === 'all' 
    ? allArticles 
    : allArticles.filter(article => article.category === selectedSection);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-lg font-newspaper">Loading UrbanTech Insight Platform...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed DBF Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-border z-50 h-12">
        <div className="flex items-center justify-between px-6 h-full">
          <div className="flex items-center space-x-8">
            <div className="font-newspaper font-bold text-lg" data-testid="logo-dbf">DBF</div>
            <div className="hidden md:flex space-x-6 text-sm font-body">
              <a href="#" className="hover:text-gray-600" data-testid="link-capabilities">Capabilities</a>
              <a href="#" className="hover:text-gray-600" data-testid="link-learn-dbf">Learn DBF</a>
              <a href="#" className="hover:text-gray-600" data-testid="link-company">Company</a>
              <a href="#" className="hover:text-gray-600" data-testid="link-dbf-hikari">DBF Hikari</a>
              <a href="#" className="hover:text-gray-600" data-testid="link-enterprise">Enterprise</a>
            </div>
          </div>
          <button className="bg-black text-white px-4 py-2 text-sm font-medium rounded" data-testid="button-get-started">
            GET STARTED
          </button>
        </div>
      </nav>

      {/* Fixed Platform Header with Inverted Colors */}
      <header className="fixed top-12 left-0 right-0 bg-black text-white z-40 h-24">
        <div className="px-6 py-4">
          <h1 className="font-newspaper font-bold text-3xl mb-1" data-testid="heading-platform-title">
            UrbanTech Insight Platform
          </h1>
          <p className="font-body text-gray-300 text-sm" data-testid="text-platform-tagline">
            The Leading Publication on Urban Technology
          </p>
          <div className="flex justify-between items-center mt-2">
            <p className="font-body text-xs text-gray-400" data-testid="text-current-date">
              Friday, August 29, 2025 | Issue No. 247
            </p>
            <div className="flex items-center space-x-4">
              <button className="bg-white text-black px-3 py-1 text-xs font-medium rounded" data-testid="button-follow">
                Follow
              </button>
              <a href="/admin" className="text-white text-xs hover:text-gray-300" data-testid="link-editor-login">
                Editor Login
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="pt-36 flex">
        {/* Fixed Sections Sidebar */}
        <aside className="fixed-sidebar bg-white border-r border-border">
          <div className="p-4">
            <h3 className="font-newspaper font-semibold text-lg mb-4" data-testid="heading-sections">Sections</h3>
            <div className="space-y-1">
              <div 
                className={`section-filter font-body ${selectedSection === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedSection('all')}
                data-testid="filter-all"
              >
                All Stories
              </div>
              <div 
                className={`section-filter font-body ${selectedSection === 'technology' ? 'active' : ''}`}
                onClick={() => setSelectedSection('technology')}
                data-testid="filter-technology"
              >
                🔧 Technology
              </div>
              <div 
                className={`section-filter font-body ${selectedSection === 'urban' ? 'active' : ''}`}
                onClick={() => setSelectedSection('urban')}
                data-testid="filter-urban"
              >
                🏙️ Urban
              </div>
              <div 
                className={`section-filter font-body ${selectedSection === 'research' ? 'active' : ''}`}
                onClick={() => setSelectedSection('research')}
                data-testid="filter-research"
              >
                🔬 Research
              </div>
              <div 
                className={`section-filter font-body ${selectedSection === 'latest-ai' ? 'active' : ''}`}
                onClick={() => setSelectedSection('latest-ai')}
                data-testid="filter-ai"
              >
                🤖 Latest AI
              </div>
              <div 
                className={`section-filter font-body ${selectedSection === 'memes' ? 'active' : ''}`}
                onClick={() => setSelectedSection('memes')}
                data-testid="filter-memes"
              >
                😄 Memes
              </div>
              <div 
                className={`section-filter font-body ${selectedSection === 'dbf' ? 'active' : ''}`}
                onClick={() => setSelectedSection('dbf')}
                data-testid="filter-dbf"
              >
                📰 From DBF
              </div>
            </div>

            {/* Newsletter subscription */}
            <div className="mt-8 p-4 bg-secondary rounded">
              <h4 className="font-newspaper font-semibold text-sm mb-2" data-testid="heading-newsletter">Stay Updated</h4>
              <p className="text-xs text-muted-foreground mb-3" data-testid="text-newsletter-description">
                Get bi-daily insights delivered to your inbox
              </p>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full p-2 text-xs border border-input rounded mb-2"
                data-testid="input-newsletter-email"
              />
              <button className="w-full bg-black text-white py-2 text-xs font-medium rounded" data-testid="button-subscribe">
                Subscribe Now
              </button>
            </div>
          </div>
        </aside>

        {/* Zoomable Content Area */}
        <main className="ml-48 flex-1">
          <ZoomControls 
            zoomLevel={zoomLevel}
            onZoomChange={setZoomLevel}
          />
          
          <NewspaperGrid 
            articles={filteredArticles}
            zoomLevel={zoomLevel}
            panX={panX}
            panY={panY}
            onPanChange={(x, y) => {
              setPanX(x);
              setPanY(y);
            }}
          />
        </main>
      </div>
    </div>
  );
}
