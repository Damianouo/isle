// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs';
import eslintPluginBetterTailwindcss from 'eslint-plugin-better-tailwindcss';
import eslintParserVue from 'vue-eslint-parser';

export default withNuxt(
  {
    extends: [
      eslintPluginBetterTailwindcss.configs.recommended,
    ],
    settings: {
      'better-tailwindcss': {
        entryPoint: 'app/assets/css/main.css',
      },
    },
    files: ['**/*.vue'],
    languageOptions: {
      parser: eslintParserVue,
    },
    rules: {
      'better-tailwindcss/no-unknown-classes': [
        'warn',
        {
          detectComponentClasses: true,
        },
      ],
    },
  },
);
