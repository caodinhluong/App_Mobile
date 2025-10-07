import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { InputText } from 'primereact/inputtext';
import { Rating } from 'primereact/rating';
import { Toast } from 'primereact/toast';
import { Toolbar } from 'primereact/toolbar';
import { Button } from 'primereact/button';
import React, { useEffect, useRef, useState } from 'react';
import { ReviewService } from '../../demo/service/ReviewService'; // 👈 sửa path cho đúng
import { Dialog } from 'primereact/dialog';

const Review = () => {
    const emptyReview = {
        id: null,
        product_id: '',
        user_id: '',
        rating: 0,
        comment: '',
        created_at: null,
    };

    const [reviews, setReviews] = useState([]);
    const [globalFilter, setGlobalFilter] = useState(null);
    const [reviewDialog, setReviewDialog] = useState(false);
    const [review, setReview] = useState(emptyReview);
    const [submitted, setSubmitted] = useState(false);

    const toast = useRef(null);
    const dt = useRef(null);
    const reviewService = new ReviewService();

    useEffect(() => {
        loadReviews();
    }, []);

    const loadReviews = async () => {
        try {
            const data = await reviewService.getReviews();
            setReviews(data);
        } catch (error) {
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: error.message, life: 3000 });
        }
    };

    const openNew = () => {
        setReview(emptyReview);
        setSubmitted(false);
        setReviewDialog(true);
    };

    const hideDialog = () => {
        setSubmitted(false);
        setReviewDialog(false);
    };

    const saveReview = async () => {
        setSubmitted(true);

        if (!review.comment.trim()) {
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: 'Bình luận không được bỏ trống' });
            return;
        }

        try {
            if (review.id) {
                await reviewService.updateReview(review.id, review);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Đã cập nhật đánh giá' });
            } else {
                await reviewService.createReview(review);
                toast.current.show({ severity: 'success', summary: 'Thành công', detail: 'Đã thêm đánh giá' });
            }
            setReviewDialog(false);
            loadReviews();
        } catch (error) {
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: error.message });
        }
    };

    const editReview = (rowData) => {
        setReview({ ...rowData });
        setReviewDialog(true);
    };

    const deleteReview = async (rowData) => {
        try {
            await reviewService.deleteReview(rowData.id);
            setReviews(reviews.filter(r => r.id !== rowData.id));
            toast.current.show({ severity: 'warn', summary: 'Xóa', detail: 'Đã xóa đánh giá' });
        } catch (error) {
            toast.current.show({ severity: 'error', summary: 'Lỗi', detail: error.message });
        }
    };

    const exportCSV = () => {
        dt.current.exportCSV();
    };

    const rightToolbarTemplate = () => (
        <div className="flex gap-2">
            <Button label="Thêm mới" icon="pi pi-plus" severity="success" onClick={openNew} />
            <Button label="Xuất CSV" icon="pi pi-upload" severity="help" onClick={exportCSV} />
        </div>
    );

    const sttBodyTemplate = (rowData, { rowIndex }) => rowIndex + 1;
    const ratingBodyTemplate = (rowData) => <Rating value={rowData.rating || 0} readOnly cancel={false} />;
    const createdAtBodyTemplate = (rowData) =>
        rowData.created_at ? new Date(rowData.created_at).toLocaleString('vi-VN') : 'Không có';

    const actionBodyTemplate = (rowData) => (
        <div className="flex gap-2">
            <Button icon="pi pi-pencil" rounded severity="success" text onClick={() => editReview(rowData)} />
            <Button icon="pi pi-trash" rounded severity="danger" text onClick={() => deleteReview(rowData)} />
        </div>
    );

    const header = (
        <div className="flex flex-column md:flex-row md:justify-content-between md:align-items-center">
            <h5 className="m-0">Quản lý đánh giá</h5>
            <span className="block mt-2 md:mt-0 p-input-icon-left">
                <i className="pi pi-search" />
                <InputText type="search" onChange={(e) => setGlobalFilter(e.target.value)} placeholder="Tìm kiếm..." />
            </span>
        </div>
    );

    const dialogFooter = (
        <div className="flex justify-content-end gap-2">
            <Button label="Hủy" icon="pi pi-times" text onClick={hideDialog} />
            <Button label="Lưu" icon="pi pi-check" text onClick={saveReview} />
        </div>
    );

    return (
        <div className="grid crud-demo">
            <div className="col-12">
                <div className="card">
                    <Toast ref={toast} />
                    <Toolbar className="mb-4" right={rightToolbarTemplate}></Toolbar>

                    <DataTable
                        ref={dt}
                        value={reviews}
                        dataKey="id"
                        paginator
                        rows={10}
                        rowsPerPageOptions={[5, 10, 25]}
                        className="datatable-responsive"
                        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                        currentPageReportTemplate="Hiển thị {first} đến {last} của {totalRecords} đánh giá"
                        globalFilter={globalFilter}
                        emptyMessage="Không tìm thấy đánh giá."
                        header={header}
                        responsiveLayout="scroll"
                    >
                        <Column header="STT" body={sttBodyTemplate} />
                        <Column field="product_id" header="Sản phẩm" />
                        <Column field="user_id" header="Người dùng" />
                        <Column field="rating" header="Đánh giá" body={ratingBodyTemplate} />
                        <Column field="comment" header="Bình luận" />
                        <Column field="created_at" header="Ngày tạo" body={createdAtBodyTemplate} />
                        <Column body={actionBodyTemplate} header="Thao tác" />
                    </DataTable>

                    <Dialog visible={reviewDialog} style={{ width: '450px' }} header="Thông tin đánh giá" modal footer={dialogFooter} onHide={hideDialog}>
                        <div className="flex flex-column gap-3">
                            <div>
                                <label>Sản phẩm</label>
                                <InputText value={review.product_id} onChange={(e) => setReview({ ...review, product_id: e.target.value })} />
                            </div>
                            <div>
                                <label>Người dùng</label>
                                <InputText value={review.user_id} onChange={(e) => setReview({ ...review, user_id: e.target.value })} />
                            </div>
                            <div>
                                <label>Đánh giá</label>
                                <Rating value={review.rating} onChange={(e) => setReview({ ...review, rating: e.value })} cancel={false} />
                            </div>
                            <div>
                                <label>Bình luận</label>
                                <InputText value={review.comment} onChange={(e) => setReview({ ...review, comment: e.target.value })} />
                            </div>
                        </div>
                    </Dialog>
                </div>
            </div>
        </div>
    );
};

export default Review;
