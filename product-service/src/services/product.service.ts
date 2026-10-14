import { Injectable } from "@nestjs/common";
import { Product } from "../types/index.js";

@Injectable()
export class ProductService {

    getAll(): Product[] {
        return [{
            id: 1244,
            code: 'PID0001',
            description: 'MIVE Every Day Account for transactions',
            name: 'MIVE Every Day Transaction Account' 
        }, {
            id: 1244,
            code: 'PID0002',
            description: 'MIVE Every Day Account for savings',
            name: 'MIVE Every Day Savings Account'
        }];
    }
}