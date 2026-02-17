
import React, { useState } from 'react';

interface ScientificCalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

const ScientificCalculator: React.FC<ScientificCalculatorProps> = ({ isOpen, onClose }) => {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');

  if (!isOpen) return null;

  const handleInput = (value: string) => {
    if (display === '0' || display === 'Error') {
      setDisplay(value);
    } else {
      setDisplay(display + value);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setExpression('');
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const calculate = () => {
    try {
      // Basic validation and transformation for scientific functions
      let evalString = display
        .replace(/π/g, 'Math.PI')
        .replace(/e/g, 'Math.E')
        .replace(/sin\(/g, 'Math.sin(')
        .replace(/cos\(/g, 'Math.cos(')
        .replace(/tan\(/g, 'Math.tan(')
        .replace(/log\(/g, 'Math.log10(')
        .replace(/ln\(/g, 'Math.log(')
        .replace(/√\(/g, 'Math.sqrt(')
        .replace(/\^/g, '**');

      // Use safe eval context or simple Function constructor
      const result = new Function(`return ${evalString}`)();
      setExpression(display + ' =');
      setDisplay(Number.isFinite(result) ? String(parseFloat(result.toFixed(8))) : 'Error');
    } catch (err) {
      setDisplay('Error');
    }
  };

  const addFunction = (fn: string) => {
    if (display === '0') {
      setDisplay(fn + '(');
    } else {
      setDisplay(display + fn + '(');
    }
  };

  const Button = ({ children, onClick, className = '' }: any) => (
    <button 
      onClick={onClick}
      className={`h-11 rounded-xl font-semibold text-sm transition-all active:scale-95 ${className}`}
    >
      {children}
    </button>
  );

  return (
    <div className="fixed top-20 right-6 z-[70] w-72 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in slide-in-from-right-4 duration-300">
      {/* Header */}
      <div className="bg-slate-50 dark:bg-slate-800/50 px-4 py-3 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
        <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          Scientific Tool
        </h3>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Display */}
      <div className="p-4 bg-slate-50 dark:bg-slate-950/50 text-right">
        <div className="text-[10px] text-slate-400 dark:text-slate-500 h-4 font-mono mb-1 truncate">
          {expression}
        </div>
        <div className="text-2xl font-bold text-slate-800 dark:text-white font-mono truncate">
          {display}
        </div>
      </div>

      {/* Keys */}
      <div className="p-3 grid grid-cols-4 gap-2">
        {/* Scientific Row 1 */}
        <Button onClick={() => addFunction('sin')} className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs">sin</Button>
        <Button onClick={() => addFunction('cos')} className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs">cos</Button>
        <Button onClick={() => addFunction('tan')} className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs">tan</Button>
        <Button onClick={handleClear} className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400">AC</Button>

        {/* Scientific Row 2 */}
        <Button onClick={() => addFunction('log')} className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs">log</Button>
        <Button onClick={() => addFunction('ln')} className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs">ln</Button>
        <Button onClick={() => handleInput('√(')} className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">√</Button>
        <Button onClick={handleBackspace} className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M3 12l6.414 6.414A2 2 0 0010.828 19H19a2 2 0 002-2V7a2 2 0 00-2-2h-8.172a2 2 0 00-1.414.586L3 12z" />
          </svg>
        </Button>

        {/* Math Row 1 */}
        <Button onClick={() => handleInput('(')} className="bg-slate-50 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400">(</Button>
        <Button onClick={() => handleInput(')')} className="bg-slate-50 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400">)</Button>
        <Button onClick={() => handleInput('^')} className="bg-slate-50 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400">^</Button>
        <Button onClick={() => handleInput('/')} className="bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400">/</Button>

        {/* Numbers Row 1 */}
        <Button onClick={() => handleInput('7')} className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm">7</Button>
        <Button onClick={() => handleInput('8')} className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm">8</Button>
        <Button onClick={() => handleInput('9')} className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm">9</Button>
        <Button onClick={() => handleInput('*')} className="bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400">×</Button>

        {/* Numbers Row 2 */}
        <Button onClick={() => handleInput('4')} className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm">4</Button>
        <Button onClick={() => handleInput('5')} className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm">5</Button>
        <Button onClick={() => handleInput('6')} className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm">6</Button>
        <Button onClick={() => handleInput('-')} className="bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400">-</Button>

        {/* Numbers Row 3 */}
        <Button onClick={() => handleInput('1')} className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm">1</Button>
        <Button onClick={() => handleInput('2')} className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm">2</Button>
        <Button onClick={() => handleInput('3')} className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm">3</Button>
        <Button onClick={() => handleInput('+')} className="bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400">+</Button>

        {/* Bottom Row */}
        <Button onClick={() => handleInput('0')} className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm">0</Button>
        <Button onClick={() => handleInput('.')} className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm">.</Button>
        <Button onClick={() => handleInput('π')} className="bg-slate-50 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400">π</Button>
        <Button onClick={calculate} className="bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">=</Button>
      </div>
    </div>
  );
};

export default ScientificCalculator;
