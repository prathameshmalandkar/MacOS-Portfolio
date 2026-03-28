import { useState } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const ContactApp = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="app-container">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="font-display font-bold text-white text-lg">Get In Touch</h2>
          <p className="text-white/50 text-sm font-mono">Open to opportunities and collaborations</p>

          <div className="space-y-3 mt-4">
            <a
              href="https://github.com/prathameshmalandkar"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-3 flex items-center gap-3 rounded-card hover:glow-border cursor-pointer transition-all"
            >
              <Github className="text-matrix-400" size={20} />
              <span className="text-white/70 text-sm font-mono">github.com/prathameshmalandkar</span>
            </a>

            <a
              href="https://www.linkedin.com/in/prathamesh-malandkar/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-3 flex items-center gap-3 rounded-card hover:glow-border cursor-pointer transition-all"
            >
              <Linkedin className="text-cyber-400" size={20} />
              <span className="text-white/70 text-sm font-mono">linkedin.com/in/prathamesh-malandkar</span>
            </a>

            <a
              href="prathameshmalandkarp@gmail.com"
              className="glass-card p-3 flex items-center gap-3 rounded-card hover:glow-border cursor-pointer transition-all"
            >
              <Mail className="text-matrix-400" size={20} />
              <span className="text-white/70 text-sm font-mono">prathameshmalandkarp@gmail.com</span>
            </a>
          </div>
        </div>

        <div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-white/50 text-xs font-mono mb-1 block">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="glass-input rounded-card px-3 py-2 text-sm text-white w-full"
              />
            </div>

            <div>
              <label className="text-white/50 text-xs font-mono mb-1 block">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="glass-input rounded-card px-3 py-2 text-sm text-white w-full"
              />
            </div>

            <div>
              <label className="text-white/50 text-xs font-mono mb-1 block">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="glass-input rounded-card px-3 py-2 text-sm text-white w-full h-24 resize-none"
              />
            </div>

            <button type="submit" className="btn-neon w-full py-2 rounded-card text-sm">
              Send Message
            </button>

            {submitted && (
              <div className="glass-card border border-matrix-400/30 p-3 text-matrix-400 text-sm font-mono rounded-card">
                ✓ Message sent! I'll get back to you soon.
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactApp;
