export class ReviewService {
    API_URL = "http://localhost:3001/reviewss";

    async getReviews() {
        const res = await fetch(this.API_URL);
        if (!res.ok) throw new Error("Không thể tải danh sách đánh giá");
        return await res.json();
    }

    async getById(id) {
        const res = await fetch(`${this.API_URL}/${id}`);
        if (!res.ok) throw new Error("Không tìm thấy đánh giá");
        return await res.json();
    }

    async createReview(data) {
        const res = await fetch(this.API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Không thể thêm đánh giá");
        return await res.json();
    }

    async updateReview(id, data) {
        const res = await fetch(`${this.API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Không thể cập nhật đánh giá");
        return await res.json();
    }

    async deleteReview(id) {
        const res = await fetch(`${this.API_URL}/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("Không thể xóa đánh giá");
        return await res.json();
    }
}
