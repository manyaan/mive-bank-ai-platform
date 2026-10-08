import { Controller, Get } from "@nestjs/common";
import type { Product } from "../types/index.js";
import { ProductService } from "../services/index.js";

@Controller('products')
export class ProductController {

    constructor(private productService: ProductService){};
     
    @Get()
    async getAllProducts(): Promise<Product[]> {
        return this.productService.getAll();
    }
}