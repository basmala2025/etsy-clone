import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart-icon',
  standalone: true,
  imports: [RouterLink,CommonModule],
  templateUrl: './cart-icon.html',
  styleUrls: ['./cart-icon.css']
})
export class CartIcon {
  cartItems = 10; 
}
