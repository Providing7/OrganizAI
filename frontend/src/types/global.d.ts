// serve para o TypeScript reconhecer os elementos JSX sem precisar importar React em cada arquivo
/// <reference types="react" />
/// <reference types="react-dom" />
declare module 'react/jsx-runtime';

// permite qualquer elemento JSX sem erro de tipagem
declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}
