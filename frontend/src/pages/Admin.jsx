import { useState, useEffect } from 'react';
import api from '../utils/api';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  // Project Form State
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    imageUrl: '',
    repoUrl: '',
    liveUrl: '',
  });
  const [editingProject, setEditingProject] = useState(null);

  // Blog Form State
  const [blogForm, setBlogForm] = useState({
    title: '',
    content: '',
  });
  const [editingBlog, setEditingBlog] = useState(null);

  useEffect(() => {
    fetchProjects();
    fetchBlogPosts();
  }, []);

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: '' }), 3000);
  };

  const fetchProjects = async () => {
    try {
      const res = await api.get('/projects');
      setProjects(res.data.data);
    } catch (err) {
      console.error('Failed to fetch projects:', err);
    }
  };

  const fetchBlogPosts = async () => {
    try {
      const res = await api.get('/blog');
      setBlogPosts(res.data.data);
    } catch (err) {
      console.error('Failed to fetch blog posts:', err);
    }
  };

  // Project Handlers
  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingProject) {
        await api.put(`/projects/${editingProject}`, projectForm);
        showNotification('项目更新成功！');
      } else {
        await api.post('/projects', projectForm);
        showNotification('项目创建成功！');
      }
      setProjectForm({ title: '', description: '', imageUrl: '', repoUrl: '', liveUrl: '' });
      setEditingProject(null);
      fetchProjects();
    } catch (err) {
      showNotification(err.response?.data?.message || '操作失败', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEditProject = (project) => {
    setProjectForm({
      title: project.title,
      description: project.description,
      imageUrl: project.imageUrl || '',
      repoUrl: project.repoUrl || '',
      liveUrl: project.liveUrl || '',
    });
    setEditingProject(project._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('确定要删除这个项目吗？此操作无法撤销。')) return;

    try {
      await api.delete(`/projects/${id}`);
      showNotification('项目删除成功！');
      fetchProjects();
    } catch (err) {
      showNotification('删除失败', 'error');
    }
  };

  // Blog Handlers
  const handleBlogSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingBlog) {
        await api.put(`/blog/${editingBlog}`, blogForm);
        showNotification('文章更新成功！');
      } else {
        await api.post('/blog', blogForm);
        showNotification('文章创建成功！');
      }
      setBlogForm({ title: '', content: '' });
      setEditingBlog(null);
      fetchBlogPosts();
    } catch (err) {
      showNotification(err.response?.data?.message || '操作失败', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEditBlog = (post) => {
    setBlogForm({
      title: post.title,
      content: post.content,
    });
    setEditingBlog(post._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteBlog = async (id) => {
    if (!window.confirm('确定要删除这篇文章吗？此操作无法撤销。')) return;

    try {
      await api.delete(`/blog/${id}`);
      showNotification('文章删除成功！');
      fetchBlogPosts();
    } catch (err) {
      showNotification('删除失败', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Notification */}
      {notification.show && (
        <div className="fixed top-20 right-6 z-50 animate-slide-up">
          <div className={`card-elevated p-4 ${notification.type === 'error' ? 'bg-error-50 border-l-4 border-error-500' : 'bg-success-50 border-l-4 border-success-500'}`}>
            <div className="flex items-center space-x-3">
              <span className={`material-icons ${notification.type === 'error' ? 'text-error-600' : 'text-success-600'}`}>
                {notification.type === 'error' ? 'error' : 'check_circle'}
              </span>
              <p className={`font-semibold ${notification.type === 'error' ? 'text-error-800' : 'text-success-800'}`}>
                {notification.message}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                <span className="material-icons text-sm">dashboard</span>
                <span className="text-sm font-medium">管理后台</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">内容管理系统</h1>
              <p className="text-blue-100 text-lg">管理您的项目和博客文章</p>
            </div>

            {/* Statistics */}
            <div className="hidden md:flex space-x-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mb-2">
                  <span className="text-3xl font-bold">{projects.length}</span>
                </div>
                <p className="text-blue-100 text-sm">项目</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mb-2">
                  <span className="text-3xl font-bold">{blogPosts.length}</span>
                </div>
                <p className="text-blue-100 text-sm">文章</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="bg-white border-b border-gray-200 sticky top-16 z-40 shadow-md-1">
        <div className="container mx-auto px-6">
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab('projects')}
              className={`flex items-center space-x-2 px-6 py-4 font-semibold transition-all ${
                activeTab === 'projects'
                  ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50'
                  : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
              }`}
            >
              <span className="material-icons">work</span>
              <span>管理项目</span>
            </button>
            <button
              onClick={() => setActiveTab('blog')}
              className={`flex items-center space-x-2 px-6 py-4 font-semibold transition-all ${
                activeTab === 'blog'
                  ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50'
                  : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
              }`}
            >
              <span className="material-icons">article</span>
              <span>管理博客</span>
            </button>
          </div>
        </div>
      </section>

      {/* Projects Tab */}
      {activeTab === 'projects' && (
        <section className="py-12">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Project Form */}
              <div className="lg:col-span-1">
                <div className="card-elevated p-6 sticky top-40">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                      <span className="material-icons text-primary-600">
                        {editingProject ? 'edit' : 'add_circle'}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {editingProject ? '编辑项目' : '新建项目'}
                    </h2>
                  </div>

                  <form onSubmit={handleProjectSubmit} className="space-y-4">
                    <div>
                      <label className="flex items-center space-x-2 text-gray-700 font-semibold mb-2">
                        <span className="material-icons text-sm text-primary-600">title</span>
                        <span>标题</span>
                      </label>
                      <input
                        type="text"
                        value={projectForm.title}
                        onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                        required
                        placeholder="项目标题"
                        className="input-material"
                      />
                    </div>

                    <div>
                      <label className="flex items-center space-x-2 text-gray-700 font-semibold mb-2">
                        <span className="material-icons text-sm text-primary-600">description</span>
                        <span>描述</span>
                      </label>
                      <textarea
                        value={projectForm.description}
                        onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                        required
                        rows="4"
                        placeholder="项目描述..."
                        className="input-material resize-none"
                      ></textarea>
                    </div>

                    <div>
                      <label className="flex items-center space-x-2 text-gray-700 font-semibold mb-2">
                        <span className="material-icons text-sm text-primary-600">image</span>
                        <span>图片URL</span>
                      </label>
                      <input
                        type="url"
                        value={projectForm.imageUrl}
                        onChange={(e) => setProjectForm({ ...projectForm, imageUrl: e.target.value })}
                        placeholder="https://..."
                        className="input-material"
                      />
                    </div>

                    <div>
                      <label className="flex items-center space-x-2 text-gray-700 font-semibold mb-2">
                        <span className="material-icons text-sm text-primary-600">code</span>
                        <span>代码仓库URL</span>
                      </label>
                      <input
                        type="url"
                        value={projectForm.repoUrl}
                        onChange={(e) => setProjectForm({ ...projectForm, repoUrl: e.target.value })}
                        placeholder="https://github.com/..."
                        className="input-material"
                      />
                    </div>

                    <div>
                      <label className="flex items-center space-x-2 text-gray-700 font-semibold mb-2">
                        <span className="material-icons text-sm text-primary-600">language</span>
                        <span>在线演示URL</span>
                      </label>
                      <input
                        type="url"
                        value={projectForm.liveUrl}
                        onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                        placeholder="https://..."
                        className="input-material"
                      />
                    </div>

                    <div className="flex space-x-2 pt-4">
                      <button type="submit" disabled={loading} className="flex-1 btn-primary">
                        <span className="material-icons mr-2">{editingProject ? 'save' : 'add'}</span>
                        {loading ? '保存中...' : editingProject ? '更新项目' : '添加项目'}
                      </button>
                      {editingProject && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProject(null);
                            setProjectForm({ title: '', description: '', imageUrl: '', repoUrl: '', liveUrl: '' });
                          }}
                          className="px-6 btn-outlined"
                        >
                          取消
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              </div>

              {/* Projects List */}
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">现有项目 ({projects.length})</h2>
                </div>

                {projects.length === 0 ? (
                  <div className="card p-12 text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="material-icons text-gray-400 text-4xl">inventory_2</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">暂无项目</h3>
                    <p className="text-gray-600">使用左侧表单创建您的第一个项目</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {projects.map((project) => (
                      <div key={project._id} className="card p-6 hover:shadow-md-3 transition-shadow">
                        <div className="flex items-start space-x-4">
                          {project.imageUrl && (
                            <img
                              src={project.imageUrl}
                              alt={project.title}
                              className="w-24 h-24 object-cover rounded-lg shadow-md-2"
                            />
                          )}
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                            <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {project.repoUrl && (
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                                  <span className="material-icons text-xs mr-1">code</span>
                                  代码仓库
                                </span>
                              )}
                              {project.liveUrl && (
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-50 text-primary-700">
                                  <span className="material-icons text-xs mr-1">language</span>
                                  在线演示
                                </span>
                              )}
                            </div>
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleEditProject(project)}
                                className="flex items-center space-x-1 px-4 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 transition-colors font-medium"
                              >
                                <span className="material-icons text-sm">edit</span>
                                <span>编辑</span>
                              </button>
                              <button
                                onClick={() => handleDeleteProject(project._id)}
                                className="flex items-center space-x-1 px-4 py-2 bg-error-50 text-error-700 rounded-lg hover:bg-error-100 transition-colors font-medium"
                              >
                                <span className="material-icons text-sm">delete</span>
                                <span>删除</span>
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
          </div>
        </section>
      )}

      {/* Blog Tab */}
      {activeTab === 'blog' && (
        <section className="py-12">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Blog Form */}
              <div className="lg:col-span-1">
                <div className="card-elevated p-6 sticky top-40">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-10 h-10 bg-secondary-100 rounded-lg flex items-center justify-center">
                      <span className="material-icons text-secondary-600">
                        {editingBlog ? 'edit' : 'add_circle'}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {editingBlog ? '编辑文章' : '新建文章'}
                    </h2>
                  </div>

                  <form onSubmit={handleBlogSubmit} className="space-y-4">
                    <div>
                      <label className="flex items-center space-x-2 text-gray-700 font-semibold mb-2">
                        <span className="material-icons text-sm text-secondary-600">title</span>
                        <span>标题</span>
                      </label>
                      <input
                        type="text"
                        value={blogForm.title}
                        onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                        required
                        placeholder="文章标题"
                        className="input-material"
                      />
                    </div>

                    <div>
                      <label className="flex items-center space-x-2 text-gray-700 font-semibold mb-2">
                        <span className="material-icons text-sm text-secondary-600">article</span>
                        <span>内容</span>
                      </label>
                      <textarea
                        value={blogForm.content}
                        onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                        required
                        rows="12"
                        placeholder="撰写您的文章内容..."
                        className="input-material resize-none"
                      ></textarea>
                    </div>

                    <div className="flex space-x-2 pt-4">
                      <button type="submit" disabled={loading} className="flex-1 btn-primary">
                        <span className="material-icons mr-2">{editingBlog ? 'save' : 'add'}</span>
                        {loading ? '保存中...' : editingBlog ? '更新文章' : '发布文章'}
                      </button>
                      {editingBlog && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingBlog(null);
                            setBlogForm({ title: '', content: '' });
                          }}
                          className="px-6 btn-outlined"
                        >
                          取消
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              </div>

              {/* Blog Posts List */}
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">已发布文章 ({blogPosts.length})</h2>
                </div>

                {blogPosts.length === 0 ? (
                  <div className="card p-12 text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="material-icons text-gray-400 text-4xl">article</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">暂无文章</h3>
                    <p className="text-gray-600">使用左侧表单发布您的第一篇文章</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {blogPosts.map((post) => (
                      <div key={post._id} className="card p-6 hover:shadow-md-3 transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                              <span className="flex items-center space-x-1">
                                <span className="material-icons text-xs">person</span>
                                <span>{post.author?.username || '匿名'}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <span className="material-icons text-xs">calendar_today</span>
                                <span>{new Date(post.createdAt).toLocaleDateString('zh-CN')}</span>
                              </span>
                              {post.comments && post.comments.length > 0 && (
                                <span className="flex items-center space-x-1">
                                  <span className="material-icons text-xs">comment</span>
                                  <span>{post.comments.length} 评论</span>
                                </span>
                              )}
                            </div>
                            <p className="text-gray-600 line-clamp-3 leading-relaxed">
                              {post.content}
                            </p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEditBlog(post)}
                            className="flex items-center space-x-1 px-4 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 transition-colors font-medium"
                          >
                            <span className="material-icons text-sm">edit</span>
                            <span>编辑</span>
                          </button>
                          <button
                            onClick={() => handleDeleteBlog(post._id)}
                            className="flex items-center space-x-1 px-4 py-2 bg-error-50 text-error-700 rounded-lg hover:bg-error-100 transition-colors font-medium"
                          >
                            <span className="material-icons text-sm">delete</span>
                            <span>删除</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Admin;
