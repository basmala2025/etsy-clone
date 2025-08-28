import { HttpClient,HttpErrorResponse  } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Products } from '../../components/products/products.model';
@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private apiUrl = 'http://localhost:3000/api/sub-category';

  constructor(private http: HttpClient) {}

  getProductsByCategory(categoryId: string): Observable<Products[]> {
    return this.http.get<Products[]>(`${this.apiUrl}?category=${categoryId}`);
  }


}

