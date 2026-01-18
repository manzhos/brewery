import type { Brewery, BreweryQueryParams } from './brewery.types.js';
import { BaseApiService } from '../../shared/infrastructure/base-api.service.js';

const BEER_API_URL:string = 'https://api.openbrewerydb.org/v1/breweries';

export class BreweryService extends BaseApiService {
    constructor(){
        super(BEER_API_URL);
    }

    /**
     * Fetches a list of breweries from OpenBreweryDB.
     *
     * @param params - Query parameters for filtering, sorting, and pagination.
     * @returns Promise resolving to an array of breweries.
     */
    getBreweries(params: BreweryQueryParams): Promise<Brewery[]> {
        return this.get<Brewery[]>('', params);
    }
}