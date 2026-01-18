export abstract class BaseApiService {
    constructor(
        protected readonly baseUrl: string
    ){}

    protected BuildSearchParams(params: Record<string, string | number | undefined>): URLSearchParams {
        const search = new URLSearchParams();

        Object.entries(params).forEach(([key, value]) => {
            if (value) search.set(key, String(value))
        })

        return search;
    }

    /**
     * Get a response from the API.
     *
     * @param params - Query parameters.
     * @returns Promise resolving.
     * @throws Error when the request fails.
     */
    protected async get<T>(path = '', params?: Record<string, any>): Promise<T> {
        const search = params
            ? `?${this.BuildSearchParams(params)}`
            : '';

        const response = await fetch(`${this.baseUrl}${path}${search}`, { method: 'GET' });
        if (!response.ok) throw new Error('Failed to fetch data');

        return await response.json() as Promise<T>;
    }
}