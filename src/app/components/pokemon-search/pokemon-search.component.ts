import { ChangeDetectorRef, Component } from '@angular/core';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonModel } from '../../models/pokemon.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pokemon-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pokemon-search.component.html',
  styleUrl: './pokemon-search.component.css',
})
export class PokemonSearchComponent {
  query = '';
  allPokemon: PokemonModel[] = [];
  allPokemonNames: string[] = [];
  pokemonSearchResult: PokemonModel | null = null;
  suggestions: string[] = [];

  constructor(
    private pokemonService: PokemonService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.pokemonService.getAllPokemon().subscribe((resp: any) => {
      this.allPokemonNames = resp.results.map((p: any) => p.name);
    });
  }

  onSearchChange() {
    const text = this.query.toLowerCase().trim();

    if (text.length === 0) {
      this.suggestions = [];
      return;
    }

    this.suggestions = this.allPokemonNames
      .filter(name => name.toLowerCase().includes(text))
      .slice(0, 5); // solo 5 sugerencias
  }

  selectSuggestion(name: string) {
    this.query = name;
    this.suggestions = [];

    this.pokemonService.getPokemonByName(name).subscribe((pokemon => {
      this.pokemonSearchResult = pokemon;
      this.cdr.detectChanges();
    }));
  }
}
