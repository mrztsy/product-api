"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
let ProductsService = class ProductsService {
    products = [
        {
            id: 1,
            name: 'Laptop',
            price: 10000000,
            category: 'Elektronik',
            stock: 10,
            isAvailable: true,
            createdAt: new Date(),
        },
        {
            id: 2,
            name: 'Mouse',
            price: 150000,
            category: 'Aksesoris',
            stock: 50,
            isAvailable: true,
            createdAt: new Date(),
        },
        {
            id: 3,
            name: 'Keyboard',
            price: 300000,
            category: 'Aksesoris',
            stock: 30,
            isAvailable: true,
            createdAt: new Date(),
        },
        {
            id: 4,
            name: 'Monitor',
            price: 2500000,
            category: 'Elektronik',
            stock: 15,
            isAvailable: true,
            createdAt: new Date(),
        },
        {
            id: 5,
            name: 'Headset',
            price: 500000,
            category: 'Audio',
            stock: 25,
            isAvailable: false,
            createdAt: new Date(),
        },
    ];
    nextId = 6;
    findAll() {
        return this.products;
    }
    findOne(id) {
        const product = this.products.find((p) => p.id === id);
        if (!product) {
            throw new common_1.NotFoundException(`Produk dengan ID ${id} tidak ditemukan`);
        }
        return product;
    }
    findByCategory(category) {
        return this.products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }
    findAvailable() {
        return this.products.filter((p) => p.stock > 0 && p.isAvailable === true);
    }
    create(dto) {
        const newProduct = {
            id: this.nextId++,
            ...dto,
            createdAt: new Date(),
        };
        this.products.push(newProduct);
        return newProduct;
    }
    update(id, dto) {
        const index = this.products.findIndex((p) => p.id === id);
        if (index === -1) {
            throw new common_1.NotFoundException(`Produk dengan ID ${id} tidak ditemukan`);
        }
        this.products[index] = { ...this.products[index], ...dto };
        return this.products[index];
    }
    remove(id) {
        const index = this.products.findIndex((p) => p.id === id);
        if (index === -1) {
            throw new common_1.NotFoundException(`Produk dengan ID ${id} tidak ditemukan`);
        }
        const deleted = this.products.splice(index, 1)[0];
        return { message: `Produk "${deleted.name}" berhasil dihapus` };
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)()
], ProductsService);
//# sourceMappingURL=products.service.js.map