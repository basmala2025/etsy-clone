import { Component, Input } from '@angular/core';
import { Products } from '../products/products.model';

@Component({
  selector: 'app-mproduct-card',
  imports: [],
  templateUrl: './mproduct-card.html',
  styleUrl: './mproduct-card.css'
})
export class MproductCard {
  @Input() product!: Products;
}
