import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FusionPokemonModel } from '../../models/fusion-pokemon.model';
import { PokemonModel } from '../../models/pokemon.model';
import { PokemonService } from '../../services/pokemon.service';
import { FavoritesService } from '../../services/favorites-service';
import { forkJoin } from 'rxjs';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-pokemon-generate',
  standalone: true,
  imports: [CommonModule, MatSnackBarModule],
  templateUrl: './pokemon-generate.component.html',
  styleUrl: './pokemon-generate.component.css',
})
export class PokemonGenerateComponent {

  fusionPokemon: FusionPokemonModel | null = null;
  pokemons: PokemonModel[] = [];
  allPokemonList: PokemonModel[] = [];
  loading: boolean = false;

  constructor(
    private pokemonService: PokemonService,
    private favoritesService: FavoritesService,
    private cdr: ChangeDetectorRef,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit() {
    this.pokemonService.getAllPokemon().subscribe(pokemonList => {
      this.allPokemonList = pokemonList;
    });
  }

  generateFusion() {
    this.loading = true;

    forkJoin([
      this.pokemonService.getRandomPokemon(),
      this.pokemonService.getRandomPokemon(),
      this.pokemonService.getRandomPokemon()
    ]).subscribe({
      next: ([p1, p2, p3]) => {
        this.pokemons = [p1, p2, p3];
        this.fusionPokemon = this.fusePokemons(p1, p2, p3);
        this.openSnack(`¡Fusión generada: ${this.fusionPokemon.name.charAt(0).toUpperCase() + this.fusionPokemon.name.slice(1)}!`);
        this.loading = false;

        this.cdr.detectChanges();
      },
      error: (err) => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  fusePokemons(p1: PokemonModel, p2: PokemonModel, p3: PokemonModel) {
    // Fusionar nombre
    const fusionName =
      p1.name.slice(0, 3) +
      p2.name.slice(1, 3) +
      p3.name.slice(-3);

    // Fusionar tipos (máximo 2, sin repetidos)
    let types = [
      p1.types[0]?.type.name,
      p2.types[0]?.type.name,
      p3.types[0]?.type.name
    ].filter(Boolean);

    // Quitar duplicados
    types = [...new Set(types)];

    // Limitar a máximo 2 tipos
    types = types.slice(0, 2);

    // Fusionar stats (promedio de los 3)
    const stats = p1.stats.map((s, i) => ({
      stat: s.stat.name,
      value: Math.floor(
        (p1.stats[i].base_stat +
          p2.stats[i].base_stat +
          p3.stats[i].base_stat) / 3
      )
    }));

    // Movimientos (1–2 random de cada uno)
    const getRandomMove = (p: any) =>
      p.moves[Math.floor(Math.random() * p.moves.length)]?.move.name;

    const moves = [
      getRandomMove(p1),
      getRandomMove(p2),
      getRandomMove(p3)
    ].filter(Boolean);

    return {
      name: fusionName.toLowerCase(),
      types,
      stats,
      moves
    };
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

  openSnack(text: string) {
    this.snackBar.open(text, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
    });
  }
}
