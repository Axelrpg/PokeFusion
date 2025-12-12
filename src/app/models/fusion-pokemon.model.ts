export interface FusionPokemonModel {
    name: string;
    types: string[];
    stats: {
        stat: string;
        value: number;
    }[];
    moves: string[];
}
