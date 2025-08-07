export default {
  extends: [
    'stylelint-config-standard',
    'stylelint-config-standard-scss',
    'stylelint-config-alphabetical-order',
  ],
  plugins: ['stylelint-scss', 'stylelint-selector-bem-pattern'],
  rules: {
    'selector-class-pattern': null,
    'no-empty-source': null,
    'plugin/selector-bem-pattern': {
      componentName: '[A-Z]+',
      componentSelectors: {
        initial: '^\\.{componentName}(?:-[a-z]+)?$',
      },
      utilitySelectors: '^\\.util-[a-z]+$',
    },
  },
  overrides: [
    {
      files: ['**/*.component.ts'],
      customSyntax: 'postcss-angular',
    },
  ],
};
