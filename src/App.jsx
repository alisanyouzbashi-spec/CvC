
import React, { useEffect, useMemo, useState } from 'react';

const STORAGE = {
  verified: 'cvc_verified_handles_v1',
  requests: 'cvc_verification_requests_v1',
};

const initialPosts = [
  {
    id: 1,
    name: 'CvC Team',
    handle: '@cvc_official',
    time: '2h',
    text: 'Welcome to CvC! Create. Voice. Connect. Your ideas deserve a place to be heard. ✨',
    likes: 24,
    color: 'blue',
  },
  {
    id: 2,
    name: 'Creative Mind',
    handle: '@creative',
    time: '4h',
    text: 'Every great project begins with a simple idea. What are you creating today?',
    likes: 12,
    color: 'pink',
  },
];

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

function VerificationBadge({ label = 'Verified account' }) {
  return (
    <svg
      className="verification-badge"
      viewBox="0 0 24 24"
      role="img"
      aria-label={label}
      title={label}
    >
      <path
        d="M12 1.8 14.7 3l3-.1 1.1 2.8 2.4 1.8-.8 2.9.8 2.9-2.4 1.8-1.1 2.8-3-.1-2.7 1.2-2.7-1.2-3 .1-1.1-2.8-2.4-1.8.8-2.9-.8-2.9 2.4-1.8 1.1-2.8 3 .1L12 1.8Z"
        fill="#83CAFF"
      />
      <path
        d="m7.7 11.9 2.8 2.7 5.9-6"
        fill="none"
        stroke="#fff"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function App() {
  const [language, setLanguage] = useState('en');
  const [dark, setDark] = useState(false);
  const [posts, setPosts] = useState(initialPosts);
  const [message, setMessage] = useState('');
  const [requestReason, setRequestReason] = useState('');
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminHandle, setAdminHandle] = useState('');
  const [notice, setNotice] = useState('');

  const [verifiedHandles, setVerifiedHandles] = useState(() =>
    readStorage(STORAGE.verified, ['@cvc_official'])
  );

  const [requests, setRequests] = useState(() =>
    readStorage(STORAGE.requests, [])
  );

  const fa = language === 'fa';

  useEffect(() => {
    localStorage.setItem(STORAGE.verified, JSON.stringify(verifiedHandles));
  }, [verifiedHandles]);

  useEffect(() => {
    localStorage.setItem(STORAGE.requests, JSON.stringify(requests));
  }, [requests]);

  const t = fa
    ? {
        home: 'خانه',
        explore: 'اکتشاف',
        create: 'ایجاد پست',
        placeholder: 'ایده‌ات رو با دنیا به اشتراک بذار...',
        publish: 'انتشار',
        welcome: 'به CvC خوش اومدی',
        subtitle: 'اینجا ایده‌ها به صدا تبدیل می‌شن.',
        feed: 'جدیدترین نوشته‌ها',
        empty: 'هنوز پستی منتشر نشده.',
        theme: 'تغییر پوسته',
        verify: 'درخواست تیک آبی',
        verifyHint: 'برای بررسی درخواستت، یک توضیح کوتاه بنویس. اطلاعات حساس یا مدارک هویتی نفرست.',
        sendRequest: 'ثبت درخواست',
        pending: 'درخواستت در انتظار بررسیه.',
        approved: 'حساب تو تأیید شده و تیک آبی فعاله.',
        rejected: 'درخواست قبلی تأیید نشده. می‌تونی بعداً دوباره درخواست بدی.',
        admin: 'پنل مدیریت',
        requests: 'درخواست‌های تیک آبی',
        noRequests: 'درخواستی ثبت نشده.',
        approve: 'تأیید',
        reject: 'رد',
        grant: 'اعطای تیک',
        revoke: 'لغو تیک',
        accountHandle: 'شناسه حساب، مثل @username',
        verifiedAccounts: 'حساب‌های دارای تیک',
        demo: 'نسخه آزمایشی: این پنل هنوز دسترسی امن مدیریتی ندارد.',
        reason: 'توضیح کوتاه (اختیاری)',
      }
    : {
        home: 'Home',
        explore: 'Explore',
        create: 'Create a post',
        placeholder: 'Share your thoughts with the world...',
        publish: 'Publish',
        welcome: 'Welcome to CvC',
        subtitle: 'Where ideas find their voice.',
        feed: 'Latest posts',
        empty: 'No posts yet.',
        theme: 'Toggle theme',
        verify: 'Request blue check',
        verifyHint: 'Add a short explanation for review. Do not send sensitive information or identity documents.',
        sendRequest: 'Submit request',
        pending: 'Your request is pending review.',
        approved: 'Your account is verified and the blue check is active.',
        rejected: 'Your previous request was not approved. You can apply again later.',
        admin: 'Admin panel',
        requests: 'Verification requests',
        noRequests: 'No requests submitted.',
        approve: 'Approve',
        reject: 'Reject',
        grant: 'Grant check',
        revoke: 'Remove check',
        accountHandle: 'Account handle, e.g. @username',
        verifiedAccounts: 'Verified accounts',
        demo: 'Demo mode: this panel does not have secure admin access yet.',
        reason: 'Short explanation (optional)',
      };

  const myRequest = useMemo(
    () => [...requests].reverse().find((item) => item.handle === '@you'),
    [requests]
  );

  const myStatus = verifiedHandles.includes('@you')
    ? 'approved'
    : myRequest?.status || 'none';

  function publishPost() {
    if (!message.trim()) return;

    setPosts((current) => [
      {
        id: Date.now(),
        name: 'You',
        handle: '@you',
        time: 'now',
        text: message.trim(),
        likes: 0,
        color: 'blue',
      },
      ...current,
    ]);

    setMessage('');
  }

  function likePost(id) {
    setPosts((current) =>
      current.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
  }

  function submitVerificationRequest() {
    if (myStatus === 'pending' || myStatus === 'approved') return;

    setRequests((current) => [
      ...current,
      {
        id: Date.now(),
        handle: '@you',
        reason: requestReason.trim(),
        status: 'pending',
        createdAt: new Date().toISOString(),
      },
    ]);

    setRequestReason('');
    setNotice(fa ? 'درخواست ثبت شد.' : 'Request submitted.');
  }

  function reviewRequest(id, status) {
    const request = requests.find((item) => item.id === id);
    if (!request) return;

    setRequests((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );

    if (status === 'approved') {
      setVerifiedHandles((current) =>
        current.includes(request.handle)
          ? current
          : [...current, request.handle]
      );
    }

    setNotice(fa ? 'وضعیت درخواست به‌روزرسانی شد.' : 'Request status updated.');
  }

  function grantCheck(handle) {
    const clean = handle.trim().startsWith('@')
      ? handle.trim()
      : `@${handle.trim()}`;

    if (!clean || clean === '@') return;

    setVerifiedHandles((current) =>
      current.includes(clean) ? current : [...current, clean]
    );

    setAdminHandle('');
  }

  function revokeCheck(handle) {
    setVerifiedHandles((current) =>
      current.filter((item) => item !== handle)
    );
  }

  function renderStatus() {
    if (myStatus === 'pending')
      return <p className="verification-status pending">{t.pending}</p>;

    if (myStatus === 'approved')
      return <p className="verification-status approved">{t.approved}</p>;

    if (myStatus === 'rejected')
      return <p className="verification-status rejected">{t.rejected}</p>;

    return null;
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

          <button className="admin-toggle" onClick={() => setAdminOpen(!adminOpen)}>
            {t.admin}
          </button>
        </div>
      </header>

      {adminOpen && (
        <section className="admin-panel glass">
          <div className="admin-heading">
            <h2>{t.admin}</h2>
            <button className="close-admin" onClick={() => setAdminOpen(false)}>
              ×
            </button>
          </div>

          <p className="demo-warning">{t.demo}</p>

          <h3>{t.requests}</h3>

          {requests.length === 0 && (
            <p className="admin-empty">{t.noRequests}</p>
          )}

          {requests.map((request) => (
            <div className="request-row" key={request.id}>
              <div>
                <strong>{request.handle}</strong>
                <span>{request.reason || (fa ? 'بدون توضیح' : 'No explanation')}</span>
                <small className={`request-state ${request.status}`}>
                  {request.status}
                </small>
              </div>

              {request.status === 'pending' && (
                <div className="request-actions">
                  <button
                    className="approve-button"
                    onClick={() => reviewRequest(request.id, 'approved')}
                  >
                    {t.approve}
                  </button>

                  <button
                    className="reject-button"
                    onClick={() => reviewRequest(request.id, 'rejected')}
                  >
                    {t.reject}
                  </button>
                </div>
              )}
            </div>
          ))}

          <h3>{t.verifiedAccounts}</h3>

          <div className="grant-row">
            <input
              value={adminHandle}
              onChange={(event) => setAdminHandle(event.target.value)}
              placeholder={t.accountHandle}
            />

            <button className="approve-button" onClick={() => grantCheck(adminHandle)}>
              {t.grant}
            </button>
          </div>

          <div className="verified-list">
            {verifiedHandles.map((handle) => (
              <div className="verified-row" key={handle}>
                <span>{handle} <VerificationBadge /></span>

                <button className="reject-button" onClick={() => revokeCheck(handle)}>
                  {t.revoke}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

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
        <div className="left-column">
          <section className="composer glass" id="create">
            <h2>{t.create}</h2>

            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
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

          <section className="verification-card glass">
            <div className="verification-card-title">
              <VerificationBadge />
              <h2>{t.verify}</h2>
            </div>

            <p>{t.verifyHint}</p>

            {renderStatus()}

            {myStatus !== 'pending' && myStatus !== 'approved' && (
              <>
                <textarea
                  className="verification-reason"
                  value={requestReason}
                  onChange={(event) => setRequestReason(event.target.value)}
                  placeholder={t.reason}
                  maxLength={240}
                />

                <button
                  className="publish-button"
                  onClick={submitVerificationRequest}
                >
                  {t.sendRequest}
                </button>
              </>
            )}

            {notice && <small className="notice-text">{notice}</small>}
          </section>
        </div>

        <section className="feed" id="explore">
          <h2>{t.feed}</h2>

          {posts.length === 0 && <p>{t.empty}</p>}

          {posts.map((post) => {
            const verified = verifiedHandles.includes(post.handle);

            return (
              <article className="post glass" key={post.id}>
                <div className="post-header">
                  <div className={`avatar ${post.color}`}>
                    {post.name.charAt(0)}
                  </div>

                  <div className="post-user">
                    <strong className="post-name">
                      {post.name}
                      {verified && <VerificationBadge />}
                    </strong>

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
            );
          })}
        </section>
      </section>

      <footer>
        <strong>CvC.</strong>
        <span>© 2026 Create. Voice. Connect.</span>
      </footer>
    </main>
  );
}
