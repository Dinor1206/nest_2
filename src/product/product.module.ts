import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { AuthModule } from '../auth/auth.module'; // <-- qo'shildi

@Module({
  imports: [AuthModule], // <-- muammo shu bilan hal bo‘ladi
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule {}
