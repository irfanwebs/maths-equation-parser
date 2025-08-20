import { useState } from 'react';
import { parseExpression } from './parser';
import type { ExpressionNode } from './grammar.js';
import './simple-test';

function App() {
	const [input, setInput] = useState('');
	const [result, setResult] = useState<string>('');
	const [ast, setAst] = useState<ExpressionNode | null>(null);

	const handleParse = () => {
		console.log('Parsing:', input);
		const parseResult = parseExpression(input);
		
		if (parseResult.success) {
			setResult(`Result: ${parseResult.result}`);
			setAst(parseResult.ast || null);
		} else {
			setResult(`Error: ${parseResult.error}`);
			setAst(null);
		}
	};

	const examples = [
		'1 + 2 = 3',
		'6 = 10 / 2 + 1',
		'12 + 3 != 4 / 2 + 5',
		'2 + 3 * 2 = 10',
		'2 * 3 + 4 != 10'
	];

	return (
		<div className="min-h-screen bg-gray-100 py-8">
			<div className="max-w-4xl mx-auto px-4">
				<h1 className="text-3xl font-bold text-center mb-8">Mathematical Expression Parser</h1>
				
				<div className="bg-white rounded-lg shadow-md p-6 mb-6">
					<div className="mb-4">
						<label htmlFor="expression" className="block text-sm font-medium text-gray-700 mb-2">
							Enter mathematical expression:
						</label>
						<input
							id="expression"
							type="text"
							value={input}
							onChange={(e) => setInput(e.target.value)}
							placeholder="e.g., 1 + 2 = 3"
							className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>
					
					<button
						onClick={handleParse}
						disabled={!input.trim()}
						className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
					>
						Parse Expression
					</button>
					
					{result && (
						<div className="mt-4 p-3 bg-gray-50 rounded-md">
							<h3 className="text-sm font-medium text-gray-700 mb-1">Result:</h3>
							<p className={`text-lg ${
								result.includes('Error') ? 'text-red-600' : 
								result.includes('false') ? 'text-red-600' : 
								'text-green-600'
							}`}>
								{result}
							</p>
						</div>
					)}
					
					{ast && (
						<div className="mt-4 p-3 bg-gray-50 rounded-md">
							<h3 className="text-sm font-medium text-gray-700 mb-1">Abstract Syntax Tree (AST):</h3>
							<pre className="text-xs text-gray-600 overflow-x-auto">
								{JSON.stringify(ast, null, 2)}
							</pre>
						</div>
					)}
				</div>
				
				<div className="bg-white rounded-lg shadow-md p-6">
					<h2 className="text-xl font-semibold mb-4">Example Expressions</h2>
					<div className="grid gap-2">
						{examples.map((example, index) => (
							<button
								key={index}
								onClick={() => setInput(example)}
								className="text-left p-2 bg-gray-50 rounded hover:bg-gray-100 transition-colors"
							>
								{example}
							</button>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}

export default App;
