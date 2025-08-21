import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Navbar } from './components/global-components/navbar/navbar';
import { Footer } from './components/global-components/footer/footer';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink,Navbar,Footer],
  templateUrl: './app.html',
  standalone: true,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('etsy-clone');
}
