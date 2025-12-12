import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PokemonModel } from '../models/pokemon.model';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { catchError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  private maxPokemonId: number = 1010;

  constructor(
    private http: HttpClient,
    private snackBar: MatSnackBar
  ) { }

  getRandomPokemon() {
    const id = Math.floor(Math.random() * this.maxPokemonId) + 1;
    return this.http.get<PokemonModel>(`https://pokeapi.co/api/v2/pokemon/${id}`).pipe(
      catchError(err => {
        this.openSnack('Error al obtener Pokémon aleatorio');
        throw err;
      })
    )
  }

  getPokemonByName(name: string) {
    return this.http.get<PokemonModel>(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`).pipe(
      catchError(err => {
        this.openSnack(`Error al obtener Pokémon: ${name}`);
        throw err;
      })
    )
  }

  getAllPokemon() {
    return this.http.get<PokemonModel[]>(`https://pokeapi.co/api/v2/pokemon?limit=${this.maxPokemonId}`).pipe(
      catchError(err => {
        this.openSnack('Error al obtener la lista de Pokémon');
        throw err;
      })
    );
  }

  private openSnack(text: string) {
    this.snackBar.open(text, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
    });
  }
}
