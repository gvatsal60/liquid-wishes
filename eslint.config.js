// ESLint flat config. Site script is a plain browser script in an IIFE.
const globals = {
  window: 'readonly', document: 'readonly', location: 'readonly', navigator: 'readonly',
  matchMedia: 'readonly', addEventListener: 'readonly', innerWidth: 'readonly',
  innerHeight: 'readonly', devicePixelRatio: 'readonly', requestAnimationFrame: 'readonly',
  setTimeout: 'readonly', clearTimeout: 'readonly', URLSearchParams: 'readonly',
};
module.exports = [
  {
    files: ['src/**/*.js'],
    languageOptions: {ecmaVersion: 2022, sourceType: "script", globals},
    rules: {'no-unused-vars': 'warn', eqeqeq: 'error'},
  },
  {
    files: ['tests/**/*.js', '*.js'],
    languageOptions: {
      ecmaVersion: 2022, sourceType: 'commonjs',
      globals: {require: 'readonly', module: 'writable', process: 'readonly', __dirname: 'readonly', document: 'readonly', window: 'readonly', getComputedStyle: 'readonly', navigator: 'readonly', URL: 'readonly'},
    },
    rules: {'no-unused-vars': 'warn', eqeqeq: 'error'},
  },
];
