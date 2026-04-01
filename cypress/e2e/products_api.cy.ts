import oductsAPIService fr '../services/ProductsAPIService';

 * Test suite for the /products API endpoint.
 * This suite covers the full CRUD (Create, Read, Update, Delete) lifecycle of a product.
 */
describe('Products API CRUD Lifecycle', () => {
    // -- Test Setup --
    // This block runs once before any tests in this suite.
    before(function () {
        // Use `function` to enable the `this` context for sharing data.
        // Initialize service and chain all async setup operations.
        this.productsService = new ProductsAPIService(Cypress.config('practiceApi'));
        // This ensures all async setup is chained and completes before tests run.
        cy.fixture('product').then((productData) => {
            this.testProductData = productData;
            return cy.env('apiUsername');
        }).then((username) => {
            return cy.env('apiPassword').then((password) => {
                return { username, password };
        }).then((creds) => {
            r
        });
    });

    // -- Test Cases --

    it('1. [POST] should create a new product', function () {
        // Test Strategy: Send a POST request with valid data and a token.
        // Assert that the response is successful and contains the new product's ID.
        this.productsService.createProduct(this.testProductData, this.authToken).then((response) => {
            expect(response.status).to.eq(201); // 201 Created
            expect(response.body).to.have.property('id');
            
            // Store the new product's ID for use in subsequent tests.
            this.newProductId = response.body.id;
        });
    });

    it('2. [GET] should retrieve the newly created product by ID', function () {
        // Test Strategy: Use the ID from the previous test to fetch the product.
        // Assert that the response is successful and the returned data matches our test data.
        this.productsService.getProductById(this.newProductId).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal(this.testProductData.name);
            expect(response.body.price).to.equal(this.testProductData.price);
        });
    });

    // Note: The practice API does not currently support PUT /products/{id}, so this test is skipped.
    it('3. [PUT] should update the product', function () {
        // Test Strategy: Update the created product with a new name.
        // Assert that the response is successful and the name is updated.
        const updatedProductData = { ...this.testProductData, name: 'Gemini Screwdriver Pro' };

        this.productsService.updateProduct(this.newProductId, updatedProductData, this.authToken).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal('Gemini Screwdriver Pro');
        });
    });

    it('4. [GET] should retrieve the updated product', function () {
        // Test Strategy: Fetch the product again to confirm the update persisted.
        this.productsService.getProductById(this.newProductId).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal('Gemini Screwdriver Pro');
        });
    });

    it('5. [DELETE] should delete the newly created product', function () {
        // Test Strategy: Use the product ID and token to send a DELETE request.
        // Assert that the response indicates successful deletion (status 204).
        this.productsService.deleteProduct(this.newProductId, this.authToken).then((response) => {
            expect(response.status).to.eq(204); // 204 No Content
        });
    });

    it('6. [GET] should fail to retrieve the deleted product', function () {
        // Test Strategy: Attempt to fetch the product that was just deleted.
        // Assert that the API returns a 404 Not Found status code.
        this.productsService.getDeletedProduct(this.newProductId).then((response) => {
            expect(response.status).to.eq(404);
        });
    });
});