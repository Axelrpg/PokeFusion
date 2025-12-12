import { Injectable } from '@angular/core';
import { FusionPokemonModel } from '../models/fusion-pokemon.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  private _favorites = new BehaviorSubject<FusionPokemonModel[]>(this.loadFavorites());
  favorites$ = this._favorites.asObservable();

  private loadFavorites(): FusionPokemonModel[] {
    if (typeof window !== 'undefined' && window.localStorage) {
      return JSON.parse(localStorage.getItem('fusionFavorites') || '[]');
    }
    return [];
  }

  getFavorites(): FusionPokemonModel[] {
    return this._favorites.value;
  }

  toggleFavorite(pokemon: FusionPokemonModel) {
    const favs = [...this._favorites.value];
    const index = favs.findIndex(p => p.name === pokemon.name);

    if (index >= 0) {
      favs.splice(index, 1);
    } else {
      favs.push(pokemon);
    }

    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('fusionFavorites', JSON.stringify(favs));
    }

    this._favorites.next(favs);
  }
}
