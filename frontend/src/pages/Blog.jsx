import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await api.get('/blog');
        setPosts(res.data.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load posts');
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#000] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#86868b] border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#000] flex items-center justify-center px-6">
        <div className="text-center">
          <p className="text-[#86868b] mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="text-[#2997ff] hover:underline"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000] pt-20">
      {/* Header */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-semibold text-white tracking-tight mb-4">
            Blog
          </h1>
          <p className="text-lg text-[#86868b]">
            Thoughts on development and technology
          </p>
        </div>
      </section>

      {/* Posts */}
      <section className="px-6 pb-32">
        <div className="max-w-3xl mx-auto">
          {posts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-[#86868b]">No posts yet</p>
            </div>
          ) : (
            <div className="space-y-1">
              {posts.map((post) => (
                <Link
                  key={post._id}
                  to={`/blog/${post._id}`}
                  className="block py-6 border-b border-[#1d1d1f] hover:bg-[#1d1d1f]/50 -mx-4 px-4 rounded-lg transition-colors"
                >
                  <article>
                    <time className="text-sm text-[#86868b]">
                      {formatDate(post.createdAt)}
                    </time>
                    <h2 className="text-xl font-semibold text-white mt-2 mb-2">
                      {post.title}
                    </h2>
                    <p className="text-[#86868b] line-clamp-2">
                      {post.content.substring(0, 150)}
                      {post.content.length > 150 && '...'}
                    </p>
                    <span className="inline-block mt-3 text-[#2997ff] text-sm">
                      Read more
                    </span>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;
