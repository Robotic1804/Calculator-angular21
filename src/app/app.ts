import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  tittle = 'zoneless-calculator';
  protected readonly title = signal('zoneless-calculator');
  subTitle = 'Hola Mundo';

  method1() {
    console.log('Hola desde Method1')
  }
  private method2() {
    
  }

}
