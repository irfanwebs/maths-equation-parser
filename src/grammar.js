// Generated automatically by nearley, version 2.20.1
// http://github.com/Hardmath123/nearley
function id(x) { return x[0]; }

import { lexer } from './lexer.js';

const grammar = {
    Lexer: lexer,
    ParserRules: [
    {"name": "main", "symbols": ["comparison"], "postprocess": id},
    {"name": "comparison", "symbols": ["expression", {type: "equals"}, "expression"], "postprocess":  
        ([left, , right]) => ({ type: 'equals', left, right })
        },
    {"name": "comparison", "symbols": ["expression", {type: "notEquals"}, "expression"], "postprocess":  
        ([left, , right]) => ({ type: 'notEquals', left, right })
        },
    {"name": "comparison", "symbols": ["expression"], "postprocess": id},
    {"name": "expression", "symbols": ["expression", {type: "plus"}, "term"], "postprocess":  
        ([left, , right]) => ({ type: 'add', left, right })
        },
    {"name": "expression", "symbols": ["expression", {type: "minus"}, "term"], "postprocess":  
        ([left, , right]) => ({ type: 'subtract', left, right })
        },
    {"name": "expression", "symbols": ["term"], "postprocess": id},
    {"name": "term", "symbols": ["term", {type: "multiply"}, "factor"], "postprocess":  
        ([left, , right]) => ({ type: 'multiply', left, right })
        },
    {"name": "term", "symbols": ["term", {type: "divide"}, "factor"], "postprocess":  
        ([left, , right]) => ({ type: 'divide', left, right })
        },
    {"name": "term", "symbols": ["factor"], "postprocess": id},
    {"name": "factor", "symbols": [{type: "number"}], "postprocess": ([token]) => ({ type: 'number', value: parseFloat(token.value) })},
    {"name": "factor", "symbols": [{type: "lparen"}, "expression", {type: "rparen"}], "postprocess": ([, expr]) => expr}
]
  , ParserStart: "main"
}

export const Lexer = grammar.Lexer;
export const ParserRules = grammar.ParserRules;
export const ParserStart = grammar.ParserStart;
export default grammar;
