import { BrandsAPIService } from '../services/BrandsAPIService';

/**
 * Test suite for the /brands API endpoint.
 * This suite covers the full CRUD (Create, Read, Update, Delete) lifecycle of a brand.
 */
describe('Brands API CRUD Lifecycle', () => {
    let brandsService: BrandsAPIService;
    let authToken: string;
    let newBrandId: string;
    let testBrandData: any;

    // -- Test Setup --
    before(() => {
        cy.fixture('urls').then((urls) => {
            brandsService = new BrandsAPIService(urls.practiceApi);
        });
        cy.fixture('brand').then((brand) => {
            testBrandData = brand;
        });
        cy.getAuthToken('admin@practicesoftwaretesting.com', 'welcome01').then((token) => {
            authToken = token;
        });
    });

    // -- Test Cases --

    it('1. [POST] should create a new brand', () => {
        // Test Strategy: Send a POST request with valid data and a token.
        // Assert that the response is successful and contains the new brand's ID.
        brandsService.createBrand(testBrandData, authToken).then((response) => {
            expect(response.status).to.eq(201);
            expect(response.body).to.have.property('id');
            newBrandId = response.body.id;
        });
    });

    it('2. [GET] should retrieve the newly created brand by ID', () => {
        // Test Strategy: Use the ID from the previous test to fetch the brand.
        // Assert that the response is successful and the returned data matches our test data.
        brandsService.getBrandById(newBrandId).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal(testBrandData.name);
        });
    });

    it('3. [PUT] should update the brand', () => {
        // Test Strategy: Update the created brand with a new name.
        const updatedBrandData = { name: 'Gemini Professional Tools' };
        brandsService.updateBrand(newBrandId, updatedBrandData, authToken).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal(updatedBrandData.name);
        });
    });

    it('4. [GET] should retrieve the updated brand', () => {
        // Test Strategy: Fetch the brand again to confirm the update persisted.
        brandsService.getBrandById(newBrandId).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.name).to.equal('Gemini Professional Tools');
        });
    });

    it('5. [DELETE] should delete the newly created brand', () => {
        // Test Strategy: Use the brand ID and token to send a DELETE request.
        // Assert that the response indicates successful deletion (status 204).
        brandsService.deleteBrand(newBrandId, authToken).then((response) => {
            expect(response.status).to.eq(204);
        });
    });

    it('6. [GET] should fail to retrieve the deleted brand', () => {
        // Test Strategy: Attempt to fetch the brand that was just deleted.
        // Assert that the API returns a 404 Not Found status code.
        brandsService.getDeletedBrand(newBrandId).then((response) => {
            expect(response.status).to.eq(404);
        });
    });
});