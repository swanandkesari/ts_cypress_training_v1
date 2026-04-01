export default class CategoriesAPIService {
    private baseUrl: string;

    constructor(baseUrl: string) {
        this.baseUrl = baseUrl;
    }

    createCategory(categoryData: any, token: string) {
        return cy.request({
            method: 'POST',
            url: `${this.baseUrl}/categories`,
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: categoryData,
            failOnStatusCode: false
        });
    }

    getCategoryById(categoryId: string) {
        return cy.request({
            method: 'GET',
            url: `${this.baseUrl}/categories/${categoryId}`,
            failOnStatusCode: false
        });
    }

    updateCategory(categoryId: string, updatedData: any, token: string) {
        return cy.request({
            method: 'PUT',
            url: `${this.baseUrl}/categories/${categoryId}`,
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: updatedData,
            failOnStatusCode: false
        });
    }

    deleteCategory(categoryId: string, token: string) {
        return cy.request({
            method: 'DELETE',
            url: `${this.baseUrl}/categories/${categoryId}`,
            headers: {
                Authorization: `Bearer ${token}`
            },
            failOnStatusCode: false
        });
    }

    getDeletedCategory(categoryId: string) {
        return cy.request({
            method: 'GET',
            url: `${this.baseUrl}/categories/${categoryId}`,
            failOnStatusCode: false
        });
    }
}