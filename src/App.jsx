import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FiShoppingCart, FiTrash2, FiUserPlus, FiBox, FiPlayCircle, FiCheck } from 'react-icons/fi';
import productsData from './products.json';

const App = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState('products');

  useEffect(() => {
    setProducts(productsData);
  }, []);

  const handleAddToCart = (product) => {
    const isExist = cart.find(item => item.id === product.id);
    if (isExist) {
      toast.warning(`${product.name} is already in the cart!`);
      return;
    }
    setCart([...cart, product]);
    toast.success(`${product.name} added to cart!`);
  };

  const handleRemoveFromCart = (id) => {
    const updatedCart = cart.filter(item => item.id !== id);
    setCart(updatedCart);
    toast.error("Product removed from cart!");
  };

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.warning("Your cart is empty!");
      return;
    }
    setCart([]);
    setActiveTab('products');
    toast.success("Checkout successful! Cart cleared.");
  };

  return (
    <div className="font-sans text-gray-800 bg-[#fafafa] min-h-screen">
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />

      {/* NAVBAR */}
      <nav className="navbar bg-white px-4 md:px-12 py-4 border-b border-gray-100 sticky top-0 z-50">
        <div className="navbar-start">
          <a className="text-2xl font-extrabold flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
              <span className="text-white text-lg">D</span>
            </div>
            Digi<span className="text-brand">Tools</span>
          </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="flex gap-8 font-medium text-gray-600 text-sm cursor-pointer">
            <li className="hover:text-brand transition-colors">Products</li>
            <li className="hover:text-brand transition-colors">Features</li>
            <li className="hover:text-brand transition-colors">Pricing</li>
            <li className="hover:text-brand transition-colors">Testimonials</li>
            <li className="hover:text-brand transition-colors">FAQ</li>
          </ul>
        </div>
        <div className="navbar-end gap-3 md:gap-6">
          <button className="hidden md:block text-gray-600 font-semibold hover:text-brand">Login</button>
          <button className="btn btn-sm md:btn-md bg-brand hover:bg-[#6d28d9] text-white border-none rounded-full px-6">Get Started</button>
          
          <div className="indicator cursor-pointer" onClick={() => setActiveTab('cart')}>
            <span className="indicator-item badge badge-sm bg-red-500 text-white border-none">{cart.length}</span>
            <FiShoppingCart className="text-2xl text-gray-700 hover:text-brand transition-colors" />
          </div>
        </div>
      </nav>

      {/* BANNER SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-20 flex flex-col-reverse md:flex-row items-center gap-12 bg-[#fafafa]">
        <div className="md:w-1/2 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-brand rounded-full text-sm font-semibold">
            <span className="bg-brand w-2 h-2 rounded-full"></span> New: AI Powered Tools Available
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900 tracking-tight">
            Supercharge Your <br /> Digital Workflow
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed max-w-lg">
            Access premium AI tools, design assets, templates, and productivity software—all in one place. Start creating faster today.
          </p>
          <div className="flex gap-4 pt-2">
            <button className="btn bg-brand hover:bg-[#6d28d9] text-white rounded-full px-8 border-none">Explore Products</button>
            <button className="btn btn-outline border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 rounded-full px-8 gap-2">
              <FiPlayCircle className="text-lg" /> Watch Demo
            </button>
          </div>
        </div>
        <div className="md:w-1/2 relative flex justify-center">
           <img 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600" 
            alt="Digital Workflow" 
            className="rounded-3xl shadow-lg object-cover h-[400px] w-full max-w-md border border-gray-100"
          />
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="bg-brand py-16 text-white w-full">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 px-6 text-center">
          <div>
            <h2 className="text-5xl font-extrabold mb-1">50K+</h2>
            <p className="text-purple-200 font-medium">Active Users</p>
          </div>
          <div className="hidden md:block w-px h-16 bg-white/20"></div>
          <div>
            <h2 className="text-5xl font-extrabold mb-1">200+</h2>
            <p className="text-purple-200 font-medium">Premium Tools</p>
          </div>
          <div className="hidden md:block w-px h-16 bg-white/20"></div>
          <div>
            <h2 className="text-5xl font-extrabold mb-1">4.9</h2>
            <p className="text-purple-200 font-medium">Rating</p>
          </div>
        </div>
      </section>

      {/* MAIN SECTION (PRODUCTS / CART) */}
      <section className="max-w-7xl mx-auto py-24 px-6 bg-white rounded-3xl mt-[-20px] shadow-sm relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Premium Digital Tools</h2>
          <p className="text-gray-500 mb-8 max-w-2xl mx-auto">Choose from our curated collection of premium digital products designed to boost productivity and creativity.</p>
          
          <div className="inline-flex bg-gray-100 rounded-full p-1 border border-gray-200">
            <button 
              onClick={() => setActiveTab('products')}
              className={`px-8 py-2.5 rounded-full text-sm font-semibold transition-all ${activeTab === 'products' ? 'bg-brand text-white shadow-md' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Products
            </button>
            <button 
              onClick={() => setActiveTab('cart')}
              className={`px-8 py-2.5 rounded-full text-sm font-semibold transition-all ${activeTab === 'cart' ? 'bg-brand text-white shadow-md' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Cart <span className="ml-1 bg-white text-brand px-2 py-0.5 rounded-full text-xs">{cart.length}</span>
            </button>
          </div>
        </div>

        {activeTab === 'products' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-3xl p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 group">
                <div className="flex justify-between items-start mb-6">
                  <div className="text-4xl p-3 bg-gray-50 rounded-2xl border border-gray-100 group-hover:scale-110 transition-transform">{product.icon}</div>
                  {product.tag && (
                    <span className={`text-xs font-bold px-3 py-1 rounded-full 
                      ${product.tagType === 'warning' ? 'bg-orange-100 text-orange-600' : 
                        product.tagType === 'primary' ? 'bg-purple-100 text-brand' : 
                        'bg-green-100 text-green-600'}`}>
                      {product.tag}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-6 h-12 leading-relaxed">{product.description}</p>
                <div className="flex items-baseline mb-6">
                  <span className="text-3xl font-extrabold text-gray-900">${product.price}</span>
                  <span className="text-sm font-medium text-gray-400 ml-1">/{product.period}</span>
                </div>
                <ul className="space-y-3 mb-8 h-24">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm font-medium text-gray-600">
                      <FiCheck className="text-brand text-lg" /> {feature}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => handleAddToCart(product)}
                  className="w-full py-3.5 rounded-xl bg-brand text-white font-semibold hover:bg-[#6d28d9] transition-colors"
                >
                  Buy Now
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-2xl font-extrabold mb-8 text-gray-900">Your Cart</h3>
            
            {cart.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                   <FiShoppingCart className="text-4xl text-gray-300" />
                </div>
                <p className="text-gray-500 font-medium">Your cart is currently empty.</p>
              </div>
            ) : (
              <div>
                <div className="space-y-4 mb-8">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl border border-gray-100">
                      <div className="flex items-center gap-4">
                        <span className="text-2xl bg-white w-12 h-12 flex items-center justify-center rounded-xl border border-gray-100 shadow-sm">{item.icon}</span>
                        <div>
                          <h4 className="font-bold text-gray-900">{item.name}</h4>
                          <p className="text-sm text-brand font-semibold">${item.price}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1"
                      >
                         <FiTrash2 /> Remove
                      </button>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-between items-center border-t border-gray-100 pt-6 mb-8">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-3xl font-extrabold text-brand">${totalPrice}</span>
                </div>
                
                <button 
                  onClick={handleCheckout}
                  className="w-full py-4 rounded-2xl bg-brand text-white font-bold text-lg hover:bg-[#6d28d9] transition-colors shadow-lg shadow-brand/30"
                >
                  Proceed To Checkout
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* STEPS SECTION */}
      <section className="bg-[#fafafa] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Get Started in 3 Steps</h2>
            <p className="text-gray-500">Start using premium digital tools in minutes, not hours.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-8 border border-gray-100 rounded-3xl bg-white shadow-sm">
              <div className="w-16 h-16 bg-purple-100 text-brand rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl relative">
                <FiUserPlus />
                <span className="absolute -top-3 -right-3 w-6 h-6 bg-brand text-white rounded-full text-xs flex items-center justify-center font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Create Account</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Sign up for free in seconds. No credit card required to get started.</p>
            </div>
            
            <div className="p-8 border border-gray-100 rounded-3xl bg-white shadow-sm">
              <div className="w-16 h-16 bg-purple-100 text-brand rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl relative">
                <FiBox />
                <span className="absolute -top-3 -right-3 w-6 h-6 bg-brand text-white rounded-full text-xs flex items-center justify-center font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Choose Products</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Browse our catalog and select the tools that fit your needs.</p>
            </div>

            <div className="p-8 border border-gray-100 rounded-3xl bg-white shadow-sm">
              <div className="w-16 h-16 bg-purple-100 text-brand rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl relative">
                <FiPlayCircle />
                <span className="absolute -top-3 -right-3 w-6 h-6 bg-brand text-white rounded-full text-xs flex items-center justify-center font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Start Creating</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Download and start using your premium tools immediately.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-brand pt-20 pb-12 text-center text-white">
        <h2 className="text-4xl font-extrabold mb-6">Ready To Transform Your Workflow?</h2>
        <p className="text-purple-200 mb-10 max-w-xl mx-auto">Join thousands of professionals who are already using DigiTools to work smarter. Start your free trial today.</p>
        <div className="flex justify-center gap-4">
          <button className="btn bg-white text-brand hover:bg-gray-100 border-none rounded-full px-8 font-bold">Explore Products</button>
          <button className="btn btn-outline text-white hover:bg-white/10 hover:border-white rounded-full px-8 border-white">View Pricing</button>
        </div>
      </footer>
    </div>
  );
};

export default App;