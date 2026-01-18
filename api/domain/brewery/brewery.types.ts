export interface Brewery {
    id: number | string;
    name: string;
    brewery_type: string;
    city: string
    country: string
    website_url: string | null
}


// by_city	string	no	Filter breweries by city.
// by_country	string	no	Filter breweries by country.
// by_dist	string	no	Sort results by distance from an origin point (latitude,longitude).
// by_ids	string	no	Comma-separated list of brewery IDs.
// by_name	string	no	Filter breweries by name.
// by_state	string	no	Filter breweries by full state name (no abbreviations).
// by_postal	string	no	Filter breweries by postal or ZIP code. Supports 5-digit and postal+4 formats.
// by_type	string	no	Filter by brewery type (see by_type section for valid values).
// page	integer	no	Page number for pagination. Default: 1.
// per_page	integer	no	Number of breweries per page. Default: 50. Maximum: 200.
// sort	string	no	Sort results by one or more fields using asc or desc.
export type BreweryQueryParams = {
    by_city?: string,
    by_country?: string,
    by_dist?: string,
    by_ids?: string,
    by_name?: string,
    by_state?: string,
    by_postal?: string,
    by_type?: string,
    page?: number,
    per_page?: number,
    sort?: string
}