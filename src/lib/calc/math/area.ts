import { AreaInput, AreaOutput } from '../schemas';

export function computeArea(input: AreaInput): AreaOutput {
  const { shape, width, height, radius, base, side } = input;

  switch (shape) {
    case 'rectangle':
      if (!width || !height) {
        throw new Error('Width and height are required for rectangle');
      }
      if (width <= 0 || height <= 0) {
        throw new Error('Width and height must be positive');
      }
      return {
        area: width * height,
        perimeter: 2 * (width + height),
        shape: 'Rectangle'
      };

    case 'square':
      if (!side) {
        throw new Error('Side length is required for square');
      }
      if (side <= 0) {
        throw new Error('Side length must be positive');
      }
      return {
        area: side * side,
        perimeter: 4 * side,
        shape: 'Square'
      };

    case 'circle':
      if (!radius) {
        throw new Error('Radius is required for circle');
      }
      if (radius <= 0) {
        throw new Error('Radius must be positive');
      }
      return {
        area: Math.PI * radius * radius,
        perimeter: 2 * Math.PI * radius,
        shape: 'Circle'
      };

    case 'triangle':
      if (!base || !height) {
        throw new Error('Base and height are required for triangle');
      }
      if (base <= 0 || height <= 0) {
        throw new Error('Base and height must be positive');
      }
      return {
        area: 0.5 * base * height,
        shape: 'Triangle'
      };

    default:
      throw new Error('Invalid shape');
  }
}
