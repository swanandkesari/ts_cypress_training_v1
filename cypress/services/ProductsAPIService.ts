export default class ProductsAPIService {
    private baseUrl: string;

    constructor(baseUrl: string) {
        this.baseUrl = baseUrl;
    }

    createProduct(productData: any, token: string) {
        return cy.request({
            method: 'POST',
            url: `${this.baseUrl}/products`,
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: productData,
            failOnStatusCode: false
        });
    }

    getProductById(productId: string) {
        return cy.request({
            method: 'GET',
            url: `${this.baseUrl}/products/${productId}`,
            failOnStatusCode: false
        });
    }

    updateProduct(productId: string, updatedData: any, token: string) {
        return cy.request({
            method: 'PUT',
            url: `${this.baseUrl}/products/${productId}`,
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: updatedData,
            failOnStatusCode: false
        });
    }

    deleteProduct(productId: string, token: string) {
        return cy.request({
            method: 'DELETE',
            url: `${this.baseUrl}/products/${productId}`,
            headers: {
                Authorization: `Bearer ${token}`
            },
            failOnStatusCode: false
        });
    }

    getDeletedProduct(productId: string) {
        return cy.request({
            method: 'GET',
            url: `${this.baseUrl}/products/${productId}`,
            failOnStatusCode: false
        });
    }
}