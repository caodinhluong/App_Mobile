import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Toast } from 'primereact/toast';
import { Toolbar } from 'primereact/toolbar';
import { classNames } from 'primereact/utils';
import React, { useEffect, useRef, useState } from 'react';
import { CategoryService } from '../../demo/service/CategoryService';

const Category = () => {
    let emptyCategory = {
        category_id: null,
        category_name: ''
    };

    const [categories, setCategories] = useState([]);
    const [categoryDialog, setCategoryDialog] = useState(false);
    const [deleteCategoryDialog, setDeleteCategoryDialog] = useState(false);
    const [category, setCategory] = useState(emptyCategory);
    const [submitted, setSubmitted] = useState(false);
    const [globalFilter, setGlobalFilter] = useState(null);
    const toast = useRef(null);
    const dt = useRef(null);
    const categoryService = new CategoryService();

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        try {
            const data = await categoryService.getCategories();
            setCategories(data);
        } catch {
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể tải danh mục', life: 3000 });
        }
    };

    const openNew = () => {
        setCategory(emptyCategory);
        setSubmitted(false);
        setCategoryDialog(true);
    };

    const hideDialog = () => {
        setSubmitted(false);
        setCategoryDialog(false);
        setCategory(emptyCategory);
    };

    const saveCategory = async () => {
        setSubmitted(true);

        if (!category.category_name.trim()) {
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Tên danh mục không được để trống', life: 3000 });
            return;
        }
        try {
            if (category.category_id) {
                await categoryService.updateCategory(category.category_id, category);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Đã cập nhật danh mục', life: 3000 });
            } else {
                await categoryService.createCategory(category);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Đã thêm danh mục mới', life: 3000 });
            }
            await loadCategories();
            hideDialog();
        } catch {
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể lưu danh mục', life: 5000 });
        }
    };

    const editCategory = (category) => {
        setCategory({ ...category });
        setCategoryDialog(true);
    };

    const confirmDeleteCategory = (category) => {
        setCategory(category);
        setDeleteCategoryDialog(true);
    };

    const deleteCategory = async () => {
        try {
            await categoryService.deleteCategory(category.category_id);
            await loadCategories();
            setDeleteCategoryDialog(false);
            toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Đã xóa danh mục', life: 3000 });
        } catch {
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Không thể xóa', life: 3000 });
        }
    };

    const onInputChange = (e, name) => {
        const val = e.target.value || '';
        setCategory(prev => ({
            ...prev,
            [name]: val
        }));
    };

    const actionBodyTemplate = (rowData) => (
        <>
            <Button icon="pi pi-pencil" severity="success" rounded className="mr-2" onClick={() => editCategory(rowData)} />
            <Button icon="pi pi-trash" severity="danger" rounded onClick={() => confirmDeleteCategory(rowData)} />
        </>
    );

    const header = (
        <div className="flex flex-column md:flex-row md:justify-content-between md:align-items-center">
            <h5 className="m-0">Quản lý danh mục đồ ăn vặt</h5>
            <span className="block mt-2 md:mt-0 p-input-icon-left">
                <i className="pi pi-search" />
                <InputText type="search" onChange={(e) => setGlobalFilter(e.target.value)} placeholder="Tìm danh mục..." />
            </span>
        </div>
    );

    const categoryDialogFooter = (
        <>
            <Button label="Hủy" icon="pi pi-times" text onClick={hideDialog} />
            <Button label="Lưu" icon="pi pi-check" text onClick={saveCategory} />
        </>
    );

    return (
        <div className="grid crud-demo">
            <div className="col-12">
                <div className="card">
                    <Toast ref={toast} />
                    <Toolbar className="mb-4" left={<Button label="Thêm danh mục" icon="pi pi-plus" severity="success" onClick={openNew} />} />
                    <DataTable
    ref={dt}
    value={categories}
    dataKey="category_id"
    paginator rows={10}
    globalFilter={globalFilter}
    emptyMessage="Không tìm thấy danh mục."
    header={header}
    responsiveLayout="scroll"
>
    {/* Cột STT */}
    <Column
        header="STT"
        body={(rowData, { rowIndex }) => rowIndex + 1}
        style={{ width: '4rem', textAlign: 'center' }}
    />

    <Column field="category_name" header="Tên danh mục" sortable />
    <Column body={actionBodyTemplate} header="Hành động" style={{ width: '13rem' }} />
</DataTable>


                    <Dialog visible={categoryDialog} style={{ width: '450px' }} header="Chi tiết danh mục" modal className="p-fluid" footer={categoryDialogFooter} onHide={hideDialog}>
                        <div className="field">
                            <label htmlFor="category_name">Tên danh mục</label>
                            <InputText
                                id="category_name"
                                value={category.category_name}
                                onChange={(e) => onInputChange(e, 'category_name')}
                                required
                                className={classNames({ 'p-invalid': submitted && !category.category_name })}
                            />
                            {submitted && !category.category_name && <small className="p-invalid">Tên danh mục bắt buộc.</small>}
                        </div>
                    </Dialog>
                </div>
            </div>
        </div>
    );
};
export default Category;
