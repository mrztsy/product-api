import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAvailable(): {
        success: boolean;
        message: string;
        total: number;
        data: import("./product.interface").Product[];
    };
    findByCategory(category: string): {
        success: boolean;
        message: string;
        total: number;
        data: import("./product.interface").Product[];
    };
    findAll(): {
        success: boolean;
        message: string;
        total: number;
        data: import("./product.interface").Product[];
    };
    findOne(id: number): {
        success: boolean;
        message: string;
        data: import("./product.interface").Product;
    };
    create(dto: CreateProductDto): {
        success: boolean;
        message: string;
        data: import("./product.interface").Product;
    };
    update(id: number, dto: UpdateProductDto): {
        success: boolean;
        message: string;
        data: import("./product.interface").Product;
    };
    remove(id: number): {
        message: string;
        success: boolean;
    };
}
