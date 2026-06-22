import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import toast from 'react-hot-toast';
import { Loader2, Edit2, Trash2, Plus, X } from 'lucide-react';

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form state
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', slug: '', description: '' });

  const fetchCategories = async () => {
    try {
      const res = await api.get('/products/categories');
      setCategories(res.data);
    } catch (error) {
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/products/categories/${editingId}`, formData);
        toast.success('Category updated!');
      } else {
        await api.post('/products/categories', formData);
        toast.success('Category added!');
      }
      setFormData({ name: '', slug: '', description: '' });
      setEditingId(null);
      fetchCategories();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save category');
    }
  };

  const handleEdit = (cat) => {
    setEditingId(cat._id);
    setFormData({ name: cat.name, slug: cat.slug, description: cat.description || '' });
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;
    
    try {
      await api.delete(`/products/categories/${id}`);
      toast.success('Category deleted!');
      fetchCategories();
    } catch (error) {
      // This will catch the "Cannot delete, products exist" error from the backend!
      toast.error(error.response?.data?.message || 'Failed to delete category');
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({ name: '', slug: '', description: '' });
  };

  if (loading) return <div className="flex justify-center p-10"><Loader2 className="animate-spin h-8 w-8 text-indigo-600" /></div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Manage Categories</h1>

      {/* Add / Edit Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          {editingId ? 'Edit Category' : 'Add New Category'}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input 
            type="text" placeholder="Category Name (e.g. Men)" required 
            value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} 
            className="p-2 border border-gray-300 rounded-lg" 
          />
          <input 
            type="text" placeholder="Slug (e.g. men)" required 
            value={formData.slug} onChange={(e) => setFormData({...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-')})} 
            className="p-2 border border-gray-300 rounded-lg" 
          />
          <input 
            type="text" placeholder="Short Description" 
            value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} 
            className="p-2 border border-gray-300 rounded-lg" 
          />
          <div className="md:col-span-3 flex gap-3">
            <button type="submit" className="flex items-center gap-2 bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-indigo-600 transition-colors font-medium">
              {editingId ? <Edit2 size={16} /> : <Plus size={16} />}
              {editingId ? 'Update Category' : 'Add Category'}
            </button>
            {editingId && (
              <button type="button" onClick={cancelEdit} className="flex items-center gap-2 bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors font-medium">
                <X size={16} /> Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Categories Table */}
      <div className="bg-white shadow-sm rounded-xl overflow-hidden border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Slug</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {categories.map((cat) => (
              <tr key={cat._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">{cat.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">/{cat.slug}</td>
                <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{cat.description || '-'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => handleEdit(cat)} className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                  <button onClick={() => handleDelete(cat._id, cat.name)} className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageCategories;