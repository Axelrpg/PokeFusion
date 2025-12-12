import { Component } from '@angular/core';
import { PokemonGenerateComponent } from '../pokemon-generate/pokemon-generate.component';
import { PokemonSearchComponent } from '../pokemon-search/pokemon-search.component';
import { PokemonFavoriteComponent } from '../pokemon-favorite/pokemon-favorite.component';

@Component({
  selector: 'app-pokemon',
  standalone: true,
  imports: [PokemonGenerateComponent, PokemonSearchComponent, PokemonFavoriteComponent],
  templateUrl: './pokemon.html',
  styleUrl: './pokemon.css',
})
export class Pokemon {
}
