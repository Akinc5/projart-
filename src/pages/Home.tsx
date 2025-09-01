import React, { useState, useMemo } from 'react';
import PostCard from '../components/PostCard';
import SearchBar from '../components/SearchBar';
import FilterTabs from '../components/FilterTabs';
import postsData from '../data/posts.json';

interface Post {
  id: string;
  type: 'blog' | 'project';
  title: string;
  description: string;
  date: string;
  content: string;
}

const Home: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'blog' | 'project'>('all');

  const posts: Post[] = postsData.map((post: any) => ({
    id: post.id,
    type: post.type,
    title: post.title,
    description: post.description,
    date: post.date,
    content: post.content,
  }));

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           post.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesFilter = activeFilter === 'all' || post.type === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [posts, searchTerm, activeFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Welcome to{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">
            Gallery
          </span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Discover amazing blog posts and showcase projects from Akshansh Sharma.
        </p>
      </div>
      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        placeholder="Search posts, projects..."
      />

      <FilterTabs
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />
      <div className="mb-8">
        <p className="text-gray-600 dark:text-gray-400 text-center">
          {filteredPosts.length === 0 ? 'No posts found' : 
           filteredPosts.length === 1 ? '1 post found' :
           `${filteredPosts.length} posts found`}
        </p>
      </div>
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="max-w-md mx-auto">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No posts found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search terms.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;