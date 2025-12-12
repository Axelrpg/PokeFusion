import { Component, signal } from '@angular/core';
import { Pokemon } from './components/pokemon/pokemon';

@Component({
  selector: 'app-root',
  imports: [Pokemon],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('PokeFusion');
}
