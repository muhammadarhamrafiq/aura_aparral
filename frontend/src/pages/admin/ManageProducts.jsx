import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import toast from 'react-hot-toast';
import { Loader2, Edit2, Trash2, Plus, X } from 'lucide-react';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form state
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '', description: '', price: '', stockQuantity: '', category: '', sizes: ''
  });

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([api.get('/products?limit=100'), api.get('/products/categories')]);
      setProducts(prodRes.data.products || prodRes.data); // Handle paginated response
      setCategories(catRes.data);
      if (!editingId && catRes.data.length > 0) {
        setFormData(prev => ({ ...prev, category: catRes.data[0]._id }));
      }
    } catch (error) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      price: parseFloat(formData.price),
      stockQuantity: parseInt(formData.stockQuantity),
      sizes: formData.sizes.split(',').map(s => s.trim()).filter(s => s)
    };

    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
        toast.success('Product updated!');
      } else {
        await api.post('/products', payload);
        toast.success('Product added!');
      }
      resetForm();
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save product');
    }
  };

  const handleEdit = (prod) => {
    setEditingId(prod._id);
    setFormData({
      name: prod.name,
      description: prod.description,
      price: prod.price.toString(),
      stockQuantity: prod.stockQuantity.toString(),
      category: prod.category?._id || prod.category,
      sizes: prod.sizes ? prod.sizes.join(', ') : ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to form
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to remove "${name}" from the store?`)) return;
    
    try {
      await api.delete(`/products/${id}`);
      toast.success('Product removed!');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      name: '', description: '', price: '', stockQuantity: '', 
      category: categories[0]?._id || '', sizes: ''
    });
  };

  if (loading) return <div className="flex justify-center p-10"><Loader2 className="animate-spin h-8 w-8 text-indigo-600" /></div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Manage Products</h1>

      {/* Add / Edit Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          {editingId ? 'Edit Product' : 'Add New Product'}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Product Name" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="p-2 border border-gray-300 rounded-lg" />
          <input type="text" placeholder="Sizes (e.g. S, M, L)" value={formData.sizes} onChange={(e) => setFormData({...formData, sizes: e.target.value})} className="p-2 border border-gray-300 rounded-lg" />
          <input type="number" step="0.01" placeholder="Price" required value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} className="p-2 border border-gray-300 rounded-lg" />
          <input type="number" placeholder="Stock Quantity" required value={formData.stockQuantity} onChange={(e) => setFormData({...formData, stockQuantity: e.target.value})} className="p-2 border border-gray-300 rounded-lg" />
          <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="p-2 border border-gray-300 rounded-lg md:col-span-2">
            {categories.map(cat => <option key={cat._id} value={cat._id}>{cat.name}</option>)}
          </select>
          <textarea placeholder="Description" required value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="p-2 border border-gray-300 rounded-lg md:col-span-2" rows="2" />
          
          <div className="md:col-span-2 flex gap-3">
            <button type="submit" className="flex items-center gap-2 bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-indigo-600 transition-colors font-medium">
              {editingId ? <Edit2 size={16} /> : <Plus size={16} />}
              {editingId ? 'Update Product' : 'Add Product'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="flex items-center gap-2 bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors font-medium">
                <X size={16} /> Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Products Table */}
      <div className="bg-white shadow-sm rounded-xl overflow-hidden border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((prod) => (
              <tr key={prod._id} className={`hover:bg-gray-50 ${!prod.isActive ? 'opacity-50 bg-gray-50' : ''}`}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                  {prod.name}
                  {!prod.isActive && <span className="ml-2 text-xs text-red-500 font-normal">(Hidden)</span>}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{prod.category?.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${prod.price.toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${prod.stockQuantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {prod.stockQuantity}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => handleEdit(prod)} className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                  <button onClick={() => handleDelete(prod._id, prod.name)} className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageProducts;