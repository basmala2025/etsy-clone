import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/global-components/navbar/navbar';
import { Footer } from './components/global-components/footer/footer';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductsComponent } from "./components/products/products";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Navbar,
    Footer,
    FormsModule,
    CommonModule,
    ProductsComponent
],
  templateUrl: './app.html'
})
export class App {
  searchTerm: string = '';
  cartItems = 10;
  currentYear: number;

  constructor() {
    this.currentYear = new Date().getFullYear();
  }

  handleSearch() {
    console.log('Searching for:', this.searchTerm);
  }

  ngOnInit(): void {}
}
