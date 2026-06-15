import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // GET /products/available  ← harus sebelum /:id agar tidak bertabrakan
  @Get('available')
  findAvailable() {
    const data = this.productsService.findAvailable();
    return {
      success: true,
      message: 'Produk tersedia berhasil diambil',
      total: data.length,
      data,
    };
  }

  // GET /products/category/:category
  @Get('category/:category')
  findByCategory(@Param('category') category: string) {
    const data = this.productsService.findByCategory(category);
    return {
      success: true,
      message: `Produk dengan kategori "${category}" berhasil diambil`,
      total: data.length,
      data,
    };
  }

  // GET /products
  @Get()
  findAll() {
    const data = this.productsService.findAll();
    return {
      success: true,
      message: 'Semua produk berhasil diambil',
      total: data.length,
      data,
    };
  }

  // GET /products/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    const data = this.productsService.findOne(id);
    return {
      success: true,
      message: `Produk dengan ID ${id} berhasil diambil`,
      data,
    };
  }

  // POST /products
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateProductDto) {
    const data = this.productsService.create(dto);
    return {
      success: true,
      message: 'Produk baru berhasil ditambahkan',
      data,
    };
  }

  // PUT /products/:id
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProductDto,
  ) {
    const data = this.productsService.update(id, dto);
    return {
      success: true,
      message: `Produk dengan ID ${id} berhasil diupdate`,
      data,
    };
  }

  // DELETE /products/:id
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    const result = this.productsService.remove(id);
    return {
      success: true,
      ...result,
    };
  }
}
