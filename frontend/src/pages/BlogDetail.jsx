import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';

const BlogDetail = () => {
  const { id } = useParams();
  const { isAuthenticated } = useContext(AuthContext);
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [commentBody, setCommentBody] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await api.get(`/blog/${id}`);
        setPost(res.data.data);
        setComments(res.data.data.comments || []);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch blog post');
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentBody.trim()) return;

    setSubmitting(true);
    try {
      const res = await api.post(`/blog/${id}/comments`, { body: commentBody });
      setComments([res.data.data, ...comments]);
      setCommentBody('');
    } catch (err) {
      alert('Failed to post comment');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-gray-50">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
        </div>
        <p className="mt-6 text-lg text-gray-600 font-medium">加载文章中...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-gray-50">
        <div className="w-20 h-20 bg-error-50 rounded-full flex items-center justify-center mb-6">
          <span className="material-icons text-error-500 text-4xl">error_outline</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">文章未找到</h2>
        <p className="text-gray-600 mb-6">{error || 'Post not found'}</p>
        <Link to="/blog" className="btn-primary">
          <span className="material-icons mr-2">arrow_back</span>
          返回博客
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Back Button */}
      <section className="bg-white border-b border-gray-200 sticky top-16 z-10">
        <div className="container mx-auto px-6 py-4">
          <Link
            to="/blog"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors font-medium"
          >
            <span className="material-icons">arrow_back</span>
            <span>返回博客</span>
          </Link>
        </div>
      </section>

      {/* Article Header */}
      <section className="bg-gradient-to-br from-primary-600 to-secondary-600 text-white py-16">
        <div className="container mx-auto px-6">
          <article className="max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <span className="material-icons text-sm">article</span>
              <span className="text-sm font-medium">技术文章</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-blue-100">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="material-icons text-sm">person</span>
                </div>
                <div>
                  <p className="text-sm font-medium">{post.author?.username || '匿名'}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <span className="material-icons text-sm">calendar_today</span>
                <span>{new Date(post.createdAt).toLocaleDateString('zh-CN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</span>
              </div>

              <div className="flex items-center space-x-2">
                <span className="material-icons text-sm">schedule</span>
                <span>5 分钟阅读</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <article className="max-w-4xl mx-auto">
            <div className="card-elevated p-8 md:p-12 mb-8">
              <div className="prose prose-lg max-w-none">
                {post.content.split('\n').map((paragraph, index) => (
                  paragraph.trim() && (
                    <p key={index} className="text-gray-800 leading-relaxed mb-6 text-lg">
                      {paragraph}
                    </p>
                  )
                ))}
              </div>

              {/* Article Footer */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-50 text-primary-700">
                      <span className="material-icons text-sm mr-1">local_offer</span>
                      技术分享
                    </span>
                  </div>

                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-1 text-gray-500 hover:text-primary-600 transition-colors">
                      <span className="material-icons">thumb_up</span>
                      <span className="text-sm">赞</span>
                    </button>
                    <button className="flex items-center space-x-1 text-gray-500 hover:text-secondary-600 transition-colors">
                      <span className="material-icons">bookmark_border</span>
                      <span className="text-sm">收藏</span>
                    </button>
                    <button className="flex items-center space-x-1 text-gray-500 hover:text-success-600 transition-colors">
                      <span className="material-icons">share</span>
                      <span className="text-sm">分享</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Comments Section */}
      <section className="pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            {/* Comments Header */}
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                <span className="material-icons text-white">comment</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  评论 ({comments.length})
                </h2>
                <p className="text-gray-600 text-sm">分享你的想法和见解</p>
              </div>
            </div>

            {/* Comment Form */}
            {isAuthenticated ? (
              <form
                onSubmit={handleCommentSubmit}
                className="card-elevated p-6 mb-8"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                    <span className="material-icons text-white text-sm">person</span>
                  </div>

                  <div className="flex-1">
                    <textarea
                      value={commentBody}
                      onChange={(e) => setCommentBody(e.target.value)}
                      placeholder="写下你的评论..."
                      className="input-material w-full"
                      rows="4"
                      required
                    ></textarea>

                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-sm text-gray-500">
                        <span className="material-icons text-xs align-middle">info</span>
                        {' '}请保持友善和尊重
                      </p>
                      <button
                        type="submit"
                        disabled={submitting || !commentBody.trim()}
                        className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {submitting ? (
                          <>
                            <span className="material-icons animate-spin mr-2">refresh</span>
                            发布中...
                          </>
                        ) : (
                          <>
                            <span className="material-icons mr-2">send</span>
                            发布评论
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            ) : (
              <div className="card p-8 mb-8 text-center bg-gradient-to-br from-primary-50 to-secondary-50">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md-2">
                  <span className="material-icons text-primary-600 text-2xl">login</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">登录后参与讨论</h3>
                <p className="text-gray-600 mb-6">
                  登录您的账户以发表评论并与其他读者互动
                </p>
                <Link to="/login" className="btn-primary inline-flex">
                  <span className="material-icons mr-2">login</span>
                  立即登录
                </Link>
              </div>
            )}

            {/* Comments List */}
            {comments.length === 0 ? (
              <div className="text-center py-12 card">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="material-icons text-gray-400 text-3xl">chat_bubble_outline</span>
                </div>
                <p className="text-gray-600 text-lg">暂无评论</p>
                <p className="text-gray-500 text-sm mt-2">成为第一个评论的人！</p>
              </div>
            ) : (
              <div className="space-y-4">
                {comments.map((comment, index) => (
                  <div
                    key={comment._id}
                    className="card p-6 hover:shadow-md-3 transition-shadow animate-fade-in"
                    style={{animationDelay: `${index * 50}ms`}}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full flex items-center justify-center shadow-md-1">
                        <span className="material-icons text-white text-sm">person</span>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h4 className="font-bold text-gray-900">
                              {comment.author?.username || '匿名用户'}
                            </h4>
                            <div className="flex items-center space-x-2 text-sm text-gray-500">
                              <span className="material-icons text-xs">schedule</span>
                              <span>{new Date(comment.createdAt).toLocaleDateString('zh-CN', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}</span>
                            </div>
                          </div>

                          <button className="text-gray-400 hover:text-error-500 transition-colors">
                            <span className="material-icons text-sm">more_vert</span>
                          </button>
                        </div>

                        <p className="text-gray-700 leading-relaxed mb-3">
                          {comment.body}
                        </p>

                        <div className="flex items-center space-x-4 text-sm">
                          <button className="flex items-center space-x-1 text-gray-500 hover:text-primary-600 transition-colors">
                            <span className="material-icons text-sm">thumb_up</span>
                            <span>赞</span>
                          </button>
                          <button className="flex items-center space-x-1 text-gray-500 hover:text-secondary-600 transition-colors">
                            <span className="material-icons text-sm">reply</span>
                            <span>回复</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Posts CTA */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              继续阅读
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              查看更多精彩的技术文章和分享
            </p>
            <Link
              to="/blog"
              className="btn-primary"
            >
              <span className="material-icons mr-2">arrow_back</span>
              返回博客列表
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetail;
