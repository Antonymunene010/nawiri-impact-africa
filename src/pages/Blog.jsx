import { useState } from 'react';
import { Search, Calendar, User, ArrowRight, X, Clock } from 'lucide-react';

export default function Blog() {
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');
  const [selectedPost, setSelectedPost] = useState(null);

  const posts = [
    {
      id: 1,
      tag: 'announcements',
      title: 'World Relief Kenya announces transition to Nawiri Impact Africa',
      summary: 'Marking a major milestone in local governance and sustainability, the country office transitions into an independent Kenyan entity.',
      content: 'Nairobi, Kenya — Today marks a historic transition as World Relief Kenya officially begins its operational shift to become a fully independent, locally registered Kenyan NGO: Nawiri Impact Africa. This move reflects our commitment to local governance and self-determination. The existing leadership, staff, and project sites remain active and will continue working without interruption. We express our gratitude to World Relief Global for decades of partnership as we enter this exciting new chapter.',
      date: 'May 15, 2026',
      author: 'Country Director',
      readTime: '4 min read'
    },
    {
      id: 2,
      tag: 'impact',
      title: 'Climate Smart Agriculture boosts food security in drylands',
      summary: 'Smallholder farmers in Machakos report a 40% increase in harvest yield using regenerative conservation techniques.',
      content: 'Machakos County — In spite of poor rains this season, farmers who adopted conservation agriculture methods designed by our livelihoods specialists are recording substantial yields. By using zero-tillage, organic mulching, and drought-adaptative seeds, families have secured their grain requirements. Nawiri aims to scale this pilot project to reach an additional 10,000 households across the drylands region by 2027.',
      date: 'June 02, 2026',
      author: 'Samuel Kiprop',
      readTime: '3 min read'
    },
    {
      id: 3,
      tag: 'field-stories',
      title: 'Training clean water committees for sustainable infrastructure',
      summary: 'How capacity building for community groups ensures wells and pumps run without developer interventions.',
      content: 'Turkana County — Rebuilding a well is only half the battle. To prevent infrastructure abandonment, Nawiri conducts intensive technical and financial training for local village committees. These committees collect small maintenance fees, govern use hours, and coordinate repairs independently. This community-first model guarantees that clean water wells remain functional for generations.',
      date: 'June 09, 2026',
      author: 'WASH Specialist',
      readTime: '5 min read'
    }
  ];

  const filteredPosts = posts.filter((post) => {
    const matchesTag = selectedTag === 'all' || post.tag === selectedTag;
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) || 
                          post.summary.toLowerCase().includes(search.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <div className="blog-page animate-fade-in">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Blog & News</h1>
          <p className="page-header-desc">
            Press releases, developmental updates, and field reports from Nawiri Impact Africa.
          </p>
        </div>
      </section>

      {/* Main feed */}
      <section className="section bg-white">
        <div className="container">
          {/* Controls */}
          <div className="blog-controls mb-xl">
            <div className="search-bar-container">
              <Search className="search-icon text-muted" size={18} />
              <input
                type="text"
                className="form-control search-input-padded"
                placeholder="Search articles by title or keyword..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="filters-list mt-md flex-center">
              <button className={`filter-btn ${selectedTag === 'all' ? 'active' : ''}`} onClick={() => setSelectedTag('all')}>All Posts</button>
              <button className={`filter-btn ${selectedTag === 'announcements' ? 'active' : ''}`} onClick={() => setSelectedTag('announcements')}>Announcements</button>
              <button className={`filter-btn ${selectedTag === 'impact' ? 'active' : ''}`} onClick={() => setSelectedTag('impact')}>Impact Updates</button>
              <button className={`filter-btn ${selectedTag === 'field-stories' ? 'active' : ''}`} onClick={() => setSelectedTag('field-stories')}>Field Stories</button>
            </div>
          </div>

          {/* Posts Grid */}
          <div className="grid grid-3 blog-grid">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => (
                <div key={post.id} className="card blog-card flex flex-col">
                  <div className="blog-post-meta flex mb-sm">
                    <span className="badge badge-primary">{post.tag}</span>
                    <span className="text-muted ml-auto flex-center text-xs">
                      <Clock size={12} className="mr-xs" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="blog-post-title mb-md">{post.title}</h3>
                  <p className="paragraph-sm text-muted flex-grow mb-lg">{post.summary}</p>
                  
                  <div className="blog-author-bar flex align-items-center mb-md border-top pt-md">
                    <User size={16} className="text-secondary mr-xs" />
                    <span className="text-xs text-muted font-bold">{post.author}</span>
                    <Calendar size={14} className="text-muted ml-auto mr-xs" />
                    <span className="text-xs text-muted">{post.date}</span>
                  </div>

                  <button 
                    className="btn btn-outline w-full flex-center"
                    onClick={() => setSelectedPost(post)}
                  >
                    <span>Read Article</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center p-xl card w-full grid-span-all" style={{ gridColumn: '1 / -1' }}>
                <h3 className="font-bold">No articles found</h3>
                <p className="paragraph-sm text-muted">Try resetting your filters or search search keywords.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Reading Article Modal */}
      {selectedPost && (
        <div className="modal-overlay flex-center" onClick={() => setSelectedPost(null)}>
          <div className="modal-content large-modal animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedPost(null)} aria-label="Close Modal">
              <X size={20} />
            </button>
            <div className="modal-header">
              <span className="badge badge-primary mb-xs">{selectedPost.tag}</span>
              <h2 className="modal-title mt-xs">{selectedPost.title}</h2>
              <div className="modal-post-meta flex mt-xs text-muted text-xs">
                <div className="flex-center mr-lg">
                  <User size={14} className="text-secondary mr-xs" />
                  <span>By {selectedPost.author}</span>
                </div>
                <div className="flex-center mr-lg">
                  <Calendar size={14} className="mr-xs" />
                  <span>{selectedPost.date}</span>
                </div>
                <div className="flex-center">
                  <Clock size={14} className="mr-xs" />
                  <span>{selectedPost.readTime}</span>
                </div>
              </div>
            </div>
            <div className="modal-body paragraph text-reading-layout" style={{ lineHeight: '1.8' }}>
              <p>{selectedPost.content}</p>
            </div>
            <div className="modal-footer mt-xl">
              <button className="btn btn-primary" onClick={() => setSelectedPost(null)}>Close Article</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
