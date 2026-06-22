import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import api from '../../api/axiosConfig';
import { Package, Loader2, Search } from 'lucide-react';

const TrackOrder = () => {
  const [searchParams] = useSearchParams();
  
  const [email, setEmail] = useState(searchParams.get('email') || '');
  const [orderNumber, setOrderNumber] = useState(searchParams.get('order') || '');
  
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Auto-fetch if redirected from Checkout
  useEffect(() => {
    if (email && orderNumber) {
      // eslint-disable-next-line react-hooks/immutability
      handleTrackOrder(email, orderNumber);
    }
    
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTrackOrder = async (e, overrideEmail, overrideOrder) => {
    if (e && e.preventDefault) e.preventDefault();
    
    const searchEmail = overrideEmail || email;
    const searchOrder = overrideOrder || orderNumber;

    if (!searchEmail || !searchOrder) {
      setError('Please enter both email and order number.');
      return;
    }

    setLoading(true);
    setError('');
    setOrder(null);

    try {
      const response = await api.get(`/orders/track?email=${searchEmail}&orderNumber=${searchOrder}`);
      setOrder(response.data);
    } catch (err) {
      setError('Order not found. Please check your details and try again.');
      console.error(err)
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="text-center mb-10">
        <Package className="mx-auto h-12 w-12 text-indigo-600" />
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900">Track Your Order</h1>
        <p className="mt-2 text-gray-600">Enter your email and order number to see your status.</p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleTrackOrder} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
            required
          />
          <input
            type="text"
            placeholder="Order Number (e.g., AURA-XXXXXX)"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-600 transition-colors disabled:bg-gray-400"
        >
          {loading ? <Loader2 className="animate-spin h-4 w-4" /> : <Search size={16} />}
          Track Order
        </button>
      </form>

      {/* Error Message */}
      {error && <p className="text-center text-red-500 mb-6">{error}</p>}

      {/* Order Details */}
      {order && (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Order {order.orderNumber}</h2>
              <p className="text-sm text-gray-500">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
              order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
              order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
              order.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
              'bg-yellow-100 text-yellow-800'
            }`}>
              {order.status}
            </span>
          </div>

          <h3 className="font-medium text-gray-900 mb-2">Items</h3>
          <ul className="divide-y divide-gray-200 mb-4">
            {order.items.map((item, index) => (
              <li key={index} className="py-3 flex justify-between text-sm">
                <span className="text-gray-600">{item.product.name || 'Product'} x {item.quantity}</span>
                <span className="font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>

          <div className="flex justify-between text-base font-bold text-gray-900 border-t border-gray-200 pt-4">
            <span>Total</span>
            <span>${order.totalAmount.toFixed(2)}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackOrder;