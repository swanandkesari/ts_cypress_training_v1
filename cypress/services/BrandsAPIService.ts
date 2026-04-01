export default class BrandsAPIService {
    private baseUrl: string;

    constructor(baseUrl: string) {
        this.baseUrl = baseUrl;
    }

    createBrand(brandData: any, token: string) {
        return cy.request({
            method: 'POST',
            url: `${this.baseUrl}/brands`,
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: brandData,
            failOnStatusCode: false
        });
    }

    getBrandById(brandId: string) {
        return cy.request({
            method: 'GET',
            url: `${this.baseUrl}/brands/${brandId}`,
            failOnStatusCode: false
        });
    }

    updateBrand(brandId: string, updatedData: any, token: string) {
        return cy.request({
            method: 'PUT',
            url: `${this.baseUrl}/brands/${brandId}`,
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: updatedData,
            failOnStatusCode: false
        });
    }

    deleteBrand(brandId: string, token: string) {
        return cy.request({
            method: 'DELETE',
            url: `${this.baseUrl}/brands/${brandId}`,
            headers: {
                Authorization: `Bearer ${token}`
            },
            failOnStatusCode: false
        });
    }

    getDeletedBrand(brandId: string) {
        return cy.request({
            method: 'GET',
            url: `${this.baseUrl}/brands/${brandId}`,
            failOnStatusCode: false
        });
    }
}