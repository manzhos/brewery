import { useState, useEffect, useCallback, useReducer } from 'react';

export function Brewery() {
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
    
    const [breweries, setBreweries] = useState<Brewery[]>([]);

    type PageNavState = {
        page:number,
        per_page:number
    }

    type PageNavAction =
        | { type: 'next' }
        | { type: 'prev' }
        | { type: 'setPage'; page: number }
        | { type: 'setPerPage'; per_page: number }

    function pageNavReducer(
        state: PageNavState,
        action: PageNavAction
    ): PageNavState {
        switch (action.type) {
            case 'next':
            return {
                ...state,
                page: state.page + 1,
            }

            case 'prev':
            return {
                ...state,
                page: Math.max(1, state.page - 1),
            }

            case 'setPage':
            return {
                ...state,
                page: action.page,
            }

            case 'setPerPage':
            return {
                ...state,
                per_page: action.per_page,
                page: 1,
            }

            default:
            return state
        }
    }

    const [query, dispatch] = useReducer(pageNavReducer, {
        page: 1,
        per_page: 10,
    })

    // const [query, setQuery] = useState<BreweryQueryParams>({
    //     page: 1,
    //     per_page: 10,
    // })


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
                <button onClick={() => dispatch({ type: 'prev' })}>{'<'}</button>
                <p>Page:{query.page}</p>
                <input
                    type="number"
                    value={query.page}
                    onChange={(e) => dispatch({ 
                        type: 'setPage',
                        page: Number(e.target.value)
                    })}
                    placeholder="Page"
                    style={{ width: '40px', fontSize: '16px' }}
                />
                <button onClick={() => dispatch({ type: 'next' })}>{'>'}</button>
                <p>Per Page:{query.per_page}</p>
                <input
                    type="number"
                    value={query.per_page}
                    onChange={(e) => dispatch({
                        type: 'setPerPage',
                        per_page: Number(e.target.value)
                    })}
                    placeholder="Per Page"
                    style={{ width: '40px', fontSize: '16px' }}
                />
            </div>
        </div>
    )
}