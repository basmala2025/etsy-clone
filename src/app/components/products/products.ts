import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../services/product-service/products-service';
import { Products } from '../products/products.model';
import { MproductCard } from '../mproduct-card/mproduct-card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
  imports: [MproductCard, CommonModule]
})
export class ProductsComponent implements OnInit {
  products: Products[] = [];
  category!: string;

  private route = inject(ActivatedRoute);
  private productService = inject(ProductsService);

  ngOnInit(): void {
  this.route.queryParams.subscribe((params) => {
    console.log('queryParams:', params);

    this.category = params['categoryId'];

    if (this.category) {
      this.productService.getProductsBySubCategory(this.category).subscribe({
        next: (response: any) => {
          this.products = response.data?.products || response;
          console.log('Products:', this.products);
        },
        error: (error) => {
          console.error('Error fetching products:', error);
        }
      });
    }
  });
}
}
