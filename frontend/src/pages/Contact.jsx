import { useState } from 'react';
import api from '../utils/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      await api.post('/contact', formData);
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#000] pt-20">
      {/* Header */}
      <section className="py-16 px-6">
        <div className="max-w-xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-semibold text-white tracking-tight mb-4">
            Get in Touch
          </h1>
          <p className="text-lg text-[#86868b]">
            Have a project in mind? Let's talk.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="px-6 pb-32">
        <div className="max-w-xl mx-auto">
          {success ? (
            <div className="text-center py-12 bg-[#1d1d1f] rounded-2xl">
              <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-white mb-2">Message Sent</h2>
              <p className="text-[#86868b] mb-6">I'll get back to you soon.</p>
              <button
                onClick={() => setSuccess(false)}
                className="text-[#2997ff] hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#86868b] mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#1d1d1f] border border-[#424245]/50 rounded-xl text-white placeholder-[#86868b] focus:outline-none focus:border-[#2997ff] transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#86868b] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#1d1d1f] border border-[#424245]/50 rounded-xl text-white placeholder-[#86868b] focus:outline-none focus:border-[#2997ff] transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#86868b] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 bg-[#1d1d1f] border border-[#424245]/50 rounded-xl text-white placeholder-[#86868b] focus:outline-none focus:border-[#2997ff] transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-[#2997ff] text-white font-medium rounded-xl hover:bg-[#2997ff]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}

          {/* Contact Info */}
          <div className="mt-16 pt-8 border-t border-[#1d1d1f]">
            <p className="text-[#86868b] text-center text-sm">
              Or reach out directly at{' '}
              <a href="mailto:contact@example.com" className="text-[#2997ff] hover:underline">
                contact@example.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
