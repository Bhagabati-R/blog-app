import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Login from './components/Login';
import PostList from './components/PostList';
import CreatePost from './components/CreatePost';
import PostDetails from './components/PostDetails';
import { Icons } from './lib/icons';

// Initial Mock Data
const initialPosts = [
  { id: 1, type: 'blog', title: 'The Future of Web Development', content: 'Web development is evolving rapidly with AI tools and new frameworks like Astro and Qwik reshaping how we think about hydration...', author: 'Admin', date: '2023-10-25', likes: 12 },
  { id: 2, type: 'forum', title: 'Help with React Hooks', content: 'I am struggling to understand useEffect dependencies. Can someone explain when exactly I should use the dependency array vs leaving it empty?', author: 'NewDev', date: '2023-10-26', likes: 3 },
];

function App() {
  const [user, setUser] = useState(localStorage.getItem('devhub_user') || null);
  const [view, setView] = useState('home'); // home, blog, forum, create, details
  const [selectedPost, setSelectedPost] = useState(null);
  
  // Persistent Data with LocalStorage
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem('devhub_posts');
    return saved ? JSON.parse(saved) : initialPosts;
  });

  const [comments, setComments] = useState(() => {
    const saved = localStorage.getItem('devhub_comments');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('devhub_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('devhub_comments', JSON.stringify(comments));
  }, [comments]);

  const handleLogin = (username) => {
    setUser(username);
    localStorage.setItem('devhub_user', username);
    setView('home');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('devhub_user');
    setView('home');
  };

  const handleCreatePost = (newPost) => {
    setPosts([newPost, ...posts]);
    setView('home'); 
  };

  const handleViewPost = (post) => {
    setSelectedPost(post);
    setView('details');
  };

  const handleAddComment = (comment) => {
    setComments([...comments, comment]);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f3f4f6]">
      <Navbar user={user} setView={setView} handleLogout={handleLogout} activeView={view} />
      
      <main className="flex-grow pb-20 md:pb-8">
        {view === 'home' && (
          <div className="max-w-4xl mx-auto py-12 px-4 text-center animate-fade-in">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Welcome, {user}!</h1>
            <p className="text-xl text-gray-500 mb-12">What would you like to explore today?</p>
            <div className="grid md:grid-cols-2 gap-8">
              <div 
                onClick={() => setView('blog')}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer border-t-4 border-blue-500 group"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition">
                  <Icons.BookOpen />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Read Blogs</h2>
                <p className="text-gray-500">Dive into articles written by the community.</p>
              </div>
              <div 
                onClick={() => setView('forum')}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer border-t-4 border-blue-500 group"
              >
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition">
                  <Icons.Users />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Join Forums</h2>
                <p className="text-gray-500">Ask questions and discuss topics with peers.</p>
              </div>
            </div>
          </div>
        )}

        {(view === 'blog' || view === 'forum') && (
          <PostList 
            posts={posts} 
            type={view} 
            onViewPost={handleViewPost} 
          />
        )}

        {view === 'create' && (
          <CreatePost 
            onCancel={() => setView('home')} 
            onSubmit={handleCreatePost} 
            user={user} 
          />
        )}

        {view === 'details' && selectedPost && (
          <PostDetails 
            post={selectedPost} 
            onBack={() => setView(selectedPost.type)} 
            currentUser={user}
            comments={comments}
            onAddComment={handleAddComment}
          />
        )}
      </main>
      
      {/* Basic styles for simple animations */}
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.3s ease-in-out; }
        .animate-fade-in-up { animation: fadeIn 0.4s ease-out; }
      `}</style>
    </div>
  );
}

export default App;
