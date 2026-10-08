import { Module } from "@nestjs/common";
import { ProductController } from "../controllers/product.controller.js";
import { ProductService } from "../services/product.service.js";

@Module({
    imports:[],
    controllers: [ProductController],
    providers: [ProductService]
})
export class ProductModule{}