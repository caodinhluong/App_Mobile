"use client";

import React, { useState, useEffect, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Dialog } from "primereact/dialog";
import { Calendar } from "primereact/calendar";
import { Tag } from "primereact/tag";
import { Toolbar } from "primereact/toolbar";
import { saveAs } from "file-saver";
import { useReactToPrint } from "react-to-print";
import * as XLSX from "xlsx";

import { orderService } from "../../demo/service/OrderService";

export default function Order() {
    const [orders, setOrders] = useState([]);
    const [globalFilter, setGlobalFilter] = useState(null);
    const [dateRange, setDateRange] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [orderDialog, setOrderDialog] = useState(false);
    const toast = useRef(null);
    const printRef = useRef();

    // 🔹 Fetch orders
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const [pending, nonPending] = await Promise.all([
                    orderService.getPendingOrders(),
                    orderService.getNonPendingOrders(),
                ]);
                setOrders([...pending, ...nonPending]);
            } catch (error) {
                toast.current.show({
                    severity: "error",
                    summary: "Lỗi",
                    detail: "Không thể tải danh sách đơn hàng",
                    life: 3000,
                });
            }
        };
        fetchOrders();
    }, []);

    // 🔹 Badge trạng thái
    const statusTemplate = (rowData) => {
        const statusColors = {
            pending: "warning",
            confirmed: "info",
            preparing: "primary",
            delivering: "primary",
            completed: "success",
            canceled: "danger",
        };
        const statusLabels = {
            pending: "Đang chờ",
            confirmed: "Đã xác nhận",
            preparing: "Đang chuẩn bị",
            delivering: "Đang giao hàng",
            completed: "Hoàn thành",
            canceled: "Đã hủy",
        };
        return (
            <Tag
                value={statusLabels[rowData.status]}
                severity={statusColors[rowData.status] || "secondary"}
            />
        );
    };

    // 🔹 Hiển thị sản phẩm kiểu giỏ hàng mobile, ảnh nhỏ
    const productsTemplate = (order) => (
        <div className="flex flex-col gap-3">
            {order.products?.map((p, i) => (
                <div
                    key={i}
                    className="flex items-center gap-3 p-2 border-b border-gray-200"
                >
                    {/* Ảnh sản phẩm bé xíu */}
                    <img
                        src={p.image_url} // link Cloudinary
                        alt={p.product_name}
                        className="w-4 h-4 object-cover rounded"
                    />

                    {/* Thông tin sản phẩm */}
                    <div className="flex-1 flex flex-col">
                        <span className="font-medium text-gray-800 text-sm">{p.product_name}</span>
                        <div className="flex gap-3 text-gray-600 text-xs mt-0.5">
                            <span>SL: <strong>{p.quantity}</strong></span>
                            <span>Giá: <strong>{parseFloat(p.price).toLocaleString()}đ</strong></span>
                            <span>Thành tiền: <strong>{(p.quantity * parseFloat(p.price)).toLocaleString()}đ</strong></span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );


    // 🔹 Lọc theo ngày
    const filteredOrders = orders.filter((order) => {
        if (!dateRange || dateRange.length !== 2) return true;
        const orderDate = new Date(order.created_at);
        return orderDate >= dateRange[0] && orderDate <= dateRange[1];
    });

    // 🔹 Xuất CSV
    const exportCSV = () => {
        const csv = orders.map((o) => ({
            ID: o.order_id,
            Tên: o.customer_name,
            SDT: o.customer_phone,
            Tổng: o.total_amount,
            TrạngThái: o.status,
        }));
        const csvContent =
            "data:text/csv;charset=utf-8," +
            ["ID,Tên,SDT,Tổng,TrạngThái"]
                .concat(csv.map((r) => `${r.ID},${r.Tên},${r.SDT},${r.Tổng},${r.TrạngThái}`))
                .join("\n");
        saveAs(new Blob([decodeURIComponent(encodeURI(csvContent))]), "orders.csv");
    };

    // 🔹 Xuất Excel
    const exportExcel = () => {
        const worksheet = XLSX.utils.json_to_sheet(orders);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Orders");
        XLSX.writeFile(workbook, "orders.xlsx");
    };

    // 🔹 In hóa đơn
    const handlePrint = useReactToPrint({ content: () => printRef.current });

    // 🔹 Mở dialog chi tiết đơn và lấy sản phẩm
    const openDialog = async (order) => {
        try {
            // API trả sẵn chi tiết sản phẩm trong order
            const orderDetails = await orderService.getOrderDetails(order.order_id);

            setSelectedOrder(orderDetails); // orderDetails.products đã có đầy đủ
            setOrderDialog(true);
        } catch (error) {
            toast.current.show({
                severity: "error",
                summary: "Lỗi",
                detail: "Không thể tải chi tiết sản phẩm",
                life: 3000,
            });
        }
    };

    // 🔹 Header toolbar
    const header = (
        <div className="flex flex-column md:flex-row md:justify-content-between md:align-items-center gap-2">
            <h5 className="m-0">Quản lý đơn hàng</h5>
            <div className="flex gap-2">
                <Calendar
                    value={dateRange}
                    onChange={(e) => setDateRange(e.value)}
                    selectionMode="range"
                    placeholder="Chọn khoảng ngày"
                    readOnlyInput
                />
                <span className="p-input-icon-left">
                    <i className="pi pi-search" />
                    <InputText
                        type="search"
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        placeholder="Tìm kiếm..."
                    />
                </span>
            </div>
        </div>
    );

    // 🔹 Footer dialog
    const dialogFooter = (
        <div className="flex justify-content-end gap-2">
            <Button label="In hóa đơn" icon="pi pi-print" className="p-button-success" onClick={handlePrint} />
            <Button label="Đóng" icon="pi pi-times" className="p-button-secondary" onClick={() => setOrderDialog(false)} />
        </div>
    );

    return (
        <div className="card">
            <Toast ref={toast} />

            <Toolbar
                className="mb-4"
                left={() => (
                    <div className="flex gap-2">
                        <Button label="Xuất CSV" icon="pi pi-file" className="p-button-help" onClick={exportCSV} />
                        <Button label="Xuất Excel" icon="pi pi-file-excel" className="p-button-success" onClick={exportExcel} />
                    </div>
                )}
            />

            <DataTable
                value={filteredOrders}
                paginator
                rows={10}
                dataKey="order_id"
                header={header}
                globalFilter={globalFilter}
                responsiveLayout="scroll"
                className="shadow-md rounded-lg"
            >
                <Column field="order_id" header="Mã đơn" sortable />
                <Column field="customer_name" header="Tên khách hàng" sortable />
                <Column field="customer_phone" header="Số điện thoại" />

                {/* Tổng tiền định dạng VN */}
                <Column
                    field="total_amount"
                    header="Tổng tiền"
                    sortable
                    body={(rowData) => (
                        <span className="font-semibold text-green-600">
                            {new Intl.NumberFormat('vi-VN').format(rowData.total_amount)}đ
                        </span>
                    )}
                />

                {/* Trạng thái: badge + dropdown */}
                <Column
                    header="Trạng thái"
                    body={(rowData) => {
                        const statusColors = {
                            pending: "warning",
                            confirmed: "info",
                            preparing: "primary",
                            delivering: "primary",
                            completed: "success",
                            canceled: "danger",
                        };
                        const statusLabels = {
                            pending: "Đang chờ",
                            confirmed: "Đã xác nhận",
                            preparing: "Đang chuẩn bị",
                            delivering: "Đang giao hàng",
                            completed: "Hoàn thành",
                            canceled: "Đã hủy",
                        };

                        return (
                            <div className="flex items-center gap-2">
                                <Tag
                                    value={statusLabels[rowData.status]}
                                    severity={statusColors[rowData.status] || "secondary"}
                                />
                                <select
                                    value={rowData.status}
                                    onChange={async (e) => {
                                        const newStatus = e.target.value;
                                        try {
                                            await orderService.updateOrderStatus(rowData.order_id, newStatus);
                                            setOrders((prev) =>
                                                prev.map((o) =>
                                                    o.order_id === rowData.order_id ? { ...o, status: newStatus } : o
                                                )
                                            );
                                            toast.current.show({
                                                severity: "success",
                                                summary: "Thành công",
                                                detail: `Cập nhật trạng thái: ${statusLabels[newStatus]}`,
                                                life: 2000,
                                            });
                                        } catch (err) {
                                            toast.current.show({
                                                severity: "error",
                                                summary: "Lỗi",
                                                detail: "Cập nhật trạng thái thất bại",
                                                life: 3000,
                                            });
                                        }
                                    }}
                                    className="border rounded p-1 text-sm"
                                >
                                    {Object.entries(statusLabels).map(([key, label]) => (
                                        <option key={key} value={key}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        );
                    }}
                />

                {/* Nút xem chi tiết */}
                <Column
                    header="Chi tiết"
                    body={(rowData) => (
                        <Button
                            label="Xem"
                            icon="pi pi-eye"
                            className="p-button-text p-button-info"
                            onClick={() => openDialog(rowData)}
                        />
                    )}
                />
            </DataTable>

            <Dialog
                visible={orderDialog}
                style={{ width: "50vw" }}
                header="Chi tiết đơn hàng"
                modal
                footer={dialogFooter}
                onHide={() => setOrderDialog(false)}
            >
                <div ref={printRef}>
                    {selectedOrder && (
                        <div>
                            <h4>Khách hàng: {selectedOrder.customer_name}</h4>
                            <p>📞 {selectedOrder.customer_phone}</p>
                            <p>🏠 Địa chỉ: {selectedOrder.customer_address}</p>   {/* thêm dòng này */}
                            <p>💰 Tổng tiền: {new Intl.NumberFormat('vi-VN').format(selectedOrder.total_amount)}đ</p>
                            <p>🕒 Thời gian đặt: {new Date(selectedOrder.created_at).toLocaleString('vi-VN', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit',
                                second: '2-digit',
                                hour12: false
                            })}</p>
                            <h5>Sản phẩm:</h5>
                            {productsTemplate(selectedOrder)}
                        </div>
                    )}
                </div>
            </Dialog>
        </div>
    );
}
