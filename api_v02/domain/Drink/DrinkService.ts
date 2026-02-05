const BEER_API_URL:string = 'https://api.openbrewerydb.org/v1/breweries'

export default class DrinkService {
    async getBeer(){
        const result = await fetch(BEER_API_URL)
        if(!result.ok) throw new Error('no fetch')
        
        const data = await result.json();
        console.log('beer:', data)
        return data;
    }
}