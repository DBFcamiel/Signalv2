import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Article } from '../../../shared/schema';
import NewspaperGrid from '../components/NewspaperGrid';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { apiRequest } from '@/lib/queryClient';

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

// Form schema for follow subscription
const followSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  email: z.string().email("Please enter a valid email address"),
});

type FollowFormData = z.infer<typeof followSchema>;

export default function HomePage() {
  const [zoomLevel, setZoomLevel] = useState(1);
  // Removed pan state - using native scrolling
  const [selectedSection, setSelectedSection] = useState('all');
  const [isFollowModalOpen, setIsFollowModalOpen] = useState(false);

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
      await apiRequest('/api/follow', {
        method: 'POST',
        body: data,
      });
    },
    onSuccess: () => {
      setIsFollowModalOpen(false);
      form.reset();
      // Could show a success toast here
    },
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
      <header className="fixed top-12 left-0 right-0 bg-black text-white z-40 h-32">
        <div className="px-6 py-4 flex justify-between items-start h-full">
          {/* Left Side - SIGNAL */}
          <div className="flex items-center h-full">
            <h1 className="font-newspaper font-black text-6xl" data-testid="heading-signal" style={{ fontFamily: 'IBM Plex Sans' }}>
              SIGNAL
            </h1>
          </div>
          
          {/* Center - Zoom Controls */}
          <div className="flex items-center">
            <div className="flex items-center bg-white bg-opacity-20 backdrop-blur-sm rounded border border-white border-opacity-30">
              <button
                onClick={() => setZoomLevel(Math.max(zoomLevel / 1.2, 0.1))}
                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-l text-white"
                data-testid="button-zoom-out"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                  <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2"/>
                  <line x1="8" y1="11" x2="14" y2="11" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </button>
              <span className="px-3 py-2 text-sm font-body text-white" data-testid="text-zoom-level">
                {Math.round(zoomLevel * 100)}%
              </span>
              <button
                onClick={() => setZoomLevel(Math.min(zoomLevel * 1.2, 3))}
                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-r text-white"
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
          </div>
          
          {/* Right Side - Platform Info */}
          <div className="text-right">
            <h2 className="font-newspaper font-bold text-2xl mb-1" data-testid="heading-platform-title">
              UrbanTech Insight Platform
            </h2>
            <p className="font-body text-gray-300 text-sm mb-2" data-testid="text-platform-tagline">
              The Leading Publication on Urban Technology
            </p>
            <p className="font-body text-xs text-gray-400" data-testid="text-current-date">
              Friday, August 29, 2025 | Issue No. 247
            </p>
            <div className="flex justify-end mt-2">
              <div className="flex items-center space-x-4">
              <Dialog open={isFollowModalOpen} onOpenChange={setIsFollowModalOpen}>
                <DialogTrigger asChild>
                  <button className="bg-white bg-opacity-20 backdrop-blur-md text-white px-5 py-2 text-base font-semibold rounded-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all duration-200 shadow-lg" data-testid="button-follow">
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
              <a href="/admin" className="text-white text-xs hover:text-gray-300" data-testid="link-editor-login">
                Editor Login
              </a>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* Main Layout */}
      <div className="pt-44 flex">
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
                Technology
              </div>
              <div 
                className={`section-filter font-body ${selectedSection === 'urban' ? 'active' : ''}`}
                onClick={() => setSelectedSection('urban')}
                data-testid="filter-urban"
              >
                Urban
              </div>
              <div 
                className={`section-filter font-body ${selectedSection === 'research' ? 'active' : ''}`}
                onClick={() => setSelectedSection('research')}
                data-testid="filter-research"
              >
                Research
              </div>
              <div 
                className={`section-filter font-body ${selectedSection === 'latest-ai' ? 'active' : ''}`}
                onClick={() => setSelectedSection('latest-ai')}
                data-testid="filter-ai"
              >
                Latest AI
              </div>
              <div 
                className={`section-filter font-body ${selectedSection === 'memes' ? 'active' : ''}`}
                onClick={() => setSelectedSection('memes')}
                data-testid="filter-memes"
              >
                Memes
              </div>
              <div 
                className={`section-filter font-body ${selectedSection === 'dbf' ? 'active' : ''}`}
                onClick={() => setSelectedSection('dbf')}
                data-testid="filter-dbf"
              >
                From DBF
              </div>
            </div>
          </div>
        </aside>

        {/* Zoomable Content Area */}
        <main className="ml-48 flex-1">
          
          <NewspaperGrid 
            articles={filteredArticles}
            zoomLevel={zoomLevel}
            onZoomChange={setZoomLevel}
          />
        </main>
      </div>
    </div>
  );
}
