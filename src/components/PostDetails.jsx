import React, { useState } from 'react';
import { Icons } from '../lib/icons';
import { commentSchema } from '../lib/schemas';

const PostDetails = ({ post, onBack, currentUser, comments, onAddComment }) => {
  const [newComment, setNewComment] = useState("");
  const [error, setError] = useState(null);

  const postComments = (comments || []).filter(c => c.postId === post.id);

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    const result = commentSchema.safeParse({ content: newComment });
    if (!result.success) {
      setError(result.error.formErrors.fieldErrors.content[0]);
    } else {
      onAddComment({
        id: Date.now(),
        postId: post.id,
        author: currentUser,
        content: newComment,
        date: new Date().toLocaleDateString()
      });
      setNewComment("");
      setError(null);
    }
  };
  
  const getBadgeColor = () => post.type === 'blog' ? 'bg-blue-100 text-blue-700' : 'bg-indigo-100 text-indigo-700';

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 font-sans animate-fade-in">
      <button onClick={onBack} className="mb-6 flex items-center text-gray-500 hover:text-gray-800 transition">
        <Icons.ArrowLeft /> <span className="ml-2">Back to {post.type}s</span>
      </button>

      <article className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
        <div className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
          <span className={`px-2 py-0.5 rounded uppercase text-xs font-bold ${getBadgeColor()}`}>{post.type}</span>
          <span>•</span>
          <span>{post.date}</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">{post.title}</h1>
        <div className="flex items-center space-x-3 mb-8 pb-8 border-b border-gray-100">
           {/* Author info */}
           <div className="text-sm"><p className="font-semibold text-gray-900">{post.author}</p></div>
        </div>
        <div className="prose max-w-none text-gray-700 whitespace-pre-line leading-relaxed">{post.content}</div>
      </article>

      {/* Feedback/Comments Section */}
      <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="mr-2"><Icons.MessageSquare /></span> Feedback ({postComments.length})
        </h3>
        <div className="space-y-6 mb-8">
          {postComments.map(comment => (
            <div key={comment.id} className="flex space-x-4 bg-white p-4 rounded-xl shadow-sm">
                <div className="flex-1">
                    <p className="font-bold text-sm">{comment.author}</p>
                    <p className="text-sm text-gray-600">{comment.content}</p>
                </div>
            </div>
          ))}
        </div>
        <form onSubmit={handleCommentSubmit}>
            <textarea value={newComment} onChange={(e) => setNewComment(e.target.value)} className="w-full p-4 rounded-xl border" placeholder="Share your opinion..." />
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
            <button type="submit" className="mt-2 bg-gray-900 text-white px-6 py-2 rounded-lg">Send Feedback</button>
        </form>
      </div>
    </div>
  );
};
export default PostDetails;
