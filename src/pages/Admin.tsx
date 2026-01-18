import React, { useEffect, useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatPrice } from '@/utils/validation';
import {
  Package,
  ShoppingCart,
  Users,
  TrendingUp,
  Eye,
  Edit,
  Trash2,
  Plus,
  RefreshCw
} from 'lucide-react';

interface AdminStats {
  totalOrders: number;
  totalRevenue: number;
  totalProducts: number;
  totalUsers: number;
}

interface Order {
  id: string;
  order_number: string;
  total_amount: number;
  status: string;
  payment_status: string;
  created_at: string;
  order_items: Array<{
    quantity: number;
    price: number;
    products: {
      name: string;
    };
  }>;
}

interface Product {
  id: string;
  name: string;
  price: number;
  stock_quantity: number;
  is_active: boolean;
  created_at: string;
}

const Admin: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<AdminStats>({
    totalOrders: 0,
    totalRevenue: 0,
    totalProducts: 0,
    totalUsers: 0
  });
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    image: '',
    description: '',
    category: 'General'
  });
  const [orderFilter, setOrderFilter] = useState<'all' | 'pending' | 'paid'>('all');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Check for specialized admin access
  const isAdmin = user?.id === 'admin' || user?.email === 'akshar2109@gmail.com';

  if (!user) {
    return <Navigate to="/auth?admin=true" replace />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-destructive">Access Denied</CardTitle>
            <CardDescription>
              You do not have administrative privileges.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <p className="text-sm text-muted-foreground">
              Please log out and sign in with an admin account.
            </p>
            <Button asChild className="w-full">
              <Link to="/auth?admin=true">Go to Admin Login</Link>
            </Button>
            <Button variant="outline" asChild className="w-full">
              <Link to="/">Back to Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // For demo purposes, allow any logged-in user to access admin
  // In production, you'd check if user has admin role
  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      setLoading(true);

      // Fetch orders from MySQL API
      const ordersRes = await fetch('/api/orders');
      if (!ordersRes.ok) throw new Error('Failed to fetch orders');
      const ordersData = await ordersRes.json();
      const safeOrders = Array.isArray(ordersData) ? ordersData : [];
      setOrders(safeOrders);

      // Fetch products from MySQL API
      const productsRes = await fetch('/api/products');
      if (!productsRes.ok) throw new Error('Failed to fetch products');
      const productsData = await productsRes.json();
      const safeProducts = Array.isArray(productsData) ? productsData.map((p: any) => ({
        ...p,
        id: p.id?.toString(),
        price: Number(p.price || 0),
        image: p.image_url || p.image || '' // Use image_url from DB
      })) : [];
      setProducts(safeProducts);

      // Calculate stats
      const totalOrders = safeOrders.length;
      const totalRevenue = safeOrders.reduce((sum: number, order: any) => sum + Number(order.total_amount || 0), 0);
      const totalProducts = safeProducts.length;
      const totalUsers = 15; // Mock user count

      setStats({
        totalOrders,
        totalRevenue,
        totalProducts,
        totalUsers
      });

    } catch (error) {
      console.error('Error fetching admin data:', error);
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('name', newProduct.name);
      formData.append('price', newProduct.price);
      formData.append('description', newProduct.description);
      formData.append('category', newProduct.category);
      formData.append('image', newProduct.image); // URL fallback
      if (selectedFile) {
        formData.append('imageFile', selectedFile);
      }

      const response = await fetch('/api/products', {
        method: 'POST',
        body: formData, // Fetch will automatically set content-type to multipart/form-data
      });

      if (response.ok) {
        toast.success('Product added successfully');
        setNewProduct({ name: '', price: '', image: '', description: '', category: 'General' });
        setSelectedFile(null);
        // Clear the file input manually if needed, but since we're re-rendering or using state it should be fine
        fetchAdminData();
      } else {
        const errorData = await response.json();
        toast.error(`Failed to add product: ${errorData.message || 'Unknown error'}`);
      }
    } catch (err) {
      toast.error('Network error');
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      const response = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (response.ok) {
        toast.success('Product deleted');
        fetchAdminData();
      } else {
        toast.error('Failed to delete product');
      }
    } catch (err) {
      toast.error('Network error');
    }
  };

  const filteredOrders = Array.isArray(orders) ? orders.filter(order =>
    orderFilter === 'all' ? true : order.status === orderFilter
  ) : [];

  const chartData = Array.isArray(orders) ? orders.slice(0, 7).reverse().map(order => ({
    name: order.created_at ? new Date(order.created_at).toLocaleDateString() : 'Unknown',
    revenue: order.total_amount || 0
  })) : [];

  const getStatusColor = (status: string) => {
    if (!status) return 'secondary';
    switch (status.toLowerCase()) {
      case 'paid':
      case 'delivered':
      case 'confirmed':
        return 'default';
      case 'pending':
        return 'secondary';
      case 'processing':
        return 'outline';
      case 'cancelled':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground">
                Manage your VilĀura business operations
              </p>
            </div>
            <Button onClick={fetchAdminData} variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>

          {/* Demo Notice */}
          <Card className="mb-6 border-amber-200 bg-amber-50">
            <CardContent className="pt-6">
              <div className="flex items-start space-x-3">
                <Badge variant="secondary" className="mt-1">DEMO</Badge>
                <div>
                  <p className="font-medium text-amber-800">Demo Admin Dashboard</p>
                  <p className="text-sm text-amber-700">
                    This is a demonstration admin panel. In production, access would be restricted to admin users only.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalOrders}</div>
                <p className="text-xs text-muted-foreground">
                  All time orders
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatPrice(stats.totalRevenue)}</div>
                <p className="text-xs text-muted-foreground">
                  Total earnings
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Products</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalProducts}</div>
                <p className="text-xs text-muted-foreground">
                  Active products
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Users</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalUsers}</div>
                <p className="text-xs text-muted-foreground">
                  Registered users
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="orders" className="space-y-6">
            <TabsList>
              <TabsTrigger value="orders">Recent Orders</TabsTrigger>
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="owner-notifications">Owner Dashboard</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            {/* Orders Tab */}
            <TabsContent value="orders">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Orders</CardTitle>
                  <div className="flex space-x-2">
                    <Button
                      variant={orderFilter === 'all' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setOrderFilter('all')}
                    >All</Button>
                    <Button
                      variant={orderFilter === 'pending' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setOrderFilter('pending')}
                    >Pending</Button>
                    <Button
                      variant={orderFilter === 'paid' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setOrderFilter('paid')}
                    >Paid</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {filteredOrders.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      No orders found
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredOrders.map((order) => (
                        <div key={order.id} className="border rounded-lg p-4">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <h3 className="font-semibold">Order #{order.id}</h3>
                                <Badge variant={getStatusColor(order.status)}>
                                  {order.status}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                Customer: {order.guest_email || 'Registered User'}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                Date: {new Date(order.created_at).toLocaleDateString()}
                              </p>
                              <div className="text-sm">
                                Items: {order.items?.map((item: any) =>
                                  `${item.product_name} (x${item.quantity})`
                                ).join(', ')}
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-lg font-bold">{formatPrice(order.total_amount || 0)}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Products Tab */}
            <TabsContent value="products">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Add Product Form */}
                <Card className="lg:col-span-1">
                  <CardHeader>
                    <CardTitle>Add New Product</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleAddProduct} className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Product Name</label>
                        <input
                          className="w-full p-2 border rounded"
                          value={newProduct.name}
                          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Price (₹)</label>
                        <input
                          type="number"
                          className="w-full p-2 border rounded"
                          value={newProduct.price}
                          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Upload Image</label>
                        <input
                          type="file"
                          accept="image/*"
                          className="w-full p-2 border rounded"
                          onChange={(e) => setSelectedFile(e.target.files ? e.target.files[0] : null)}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Or Image URL</label>
                        <input
                          className="w-full p-2 border rounded"
                          value={newProduct.image}
                          onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                          placeholder="https://example.com/image.jpg"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Description</label>
                        <textarea
                          className="w-full p-2 border rounded"
                          value={newProduct.description}
                          onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                        />
                      </div>
                      <Button type="submit" className="w-full">
                        <Plus className="w-4 h-4 mr-2" /> Add Product
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Product List */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Manage Products</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {Array.isArray(products) && products.map((product) => (
                        <div key={product.id} className="flex items-center justify-between border-b pb-4">
                          <div className="flex items-center space-x-4">
                            {product.image && (
                              <img src={product.image} alt={product.name} className="w-12 h-12 rounded object-cover" />
                            )}
                            <div>
                              <h4 className="font-medium">{product.name || 'Unnamed Product'}</h4>
                              <p className="text-sm text-muted-foreground">{formatPrice(product.price || 0)}</p>
                            </div>
                          </div>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteProduct(product.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Owner Notifications Tab */}
            <TabsContent value="owner-notifications">
              <div style={{ width: '100%', height: '600px' }}>
                <iframe
                  src="/owner-dashboard"
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    borderRadius: '8px',
                    backgroundColor: 'white'
                  }}
                  title="Owner Dashboard"
                />
              </div>
            </TabsContent>

            {/* Reviews Tab */}
            <TabsContent value="reviews">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Reviews</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    Reviews will be loaded from the database once users start submitting them.
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Revenue Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                          <defs>
                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#818CF8" stopOpacity={0.8} />
                              <stop offset="95%" stopColor="#818CF8" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Area type="monotone" dataKey="revenue" stroke="#818CF8" fillOpacity={1} fill="url(#colorRevenue)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Business Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between">
                          <span>Active Products:</span>
                          <span className="font-semibold text-primary">{stats.totalProducts}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total Orders:</span>
                          <span className="font-semibold text-primary">{stats.totalOrders}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total Revenue:</span>
                          <span className="font-semibold text-primary">{formatPrice(stats.totalRevenue)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Avg Order Value:</span>
                          <span className="font-semibold text-primary">
                            {stats.totalOrders > 0 ? formatPrice(stats.totalRevenue / stats.totalOrders) : '₹0.00'}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4 text-sm">
                        {Array.isArray(orders) && orders.slice(0, 5).map(order => (
                          <div key={order.id} className="flex justify-between items-center border-b pb-2">
                            <span>New order from {order.guest_email ? order.guest_email.split('@')[0] : 'User'}</span>
                            <span className="font-medium">{formatPrice(order.total_amount || 0)}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Future Features Notice */}
          <Card className="mt-8 border-blue-200 bg-blue-50">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-blue-800">Coming Soon - Full Admin Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
                  <div>
                    <p>• Edit order status and tracking</p>
                    <p>• Add/edit/delete products</p>
                    <p>• Inventory management</p>
                    <p>• Customer management</p>
                  </div>
                  <div>
                    <p>• Sales analytics and reports</p>
                    <p>• Email notifications</p>
                    <p>• Bulk operations</p>
                    <p>• Export data</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Admin;