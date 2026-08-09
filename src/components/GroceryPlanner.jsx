import React, { useState } from 'react';
import { ShoppingBag, Check, Plus, Trash2, Printer, Sparkles, CheckSquare, Square } from 'lucide-react';
import { defaultGroceryList } from '../data/defaultGrocery';

export function GroceryPlanner({ groceryItems, setGroceryItems }) {
  const [newItem, setNewItem] = useState({ name: '', quantity: '', category: 'Protein Essentials' });
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Protein Essentials', 'Dairy & Shakes', 'Calorie Boosters', 'Complex Carbs', 'Micro-nutrients'];

  const toggleItemCheck = (id) => {
    setGroceryItems(prev => prev.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItem.name) return;

    const item = {
      id: Date.now().toString(),
      name: newItem.name,
      quantity: newItem.quantity || '1 pack',
      category: newItem.category,
      checked: false,
      note: 'Added by user'
    };

    setGroceryItems(prev => [...prev, item]);
    setNewItem({ name: '', quantity: '', category: 'Protein Essentials' });
  };

  const handleRemoveItem = (id) => {
    setGroceryItems(prev => prev.filter(item => item.id !== id));
  };

  const handlePrint = () => {
    window.print();
  };

  const filteredItems = activeCategory === 'All'
    ? groceryItems
    : groceryItems.filter(i => i.category === activeCategory);

  const checkedCount = groceryItems.filter(i => i.checked).length;
  const progressPct = Math.round((checkedCount / groceryItems.length) * 100) || 0;

  return (
    <section id="grocery" className="py-12 relative print:py-0 print:bg-white print:text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 print:hidden">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full mb-3">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Weekly Meal Logistics</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Weekly Kerala <span className="text-gradient-cyan">Grocery List</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-1">
              Auto-generated weekly shopping list for high-calorie Kerala student weight gain.
            </p>
          </div>

          <div className="flex items-center space-x-3 self-start md:self-auto">
            <button
              onClick={handlePrint}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-white/10 flex items-center space-x-2 transition-all cursor-pointer shadow-lg"
            >
              <Printer className="w-4 h-4 text-emerald-400" />
              <span>Print / Export PDF</span>
            </button>
          </div>
        </div>

        {/* Printable Header for print mode */}
        <div className="hidden print:block mb-6">
          <h1 className="text-2xl font-bold">BulkUp Kerala - Weekly Grocery Checklist</h1>
          <p className="text-sm text-gray-600">Generated on {new Date().toLocaleDateString()}</p>
        </div>

        {/* Filter categories & Progress */}
        <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-6 print:border-none print:shadow-none">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800 print:hidden">
            
            {/* Category tabs */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-1 max-w-full">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : 'glass-pill text-slate-300 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Shopping progress */}
            <div className="flex items-center space-x-3 shrink-0">
              <span className="text-xs font-bold text-emerald-400">
                {checkedCount} / {groceryItems.length} Cart Items ({progressPct}%)
              </span>
              <div className="w-32 bg-slate-900 rounded-full h-2 overflow-hidden border border-white/5">
                <div
                  className="bg-emerald-400 h-full rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

          </div>

          {/* Grocery items list grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => toggleItemCheck(item.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  item.checked
                    ? 'glass-pill border-emerald-500/40 bg-emerald-500/10 opacity-70'
                    : 'glass-pill border-white/10 hover:border-white/20 bg-slate-900/60'
                } print:bg-white print:border-gray-300 print:text-black`}
              >
                <div className="flex items-center space-x-3">
                  <button className="text-slate-400">
                    {item.checked ? (
                      <CheckSquare className="w-5 h-5 text-emerald-400 print:text-black" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-500 print:text-gray-400" />
                    )}
                  </button>
                  <div>
                    <span className={`text-sm font-bold block ${item.checked ? 'line-through text-emerald-300 print:text-gray-500' : 'text-white print:text-black'}`}>
                      {item.name}
                    </span>
                    <div className="flex items-center space-x-2 mt-0.5">
                      <span className="text-xs font-extrabold text-cyan-400 print:text-black">{item.quantity}</span>
                      <span className="text-[10px] text-slate-400 print:text-gray-500">| {item.category}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveItem(item.id);
                  }}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 transition-colors print:hidden"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Add custom item form */}
          <form onSubmit={handleAddItem} className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end print:hidden">
            <div className="sm:col-span-5">
              <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                New Item Name
              </label>
              <input
                type="text"
                placeholder="e.g., Cashew nuts / Badam"
                value={newItem.name}
                onChange={(e) => setNewItem(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs font-medium"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Quantity / Size
              </label>
              <input
                type="text"
                placeholder="e.g., 250 g"
                value={newItem.quantity}
                onChange={(e) => setNewItem(prev => ({ ...prev, quantity: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs font-medium"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Category
              </label>
              <select
                value={newItem.category}
                onChange={(e) => setNewItem(prev => ({ ...prev, category: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl glass-input text-xs font-medium"
              >
                <option value="Protein Essentials" className="bg-slate-900">Protein</option>
                <option value="Dairy & Shakes" className="bg-slate-900">Dairy</option>
                <option value="Calorie Boosters" className="bg-slate-900">Calorie Boosters</option>
                <option value="Complex Carbs" className="bg-slate-900">Carbs</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center space-x-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Item</span>
              </button>
            </div>
          </form>

        </div>

      </div>
    </section>
  );
}
