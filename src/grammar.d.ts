export interface ASTNode {
  type: string;
  [key: string]: any;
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