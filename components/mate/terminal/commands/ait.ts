import type { Command } from '../types/commands';
import { projects } from './navigation';

export const aitCommand: Command = {
  name: 'ait',
  description: 'Explore my digital alter ego',
  handler: () => ({ links: projects.filter((project) => project.name === 'AIt') }),
};
