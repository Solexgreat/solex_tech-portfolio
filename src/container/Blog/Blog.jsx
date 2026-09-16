import React from 'react';
import { motion } from 'framer-motion';
import { HiArrowUpRight } from 'react-icons/hi2';
import { Link } from 'react-router-dom';
import { useToggle } from '../../context/ToggleProvider';
import { blogPosts } from './blogPosts';
import './Blog.scss';

const Blog = () => {
  const { isOn } = useToggle();

  return (
    <section id="blog" className={`app__blog ${isOn ? 'light' : 'dark'}`}>
      <div className="app__blog-header">
        <motion.p
          className="app__blog-kicker"
          whileInView={{ opacity: [0, 1], y: [12, 0] }}
          viewport={{ once: true }}
        >
          From the workbench
        </motion.p>
        <motion.h2
          className="head-text"
          whileInView={{ opacity: [0, 1], y: [12, 0] }}
          viewport={{ once: true }}
        >
          Notes on <span>making</span>
        </motion.h2>
        <p className="app__blog-intro">
          Ideas, experiments, and lessons from the intersection of technology and thoughtful design.
        </p>
      </div>

      <div className="app__blog-grid">
        {blogPosts.map((post, index) => (
          <motion.article
            className="app__blog-card"
            key={post.title}
            whileInView={{ opacity: [0, 1], y: [18, 0] }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="app__blog-card-meta">
              <span>{post.category}</span>
              <span>{post.date}</span>
            </div>
            <div className="app__blog-tags" aria-label="Article tags">
              {post.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <Link to={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
              Read article <HiArrowUpRight />
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Blog;
