import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { HiArrowLeft } from 'react-icons/hi2';
import { useToggle } from '../../context/ToggleProvider';
import { blogPosts } from './blogPosts';
import './BlogPost.scss';

const BlogPost = () => {
  const { slug } = useParams();
  const { isOn } = useToggle();
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <main className={`app__blog-post ${isOn ? 'light' : 'dark'}`}>
        <div className="app__blog-post-inner app__blog-post-not-found">
          <p className="app__blog-kicker">404</p>
          <h1>That article does not exist.</h1>
          <Link to="/">
            <HiArrowLeft /> Back to the portfolio
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className={`app__blog-post ${isOn ? 'light' : 'dark'}`}>
      <article className="app__blog-post-inner">
        <Link className="app__blog-post-back" to="/#blog">
          <HiArrowLeft /> All articles
        </Link>
        <div className="app__blog-post-meta">
          <span>{post.category}</span>
          <span>{post.date} · {post.readTime}</span>
        </div>
        <div className="app__blog-post-tags" aria-label="Article tags">
          {post.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
              <h1>{post.title}</h1>
              {post.image && <img src={post.image} alt={post.title} className="app__blog-post-image" />}
            <p className="app__blog-post-excerpt">{post.excerpt}</p>
        <div className="app__blog-post-body">
          {post.body.map((content) => {
            if (typeof content === 'string') {
              return <p key={content}>{content}</p>;
            }

            return (
              <section className="app__blog-post-section" key={content.heading}>
                <h2>{content.heading}</h2>
                {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {content.bullets && (
                  <ul>
                    {content.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      </article>
    </main>
  );
};

export default BlogPost;
