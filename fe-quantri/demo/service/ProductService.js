// /demo/service/ProductService.js

const API_BASE_URL = 'http://localhost:3001';

export class ProductService {
    async getProducts() {
        try {
            const response = await fetch(`${API_BASE_URL}/productss`);
            if (!response.ok) throw new Error('Không thể lấy danh sách sản phẩm');
            return await response.json();
        } catch (error) {
            console.error('Lỗi khi lấy danh sách sản phẩm:', error);
            throw error;
        }
    }

    async getCategories() {
        try {
            const response = await fetch(`${API_BASE_URL}/categoriess`);
            if (!response.ok) throw new Error('Không thể lấy danh sách danh mục');
            return await response.json();
        } catch (error) {
            console.error('Lỗi khi lấy danh sách danh mục:', error);
            throw error;
        }
    }

    async _handleResponse(response) {
        const responseText = await response.text();
        if (!response.ok) {
            try {
                const errorData = JSON.parse(responseText);
                throw new Error(errorData.sqlMessage || errorData.message || 'Lỗi từ server');
            } catch (e) {
                throw new Error(responseText || 'Lỗi không xác định từ server');
            }
        }
        try {
            return JSON.parse(responseText);
        } catch (e) {
            return { success: true, message: responseText };
        }
    }

    async createProduct(product) {
        try {
            const response = await fetch(`${API_BASE_URL}/productss`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(product),
            });
            return await this._handleResponse(response);
        } catch (error) {
            console.error('Lỗi khi tạo sản phẩm:', error);
            throw error;
        }
    }

    async updateProduct(productId, productData) {
        try {
            const response = await fetch(`${API_BASE_URL}/productss/${productId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productData),
            });
            return await this._handleResponse(response);
        } catch (error) {
            console.error('Lỗi khi cập nhật sản phẩm:', error);
            throw error;
        }
    }

    async deleteProduct(id) {
        try {
            const response = await fetch(`${API_BASE_URL}/productss/${id}`, { method: 'DELETE' });
            if (!response.ok) throw new Error('Không thể xóa sản phẩm');
            return response.ok;
        } catch (error) {
            console.error('Lỗi khi xóa sản phẩm:', error);
            throw error;
        }
    }
}
