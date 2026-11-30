import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

export default [
  {
    ignores: ['outreach/pipelines/**'],
  },
  ...nextVitals,
  ...nextTypescript,
  {
    rules: {
      'react/display-name': 'off',
    },
  },
];
