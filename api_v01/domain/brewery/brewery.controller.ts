import type { IncomingMessage, ServerResponse } from 'node:http';
import { BreweryService } from './brewery.service.js';
import type { BreweryQueryParams } from './brewery.types.js';

export class BreweryController {
    private readonly breweryService = new BreweryService();

    async getBreweries(req: IncomingMessage, res: ServerResponse): Promise<void> {
        try {
            const url = new URL(req.url ?? '', 'http://localhost');

            const params: BreweryQueryParams = {
                by_city: url.searchParams.get('by_city') || undefined,
                by_country: url.searchParams.get('by_country') || undefined,
                by_dist: url.searchParams.get('by_dist') || undefined,
                by_ids: url.searchParams.get('by_ids') || undefined,
                by_name: url.searchParams.get('by_name') || undefined,
                by_state: url.searchParams.get('by_state') || undefined,
                by_postal: url.searchParams.get('by_postal') || undefined,
                by_type: url.searchParams.get('by_type') || undefined,
                page: url.searchParams.get('page') ? Number(url.searchParams.get('page')) : undefined,
                per_page: url.searchParams.get('per_page') ? Number(url.searchParams.get('per_page')) : undefined,
                sort: url.searchParams.get('sort') || undefined
            }

            const breweries = await this.breweryService.getBreweries(params);
            console.log('Fetched breweries:', breweries);

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(breweries));
        } catch (error) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: (error as Error).message }));
        }
    }
}