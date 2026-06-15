import { Product } from './product.interface';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
export declare class ProductsService {
    private products;
    private nextId;
    findAll(): Product[];
    findOne(id: number): Product;
    findByCategory(category: string): Product[];
    findAvailable(): Product[];
    create(dto: CreateProductDto): Product;
    update(id: number, dto: UpdateProductDto): Product;
    remove(id: number): {
        message: string;
    };
}
