
import React, { useState } from 'react';

const initialPosts = [
  {
    id: 1,
    name: 'CvC Team',
    handle: '@cvc_official',
    time: '2h',
    text: 'Welcome to CvC! Create. Voice. Connect. Your ideas deserve a place to be heard. ✨',
    likes: 24,
    color: 'blue'
  },
  {
    id: 2,
    name: 'Creative Mind',
    handle: '@creative',
    time: '4h',
    text: 'Every great project begins with a simple idea. What are you creating today?',
    likes: 12,
    color: 'pink'
  }
];

export default function App() {
  const [language, setLanguage] = useState('en');
  const [dark, setDark] = useState(false);
  const [posts, setPosts] = useState(initialPosts);
  const [message, setMessage] = useState('');

  const fa = language === 'fa';

  const t = fa
    ? {
        brand: 'ساختن. بیان کردن. ارتباط.',
        home: 'خانه',
        explore: 'اکتشاف',
        create: 'ایجاد پست',
        placeholder: 'ایده‌ات رو با دنیا به اشتراک بذار...',
        publish: 'انتشار',
        welcome: 'به CvC خوش اومدی',
        subtitle: 'اینجا ایده‌ها به صدا تبدیل می‌شن.',
        feed: 'جدیدترین نوشته‌ها',
        empty: 'هنوز پستی منتشر نشده.',
        theme: 'تغییر پوسته'
      }
    : {
        brand: 'Create. Voice. Connect.',
        home: 'Home',
        explore: 'Explore',
        create: 'Create a post',
        placeholder: 'Share your thoughts with the world...',
        publish: 'Publish',
        welcome: 'Welcome to CvC',
        subtitle: 'Where ideas find their voice.',
        feed: 'Latest posts',
        empty: 'No posts yet.',
        theme: 'Toggle theme'
      };

  function publishPost() {
    if (!message.trim()) return;

    setPosts([
      {
        id: Date.now(),
        name: 'You',
        handle: '@you',
        time: 'now',
        text: message.trim(),
        likes: 0,
        color: 'blue'
      },
      ...posts
    ]);

    setMessage('');
  }

  function likePost(id) {
    setPosts(posts.map(post =>
      post.id === id
        ? { ...post, likes: post.likes + 1 }
        : post
    ));
  }

  return (
    <main className={dark ? 'app dark' : 'app'} dir={fa ? 'rtl' : 'ltr'}>
      <header className="topbar">
        <a className="logo" href="#">CvC<span>.</span></a>

        <nav>
          <a href="#home">{t.home}</a>
          <a href="#explore">{t.explore}</a>
        </nav>

        <div className="controls">
          <button onClick={() => setLanguage(fa ? 'en' : 'fa')}>
            {fa ? 'EN' : 'FA'}
          </button>
          <button onClick={() => setDark(!dark)} aria-label={t.theme}>
            {dark ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">CREATE YOUR WORLD</span>
          <h1>{t.welcome}</h1>
          <p>{t.subtitle}</p>
          <a className="hero-button" href="#create">{t.create} ↗</a>
        </div>
        <div className="hero-orb orb-one"></div>
        <div className="hero-orb orb-two"></div>
      </section>

      <section className="workspace">
        <section className="composer glass" id="create">
          <h2>{t.create}</h2>
          <textarea
            value={message}
            onChange={event => setMessage(event.target.value)}
            placeholder={t.placeholder}
            maxLength={1000}
          />
          <div className="composer-footer">
            <span>{message.length}/1000</span>
            <button
              className="publish-button"
              onClick={publishPost}
              disabled={!message.trim()}
            >
              {t.publish} ↗
            </button>
          </div>
        </section>

        <section className="feed" id="explore">
          <h2>{t.feed}</h2>

          {posts.length === 0 && <p>{t.empty}</p>}

          {posts.map(post => (
            <article className="post glass" key={post.id}>
              <div className="post-header">
                <div className={`avatar ${post.color}`}>
                  {post.name.charAt(0)}
                </div>
                <div className="post-user">
                  <strong>{post.name}</strong>
                  <span>{post.handle} · {post.time}</span>
                </div>
                <span className="post-menu">•••</span>
              </div>

              <p className="post-text">{post.text}</p>

              <div className="post-actions">
                <button onClick={() => likePost(post.id)}>
                  ♡ {post.likes}
                </button>
                <button onClick={() => navigator.clipboard?.writeText(post.text)}>
                  ↗ Share
                </button>
              </div>
            </article>
          ))}
        </section>
      </section>

      <footer>
        <strong>CvC.</strong>
        <span>© 2026 Create. Voice. Connect.</span>
      </footer>
    </main>
  );
}
