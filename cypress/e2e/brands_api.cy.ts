import BrandsAPIService from '../services/BrandsAPIService';

/**
 * Test suite for the /brands API endpoint.
 * This suite covers the full CRUD (Create, Read, Update, Delete) lifecycle of a brand.
 */
describe('Brands API CRUD Lifecycle', () => {
    // -- Test Setup --
    before(function () {
        // Use `function` to enable the `this` context for sharing data.
        // Initialize service and chain all async setup operations.
        this.brandsService = new BrandsAPIService(Cypress.config('practiceApi'));
        // This ensures all async setup is chained and completes before tests run.
        cy.fixture('brand').then((brandData) => {
            this.testBrandData = brandData;
            return cy.env('apiUsername');
        }).then((username) => {
            return cy.env('apiPassword').then((password) => {
                return { username, password };
            });
        }).then((creds) => {
            return cy.getAuthToken(creds.username, creds.password);
        }).then((token) => {
            this.authToken = token;
        });
    });

    // -- Test Cases --

    it('1. [POST] should create a new brand', function () {
        // Test Strategy: Send a POST request with valid data and a token.
        // Assert that the response is successful and contains the new brand's ID.
        this.brandsService.createBrand(this.testBrandData, this.authToken).then((response) => {
            expect(response.status).to.eq(201);
            expect(response.body).to.have.property('id');
            this.newBrandId = response.body.id;
        });
    });

    it('2. [GET] should retrieve the newly created brand by ID', function () {
        // Test Strategy: Use the ID from the previous test to fetch the brand.
        // Assert that the response is successful and the returned data matches our test data.
        this.brandsService.getBrandById(this.newBrandId).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal(this.testBrandData.name);
        });
    });

    it('3. [PUT] should update the brand', function () {
        // Test Strategy: Update the created brand with a new name.
        const updatedBrandData = { name: 'Gemini Professional Tools' };
        this.brandsService.updateBrand(this.newBrandId, updatedBrandData, this.authToken).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal(updatedBrandData.name);
        });
    });

    it('4. [GET] should retrieve the updated brand', function () {
        // Test Strategy: Fetch the brand again to confirm the update persisted.
        this.brandsService.getBrandById(this.newBrandId).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal('Gemini Professional Tools');
        });
    });

    it('5. [DELETE] should delete the newly created brand', function () {
        // Test Strategy: Use the brand ID and token to send a DELETE request.
        // Assert that the response indicates successful deletion (status 204).
        this.brandsService.deleteBrand(this.newBrandId, this.authToken).then((response) => {
            expect(response.status).to.eq(204);
        });
    });

    it('6. [GET] should fail to retrieve the deleted brand', function () {
        // Test Strategy: Attempt to fetch the brand that was just deleted.
        // Assert that the API returns a 404 Not Found status code.
        this.brandsService.getDeletedBrand(this.newBrandId).then((response) => {
            expect(response.status).to.eq(404);
        });
    });
});