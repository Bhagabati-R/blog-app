import React from 'react';
import { Icons } from '../lib/icons';

const Navbar = ({ user, setView, handleLogout, activeView }) => (
  <nav className="bg-white shadow-sm sticky top-0 z-50 font-sans">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16">
        <div className="flex items-center cursor-pointer" onClick={() => setView('home')}>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-600">DevHub</span>
        </div>
        <div className="flex items-center space-x-4">
           {user ? (
            <>
              <button 
                onClick={() => setView('blog')}
                className={`hidden md:flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeView === 'blog' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:text-blue-600'}`}
              >
                <span className="mr-2"><Icons.BookOpen /></span> Blogs
              </button>
              <button 
                onClick={() => setView('forum')}
                className={`hidden md:flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeView === 'forum' ? 'bg-indigo-50 text-blue-700' : 'text-gray-600 hover:text-blue-600'}`}
              >
                <span className="mr-2"><Icons.Users /></span> Forum
              </button>
              <button onClick={() => setView('create')} className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition shadow-lg">
                <Icons.PlusCircle />
              </button>
              <button onClick={handleLogout} className="text-gray-500 hover:text-red-500 transition ml-2">
                <Icons.LogOut />
              </button>
            </>
          ) : (
            <span className="text-sm text-gray-500">Guest</span>
          )}
        </div>
      </div>
    </div>
  </nav>
);
export default Navbar;