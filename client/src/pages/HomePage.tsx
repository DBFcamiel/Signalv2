import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Article } from '../../../shared/schema';
import NewspaperGrid from '../components/NewspaperGrid';
import NewsTicker from '../components/NewsTicker';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { apiRequest } from '@/lib/queryClient';


// Form schema for follow subscription
const followSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  email: z.string().email("Please enter a valid email address"),
});

type FollowFormData = z.infer<typeof followSchema>;

export default function HomePage() {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [selectedSection, setSelectedSection] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFollowModalOpen, setIsFollowModalOpen] = useState(false);
  const [scrollPosition, setScrollPosition] = useState({ x: 0, y: 0 });

  // News ticker highlights - real AEC industry updates
  const newsHighlights = [
    "New smart city initiative launched in Amsterdam with $2.5B investment",
    "AI-powered traffic management reduces congestion by 35% in major metropolitan areas",
    "Sustainable building materials market expected to reach $200B by 2025",
    "BIM technology adoption accelerates with 40% increase in construction efficiency",
    "Green building standards updated to include carbon neutrality requirements",
    "Urban planning software integrates real-time environmental monitoring"
  ];

  const queryClient = useQueryClient();

  const { data: articles = [], isLoading } = useQuery<Article[]>({
    queryKey: ['/api/articles'],
  });

  const form = useForm<FollowFormData>({
    resolver: zodResolver(followSchema),
    defaultValues: {
      name: '',
      email: '',
    },
  });

  const followMutation = useMutation({
    mutationFn: async (data: FollowFormData) => {
      await apiRequest('POST', '/api/follow', data);
    },
    onSuccess: () => {
      setIsFollowModalOpen(false);
      form.reset();
      // Could show a success toast here
    },
  });


  // Get unique categories from articles, preserving all past sections
  const uniqueCategories = Array.from(new Set(articles.map(article => article.category)))
    .filter(category => category && category.trim() !== '') // Filter out empty categories
    .sort();

  // Filter articles by section and search query
  const filteredArticles = articles.filter(article => {
    // Filter by section
    const matchesSection = selectedSection === 'all' || article.category === selectedSection;
    
    // Filter by search query
    const matchesSearch = searchQuery === '' || 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.author.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSection && matchesSearch;
  });

  // Handle scroll position to move navigation
  const handleScroll = (scrollX: number, scrollY: number) => {
    setScrollPosition({ x: scrollX, y: scrollY });
  };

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
      <nav 
        className="fixed top-0 left-0 right-0 bg-white border-b border-border z-50 h-12"
        style={{
          transform: `translate(0px, -${scrollPosition.y}px)`,
          willChange: 'transform'
        }}
      >
        <div className="flex items-center justify-between px-6 h-full">
          <div className="font-newspaper font-bold text-lg" data-testid="logo-dbf">DBF</div>
          <div className="flex items-center space-x-6">
            <div className="hidden md:flex space-x-6 text-sm font-body">
              <a href="#" className="hover:text-gray-600" data-testid="link-capabilities">Capabilities</a>
              <a href="#" className="hover:text-gray-600" data-testid="link-learn-dbf">Learn DBF</a>
              <a href="#" className="hover:text-gray-600" data-testid="link-company">Company</a>
              <a href="#" className="hover:text-gray-600" data-testid="link-dbf-hikari">DBF Hikari</a>
              <a href="#" className="hover:text-gray-600" data-testid="link-enterprise">Enterprise</a>
            </div>
            <button className="bg-black text-white px-4 py-2 text-sm font-medium rounded" data-testid="button-get-started">
              GET STARTED
            </button>
          </div>
        </div>
      </nav>
      {/* Fixed Platform Header with Inverted Colors */}
      <header 
        className="fixed top-12 left-0 right-0 bg-black text-white z-40 h-32"
        style={{
          transform: `translate(0px, -${scrollPosition.y}px)`,
          willChange: 'transform'
        }}
      >
        <div className="px-6 py-4 flex items-center h-full relative">
          {/* Left Side - SIGNAL */}
          <div className="flex items-center h-full">
            <h1 className="font-newspaper font-black text-8xl leading-none" data-testid="heading-signal" style={{ fontFamily: 'IBM Plex Sans' }}>
              SIGNAL
            </h1>
          </div>
          
          
          {/* Right Side - Platform Info */}
          <div className="ml-auto text-right">
            <h2 className="font-newspaper font-bold text-2xl mb-1" data-testid="heading-platform-title">
              UrbanTech Insight Platform
            </h2>
            <p className="font-body text-gray-300 text-sm mb-2" data-testid="text-platform-tagline">
              The Leading Publication on Urban Technology
            </p>
            <p className="font-body text-xs text-gray-400" data-testid="text-current-date">Friday, August 29, 2025 | Update No. 247</p>
            <div className="flex justify-end items-center mt-1 space-x-2">
              {/* Zoom Controls */}
              <div className="flex items-center">
                <button
                  onClick={() => setZoomLevel(Math.max(zoomLevel / 1.2, 0.1))}
                  className="p-2 hover:bg-pink-600 hover:bg-opacity-20 rounded-l text-pink-500 hover:text-pink-400"
                  data-testid="button-zoom-out"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                    <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2"/>
                    <line x1="8" y1="11" x2="14" y2="11" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </button>
                <span className="px-1 py-2 text-sm font-body text-white" data-testid="text-zoom-level">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  onClick={() => setZoomLevel(Math.min(zoomLevel * 1.2, 3))}
                  className="p-2 hover:bg-pink-600 hover:bg-opacity-20 rounded-r text-pink-500 hover:text-pink-400"
                  data-testid="button-zoom-in"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                    <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2"/>
                    <line x1="11" y1="8" x2="11" y2="14" stroke="currentColor" strokeWidth="2"/>
                    <line x1="8" y1="11" x2="14" y2="11" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </button>
              </div>
              <a href="/admin/login" className="text-white text-xs hover:text-gray-300" data-testid="link-editor-login">
                Editor Login
              </a>
              <Dialog open={isFollowModalOpen} onOpenChange={setIsFollowModalOpen}>
                <DialogTrigger asChild>
                  <button className="bg-white bg-opacity-20 backdrop-blur-md text-white px-5 py-1.2 text-base font-semibold rounded-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all duration-200 shadow-lg" data-testid="button-follow">
                    Follow
                  </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md bg-pink-50 bg-opacity-90 backdrop-blur-md border-pink-200 shadow-2xl">
                  <DialogHeader>
                    <DialogTitle className="text-pink-900">Follow UrbanTech Insight Platform</DialogTitle>
                    <DialogDescription className="text-pink-700">
                      Stay updated with the latest articles on urban technology, AEC innovations, and industry insights.
                    </DialogDescription>
                  </DialogHeader>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit((data) => followMutation.mutate(data))} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-pink-800">Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your full name" {...field} data-testid="input-follow-name" className="border-pink-300 focus:border-pink-500 focus:ring-pink-500" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-pink-800">Email</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your@email.com" {...field} data-testid="input-follow-email" className="border-pink-300 focus:border-pink-500 focus:ring-pink-500" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="flex justify-end space-x-2">
                        <Button type="button" variant="outline" onClick={() => setIsFollowModalOpen(false)} data-testid="button-follow-cancel" className="border-pink-300 text-pink-700 hover:bg-pink-100">
                          Cancel
                        </Button>
                        <Button type="submit" disabled={followMutation.isPending} data-testid="button-follow-submit" className="bg-pink-600 hover:bg-pink-700 text-white">
                          {followMutation.isPending ? 'Following...' : 'Follow'}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </header>
      {/* News Ticker - moves with navigation */}
      <div 
        style={{
          transform: `translate(0px, -${scrollPosition.y}px)`,
          willChange: 'transform'
        }}
      >
        <NewsTicker highlights={newsHighlights} />
      </div>
      {/* Fixed Sections Sidebar - moves with navigation */}
      <aside 
        className="fixed-sidebar bg-white border-r border-border"
        style={{
          transform: `translate(-${scrollPosition.x}px, 0px)`,
          willChange: 'transform'
        }}
      >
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
            {uniqueCategories.map((category) => (
              <div 
                key={category}
                className={`section-filter font-body ${selectedSection === category ? 'active' : ''}`}
                onClick={() => setSelectedSection(category)}
                data-testid={`filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </div>
            ))}
          </div>
          
          {/* Search Bar */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <h4 className="font-newspaper font-semibold text-sm mb-3 text-gray-700">Search Articles</h4>
            <Input
              type="text"
              placeholder="Search titles, content, authors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-sm"
              data-testid="input-search-articles"
            />
            {searchQuery && (
              <p className="text-xs text-gray-500 mt-2">
                {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''} found
              </p>
            )}
          </div>
        </div>
      </aside>

      {/* Main Layout */}
      <div 
        className="transition-all duration-300 ease-out"
        style={{
          paddingTop: `${208 - scrollPosition.y}px`
        }}
      >
        {/* Zoomable Content Area */}
        <main 
          className="flex-1"
          style={{
            transform: `translateX(${192 - scrollPosition.x}px)`
          }}
        >
          
          <NewspaperGrid 
            articles={filteredArticles}
            zoomLevel={zoomLevel}
            onZoomChange={setZoomLevel}
            onScroll={handleScroll}
          />
        </main>
      </div>
    </div>
  );
}
