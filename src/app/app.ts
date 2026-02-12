import { Component, signal, computed } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root', 
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  imports: [RouterOutlet, RouterLink],
})
export class App {
  protected readonly pageTitle = signal('Smart Recipe Box'); 
}