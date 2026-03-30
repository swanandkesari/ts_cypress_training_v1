describe('Practice Software Testing API', () => {
    let apiBaseUrl: string;

    before(() => {
        // Load the API base URL from the urls.json fixture
        cy.fixture('urls').then((urls) => {
            apiBaseUrl = urls.practiceApi;
        });
    });

    context('Products Endpoint', () => {
        it('GET /products - should return a list of products', () => {
            cy.request({
                method: 'GET',
                url: `${apiBaseUrl}/products`
            }).then((response) => {
                // Assert the status code is 200 (OK)
                expect(response.status).to.eq(200);

                // The response is paginated, so the body is an object containing a 'data' array
                expect(response.body).to.be.an('object');
                expect(response.body).to.have.property('data');
                expect(response.body.data).to.be.an('array').and.not.be.empty;

                // Assert the structure of the first product in the array
                const firstProduct = response.body.data[0];
                expect(firstProduct).to.have.property('id');
                expect(firstProduct).to.have.property('name');
                expect(firstProduct).to.have.property('price');
                expect(firstProduct).to.have.property('is_location_offer');
                
                // You can also assert data types
                expect(firstProduct.name).to.be.a('string');
                expect(firstProduct.price).to.be.a('number');
            });
        });
    });
});