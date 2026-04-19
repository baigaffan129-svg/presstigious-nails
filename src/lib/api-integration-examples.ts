// Example integration of API Client in your React components

// ============ PRODUCTS PAGE ============
// src/pages/Shop.tsx example
/*
import { useEffect, useState } from 'react';
import { apiClient } from '@/lib/api';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const { success, data } = await apiClient.getProducts();
      if (success) {
        setProducts(data || []);
      }
      setLoading(false);
    };
    
    fetchProducts();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map(product => (
        <div key={product.id} className="card">
          <img src={product.image} alt={product.name} />
          <h3>{product.name}</h3>
          <p>${product.price}</p>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
*/

// ============ SEARCH FUNCTIONALITY ============
// Using the search API
/*
const handleSearch = async (query: string) => {
  const { success, data } = await apiClient.searchProducts(query);
  if (success) {
    setSearchResults(data || []);
  }
};
*/

// ============ CHECKOUT/ORDER CREATION ============
// src/pages/Checkout.tsx example
/*
const handleCheckout = async () => {
  try {
    // Create payment intent
    const payment = await apiClient.createPaymentIntent(cartTotal);
    
    if (payment.success) {
      // Calculate shipping
      const shipping = await apiClient.calculateShipping(zipCode, cartTotal);
      
      if (shipping.success) {
        // Create order
        const order = await apiClient.createOrder(
          currentUser.id,
          cartItems,
          cartTotal + shipping.data.shippingCost
        );
        
        if (order.success) {
          // Redirect to success page
          navigate('/order-confirmation', { 
            state: { orderId: order.data.id } 
          });
        }
      }
    }
  } catch (error) {
    console.error('Checkout failed:', error);
  }
};
*/

// ============ ORDER TRACKING ============
// src/pages/OrderTracking.tsx example
/*
useEffect(() => {
  const fetchOrder = async () => {
    const { success, data } = await apiClient.getOrder(userId, orderId);
    if (success) {
      setOrder(data);
    }
  };
  
  fetchOrder();
  
  // Refresh every 30 seconds
  const interval = setInterval(fetchOrder, 30000);
  return () => clearInterval(interval);
}, [userId, orderId]);
*/

// ============ USER PROFILE ============
// src/pages/Account.tsx example
/*
useEffect(() => {
  const loadUserProfile = async () => {
    const { success, data } = await apiClient.getUserProfile(currentUser.id);
    if (success) {
      setUserProfile(data);
    }
  };
  
  loadUserProfile();
}, [currentUser.id]);

const handleProfileUpdate = async (updatedData: any) => {
  const { success, data } = await apiClient.updateUserProfile(
    currentUser.id, 
    updatedData
  );
  
  if (success) {
    setUserProfile(data);
    showSuccessMessage('Profile updated!');
  }
};
*/

// ============ CONTACT FORM ============
// src/pages/Contact.tsx example
/*
const handleContactSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  const { success } = await apiClient.submitContactForm(
    formData.name,
    formData.email,
    formData.phone,
    formData.subject,
    formData.message
  );
  
  if (success) {
    showMessage('Message sent successfully! We will get back to you soon.');
    resetForm();
  } else {
    showError('Failed to send message. Please try again.');
  }
};
*/

// ============ PRODUCT REVIEWS ============
// src/components/ReviewSection.tsx example
/*
const fetchReviews = async () => {
  const { success, data } = await apiClient.getProductReviews(productId);
  if (success) {
    setReviews(data || []);
  }
};

const submitReview = async (rating: number, comment: string) => {
  const { success, data } = await apiClient.submitReview(
    productId,
    userId,
    rating,
    comment
  );
  
  if (success) {
    setReviews([...reviews, data]);
    resetReviewForm();
  }
};
*/

// ============ CART RECOMMENDATIONS ============
// src/components/CartRecommendations.tsx example
/*
const getRecommendations = async () => {
  const { success, data } = await apiClient.getCartRecommendations(cartItems);
  
  if (success) {
    setRecommendations(data || []);
  }
};
*/

// ============ NEWSLETTER SUBSCRIPTION ============
// src/components/Newsletter.tsx example
/*
const handleSubscribe = async (email: string) => {
  const { success } = await apiClient.subscribeNewsletter(email);
  
  if (success) {
    showMessage('Thank you for subscribing!');
  }
};
*/

// ============ USER ORDERS HISTORY ============
// src/pages/Account.tsx example
/*
const loadOrderHistory = async () => {
  const { success, data } = await apiClient.getUserOrders(currentUser.id);
  
  if (success) {
    setOrders(data || []);
  }
};

useEffect(() => {
  loadOrderHistory();
}, [currentUser.id]);
*/

// ============ ERROR HANDLING PATTERN ============
// General pattern for all API calls
/*
const handleApiCall = async (apiFunction: any) => {
  try {
    const { success, data, error } = await apiFunction();
    
    if (success) {
      // Handle successful response
      return data;
    } else {
      // Handle error
      showError(error || 'Something went wrong');
      return null;
    }
  } catch (err) {
    console.error('API Error:', err);
    showError('Network error. Please try again.');
    return null;
  }
};
*/

// ============ AUTHENTICATED REQUESTS ============
// For future use with JWT tokens
/*
// Update apiClient.request method to include token
async request<T>(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem('authToken');
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` }),
    ...options.headers,
  };
  
  // Rest of method...
}
*/

// ============ LOADING STATES ============
// Recommended pattern for handling loading states
/*
interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

const [state, setState] = useState<ApiState<Product[]>>({
  data: null,
  loading: true,
  error: null,
});

const fetchData = async () => {
  setState({ data: null, loading: true, error: null });
  
  const { success, data, error } = await apiClient.getProducts();
  
  if (success) {
    setState({ data, loading: false, error: null });
  } else {
    setState({ data: null, loading: false, error });
  }
};
*/

export const apiIntegrationGuide = {
  products: 'See Shop component example',
  orders: 'See Checkout component example',
  users: 'See Account component example',
  contact: 'See Contact component example',
  reviews: 'See ReviewSection component example',
  cart: 'See CartRecommendations component example',
  newsletter: 'See Newsletter component example',
};
