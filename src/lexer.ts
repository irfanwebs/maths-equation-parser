import moo from 'moo';

export const lexer = moo.compile({
  WS: /[ \t]+/,
  number: /[0-9]+(?:\.[0-9]+)?/,
  equals: '=',
  notEquals: '!=',
  plus: '+',
  minus: '-',
  multiply: '*',
  divide: '/',
  lparen: '(',
  rparen: ')',
});