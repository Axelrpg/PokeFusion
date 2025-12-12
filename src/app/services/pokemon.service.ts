import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PokemonModel } from '../models/pokemon.model';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  private maxPokemonId: number = 1010;

  constructor(
    private http: HttpClient
  ) { }

  getRandomPokemon() {
    const id = Math.floor(Math.random() * this.maxPokemonId) + 1;
    return this.http.get<PokemonModel>(`https://pokeapi.co/api/v2/pokemon/${id}`);
  }

  getPokemonByName(name: string) {
    return this.http.get<PokemonModel>(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
  }

  getAllPokemon() {
    return this.http.get<PokemonModel[]>(`https://pokeapi.co/api/v2/pokemon?limit=${this.maxPokemonId}`);
  }
}
