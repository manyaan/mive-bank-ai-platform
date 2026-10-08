import { Injectable } from "@nestjs/common";

@Injectable()
export class ProductRepository {
    getProduct({ code }: { code: string }): any {
        return {
            code: 'MCID001',
            name: 'MIVE Transaction Account',
            description: 'Every day banking personal transaction account',
            rates: [],
            fees: [],
            features: []
        }
    }
}