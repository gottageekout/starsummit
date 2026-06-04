import { useState } from 'react';
import { evaluate } from 'mathjs';
import { Delete } from 'lucide-react';
import { cn } from '../lib/utils';

export default function ScientificCalculator() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const [error, setError] = useState(false);

  const handlePress = (val: string) => {
    if (error) {
      setExpression(val);
      setError(false);
      setResult('');
    } else {
      setExpression((prev) => prev + val);
    }
  };

  const calculate = () => {
    if (!expression) return;
    try {
      // Evaluate expression using mathjs
      const res = evaluate(expression);
      
      // Handle floating point precision issues (e.g., 0.1 + 0.2)
      // Format to a reasonable number of decimal places if it's a number
      let formattedRes = res;
      if (typeof res === 'number') {
        formattedRes = Number.isInteger(res) ? res.toString() : Number(res.toPrecision(14)).toString();
      }
      
      setResult('=' + formattedRes);
      setError(false);
    } catch (err) {
      setResult('Error');
      setError(true);
    }
  };

  const clear = () => {
    setExpression('');
    setResult('');
    setError(false);
  };

  const backspace = () => {
    if (error) {
      clear();
      return;
    }
    setExpression((prev) => prev.slice(0, -1));
  };

  const buttons = [
    { label: 'sin(', type: 'func' }, { label: 'cos(', type: 'func' }, { label: 'tan(', type: 'func' }, { label: 'C', onClick: clear, type: 'action' }, { icon: <Delete size={18} />, onClick: backspace, type: 'action' },
    { label: 'log(', type: 'func' }, { label: 'ln(', value: 'log(', type: 'func' }, { label: '(', type: 'func' }, { label: ')', type: 'func' }, { label: '/', type: 'operator' },
    { label: '^', type: 'func' }, { label: 'sqrt(', type: 'func' }, { label: '7', type: 'num' }, { label: '8', type: 'num' }, { label: '9', type: 'num' }, { label: '*', type: 'operator' },
    { label: 'pi', type: 'func' }, { label: 'e', type: 'func' }, { label: '4', type: 'num' }, { label: '5', type: 'num' }, { label: '6', type: 'num' }, { label: '-', type: 'operator' },
    { label: '10^', type: 'func' }, { label: '!', type: 'func' }, { label: '1', type: 'num' }, { label: '2', type: 'num' }, { label: '3', type: 'num' }, { label: '+', type: 'operator' },
    { label: '%', type: 'operator' }, { label: '0', type: 'num' }, { label: '.', type: 'num' }, { label: '=', onClick: calculate, type: 'action', className: 'col-span-2 bg-blue-600 text-white hover:bg-blue-700' }
  ];

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-xl overflow-hidden w-full flex flex-col font-sans">
      {/* Display */}
      <div className="bg-slate-800 p-6 flex flex-col justify-end items-end h-32 relative">
        <div className="w-full overflow-x-auto whitespace-nowrap text-right scrollbar-hide">
          <span className="text-slate-300 text-2xl tracking-wider font-mono">{expression || '0'}</span>
        </div>
        <div className="w-full overflow-x-auto whitespace-nowrap text-right mt-2 scrollbar-hide">
          <span className={cn("text-4xl font-semibold tracking-tight", error ? "text-red-400" : "text-blue-400")}>
            {result}
          </span>
        </div>
      </div>

      {/* Keypad */}
      <div className="p-4 bg-slate-900">
        <div className="grid grid-cols-6 gap-2">
          {buttons.map((btn, idx) => {
            const isOperator = btn.type === 'operator';
            const isFunc = btn.type === 'func';
            const isNum = btn.type === 'num';
            
            let btnClass = "h-12 rounded-xl flex items-center justify-center text-sm font-medium transition-colors ";
            
            if (btn.className) {
               btnClass += btn.className;
            } else if (isNum) {
               btnClass += "bg-slate-700 text-white hover:bg-slate-600 text-lg";
            } else if (isOperator || btn.label === 'C' || btn.icon) {
               btnClass += "bg-slate-800 text-blue-400 hover:bg-slate-700 text-lg";
            } else if (isFunc) {
               btnClass += "bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs";
            }

            return (
              <button
                key={idx}
                onClick={btn.onClick ? btn.onClick : () => handlePress(btn.value || btn.label as string)}
                className={btnClass}
              >
                {btn.icon || btn.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
