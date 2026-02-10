import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly pageTitle = signal('Smart Recipe Box');
}

@Component({
  selector: 'app-my-button',
  standalone: true,
  template: `<button (click)="LogMessage()">Click me</button>`,
  styleUrls: ['./app.scss']
})
export class MyButton {
  LogMessage(): void {
    console.log('Button clicked!');
  }
}