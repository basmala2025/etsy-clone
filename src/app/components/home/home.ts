import { Component } from '@angular/core';
import { HeroBanner } from './hero-banner/hero-banner';
import { CategoryList } from './category-list/category-list';
import { ActivatedRoute } from '@angular/router';
import { Navbar } from '../global-components/navbar/navbar';
import { Footer } from '../global-components/footer/footer';

@Component({
  selector: 'app-home',
  imports: [HeroBanner,CategoryList,Navbar,Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
constructor(private route: ActivatedRoute) {
    console.log('Route params:', this.route.snapshot.params);
  }
}
