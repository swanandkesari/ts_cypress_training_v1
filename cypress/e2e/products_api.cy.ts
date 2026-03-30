import { ProductsAPIService } from '../services/ProductsAPIService';

/**
 * Test suite for the /products API endpoint.
 * This suite covers the full CRUD (Create, Read, Update, Delete) lifecycle of a product.
 */
describe('Products API CRUD Lifecycle', () => {
    let productsService: ProductsAPIService;
    let authToken: string;
    let newProductId: string;
    let testProductData: any;

    // -- Test Setup --
    // This block runs once before any tests in this suite.
    before(() => {
        // Load base URL and product data from fixtures.
        cy.fixture('urls').then((urls) => {
            productsService = new ProductsAPIService(urls.practiceApi);
        });
        cy.fixture('product').then((product) => {
            testProductData = product;
        });

        // Use the custom command to get an auth token.
        // Note: In a real project, credentials should come from environment variables or secrets.
        cy.getAuthToken('admin@practicesoftwaretesting.com', 'welcome01').then((token) => {
            authToken = token;
        });
    });

    // -- Test Cases --

    it('1. [POST] should create a new product', () => {
        // Test Strategy: Send a POST request with valid data and a token.
        // Assert that the response is successful and contains the new product's ID.
        productsService.createProduct(testProductData, authToken).then((response) => {
            expect(response.status).to.eq(201); // 201 Created
            expect(response.body).to.have.property('id');
            
            // Store the new product's ID for use in subsequent tests.
            newProductId = response.body.id;
        });
    });

    it('2. [GET] should retrieve the newly created product by ID', () => {
        // Test Strategy: Use the ID from the previous test to fetch the product.
        // Assert that the response is successful and the returned data matches our test data.
        productsService.getProductById(newProductId).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal(testProductData.name);
            expect(response.body.price).to.equal(testProductData.price);
        });
    });

    // Note: The practice API does not currently support PUT /products/{id}, so this test is skipped.
    it('3. [PUT] should update the product', () => {
        // Test Strategy: Update the created product with a new name.
        // Assert that the response is successful and the name is updated.
        const updatedProductData = { ...testProductData, name: 'Gemini Screwdriver Pro' };

        productsService.updateProduct(newProductId, updatedProductData, authToken).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal('Gemini Screwdriver Pro');
        });
    });

    it('4. [GET] should retrieve the updated product', () => {
        // Test Strategy: Fetch the product again to confirm the update persisted.
        productsService.getProductById(newProductId).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal('Gemini Screwdriver Pro');
        });
    });

    it('5. [DELETE] should delete the newly created product', () => {
        // Test Strategy: Use the product ID and token to send a DELETE request.
        // Assert that the response indicates successful deletion (status 204).
        productsService.deleteProduct(newProductId, authToken).then((response) => {
            expect(response.status).to.eq(204); // 204 No Content
        });
    });

    it('6. [GET] should fail to retrieve the deleted product', () => {
        // Test Strategy: Attempt to fetch the product that was just deleted.
        // Assert that the API returns a 404 Not Found status code.
        productsService.getDeletedProduct(newProductId).then((response) => {
            expect(response.status).to.eq(404);
        });
    });
});