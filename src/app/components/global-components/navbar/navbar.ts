import { Component } from '@angular/core';
import { SearchBar} from './search-bar/search-bar';
import { CartIcon } from './cart-icon/cart-icon';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-navbar',
  imports: [SearchBar,CartIcon,RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

}


