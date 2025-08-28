import { Component, Input } from '@angular/core';
import { CategoryService } from '../../../services/mock-category/mock-category';
import { Category } from '../category-list/category.model';
import { Router } from '@angular/router';
@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
  imports: [],
  styleUrls: ['./product-card.css']
})
export class ProductCard {
  @Input()  category!: Category;
  @Input() routerLink: any;
  @Input() queryParams: any;

constructor(private router: Router) {}

  onCategoryClick() {
this.router.navigate(['/products'], {
      queryParams: { category: this.category._id }
    });
  }}
