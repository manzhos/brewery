import DrinkService from "./DrinkService.js";

export default class DrinkController {
    private service: DrinkService

    constructor(){
        this.service = new DrinkService()
    }

    async getBeer(){
        return await this.service.getBeer()
    }
}