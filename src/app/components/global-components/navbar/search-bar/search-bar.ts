import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-search-bar',
  imports: [FormsModule,RouterLink],
  standalone: true,
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css'
})
export class SearchBar {
searchTerm: string = '';

  handleSearch() {
    console.log('Searching for:', this.searchTerm);
  }
}
