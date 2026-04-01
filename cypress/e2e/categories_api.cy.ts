import CategoriesAPIService from '../services/CategoriesAPIService';

/**
 * Test suite for the /categories API endpoint.
 * This suite covers the full CRUD (Create, Read, Update, Delete) lifecycle of a category.
 */
describe('Categories API CRUD Lifecycle', () => {
    // -- Test Setup --
    before(function () {
        // Use `function` to enable the `this` context for sharing data.
        // Initialize service and chain all async setup operations.
        this.categoriesService = new CategoriesAPIService(Cypress.config('practiceApi'));
        // This ensures all async setup is chained and completes before tests run.
        cy.fixture('category').then((categoryData) => {
            this.testCategoryData = categoryData;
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

    it('1. [POST] should create a new category', function () {
        // Test Strategy: Send a POST request with valid data and a token.
        // Assert that the response is successful and contains the new category's ID.
        this.categoriesService.createCategory(this.testCategoryData, this.authToken).then((response) => {
            expect(response.status).to.eq(201);
            expect(response.body).to.have.property('id');
            this.newCategoryId = response.body.id;
        });
    });

    it('2. [GET] should retrieve the newly created category by ID', function () {
        // Test Strategy: Use the ID from the previous test to fetch the category.
        // Assert that the response is successful and the returned data matches our test data.
        this.categoriesService.getCategoryById(this.newCategoryId).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal(this.testCategoryData.name);
        });
    });

    it('3. [PUT] should update the category', function () {
        // Test Strategy: Update the created category with a new name.
        const updatedCategoryData = { name: 'Heavy-Duty Power Tools' };
        this.categoriesService.updateCategory(this.newCategoryId, updatedCategoryData, this.authToken).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal(updatedCategoryData.name);
        });
    });

    it('4. [GET] should retrieve the updated category', function () {
        // Test Strategy: Fetch the category again to confirm the update persisted.
        this.categoriesService.getCategoryById(this.newCategoryId).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal('Heavy-Duty Power Tools');
        });
    });

    it('5. [DELETE] should delete the newly created category', function () {
        // Test Strategy: Use the category ID and token to send a DELETE request.
        // Assert that the response indicates successful deletion (status 204).
        this.categoriesService.deleteCategory(this.newCategoryId, this.authToken).then((response) => {
            expect(response.status).to.eq(204);
        });
    });

    it('6. [GET] should fail to retrieve the deleted category', function () {
        // Test Strategy: Attempt to fetch the category that was just deleted.
        // Assert that the API returns a 404 Not Found status code.
        this.categoriesService.getDeletedCategory(this.newCategoryId).then((response) => {
            expect(response.status).to.eq(404);
        });
    });
});