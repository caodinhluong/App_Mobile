export class DiscountService {
    API_URL = "http://localhost:3001/discountss";

    async getDiscounts() {
        const res = await fetch(this.API_URL);
        if (!res.ok) throw new Error("Không thể tải dữ liệu");
        return await res.json();
    }

    async getById(id) {
        const res = await fetch(`${this.API_URL}/${id}`);
        if (!res.ok) throw new Error("Không tìm thấy mã giảm giá");
        return await res.json();
    }

    async createDiscount(data) {
        const res = await fetch(this.API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Không thể thêm mới");
        return await res.json();
    }

    async updateDiscount(id, data) {
        const res = await fetch(`${this.API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Không thể cập nhật");
        return await res.json();
    }

    async deleteDiscount(id) {
        const res = await fetch(`${this.API_URL}/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("Không thể xóa");
        return await res.json();
    }
}
