abstract class Drink {
    constructor(
        public readonly id: number,
        public name: string,
        public alc: number
    ) {}
}

type BeerType = 'ipa' | 'lager' | 'porter'

export class Beer extends Drink {
    constructor(
        id: number,
        name: string,
        alc: number,
        public beerType: BeerType,
        public breweryId: number,  
    ){
        super(id, name, alc)
    }
}

type WineType = 'red' | 'white'

export class Wine extends Drink {
    constructor(
        id: number,
        name: string,
        alc: number,
        public wineType: WineType,
        public wineHouseId: number,  
    ){
        super(id, name, alc)
    }
}

