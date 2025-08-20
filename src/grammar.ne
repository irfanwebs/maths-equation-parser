@{%
import { lexer } from './lexer.js';
%}

@lexer lexer

main -> comparison {% id %}

comparison -> expression %equals expression {% 
  ([left, , right]) => ({ type: 'equals', left, right })
%}
| expression %notEquals expression {% 
  ([left, , right]) => ({ type: 'notEquals', left, right })
%}
| expression {% id %}

expression -> expression %plus term {% 
  ([left, , right]) => ({ type: 'add', left, right })
%}
| expression %minus term {% 
  ([left, , right]) => ({ type: 'subtract', left, right })
%}
| term {% id %}

term -> term %multiply factor {% 
  ([left, , right]) => ({ type: 'multiply', left, right })
%}
| term %divide factor {% 
  ([left, , right]) => ({ type: 'divide', left, right })
%}
| factor {% id %}

factor -> %number {% ([token]) => ({ type: 'number', value: parseFloat(token.value) }) %}
| %lparen expression %rparen {% ([, expr]) => expr %}