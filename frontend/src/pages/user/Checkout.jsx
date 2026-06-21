import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useCart } from '../../context/CartContext';
import api from '../../api/axiosConfig';
import toast from 'react-hot-toast';
import { Trash2, Loader2, Minus, Plus } from 'lucide-react';

const Checkout = () => {
  const { cartItems, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingDetails, setShippingDetails] = useState({
    fullName: '',
    address: '',
    city: '',
    zipCode: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === 'customerEmail') {
      setCustomerEmail(value);
    } else {
      setShippingDetails((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      toast.error('Your cart is empty!');
      return;
    }

    setIsSubmitting(true);

    // Format data for the backend
    const orderPayload = {
      customerEmail,
      shippingDetails,
      items: cartItems.map((item) => ({
        product: item._id,
        quantity: item.quantity,
      })),
    };

    try {
      const response = await api.post('/orders', orderPayload);
      
      // SUCCESS!
      toast.success(`Order placed! Your order number is ${response.data.orderNumber}`);
      clearCart(); // Empty the frontend cart
      navigate(`/track-order?email=${customerEmail}&order=${response.data.orderNumber}`);
      
    } catch (error) {
      // ERROR HANDLING (Crucial for your project!)
      if (error.response && error.response.status === 409) {
        // THIS IS THE CONCURRENCY CONTROL IN ACTION!
        toast.error('Concurrency Conflict: Stock was just updated by another user. Please refresh your cart and try again.', {
          duration: 5000,
          icon: '⚠️',
        });
      } else {
        toast.error(error.response?.data?.message || 'Failed to place order. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // If cart is empty
  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Your bag is empty</h2>
        <p className="mt-2 text-gray-600">Looks like you haven't added anything to your bag yet.</p>
        <button 
          onClick={() => navigate('/shop')}
          className="mt-6 rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-600 transition-colors"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-8">Checkout</h1>

      <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
        
        {/* LEFT COLUMN: CART ITEMS */}
        <div>
          <h2 className="text-lg font-medium text-gray-900 mb-4">Shopping Bag ({cartItems.length})</h2>
          <ul role="list" className="divide-y divide-gray-200 border-b border-t border-gray-200">
            {cartItems.map((product) => (
              <li key={product._id} className="flex py-6">
                <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 bg-gray-100">
                  <img
                    src={product.images?.[0] || 'https://via.placeholder.com/100x120?text=Item'}
                    alt={product.name}
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="ml-4 flex flex-1 flex-col">
                  <div className="flex justify-between text-base font-medium text-gray-900">
                    <h3>{product.name}</h3>
                    <p className="ml-4">${(product.price * product.quantity).toFixed(2)}</p>
                  </div>
                  <p className="mt-1 text-sm text-gray-500 capitalize">{product.category?.name}</p>
                  
                  <div className="flex flex-1 items-end justify-between text-sm">
                    {/* Quantity Controls */}
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button 
                        onClick={() => updateQuantity(product._id, product.quantity - 1)}
                        className="px-2 py-1 text-gray-600 hover:bg-gray-100 rounded-l-lg"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-3 text-sm font-medium">{product.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(product._id, product.quantity + 1)}
                        className="px-2 py-1 text-gray-600 hover:bg-gray-100 rounded-r-lg"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button 
                      type="button" 
                      onClick={() => removeFromCart(product._id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT COLUMN: ORDER SUMMARY & SHIPPING FORM */}
        <div className="mt-10 lg:mt-0">
          <form onSubmit={handleSubmit} className="bg-gray-50 rounded-lg p-6 shadow-sm">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
            
            <dl className="space-y-2 text-sm text-gray-700 mb-6">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-medium">${cartTotal.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Shipping</dt>
                <dd className="font-medium">Free</dd>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-bold text-gray-900">
                <dt>Total</dt>
                <dd>${cartTotal.toFixed(2)}</dd>
              </div>
            </dl>

            <h3 className="text-lg font-medium text-gray-900 mb-4">Guest Details & Shipping</h3>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="customerEmail" className="block text-sm font-medium text-gray-700">Email Address (for tracking)</label>
                <input
                  type="email"
                  name="customerEmail"
                  id="customerEmail"
                  required
                  value={customerEmail}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                  placeholder="you@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" name="fullName" id="fullName" required value={shippingDetails.fullName} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
              </div>

              <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
                <input type="text" name="address" id="address" required value={shippingDetails.address} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
                  <input type="text" name="city" id="city" required value={shippingDetails.city} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
                </div>
                <div>
                  <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700">ZIP Code</label>
                  <input type="text" name="zipCode" id="zipCode" required value={shippingDetails.zipCode} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-8 w-full rounded-full bg-gray-900 px-6 py-3 text-base font-medium text-white hover:bg-indigo-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex justify-center items-center"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                  Processing Order...
                </>
              ) : (
                `Place Order ($${cartTotal.toFixed(2)})`
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Checkout;