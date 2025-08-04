// Aligned with IDs of pokemon colours from PokeAPI
export enum Colour {
  BLACK = 1,
  BLUE,
  BROWN,
  GRAY,
  GREEN,
  PINK,
  PURPLE,
  RED,
  WHITE,
  YELLOW,
}

export const isColour = (value: string | number): value is Colour => {
  return value in Colour;
};

export const colourLabels: Record<Colour, string> = {
  [Colour.BLACK]: 'black',
  [Colour.BLUE]: 'blue',
  [Colour.BROWN]: 'brown',
  [Colour.GRAY]: 'gray',
  [Colour.GREEN]: 'green',
  [Colour.PINK]: 'pink',
  [Colour.PURPLE]: 'purple',
  [Colour.RED]: 'red',
  [Colour.WHITE]: 'white',
  [Colour.YELLOW]: 'yellow',
};

export const getColourLabel = (value: string | number) => {
  if (isColour(value)) {
    return colourLabels[value];
  }
  return null;
};
