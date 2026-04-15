import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RTCooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' or 'products'

  // Data
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  // Metrics Data Extraction
  const getMetrics = () => {
    const salesByDate = {};
    const salesByStatus = { Pending: 0, Packed: 0, Shipped: 0, Delivered: 0 };
    let totalRevenue = 0;

    orders.forEach(o => {
       const dateList = new Date(o.createdAt).toLocaleDateString();
       if (!salesByDate[dateList]) salesByDate[dateList] = 0;
       salesByDate[dateList] += o.totalAmount || 0;
       totalRevenue += o.totalAmount || 0;
       if (salesByStatus[o.orderStatus] !== undefined) salesByStatus[o.orderStatus] += 1;
    });

    const chartData = Object.keys(salesByDate).map(date => ({ date, revenue: salesByDate[date] }));
    const statusData = Object.keys(salesByStatus).map(status => ({ status, count: salesByStatus[status] }));
    return { chartData, statusData, totalRevenue };
  };

  const { chartData, statusData, totalRevenue } = getMetrics();

  // New/Edit Product Form
  const [newProduct, setNewProduct] = useState({
    name: '', description: '', price: '', image: '', category: 'Shop', stock: 0
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      toast.error('Not authorized as Admin');
      navigate('/dashboard');
      return;
    }
    fetchData(activeTab);
  }, [user, activeTab, navigate]);

  const fetchData = async (tab) => {
    setLoading(true);
    try {
      if (tab === 'orders') {
        const res = await fetch('http://localhost:5000/api/admin/orders', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        const data = await res.json();
        setOrders(data);
      } else if (tab === 'users') {
        const res = await fetch('http://localhost:5000/api/admin/users', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        const data = await res.json();
        setUsers(data);
      } else {
        const res = await fetch('http://localhost:5000/api/products');
        const data = await res.json();
        setProducts(data);
      }
    } catch (e) {
      toast.error('Failed to fetch data');
    }
    setLoading(false);
  };

  const handleUpdateOrderStatus = async (id, status) => {
    try {
      const res = await fetch(`http://localhost:5000/api/admin/orders/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({ orderStatus: status })
      });
      if (res.ok) {
        toast.success('Order status updated');
        fetchData('orders');
      }
    } catch (e) {
      toast.error('Status update failed');
    }
  };

  const handleUpdateUserRole = async (id, newRole) => {
    try {
      const res = await fetch(`http://localhost:5000/api/admin/users/${id}/role`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({ role: newRole })
      });
      if (res.ok) {
        toast.success(`User role updated to ${newRole}`);
        fetchData('users');
      } else {
        toast.error('Failed to update role');
      }
    } catch (e) {
      toast.error('Failed to update role');
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      const isUpdating = !!editingId;
      const url = isUpdating 
        ? `http://localhost:5000/api/admin/products/${editingId}`
        : 'http://localhost:5000/api/admin/products';
      const method = isUpdating ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({ ...newProduct, price: Number(newProduct.price), stock: Number(newProduct.stock) })
      });
      if (res.ok) {
        toast.success(isUpdating ? 'Product updated' : 'Product created');
        setNewProduct({ name: '', description: '', price: '', image: '', category: 'Shop', stock: 0 });
        setEditingId(null);
        fetchData('products');
      } else {
        const data = await res.json();
        toast.error(data.message || 'Action failed');
      }
    } catch (e) {
      toast.error('Action failed');
    }
  };

  const handleEditProduct = (product) => {
    setNewProduct(product);
    setEditingId(product._id);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      const res = await fetch(`http://localhost:5000/api/admin/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${user.token}` }
      });
      if (res.ok) {
        toast.success('Product removed');
        fetchData('products');
      }
    } catch (e) {
      toast.error('Deletion failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] pt-32 pb-16">
      <div className="container-custom max-w-6xl">
        <h1 className="text-4xl md:text-5xl text-center font-black font-serif text-white mb-12 tracking-tight">Admin Dashboard</h1>

        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-3 rounded-lg font-bold border-2 ${activeTab === 'orders' ? 'bg-white text-black border-white' : 'bg-transparent text-gray-400 border-gray-600 hover:bg-white/10'}`}
          >
            Manage Orders
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-6 py-3 rounded-lg font-bold border-2 ${activeTab === 'products' ? 'bg-white text-black border-white' : 'bg-transparent text-gray-400 border-gray-600 hover:bg-white/10'}`}
          >
            Manage Products
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-6 py-3 rounded-lg font-bold border-2 ${activeTab === 'users' ? 'bg-white text-black border-white' : 'bg-transparent text-gray-400 border-gray-600 hover:bg-white/10'}`}
          >
            Manage Users
          </button>
          <button
            onClick={() => setActiveTab('metrics')}
            className={`px-6 py-3 rounded-lg font-bold border-2 ${activeTab === 'metrics' ? 'bg-white text-black border-white' : 'bg-transparent text-gray-400 border-gray-600 hover:bg-white/10'}`}
          >
            Analytics & Metrics
          </button>
        </div>

        {loading && <p className="text-xl font-bold text-white">Loading data...</p>}

        {!loading && activeTab === 'orders' && (
          <div className="bg-[#1F1F1F] rounded-2xl shadow-sm border border-[#333333] p-6 overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#111111] rounded-t-lg">
                <tr className="border-b border-[#333333] font-serif text-[15px]">
                  <th className="py-5 px-4 font-bold text-white">Order ID / Date</th>
                  <th className="py-5 px-4 font-bold text-white">Customer & Delivery Details</th>
                  <th className="py-5 px-4 font-bold text-white">Products Ordered</th>
                  <th className="py-5 px-4 font-bold text-white">Payment</th>
                  <th className="py-5 px-4 font-bold text-white">Action Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <React.Fragment key={order._id}>
                    <tr className="border-b border-[#333333] hover:bg-[#111111] cursor-pointer transition-colors" onClick={() => setExpandedOrderId(expandedOrderId === order._id ? null : order._id)}>
                      <td className="py-4 px-4 align-top">
                        <p className="font-mono text-sm font-bold text-white">{order._id.substring(0, 10)}...</p>
                        <p className="text-xs text-gray-400 mt-1">{new Date(order.createdAt).toLocaleDateString()}</p>
                      </td>
                      <td className="py-4 px-4 align-top">
                        <p className="font-bold text-white text-sm">{order.userDetails?.name || 'N/A'}</p>
                        <p className="text-xs text-gray-400">{order.userDetails?.email || order.user?.email}</p>
                      </td>
                      <td className="py-4 px-4 align-top">
                        <p className="font-bold text-white text-[15px]">Total: Rs {order.totalAmount}</p>
                        <span className="text-xs text-blue-400 uppercase tracking-widest mt-2 block font-bold transition-all hover:text-blue-300">
                          {expandedOrderId === order._id ? 'Hide Details' : 'View Details'}
                        </span>
                      </td>
                      <td className="py-4 px-4 align-top">
                        <div className="flex flex-col gap-2 items-start">
                          <span className={`px-2 py-1 rounded text-[10px] uppercase font-black tracking-wider ${order.paymentStatus === 'Paid' ? 'bg-green-900/30 text-green-400 border border-green-500/20' : 'bg-yellow-900/30 text-yellow-400 border border-yellow-500/20'}`}>{order.paymentStatus}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 align-top flex flex-col gap-3" onClick={e => e.stopPropagation()}>
                        <span className={`px-3 py-1.5 rounded w-max text-xs font-bold shadow-sm ${order.orderStatus === 'Delivered' ? 'bg-green-900/30 text-green-400 border border-green-500/20' : 'bg-blue-900/30 text-blue-400 border border-blue-500/20'}`}>{order.orderStatus}</span>
                        <select
                          value={order.orderStatus}
                          onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                          className="h-9 px-2 bg-[#1F1F1F] border border-[#333333] rounded-lg text-xs font-bold font-serif text-white appearance-none cursor-pointer hover:border-white transition-colors focus:outline-none shadow-sm"
                        >
                          <option value="Pending">Set Pending</option>
                          <option value="Packed">Set Packed</option>
                          <option value="Shipped">Set Shipped</option>
                          <option value="Delivered">Set Delivered</option>
                        </select>
                      </td>
                    </tr>
                    {expandedOrderId === order._id && (
                      <tr className="bg-[#151515] border-b border-[#333333]">
                        <td colSpan="5" className="p-8">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="bg-[#111111] border border-[#333333] rounded-2xl p-6">
                              <h4 className="text-white font-bold mb-4 font-serif text-lg border-b border-[#333333] pb-3">Delivery Information</h4>
                              <div className="flex flex-col gap-2">
                                <p className="text-xs text-gray-400 font-medium tracking-wide uppercase">Shipping Address</p>
                                <p className="text-gray-200 text-sm leading-relaxed">{order.userDetails?.address || 'No address provided by the user.'}</p>
                              </div>
                            </div>
                            <div className="bg-[#111111] border border-[#333333] rounded-2xl p-6">
                              <h4 className="text-white font-bold mb-4 font-serif text-lg border-b border-[#333333] pb-3">Order Items</h4>
                              <div className="flex flex-col gap-3 max-h-48 overflow-y-auto pr-2">
                                {order.products?.map((item, i) => (
                                   <div key={i} className="flex justify-between items-center bg-[#1F1F1F] p-3 rounded-lg border border-[#333333]">
                                      <span className="text-sm font-bold text-white pr-4">{item.quantity}x {item.name}</span>
                                      <span className="text-sm text-gray-400 whitespace-nowrap bg-[#111111] px-2 py-1 rounded">Rs {item.price}</span>
                                   </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && activeTab === 'users' && (
          <div className="bg-[#1F1F1F] rounded-2xl shadow-sm border border-[#333333] p-6 overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#111111] rounded-t-lg">
                <tr className="border-b border-[#333333] font-serif text-[15px]">
                  <th className="py-5 px-4 font-bold text-white">ID</th>
                  <th className="py-5 px-4 font-bold text-white">Name</th>
                  <th className="py-5 px-4 font-bold text-white">Email</th>
                  <th className="py-5 px-4 font-bold text-white">Role</th>
                  <th className="py-5 px-4 font-bold text-white">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id} className="border-b border-[#333333] hover:bg-[#111111]">
                    <td className="py-4 px-4 text-gray-400 text-xs font-mono">{u._id}</td>
                    <td className="py-4 px-4 font-bold text-white">{u.name}</td>
                    <td className="py-4 px-4 text-gray-300">{u.email}</td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-1 rounded text-[10px] uppercase font-black tracking-wider ${u.role === 'admin' ? 'bg-purple-900/30 text-purple-400 border border-purple-500/20' : 'bg-gray-800 text-gray-400 border border-gray-600'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      {user._id !== u._id ? (
                        <select
                          value={u.role}
                          onChange={(e) => handleUpdateUserRole(u._id, e.target.value)}
                          className="h-9 px-3 bg-[#1F1F1F] border border-[#333333] rounded-lg text-xs font-bold text-white appearance-none cursor-pointer hover:border-white transition-colors focus:outline-none shadow-sm"
                        >
                          <option value="user">Make User</option>
                          <option value="admin">Make Admin</option>
                        </select>
                      ) : (
                        <span className="text-gray-500 text-xs font-bold">(You)</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && activeTab === 'products' && (
          <div className="flex flex-col gap-12">
            <div className="w-full max-w-4xl mx-auto bg-[#1F1F1F] p-10 md:p-12 rounded-[2rem] shadow-2xl border border-[#333333]">
              <h3 className="text-4xl font-bold font-serif text-white mb-8 text-center">{editingId ? 'Edit Product' : 'Add New Product'}</h3>
              <form onSubmit={handleCreateProduct} className="space-y-6">
                <input required placeholder="Product Name" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} className="w-full h-14 px-5 border border-[#333333] bg-[#111111] text-white rounded-xl focus:border-white focus:outline-none font-medium text-lg placeholder:text-gray-500" />
                <textarea required placeholder="Product Description" value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} className="w-full p-5 border border-[#333333] bg-[#111111] text-white rounded-xl focus:border-white focus:outline-none font-medium text-lg placeholder:text-gray-500 resize-none" rows="4" />
                <div className="flex gap-4">
                  <input required type="number" placeholder="Price (Rs)" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} className="flex-1 h-14 px-5 border border-[#333333] bg-[#111111] text-white rounded-xl focus:border-white focus:outline-none font-medium text-lg placeholder:text-gray-500" />
                  <input required type="number" min="0" placeholder="Total Stock" value={newProduct.stock} onChange={e => setNewProduct({ ...newProduct, stock: e.target.value })} className="flex-1 h-14 px-5 border border-[#333333] bg-[#111111] text-white rounded-xl focus:border-white focus:outline-none font-medium text-lg placeholder:text-gray-500" />
                </div>
                <div className="relative">
                  <input 
                    required={!newProduct.image} 
                    type="file" 
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setNewProduct({...newProduct, image: reader.result});
                        };
                        reader.readAsDataURL(file);
                      }
                    }} 
                    className="w-full h-14 px-5 pt-3 border border-[#333333] rounded-xl focus:border-white focus:outline-none font-medium text-[15px] text-gray-400 bg-[#111111] file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-white file:text-black hover:file:bg-gray-300 file:cursor-pointer cursor-pointer transition-colors" 
                  />
                </div>
                <select required value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })} className="w-full h-14 px-5 bg-[#111111] border border-[#333333] rounded-xl text-lg font-bold font-serif text-white appearance-none cursor-pointer hover:border-white transition-colors focus:outline-none shadow-sm">
                  <option value="Shop">Shop</option>
                  <option value="Trending">Trending</option>
                  <option value="Featured">Featured</option>
                  <option value="BestSeller">BestSeller</option>
                </select>
                <div className="flex gap-4">
                  <button type="submit" className="w-full h-14 mt-4 bg-white text-black rounded-xl text-xl font-bold shadow-xl hover:bg-gray-200 transition-colors">
                    {editingId ? 'Update Product' : 'Create Product'}
                  </button>
                  {editingId && (
                    <button type="button" onClick={() => { setEditingId(null); setNewProduct({ name: '', description: '', price: '', image: '', category: 'Shop', stock: 0 }); }} className="w-full h-14 mt-4 bg-transparent border border-gray-600 text-gray-400 rounded-xl text-xl font-bold shadow-xl hover:bg-gray-800 transition-colors">
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="w-full bg-[#1F1F1F] rounded-3xl shadow-lg border border-[#333333] p-8 overflow-x-auto">
              <table className="w-full text-left text-white">
                <thead>
                  <tr className="border-b border-[#333333] text-gray-400">
                    <th className="py-2">Image</th>
                    <th className="py-2">Name</th>
                    <th className="py-2">Price</th>
                    <th className="py-2">Category</th>
                    <th className="py-2">Stock</th>
                    <th className="py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p._id} className="border-b border-[#333333] hover:bg-[#111111]">
                      <td className="py-2"><img src={p.image} className="w-12 h-12 object-cover rounded" alt={p.name} /></td>
                      <td className="py-2 font-medium">{p.name}</td>
                      <td className="py-2 font-bold">Rs {p.price}</td>
                      <td className="py-2">{p.category}</td>
                      <td className="py-2 flex items-center pr-4">
                        <span className={`font-bold ${p.stock <= 3 ? 'text-red-400' : 'text-green-400'}`}>{p.stock}</span>
                        {p.stock <= 3 && p.stock > 0 && <span className="ml-2 text-[10px] font-bold uppercase text-red-500 bg-red-900/30 px-1.5 py-0.5 rounded border border-red-500/20">Low</span>}
                        {p.stock === 0 && <span className="ml-2 text-[10px] font-bold uppercase text-red-500 bg-red-900/30 px-1.5 py-0.5 rounded border border-red-500/20">Empty</span>}
                      </td>
                      <td className="py-2">
                        <div className="flex gap-2">
                          <button onClick={() => handleEditProduct(p)} className="text-white hover:text-gray-300 text-sm font-bold border border-gray-600 rounded px-3 py-1">Edit</button>
                          <button onClick={() => handleDeleteProduct(p._id)} className="text-red-400 hover:text-red-300 text-sm font-bold border border-red-500/50 rounded px-3 py-1">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {!loading && activeTab === 'metrics' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Top Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#1F1F1F] p-6 rounded-3xl shadow-sm border border-[#333333] flex flex-col items-center justify-center">
                <p className="text-gray-400 font-bold text-lg mb-2">Total Revenue Generated</p>
                <p className="text-4xl font-black font-serif text-white">Rs {totalRevenue.toFixed(2)}</p>
              </div>
              <div className="bg-[#1F1F1F] p-6 rounded-3xl shadow-sm border border-[#333333] flex flex-col items-center justify-center">
                <p className="text-gray-400 font-bold text-lg mb-2">Total Orders Placed</p>
                <p className="text-4xl font-black font-serif text-white">{orders.length}</p>
              </div>
              <div className="bg-[#1F1F1F] p-6 rounded-3xl shadow-sm border border-[#333333] flex flex-col items-center justify-center">
                <p className="text-gray-400 font-bold text-lg mb-2">Active Products Catalog</p>
                <p className="text-4xl font-black font-serif text-white">{products.length}</p>
              </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <div className="bg-[#1F1F1F] p-8 rounded-3xl shadow-lg border border-[#333333] h-[450px]">
                 <h3 className="text-2xl font-bold font-serif text-white mb-6">Daily Revenue Aggregate</h3>
                 <ResponsiveContainer width="100%" height="85%">
                   <LineChart data={chartData}>
                     <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                     <XAxis dataKey="date" stroke="#888" />
                     <YAxis stroke="#888" />
                     <RTCooltip contentStyle={{ backgroundColor: '#111', borderRadius: '12px', border: '1px solid #333', color: '#fff' }} />
                     <Line type="monotone" dataKey="revenue" stroke="#fff" strokeWidth={4} dot={{r: 6, fill: '#fff'}} activeDot={{r: 8}} />
                   </LineChart>
                 </ResponsiveContainer>
               </div>
               <div className="bg-[#1F1F1F] p-8 rounded-3xl shadow-lg border border-[#333333] h-[450px]">
                 <h3 className="text-2xl font-bold font-serif text-white mb-6">Order Status Distribution</h3>
                 <ResponsiveContainer width="100%" height="85%">
                   <BarChart data={statusData}>
                     <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                     <XAxis dataKey="status" stroke="#888" />
                     <YAxis stroke="#888" />
                     <RTCooltip cursor={{fill: '#333'}} contentStyle={{ backgroundColor: '#111', borderRadius: '12px', border: '1px solid #333', color: '#fff' }} />
                     <Bar dataKey="count" fill="#fff" radius={[6, 6, 0, 0]} barSize={50} />
                   </BarChart>
                 </ResponsiveContainer>
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
