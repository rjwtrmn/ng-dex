export enum Type {
  NORMAL,
  FIRE,
  WATER,
  ELECTRIC,
  GRASS,
  ICE,
  FIGHTING,
  POISON,
  GROUND,
  FLYING,
  PSYCHIC,
  BUG,
  ROCK,
  GHOST,
  DRAGON,
  DARK,
  STEEL,
  FAIRY,
  UNKNOWN,
}

export const isType = (value: string | number): value is Type => {
  return value in Type;
};

export const typeLabels: Record<Type, string> = {
  [Type.NORMAL]: 'normal',
  [Type.FIRE]: 'fire',
  [Type.WATER]: 'water',
  [Type.ELECTRIC]: 'electric',
  [Type.GRASS]: 'grass',
  [Type.ICE]: 'ice',
  [Type.FIGHTING]: 'fighting',
  [Type.POISON]: 'poison',
  [Type.GROUND]: 'ground',
  [Type.FLYING]: 'flying',
  [Type.PSYCHIC]: 'psychic',
  [Type.BUG]: 'bug',
  [Type.ROCK]: 'rock',
  [Type.GHOST]: 'ghost',
  [Type.DRAGON]: 'dragon',
  [Type.DARK]: 'dark',
  [Type.STEEL]: 'steel',
  [Type.FAIRY]: 'fairy',
  [Type.UNKNOWN]: '???',
};

export const getTypeLabel = (value: string | number) => {
  if (isType(value)) {
    return typeLabels[value];
  }
  return null;
};

export const typeEffectivenessMatrix: number[][] = [
  // NORMAL
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0.5, 0, 1, 1, 0.5, 1],
  // FIRE
  [1, 0.5, 0.5, 1, 2, 2, 1, 1, 1, 1, 1, 2, 0.5, 1, 0.5, 1, 2, 1],
  // WATER
  [1, 2, 0.5, 1, 0.5, 1, 1, 1, 2, 1, 1, 1, 2, 1, 0.5, 1, 1, 1],
  // ELECTRIC
  [1, 1, 2, 0.5, 0.5, 1, 1, 1, 0, 2, 1, 1, 1, 1, 0.5, 1, 1, 1],
  // GRASS
  [1, 0.5, 2, 1, 0.5, 1, 1, 0.5, 2, 0.5, 1, 0.5, 2, 1, 0.5, 1, 0.5, 1],
  // ICE
  [1, 0.5, 0.5, 1, 2, 0.5, 1, 1, 2, 2, 1, 1, 1, 1, 2, 1, 0.5, 1],
  // FIGHTING
  [2, 1, 1, 1, 1, 2, 1, 0.5, 1, 0.5, 0.5, 0.5, 2, 0, 1, 2, 2, 0.5],
  // POISON
  [1, 1, 1, 1, 2, 1, 1, 0.5, 0.5, 1, 1, 1, 0.5, 0.5, 1, 1, 0, 2],
  // GROUND
  [1, 2, 1, 2, 0.5, 1, 1, 2, 1, 0, 1, 0.5, 2, 1, 1, 1, 2, 1],
  // FLYING
  [1, 1, 1, 0.5, 2, 1, 2, 1, 1, 1, 1, 2, 0.5, 1, 1, 1, 0.5, 1],
  // PSYCHIC
  [1, 1, 1, 1, 1, 1, 2, 2, 1, 1, 0.5, 1, 1, 1, 1, 0, 0.5, 1],
  // BUG
  [1, 0.5, 1, 1, 2, 1, 0.5, 0.5, 1, 0.5, 2, 1, 1, 0.5, 1, 2, 0.5, 0.5],
  // ROCK
  [1, 2, 1, 1, 1, 2, 0.5, 1, 0.5, 2, 1, 2, 1, 1, 1, 1, 0.5, 1],
  // GHOST
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 2, 1, 0.5, 1, 1],
  // DRAGON
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 0.5, 0],
  // DARK
  [1, 1, 1, 1, 1, 1, 0.5, 1, 1, 1, 2, 1, 1, 2, 1, 0.5, 1, 0.5],
  // STEEL
  [1, 0.5, 0.5, 0.5, 1, 2, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 0.5, 2],
  // FAIRY
  [1, 0.5, 1, 1, 1, 1, 2, 0.5, 1, 1, 1, 1, 1, 1, 2, 2, 0.5, 1],
];
