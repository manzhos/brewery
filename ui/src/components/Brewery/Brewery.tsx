import { useState, useEffect, useCallback } from 'react';

export function Brewery() {
    const [breweries, setBreweries] = useState<Brewery[]>([]);

    const [query, setQuery] = useState<BreweryQueryParams>({
        page: 1,
        per_page: 10,
    })

    type Brewery = {
        id: string
        name: string
        brewery_type: string
        city: string
        country: string
    }

    type BreweryQueryParams = {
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

    function buildQuery(params: BreweryQueryParams): string {
        const search = new URLSearchParams()

        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined) {
                search.set(key, String(value))
            }
        })

        const qs = search.toString()
        return qs ? `?${qs}` : ''
    }

    async function fetchBreweries(params: BreweryQueryParams) {
        const response = await fetch('/api/breweries' + buildQuery(params))

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`)
        }

        const data: Brewery[] = await response.json()
        setBreweries(data)
    }


    useEffect(() => {
        fetchBreweries(query)
    }, [query])


    return (
        <div>
            <h3>Welcome to the Brewery Component!</h3>
            <ul>
                {breweries.map((brewery) => (
                    <li key={brewery.id} style={{ textAlign: 'left' }}>{brewery.name} - {brewery.brewery_type} - {brewery.city}, {brewery.country}</li>
                ))}
            </ul>
            <div>
                <button onClick={() => setQuery({...query, page: Math.max((query.page || 1) - 1, 1)})}>{'<'}</button>
                <input
                    type="number"
                    value={query.page}
                    onChange={(e) => setQuery({...query, page: Number(e.target.value)})}
                    placeholder="Page"
                    style={{ width: '40px', fontSize: '16px' }}
                />
                <button onClick={() => setQuery({...query, page: (query.page || 1) + 1})}>{'>'}</button>
                <input
                    type="number"
                    value={query.per_page}
                    onChange={(e) => setQuery({...query, per_page: Number(e.target.value)})}
                    placeholder="Per Page"
                    style={{ width: '40px', fontSize: '16px' }}
                />
            </div>
        </div>
    )
}