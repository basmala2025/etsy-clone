import { Component, OnInit ,inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';   // 👈 لازم تضيف ده
import { CategoryService } from '../../../services/mock-category/mock-category';
import { ProductCard } from '../product-card/product-card';
import { Category } from './category.model';
@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule,ProductCard,RouterModule],
  templateUrl: './category-list.html',
  styleUrls: ['./category-list.css']
})
export class CategoryList implements OnInit {
  categories: Category[] = [];


   categoryService=inject(CategoryService)
   //After Render the component this code will be active
  ngOnInit() {

    this.categoryService.getCategories().subscribe({

      next: (res:any) => {
        //res from api
        console.log(res)
        this.categories = res.data.categories;
      },
      error: (err) => {
        console.error('Error fetching products:', err);
      }
    });
  }
}
