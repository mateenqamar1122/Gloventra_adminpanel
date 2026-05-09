import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import {
    Package,
    Search,
    Plus,
    Edit,
    Trash2,
    Loader2
} from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface Product {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    price: number;
    compare_at_price: number | null;
    stock_quantity: number;
    sku: string | null;
    image_url: string | null;
    is_active: boolean;
    is_featured: boolean;
    category_id: string | null;
    created_at: string;
}

interface Category {
    id: string;
    name: string;
    slug: string;
}

const AdminProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [saving, setSaving] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        slug: '',
        description: '',
        price: '',
        compare_at_price: '',
        stock_quantity: '',
        sku: '',
        image_url: '',
        is_active: true,
        is_featured: false,
        category_id: ''
    });

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    const fetchProducts = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching products:', error);
            toast.error('Failed to load products');
        } else {
            setProducts(data || []);
        }
        setLoading(false);
    };

    const fetchCategories = async () => {
        const { data, error } = await supabase
            .from('categories')
            .select('*')
            .order('name');

        if (error) {
            console.error('Error fetching categories:', error);
        } else {
            setCategories(data || []);
        }
    };

    const generateSlug = (name: string) => {
        return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    };

    const resetForm = () => {
        setFormData({
            name: '',
            slug: '',
            description: '',
            price: '',
            compare_at_price: '',
            stock_quantity: '',
            sku: '',
            image_url: '',
            is_active: true,
            is_featured: false,
            category_id: ''
        });
    };

    const handleInputChange = (field: string, value: string | boolean) => {
        setFormData(prev => {
            const newData = { ...prev, [field]: value };
            if (field === 'name' && typeof value === 'string') {
                newData.slug = generateSlug(value);
            }
            return newData;
        });
    };

    const handleAddProduct = async () => {
        if (!formData.name || !formData.price || !formData.stock_quantity) {
            toast.error('Please fill in all required fields');
            return;
        }

        setSaving(true);
        const { error } = await supabase
            .from('products')
            .insert({
                name: formData.name,
                slug: formData.slug || generateSlug(formData.name),
                description: formData.description || null,
                price: parseFloat(formData.price),
                compare_at_price: formData.compare_at_price ? parseFloat(formData.compare_at_price) : null,
                stock_quantity: parseInt(formData.stock_quantity),
                sku: formData.sku || null,
                image_url: formData.image_url || null,
                is_active: formData.is_active,
                is_featured: formData.is_featured,
                category_id: formData.category_id || null
            });

        if (error) {
            console.error('Error adding product:', error);
            toast.error('Failed to add product');
        } else {
            toast.success('Product added successfully!');
            setIsAddDialogOpen(false);
            resetForm();
            fetchProducts();
        }
        setSaving(false);
    };

    const handleEditProduct = async () => {
        if (!selectedProduct || !formData.name || !formData.price || !formData.stock_quantity) {
            toast.error('Please fill in all required fields');
            return;
        }

        setSaving(true);
        const { error } = await supabase
            .from('products')
            .update({
                name: formData.name,
                slug: formData.slug,
                description: formData.description || null,
                price: parseFloat(formData.price),
                compare_at_price: formData.compare_at_price ? parseFloat(formData.compare_at_price) : null,
                stock_quantity: parseInt(formData.stock_quantity),
                sku: formData.sku || null,
                image_url: formData.image_url || null,
                is_active: formData.is_active,
                is_featured: formData.is_featured,
                category_id: formData.category_id || null
            })
            .eq('id', selectedProduct.id);

        if (error) {
            console.error('Error updating product:', error);
            toast.error('Failed to update product');
        } else {
            toast.success('Product updated successfully!');
            setIsEditDialogOpen(false);
            setSelectedProduct(null);
            resetForm();
            fetchProducts();
        }
        setSaving(false);
    };

    const handleDeleteProduct = async () => {
        if (!selectedProduct) return;

        setSaving(true);
        const { error } = await supabase
            .from('products')
            .delete()
            .eq('id', selectedProduct.id);

        if (error) {
            console.error('Error deleting product:', error);
            toast.error('Failed to delete product');
        } else {
            toast.success('Product deleted successfully!');
            setIsDeleteDialogOpen(false);
            setSelectedProduct(null);
            fetchProducts();
        }
        setSaving(false);
    };

    const openEditDialog = (product: Product) => {
        setSelectedProduct(product);
        setFormData({
            name: product.name,
            slug: product.slug,
            description: product.description || '',
            price: product.price.toString(),
            compare_at_price: product.compare_at_price?.toString() || '',
            stock_quantity: product.stock_quantity.toString(),
            sku: product.sku || '',
            image_url: product.image_url || '',
            is_active: product.is_active ?? true,
            is_featured: product.is_featured ?? false,
            category_id: product.category_id || ''
        });
        setIsEditDialogOpen(true);
    };

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (product.sku?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
        const matchesCategory = categoryFilter === 'all' || product.category_id === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    const getCategoryName = (categoryId: string | null) => {
        if (!categoryId) return 'Uncategorized';
        const category = categories.find(c => c.id === categoryId);
        return category?.name || 'Unknown';
    };

    const ProductForm = () => (
        <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Product Name *</Label>
                    <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Product name"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="slug">Slug</Label>
                    <Input
                        id="slug"
                        value={formData.slug}
                        onChange={(e) => handleInputChange('slug', e.target.value)}
                        placeholder="product-slug"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Product description"
                    rows={3}
                />
            </div>

            <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="price">Price *</Label>
                    <Input
                        id="price"
                        type="number"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) => handleInputChange('price', e.target.value)}
                        placeholder="0.00"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="compare_at_price">Compare Price</Label>
                    <Input
                        id="compare_at_price"
                        type="number"
                        step="0.01"
                        value={formData.compare_at_price}
                        onChange={(e) => handleInputChange('compare_at_price', e.target.value)}
                        placeholder="0.00"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="stock_quantity">Stock *</Label>
                    <Input
                        id="stock_quantity"
                        type="number"
                        value={formData.stock_quantity}
                        onChange={(e) => handleInputChange('stock_quantity', e.target.value)}
                        placeholder="0"
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="sku">SKU</Label>
                    <Input
                        id="sku"
                        value={formData.sku}
                        onChange={(e) => handleInputChange('sku', e.target.value)}
                        placeholder="SKU-001"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select value={formData.category_id} onValueChange={(v) => handleInputChange('category_id', v)}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                            {categories.map((cat) => (
                                <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="image_url">Image URL</Label>
                <Input
                    id="image_url"
                    value={formData.image_url}
                    onChange={(e) => handleInputChange('image_url', e.target.value)}
                    placeholder="https://..."
                />
            </div>

            <div className="flex items-center gap-6">
                <div className="flex items-center space-x-2">
                    <Switch
                        id="is_active"
                        checked={formData.is_active}
                        onCheckedChange={(checked) => handleInputChange('is_active', checked)}
                    />
                    <Label htmlFor="is_active">Active</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <Switch
                        id="is_featured"
                        checked={formData.is_featured}
                        onCheckedChange={(checked) => handleInputChange('is_featured', checked)}
                    />
                    <Label htmlFor="is_featured">Featured</Label>
                </div>
            </div>
        </div>
    );

    if (loading) {
        return (
            <div className="p-8 flex items-center justify-center min-h-[400px]">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="p-8 space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">Product Management</h1>
                    <p className="text-muted-foreground">Manage your store products</p>
                </div>
                <Button onClick={() => { resetForm(); setIsAddDialogOpen(true); }} className="bg-primary">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Product
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Total Products</p>
                                <p className="text-2xl font-bold text-foreground">{products.length}</p>
                            </div>
                            <Package className="w-8 h-8 text-primary" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Active Products</p>
                                <p className="text-2xl font-bold text-green-600">{products.filter(p => p.is_active).length}</p>
                            </div>
                            <Package className="w-8 h-8 text-green-600" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Low Stock</p>
                                <p className="text-2xl font-bold text-orange-600">{products.filter(p => p.stock_quantity < 10).length}</p>
                            </div>
                            <Package className="w-8 h-8 text-orange-600" />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters */}
            <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                            <Input
                                placeholder="Search by name or SKU..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Category" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Categories</SelectItem>
                                {categories.map((cat) => (
                                    <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Products Table */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Package className="w-5 h-5" />
                        Products ({filteredProducts.length})
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-border">
                                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Product</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Category</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Price</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Stock</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredProducts.map((product) => (
                                    <tr key={product.id} className="border-b border-border hover:bg-muted/50">
                                        <td className="py-4 px-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden">
                                                    {product.image_url ? (
                                                        <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center">
                                                            <Package className="w-6 h-6 text-muted-foreground" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-foreground">{product.name}</p>
                                                    <p className="text-sm text-muted-foreground">{product.sku || 'No SKU'}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 text-sm text-muted-foreground">
                                            {getCategoryName(product.category_id)}
                                        </td>
                                        <td className="py-4 px-4">
                                            <p className="font-semibold text-foreground">${product.price.toFixed(2)}</p>
                                            {product.compare_at_price && (
                                                <p className="text-sm text-muted-foreground line-through">${product.compare_at_price.toFixed(2)}</p>
                                            )}
                                        </td>
                                        <td className="py-4 px-4">
                                            <span className={`font-medium ${product.stock_quantity < 10 ? 'text-orange-600' : 'text-foreground'}`}>
                                                {product.stock_quantity}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4">
                                            <div className="flex gap-2">
                                                <Badge variant={product.is_active ? 'default' : 'secondary'}>
                                                    {product.is_active ? 'Active' : 'Inactive'}
                                                </Badge>
                                                {product.is_featured && <Badge variant="outline">Featured</Badge>}
                                            </div>
                                        </td>
                                        <td className="py-4 px-4">
                                            <div className="flex gap-2">
                                                <Button variant="outline" size="sm" onClick={() => openEditDialog(product)}>
                                                    <Edit className="w-4 h-4" />
                                                </Button>
                                                <Button variant="outline" size="sm" className="text-destructive" onClick={() => { setSelectedProduct(product); setIsDeleteDialogOpen(true); }}>
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {filteredProducts.length === 0 && (
                            <div className="text-center py-12 text-muted-foreground">
                                No products found
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Add Dialog */}
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Add New Product</DialogTitle>
                        <DialogDescription>Create a new product for your store.</DialogDescription>
                    </DialogHeader>
                    <ProductForm />
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                        <Button onClick={handleAddProduct} disabled={saving}>
                            {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                            Add Product
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Edit Dialog */}
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Edit Product</DialogTitle>
                        <DialogDescription>Update the product details.</DialogDescription>
                    </DialogHeader>
                    <ProductForm />
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
                        <Button onClick={handleEditProduct} disabled={saving}>
                            {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                            Save Changes
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Dialog */}
            <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete Product</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to delete "{selectedProduct?.name}"? This action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>Cancel</Button>
                        <Button variant="destructive" onClick={handleDeleteProduct} disabled={saving}>
                            {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                            Delete
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default AdminProducts;