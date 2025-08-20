import moo from 'moo';

export interface Token {
  type: string;
  value: string;
  text: string;
  offset: number;
  lineBreaks: number;
  line: number;
  col: number;
}

const lexer = moo.compile({
  WS: { match: /[ \t]+/, lineBreaks: false },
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

// Create a filtered lexer that ignores whitespace
const filteredLexer = {
  ...lexer,
  next: () => {
    let token;
    do {
      token = lexer.next();
    } while (token && token.type === 'WS');
    return token;
  },
  reset: (chunk: string, info?: moo.LexerState) => lexer.reset(chunk, info),
  save: () => lexer.save(),
  setState: (state: string) => lexer.setState(state),
  has: (tokenType: string) => lexer.has(tokenType),
  formatError: (token: Token, message: string) => lexer.formatError(token, message)
};

function id<T>(x: T[]): T { return x[0]; }

export interface ASTNode {
  type: string;
}

export interface NumberNode extends ASTNode {
  type: 'number';
  value: number;
}

export interface BinaryOpNode extends ASTNode {
  type: 'add' | 'subtract' | 'multiply' | 'divide' | 'equals' | 'notEquals';
  left: ASTNode;
  right: ASTNode;
}

export type ExpressionNode = NumberNode | BinaryOpNode;

export const grammar = {
  Lexer: filteredLexer,
  ParserRules: [
    {"name": "main", "symbols": ["comparison"], "postprocess": id},
    {"name": "comparison", "symbols": ["expression", {type: "equals"}, "expression"], "postprocess":  
        ([left, , right]: [ExpressionNode, Token, ExpressionNode]) => ({ type: 'equals' as const, left, right })
        },
    {"name": "comparison", "symbols": ["expression", {type: "notEquals"}, "expression"], "postprocess":  
        ([left, , right]: [ExpressionNode, Token, ExpressionNode]) => ({ type: 'notEquals' as const, left, right })
        },
    {"name": "comparison", "symbols": ["expression"], "postprocess": id},
    {"name": "expression", "symbols": ["expression", {type: "plus"}, "term"], "postprocess":  
        ([left, , right]: [ExpressionNode, Token, ExpressionNode]) => ({ type: 'add' as const, left, right })
        },
    {"name": "expression", "symbols": ["expression", {type: "minus"}, "term"], "postprocess":  
        ([left, , right]: [ExpressionNode, Token, ExpressionNode]) => ({ type: 'subtract' as const, left, right })
        },
    {"name": "expression", "symbols": ["term"], "postprocess": id},
    {"name": "term", "symbols": ["term", {type: "multiply"}, "factor"], "postprocess":  
        ([left, , right]: [ExpressionNode, Token, ExpressionNode]) => ({ type: 'multiply' as const, left, right })
        },
    {"name": "term", "symbols": ["term", {type: "divide"}, "factor"], "postprocess":  
        ([left, , right]: [ExpressionNode, Token, ExpressionNode]) => ({ type: 'divide' as const, left, right })
        },
    {"name": "term", "symbols": ["factor"], "postprocess": id},
    {"name": "factor", "symbols": [{type: "number"}], "postprocess": ([token]: [Token]) => ({ type: 'number' as const, value: parseFloat(token.value) })},
    {"name": "factor", "symbols": [{type: "lparen"}, "expression", {type: "rparen"}], "postprocess": ([, expr]: [Token, ExpressionNode, Token]) => expr}
  ],
  ParserStart: "main"
};