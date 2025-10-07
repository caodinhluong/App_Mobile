import React, { useState, useEffect, useRef } from 'react';
import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { Toast } from 'primereact/toast';
import { Toolbar } from 'primereact/toolbar';
import { classNames } from 'primereact/utils';
import { ProductService } from '../../demo/service/ProductService';
import axios from "axios";

const Product = () => {
    let emptyProduct = {
        product_id: null,
        product_name: '',
        description: '',
        price: 0,
        category_id: null,
        image_url: '',
        status: 'available'
    };

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [productDialog, setProductDialog] = useState(false);
    const [deleteProductDialog, setDeleteProductDialog] = useState(false);
    const [product, setProduct] = useState(emptyProduct);
    const [submitted, setSubmitted] = useState(false);
    const [globalFilter, setGlobalFilter] = useState(null);
    const [uploading, setUploading] = useState(false);
    const toast = useRef(null);
    const dt = useRef(null);
    const productService = new ProductService();

    useEffect(() => {
        loadProducts();
        loadCategories();
    }, []);

    const loadProducts = async () => {
        try {
            const data = await productService.getProducts();
            setProducts(data);
        } catch {
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể tải sản phẩm', life: 3000 });
        }
    };

    const loadCategories = async () => {
        try {
            const data = await productService.getCategories();
            setCategories(data);
        } catch {
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể tải danh mục', life: 3000 });
        }
    };

    const openNew = () => {
        setProduct(emptyProduct);
        setSubmitted(false);
        setProductDialog(true);
    };

    const hideDialog = () => {
        setSubmitted(false);
        setProductDialog(false);
        setProduct(emptyProduct);
    };

    // Upload ảnh lên API /upload
    const handleUploadImage = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("images", file);

        try {
            setUploading(true);
            const res = await axios.post("http://localhost:3001/api/upload", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            if (res.data && res.data.images && res.data.images[0]) {
                const imageUrl = res.data.images[0].url;
                setProduct(prev => ({ ...prev, image_url: imageUrl }));
                toast.current.show({ severity: 'success', summary: 'Upload thành công', detail: 'Ảnh đã được tải lên Cloudinary', life: 3000 });
            }
        } catch (error) {
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể upload ảnh', life: 3000 });
        } finally {
            setUploading(false);
        }
    };

    const saveProduct = async () => {
        setSubmitted(true);

        if (!product.product_name.trim()) {
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Tên sản phẩm không được để trống', life: 3000 });
            return;
        }
        try {
            if (product.product_id) {
                await productService.updateProduct(product.product_id, product);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Đã cập nhật sản phẩm', life: 3000 });
            } else {
                await productService.createProduct(product);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Đã thêm sản phẩm mới', life: 3000 });
            }
            await loadProducts();
            hideDialog();
        } catch {
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể lưu sản phẩm', life: 5000 });
        }
    };

    const editProduct = (product) => {
        setProduct({ ...product });
        setProductDialog(true);
    };

    const confirmDeleteProduct = (product) => {
        setProduct(product);
        setDeleteProductDialog(true);
    };

    const deleteProduct = async () => {
        try {
            await productService.deleteProduct(product.product_id);
            await loadProducts();
            setDeleteProductDialog(false);
            toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Đã xóa sản phẩm', life: 3000 });
        } catch {
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể xóa sản phẩm', life: 3000 });
        }
    };

    const onInputChange = (e, name) => {
        const val = e.target.value || '';
        setProduct(prev => ({
            ...prev,
            [name]: val
        }));
    };

    const priceBodyTemplate = (rowData) => {
        return rowData.price
            ? rowData.price.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })
            : '0';
    };

    const statusBodyTemplate = (rowData) => {
        return rowData.status === 'available' 
            ? <span className="text-green-600">Còn hàng</span> 
            : <span className="text-red-600">Hết hàng</span>;
    };

    const imageBodyTemplate = (rowData) => {
        return (
            <img
                src={rowData.image_url || 'https://via.placeholder.com/80x80?text=No+Image'}
                alt={rowData.product_name}
                style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }}
            />
        );
    };

    const actionBodyTemplate = (rowData) => (
        <>
            <Button icon="pi pi-pencil" severity="success" rounded className="mr-2" onClick={() => editProduct(rowData)} />
            <Button icon="pi pi-trash" severity="danger" rounded onClick={() => confirmDeleteProduct(rowData)} />
        </>
    );

    const header = (
        <div className="flex flex-column md:flex-row md:justify-content-between md:align-items-center">
            <h5 className="m-0">Quản lý sản phẩm</h5>
            <span className="block mt-2 md:mt-0 p-input-icon-left">
                <i className="pi pi-search" />
                <InputText type="search" onChange={(e) => setGlobalFilter(e.target.value)} placeholder="Tìm sản phẩm..." />
            </span>
        </div>
    );

    const productDialogFooter = (
        <>
            <Button label="Hủy" icon="pi pi-times" text onClick={hideDialog} />
            <Button label="Lưu" icon="pi pi-check" text onClick={saveProduct} disabled={uploading} />
        </>
    );

    return (
        <div className="grid crud-demo">
            <div className="col-12">
                <div className="card">
                    <Toast ref={toast} />
                    <Toolbar className="mb-4" left={<Button label="Thêm sản phẩm" icon="pi pi-plus" severity="success" onClick={openNew} />} />
                    
                    <DataTable
                        ref={dt}
                        value={products}
                        dataKey="product_id"
                        paginator rows={10}
                        globalFilter={globalFilter}
                        emptyMessage="Không tìm thấy sản phẩm."
                        header={header}
                        responsiveLayout="scroll"
                    >
                        <Column header="STT" body={(rowData, { rowIndex }) => rowIndex + 1} style={{ width: '4rem', textAlign: 'center' }} />
                        <Column header="Hình ảnh" body={imageBodyTemplate} style={{ width: '8rem', textAlign: 'center' }} />
                        <Column field="product_name" header="Tên sản phẩm" sortable headerStyle={{ minWidth: '15rem' }} />
                        <Column field="price" header="Giá" body={priceBodyTemplate} sortable />
                        <Column field="status" header="Trạng thái" body={statusBodyTemplate} sortable />
                        <Column body={actionBodyTemplate} header="Hành động" style={{ width: '12rem' }} />
                    </DataTable>

                    <Dialog visible={productDialog} style={{ width: '500px' }} header="Chi tiết sản phẩm" modal className="p-fluid" footer={productDialogFooter} onHide={hideDialog}>
                        <div className="field">
                            <label htmlFor="product_name">Tên sản phẩm</label>
                            <InputText
                                id="product_name"
                                value={product.product_name}
                                onChange={(e) => onInputChange(e, 'product_name')}
                                required
                                autoFocus
                                className={classNames({ 'p-invalid': submitted && !product.product_name })}
                            />
                            {submitted && !product.product_name && <small className="p-invalid">Tên sản phẩm là bắt buộc.</small>}
                        </div>

                        <div className="field">
                            <label htmlFor="description">Mô tả</label>
                            <InputTextarea id="description" value={product.description || ''} onChange={(e) => onInputChange(e, 'description')} rows={3} />
                        </div>

                        <div className="field">
                            <label htmlFor="price">Giá</label>
                            <InputText id="price" type="number" value={product.price} onChange={(e) => onInputChange(e, 'price')} />
                        </div>

                        <div className="field">
                            <label htmlFor="category_id">Danh mục</label>
                            <Dropdown
                                id="category_id"
                                value={product.category_id}
                                options={categories.map(c => ({ label: c.category_name, value: c.category_id }))}
                                onChange={(e) => onInputChange(e, 'category_id')}
                                placeholder="Chọn danh mục"
                            />
                        </div>

                        <div className="field">
                            <label htmlFor="image_url">Ảnh sản phẩm</label>
                            <input type="file" accept="image/*" onChange={handleUploadImage} />
                            {product.image_url && (
                                <img src={product.image_url} alt="preview" style={{ width: "120px", marginTop: "10px", borderRadius: "8px" }} />
                            )}
                        </div>

                        <div className="field">
                            <label htmlFor="status">Trạng thái</label>
                            <Dropdown
                                id="status"
                                value={product.status}
                                options={[
                                    { label: 'Còn bán', value: 'available' },
                                    { label: 'Hết', value: 'out_of_stock' }
                                ]}
                                onChange={(e) => onInputChange(e, 'status')}
                                placeholder="Chọn trạng thái"
                            />
                        </div>
                    </Dialog>
                </div>
            </div>
        </div>
    );
};

export default Product;
