export const techIconNames = [
  'react',
  'typescript',
  'javascript',
  'vue',
  'laravel',
  'spring',
  'node',
  'database',
  'cloud',
  'docker',
  'git',
  'code',
  'api',
  'performance',
  'testing',
  'mobile',
  'book',
  'chat'
] as const;

export type TechIconName = (typeof techIconNames)[number];
