import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FusionPokemonModel } from '../../models/fusion-pokemon.model';
import { PokemonModel } from '../../models/pokemon.model';
import { PokemonService } from '../../services/pokemon.service';
import { FavoritesService } from '../../services/favorites-service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-pokemon-generate',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pokemon-generate.component.html',
  styleUrl: './pokemon-generate.component.css',
})
export class PokemonGenerateComponent {
  fusionPokemon: FusionPokemonModel | null = null;
  pokemons: PokemonModel[] = [];
  allPokemonList: PokemonModel[] = [];

  constructor(
    private pokemonService: PokemonService,
    private favoritesService: FavoritesService,
    private cdr: ChangeDetectorRef,
  ) { }

  ngOnInit() {
    this.pokemonService.getAllPokemon().subscribe(pokemonList => {
      this.allPokemonList = pokemonList;
    });
  }

  generateFusion() {
    forkJoin([
      this.pokemonService.getRandomPokemon(),
      this.pokemonService.getRandomPokemon(),
      this.pokemonService.getRandomPokemon()
    ]).subscribe(([p1, p2, p3]) => {
      this.pokemons = [p1, p2, p3];
      this.fusionPokemon = this.fusePokemons(p1, p2, p3);

      // Forzar actualización de la vista
      this.cdr.markForCheck();
    });
  }

  fusePokemons(p1: PokemonModel, p2: PokemonModel, p3: PokemonModel) {
    // 1️⃣ Fusionar nombre (simple y divertido)
    const fusionName =
      p1.name.slice(0, 3) +
      p2.name.slice(1, 3) +
      p3.name.slice(-3);

    // 2️⃣ Fusionar tipos (máximo 2, sin repetidos)
    let types = [
      p1.types[0]?.type.name,
      p2.types[0]?.type.name,
      p3.types[0]?.type.name
    ].filter(Boolean); // elimina nulos

    // quitar duplicados
    types = [...new Set(types)];

    // limitar a máximo 2 tipos
    types = types.slice(0, 2);

    // 3️⃣ Fusionar stats (promedio de los 3)
    const stats = p1.stats.map((s, i) => ({
      stat: s.stat.name,
      value: Math.floor(
        (p1.stats[i].base_stat +
          p2.stats[i].base_stat +
          p3.stats[i].base_stat) / 3
      )
    }));

    // 4️⃣ Movimientos (1–2 random de cada uno)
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
}
