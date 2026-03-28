import { blogs } from '../../data/blog';

const BlogApp = () => {
  return (
    <div className="app-container">
      <div className="space-y-4">
        {blogs.map(blog => (
          <div key={blog.id} className="glass-card p-5 rounded-card">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-white/40">{blog.date}</span>
              <span className="text-matrix-400">{blog.readTime}</span>
            </div>

            <h3 className="font-sans font-semibold text-white mt-2 text-base">
              {blog.title}
            </h3>

            <p className="text-white/60 text-sm mt-2 leading-relaxed line-clamp-2">
              {blog.excerpt}
            </p>

            <div className="flex flex-wrap gap-1 mt-3">
              {blog.tags.map(tag => (
                <span key={tag} className="tech-badge">{tag}</span>
              ))}
            </div>

            <button className="btn-ghost text-xs px-3 py-1 rounded mt-3">
              Read More →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogApp;
