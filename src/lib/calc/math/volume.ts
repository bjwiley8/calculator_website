import { VolumeInput, VolumeOutput } from '../schemas';

export function computeVolume(input: VolumeInput): VolumeOutput {
  const { shape, length, width, height, radius, side } = input;

  switch (shape) {
    case 'cube':
      if (!side) {
        throw new Error('Side length is required for cube');
      }
      if (side <= 0) {
        throw new Error('Side length must be positive');
      }
      return {
        volume: side * side * side,
        surfaceArea: 6 * side * side,
        shape: 'Cube'
      };

    case 'sphere':
      if (!radius) {
        throw new Error('Radius is required for sphere');
      }
      if (radius <= 0) {
        throw new Error('Radius must be positive');
      }
      return {
        volume: (4/3) * Math.PI * radius * radius * radius,
        surfaceArea: 4 * Math.PI * radius * radius,
        shape: 'Sphere'
      };

    case 'cylinder':
      if (!radius || !height) {
        throw new Error('Radius and height are required for cylinder');
      }
      if (radius <= 0 || height <= 0) {
        throw new Error('Radius and height must be positive');
      }
      return {
        volume: Math.PI * radius * radius * height,
        surfaceArea: 2 * Math.PI * radius * (radius + height),
        shape: 'Cylinder'
      };

    case 'cone':
      if (!radius || !height) {
        throw new Error('Radius and height are required for cone');
      }
      if (radius <= 0 || height <= 0) {
        throw new Error('Radius and height must be positive');
      }
      const slantHeight = Math.sqrt(radius * radius + height * height);
      return {
        volume: (1/3) * Math.PI * radius * radius * height,
        surfaceArea: Math.PI * radius * (radius + slantHeight),
        shape: 'Cone'
      };

    case 'rectangular-prism':
      if (!length || !width || !height) {
        throw new Error('Length, width, and height are required for rectangular prism');
      }
      if (length <= 0 || width <= 0 || height <= 0) {
        throw new Error('Length, width, and height must be positive');
      }
      return {
        volume: length * width * height,
        surfaceArea: 2 * (length * width + length * height + width * height),
        shape: 'Rectangular Prism'
      };

    default:
      throw new Error('Invalid shape');
  }
}
