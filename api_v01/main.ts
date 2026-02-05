import { BreweryService, type BreweryQueryParams } from './domain/brewery/index.js';

console.log('Fetching breweries...');

(async () => {
    const breweryService = new BreweryService()

    const params: BreweryQueryParams = {
        by_city: 'San Diego',
        by_state: 'California',
        per_page: 5,
        page: 1,
        sort: 'name:asc'
    }
    const breweries =  await breweryService.getBreweries(params);
    console.log('Breweries:', breweries)
})();

console.log('Do you know about asynchronous functions?');