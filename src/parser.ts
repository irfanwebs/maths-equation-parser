import nearley from 'nearley';
import { grammar, type ExpressionNode } from './grammar.ts';

export interface ParseResult {
	success: boolean;
	result?: boolean;
	error?: string;
	ast?: ExpressionNode;
}

export function evaluateExpression(node: ExpressionNode): number {
	switch (node.type) {
		case 'number':
			return node.value;
		case 'add':
			return evaluateExpression(node.left as ExpressionNode) + evaluateExpression(node.right as ExpressionNode);
		case 'subtract':
			return evaluateExpression(node.left as ExpressionNode) - evaluateExpression(node.right as ExpressionNode);
		case 'multiply':
			return evaluateExpression(node.left as ExpressionNode) * evaluateExpression(node.right as ExpressionNode);
		case 'divide':
			return evaluateExpression(node.left as ExpressionNode) / evaluateExpression(node.right as ExpressionNode);
		default:
			throw new Error(`Unknown expression type: ${node.type}`);
	}
}

export function evaluateComparison(node: ExpressionNode): boolean {
	switch (node.type) {
		case 'equals':
			return evaluateExpression(node.left as ExpressionNode) === evaluateExpression(node.right as ExpressionNode);
		case 'notEquals':
			return evaluateExpression(node.left as ExpressionNode) !== evaluateExpression(node.right as ExpressionNode);
		default:
			throw new Error(`Not a comparison operation: ${node.type}`);
	}
}

export function parseExpression(input: string): ParseResult {
	try {
		const parser = new nearley.Parser(
			nearley.Grammar.fromCompiled(grammar as nearley.CompiledRules)
		);
		parser.feed(input);

		if (parser.results.length === 0) {
			return {
				success: false,
				error: 'No valid parse found',
			};
		}

		if (parser.results.length > 1) {
			return {
				success: false,
				error: 'Ambiguous grammar - multiple parse results',
			};
		}

		const ast = parser.results[0] as ExpressionNode;

		if (ast.type === 'equals' || ast.type === 'notEquals') {
			const result = evaluateComparison(ast);
			return {
				success: true,
				result,
				ast,
			};
		} else {
			return {
				success: false,
				error: 'Expression must be a comparison (= or !=)',
			};
		}
	} catch (error) {
		return {
			success: false,
			error: error instanceof Error ? error.message : 'Unknown parsing error',
		};
	}
}
