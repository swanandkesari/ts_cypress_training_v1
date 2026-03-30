import { CategoriesAPIService } from '../services/CategoriesAPIService';

/**
 * Test suite for the /categories API endpoint.
 * This suite covers the full CRUD (Create, Read, Update, Delete) lifecycle of a category.
 */
describe('Categories API CRUD Lifecycle', () => {
    let categoriesService: CategoriesAPIService;
    let authToken: string;
    let newCategoryId: string;
    let testCategoryData: any;

    // -- Test Setup --
    before(() => {
        cy.fixture('urls').then((urls) => {
            categoriesService = new CategoriesAPIService(urls.practiceApi);
        });
        cy.fixture('category').then((category) => {
            testCategoryData = category;
        });
        cy.getAuthToken('admin@practicesoftwaretesting.com', 'welcome01').then((token) => {
            authToken = token;
        });
    });

    // -- Test Cases --

    it('1. [POST] should create a new category', () => {
        // Test Strategy: Send a POST request with valid data and a token.
        // Assert that the response is successful and contains the new category's ID.
        categoriesService.createCategory(testCategoryData, authToken).then((response) => {
            expect(response.status).to.eq(201);
            expect(response.body).to.have.property('id');
            newCategoryId = response.body.id;
        });
    });

    it('2. [GET] should retrieve the newly created category by ID', () => {
        // Test Strategy: Use the ID from the previous test to fetch the category.
        // Assert that the response is successful and the returned data matches our test data.
        categoriesService.getCategoryById(newCategoryId).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal(testCategoryData.name);
        });
    });

    it('3. [PUT] should update the category', () => {
        // Test Strategy: Update the created category with a new name.
        const updatedCategoryData = { name: 'Heavy-Duty Power Tools' };
        categoriesService.updateCategory(newCategoryId, updatedCategoryData, authToken).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal(updatedCategoryData.name);
        });
    });

    it('4. [GET] should retrieve the updated category', () => {
        // Test Strategy: Fetch the category again to confirm the update persisted.
        categoriesService.getCategoryById(newCategoryId).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal('Heavy-Duty Power Tools');
        });
    });

    it('5. [DELETE] should delete the newly created category', () => {
        // Test Strategy: Use the category ID and token to send a DELETE request.
        // Assert that the response indicates successful deletion (status 204).
        categoriesService.deleteCategory(newCategoryId, authToken).then((response) => {
            expect(response.status).to.eq(204);
        });
    });

    it('6. [GET] should fail to retrieve the deleted category', () => {
        // Test Strategy: Attempt to fetch the category that was just deleted.
        // Assert that the API returns a 404 Not Found status code.
        categoriesService.getDeletedCategory(newCategoryId).then((response) => {
            expect(response.status).to.eq(404);
        });
    });
});