"use client";

import React, { useState, useEffect, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Dialog } from "primereact/dialog";
import { Toolbar } from "primereact/toolbar";
import { Calendar } from "primereact/calendar";
import { Dropdown } from "primereact/dropdown";
import { Tag } from "primereact/tag";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import { DiscountService } from "../../demo/service/DiscountService";

export default function Discount() {
    const emptyDiscount = {
        discount_id: null,
        code: "",
        description: "",
        discount_type: "percent",
        value: 0,
        start_date: null,
        end_date: null,
    };

    const [discounts, setDiscounts] = useState([]);
    const [globalFilter, setGlobalFilter] = useState(null);
    const [discountDialog, setDiscountDialog] = useState(false);
    const [discount, setDiscount] = useState(emptyDiscount);
    const [submitted, setSubmitted] = useState(false);
    const toast = useRef(null);

    const discountService = new DiscountService();

    useEffect(() => {
        loadDiscounts();
    }, []);

    const loadDiscounts = async () => {
        try {
            const data = await discountService.getDiscounts();
            setDiscounts(data);
        } catch (error) {
            toast.current.show({ severity: "error", summary: "Lỗi", detail: error.message });
        }
    };

    const openNew = () => {
        setDiscount(emptyDiscount);
        setSubmitted(false);
        setDiscountDialog(true);
    };

    const hideDialog = () => {
        setSubmitted(false);
        setDiscountDialog(false);
    };

    const saveDiscount = async () => {
        setSubmitted(true);

        if (!discount.code.trim()) {
            toast.current.show({ severity: "error", summary: "Lỗi", detail: "Mã giảm giá bắt buộc" });
            return;
        }

        try {
            if (discount.discount_id) {
                await discountService.updateDiscount(discount.discount_id, discount);
                toast.current.show({ severity: "success", summary: "Cập nhật", detail: "Đã cập nhật thành công" });
            } else {
                await discountService.createDiscount(discount);
                toast.current.show({ severity: "success", summary: "Thêm mới", detail: "Đã thêm thành công" });
            }
            setDiscountDialog(false);
            loadDiscounts();
        } catch (error) {
            toast.current.show({ severity: "error", summary: "Lỗi", detail: error.message });
        }
    };

    const editDiscount = (rowData) => {
        setDiscount({ ...rowData });
        setDiscountDialog(true);
    };

    const deleteDiscount = async (rowData) => {
        try {
            await discountService.deleteDiscount(rowData.discount_id);
            setDiscounts(discounts.filter((d) => d.discount_id !== rowData.discount_id));
            toast.current.show({ severity: "warn", summary: "Xóa", detail: "Đã xóa mã giảm giá" });
        } catch (error) {
            toast.current.show({ severity: "error", summary: "Lỗi", detail: error.message });
        }
    };

    // Xuất CSV
    const exportCSV = () => {
        const worksheet = XLSX.utils.json_to_sheet(discounts);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Discounts");
        XLSX.writeFile(workbook, "discounts.xlsx");
    };

    const statusTemplate = (rowData) => {
        const expired = new Date(rowData.end_date) < new Date();
        return (
            <Tag
                value={expired ? "Hết hạn" : "Còn hiệu lực"}
                severity={expired ? "danger" : "success"}
            />
        );
    };

    const header = (
        <div className="flex flex-column md:flex-row md:justify-content-between md:align-items-center gap-2">
            <h5 className="m-0">Quản lý mã giảm giá</h5>
            <span className="p-input-icon-left">
                <i className="pi pi-search" />
                <InputText
                    type="search"
                    onChange={(e) => setGlobalFilter(e.target.value)}
                    placeholder="Tìm kiếm..."
                />
            </span>
        </div>
    );

    const dialogFooter = (
        <div className="flex justify-content-end gap-2">
            <Button label="Hủy" icon="pi pi-times" text onClick={hideDialog} />
            <Button label="Lưu" icon="pi pi-check" text onClick={saveDiscount} />
        </div>
    );

    return (
        <div className="card">
            <Toast ref={toast} />

            <Toolbar
                className="mb-4"
                left={() => (
                    <div className="flex gap-2">
                        <Button label="Thêm mới" icon="pi pi-plus" severity="success" onClick={openNew} />
                        <Button label="Xuất Excel" icon="pi pi-file-excel" severity="info" onClick={exportCSV} />
                    </div>
                )}
            />

            <DataTable
                value={discounts}
                paginator
                rows={10}
                dataKey="discount_id"
                header={header}
                globalFilter={globalFilter}
                responsiveLayout="scroll"
                emptyMessage="Không có dữ liệu."
            >
                <Column field="discount_id" header="ID" sortable />
                <Column field="code" header="Mã giảm giá" sortable />
                <Column field="description" header="Mô tả" />
                <Column field="discount_type" header="Loại" />
                <Column field="value" header="Giá trị" />
                <Column field="start_date" header="Ngày bắt đầu" />
                <Column field="end_date" header="Ngày kết thúc" />
                <Column header="Trạng thái" body={statusTemplate} />
                <Column
                    header="Thao tác"
                    body={(rowData) => (
                        <div className="flex gap-2">
                            <Button icon="pi pi-pencil" severity="success" rounded text onClick={() => editDiscount(rowData)} />
                            <Button icon="pi pi-trash" severity="danger" rounded text onClick={() => deleteDiscount(rowData)} />
                        </div>
                    )}
                />
            </DataTable>

            <Dialog
                visible={discountDialog}
                style={{ width: "500px" }}
                header="Thông tin mã giảm giá"
                modal
                footer={dialogFooter}
                onHide={hideDialog}
            >
                <div className="flex flex-column gap-3">
                    <div>
                        <label>Mã giảm giá</label>
                        <InputText value={discount.code} onChange={(e) => setDiscount({ ...discount, code: e.target.value })} required />
                    </div>
                    <div>
                        <label>Mô tả</label>
                        <InputText value={discount.description} onChange={(e) => setDiscount({ ...discount, description: e.target.value })} />
                    </div>
                    <div>
                        <label>Loại</label>
                        <Dropdown
                            value={discount.discount_type}
                            options={[
                                { label: "Phần trăm", value: "percent" },
                                { label: "Số tiền", value: "amount" },
                            ]}
                            onChange={(e) => setDiscount({ ...discount, discount_type: e.value })}
                        />
                    </div>
                    <div>
                        <label>Giá trị</label>
                        <InputText type="number" value={discount.value} onChange={(e) => setDiscount({ ...discount, value: e.target.value })} />
                    </div>
                    <div>
                        <label>Ngày bắt đầu</label>
                        <Calendar value={discount.start_date ? new Date(discount.start_date) : null} onChange={(e) => setDiscount({ ...discount, start_date: e.value })} dateFormat="yy-mm-dd" showIcon />
                    </div>
                    <div>
                        <label>Ngày kết thúc</label>
                        <Calendar value={discount.end_date ? new Date(discount.end_date) : null} onChange={(e) => setDiscount({ ...discount, end_date: e.value })} dateFormat="yy-mm-dd" showIcon />
                    </div>
                </div>
            </Dialog>
        </div>
    );
}
