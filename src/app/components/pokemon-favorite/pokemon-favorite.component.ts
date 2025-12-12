import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FusionPokemonModel } from '../../models/fusion-pokemon.model';
import { FavoritesService } from '../../services/favorites-service';

@Component({
  selector: 'app-pokemon-favorite',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pokemon-favorite.component.html',
  styleUrl: './pokemon-favorite.component.css',
})
export class PokemonFavoriteComponent {

  pokemons: FusionPokemonModel[] = [];

  constructor(
    private favoritesService: FavoritesService
  ) { }

  ngOnInit() {
    this.favoritesService.favorites$.subscribe(favorites => {
      this.pokemons = favorites;
    });
  }

  // Devuelve true si ya está en favoritos
  isFavorite(pokemon: FusionPokemonModel): boolean {
    const favs = JSON.parse(localStorage.getItem('fusionFavorites') || '[]');
    return favs.some((p: any) => p.name === pokemon.name);
  }

  // Añadir o quitar de favoritos
  toggleFavorite(pokemon: FusionPokemonModel) {
    this.favoritesService.toggleFavorite(pokemon);
  }
}
