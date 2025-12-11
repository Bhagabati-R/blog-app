import React from 'react';
import { Icons } from '../lib/icons';

const PostList = ({ posts, type, onViewPost }) => {
  const filteredPosts = posts.filter(p => p.type === type);
  const themeColor = type === 'blog' ? 'blue' : 'indigo';
  
  // Helpers for Tailwind classes based on type
  const getBadgeColor = () => type === 'blog' ? 'bg-blue-100 text-blue-800' : 'bg-indigo-100 text-indigo-800';
  const getGroupHoverColor = () => type === 'blog' ? 'group-hover:text-blue-600' : 'group-hover:text-indigo-600';
  const getIconBg = () => type === 'blog' ? 'bg-blue-100 text-blue-600' : 'bg-indigo-100 text-indigo-600';

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 font-sans animate-fade-in">
      <div className="mb-6 flex items-center justify-between">
        <h2 className={`text-3xl font-bold capitalize text-gray-800`}>{type}s</h2>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${getBadgeColor()}`}>
          {filteredPosts.length} Posts
        </span>
      </div>
      
      {filteredPosts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500">No {type} posts yet. Be the first to create one!</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredPosts.map(post => (
            <div key={post.id} onClick={() => onViewPost(post)} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100 group">
              <div className="flex justify-between items-start">
                <h3 className={`text-xl font-semibold text-gray-800 transition ${getGroupHoverColor()}`}>{post.title}</h3>
                <span className="text-xs text-gray-400">{post.date}</span>
              </div>
              <p className="text-gray-600 mt-2 line-clamp-2">{post.content}</p>
              <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${getIconBg()}`}>
                    <Icons.User />
                  </div>
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center text-blue-500 font-medium">
                  Read more &rarr;
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default PostList;
