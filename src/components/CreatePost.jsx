import React, { useState } from 'react';
import { Icons } from '../lib/icons';
import { postSchema } from '../lib/schemas';

const CreatePost = ({ onCancel, onSubmit, user }) => {
  const [formData, setFormData] = useState({ title: '', content: '', type: 'blog' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if(errors[e.target.name]) setErrors({...errors, [e.target.name]: null});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = postSchema.safeParse(formData);
    if (!result.success) {
      setErrors(result.error.formErrors.fieldErrors);
    } else {
      onSubmit({
        ...formData,
        id: Date.now(),
        author: user,
        date: new Date().toISOString().split('T')[0],
        likes: 0
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 font-sans animate-fade-in">
      <button onClick={onCancel} className="mb-4 flex items-center text-gray-500 hover:text-gray-800">
        <Icons.ArrowLeft /> <span className="ml-2">Back</span>
      </button>
      <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
        <h2 className="text-2xl font-bold mb-6">Create New Post</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Form fields here */}
          <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select name="type" value={formData.type} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg">
                <option value="blog">Blog Article</option>
                <option value="forum">Forum Discussion</option>
              </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title[0]}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
            <textarea name="content" rows="6" value={formData.content} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg"></textarea>
            {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content[0]}</p>}
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold">Publish Post</button>
        </form>
      </div>
    </div>
  );
};
export default CreatePost;