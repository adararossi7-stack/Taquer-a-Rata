/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Plus, SlidersHorizontal, Eye, Flame, Award, HelpCircle } from 'lucide-react';
import { Product, Category } from '../types';

interface InventoryScreenProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onNavigateToAdd: () => void;
}

export default function InventoryScreen({ products, onSelectProduct, onNavigateToAdd }: InventoryScreenProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Todos'>('Todos');

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryTheme = (category: Category) => {
    switch (category) {
      case 'Carnes':
        return {
          bg: 'bg-[#3c096c] text-[#c77dff] border-[#9d4edd]/30',
          dot: 'bg-[#9d4edd]',
          glow: 'group-hover:ring-[#9d4edd]/30'
        };
      case 'Cortes':
        return {
          bg: 'bg-[#1b4332] text-[#52b788] border-[#2d6a4f]/30',
          dot: 'bg-[#52b788]',
          glow: 'group-hover:ring-[#52b788]/30'
        };
      case 'Órganos':
        return {
          bg: 'bg-[#5a189a] text-[#e0aaff] border-[#c77dff]/30',
          dot: 'bg-[#e0aaff]',
          glow: 'group-hover:ring-[#e0aaff]/30'
        };
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0f051d] text-slate-100">
      {/* Header Verde - "Inventario Taquería GAM" */}
      <div id="inventory-header" className="bg-gradient-to-r from-[#1b4332] via-[#2d6a4f] to-[#1b4332] text-white px-5 py-4 pb-6 shadow-md relative overflow-hidden shrink-0 rounded-b-2xl">
        <div className="absolute top-0 right-0 w-36 h-36 bg-white/5 blur-xl rounded-full translate-x-10 -translate-y-10" />
        <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-emerald-500/20 blur-lg rounded-full" />
        
        <div className="relative flex justify-between items-center">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-emerald-250/80 font-mono font-semibold">
              Panel de Control de Stock
            </span>
            <h1 className="text-xl font-bold tracking-tight mt-0.5">
              Inventario Taquería GAM
            </h1>
          </div>
          <motion.div 
            className="flex items-center gap-1 bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-mono border border-white/10"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{products.length} productos</span>
          </motion.div>
        </div>
      </div>

      {/* Floating Search and Category filter banner */}
      <div className="px-5 -mt-4 relative z-10 shrink-0">
        <div className="bg-[#1a0b2e] rounded-xl shadow-lg border border-[#3c096c]/40 p-3.5 flex flex-col gap-3">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#9d4edd]" />
            <input
              id="input-inventory-search"
              type="text"
              placeholder="Buscar taco (ej: Pastor, Arrachera...)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0f051d] border border-[#3c096c] rounded-lg pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#9d4edd] focus:bg-[#0f051d] transition"
            />
          </div>

          {/* Category Badges Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 no-scrollbar">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 shrink-0 mr-1" />
            
            {(['Todos', 'Carnes', 'Cortes', 'Órganos'] as const).map((cat) => {
              const count = cat === 'Todos' 
                ? products.length 
                : products.filter(p => p.category === cat).length;
              const isSelected = selectedCategory === cat;

              return (
                <button
                  key={cat}
                  id={`btn-filter-${cat.toLowerCase()}`}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 shrink-0 flex items-center gap-1 cursor-pointer ${
                    isSelected 
                      ? 'bg-[#9d4edd] text-white shadow-sm shadow-[#9d4edd]/30 scale-[1.03]' 
                      : 'bg-[#0f051d] text-slate-400 border border-[#3c096c]/40 hover:bg-[#1a0b2e]/60'
                  }`}
                >
                  {cat}
                  <span className={`text-[9px] px-1 rounded-full ${
                    isSelected ? 'bg-white/25 text-white' : 'bg-[#1a0b2e] text-slate-400 border border-[#3c096c]'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main product display area */}
      <div className="flex-1 overflow-y-auto px-5 pt-4 pb-24">
        <AnimatePresence mode="popLayout">
          {filteredProducts.length > 0 ? (
            <motion.div 
              className="grid grid-cols-2 gap-4"
              layout
            >
              {filteredProducts.map((product, idx) => {
                const theme = getCategoryTheme(product.category);
                return (
                  <motion.div
                    key={product.id}
                    id={`product-card-${product.id}`}
                    className="group bg-[#1a0b2e] rounded-xl border border-[#3c096c]/30 overflow-hidden shadow-sm hover:shadow-md transition duration-200 cursor-pointer flex flex-col relative text-slate-150"
                    onClick={() => onSelectProduct(product)}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2, delay: Math.min(idx * 0.04, 0.4) }}
                    whileHover={{ y: -3, borderColor: '#9d4edd' }}
                  >
                    {/* Thumbnail Section */}
                    <div className="h-28 relative bg-[#0f051d] overflow-hidden shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        onError={(e) => {
                          // Fallback to picsum if it crashes
                          e.currentTarget.src = `https://picsum.photos/seed/${product.id}/600/400`;
                        }}
                      />
                      {/* Premium Accent badge for Cuts */}
                      {product.price >= 35 && (
                        <span className="absolute top-2 left-2 bg-[#0f051d]/90 backdrop-blur-md text-[9px] text-[#c77dff] font-bold px-2 py-0.5 rounded-md flex items-center gap-0.5 border border-[#3c096c]/40">
                          <Award className="w-3 h-3 text-[#9d4edd]" /> Premium
                        </span>
                      )}
                    </div>

                    {/* Meta Section */}
                    <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
                      <div>
                        {/* Category Badge */}
                        <div className="flex">
                          <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 border rounded-md text-[10px] font-semibold tracking-wide ${theme.bg}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
                            {product.category}
                          </span>
                        </div>
                        {/* Name */}
                        <h3 className="font-bold text-slate-200 text-xs md:text-sm mt-1.5 leading-tight group-hover:text-[#c77dff] transition">
                          {product.name}
                        </h3>
                      </div>

                      {/* Pricing and Action */}
                      <div className="flex items-center justify-between mt-auto pt-1 border-t border-[#3c096c]/20">
                        <span className="text-sm font-extrabold text-[#c77dff]">
                          ${product.price} <span className="text-[9px] font-semibold text-slate-400">MXN</span>
                        </span>
                        <div className="w-6 h-6 rounded-lg bg-[#3c096c]/30 hover:bg-[#3c096c]/60 flex items-center justify-center text-[#c77dff] transition-all">
                          <Eye className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div 
              className="flex flex-col items-center justify-center text-center py-16 px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="w-16 h-16 bg-[#1a0b2e] rounded-full flex items-center justify-center border border-dashed border-[#3c096c]">
                <HelpCircle className="w-8 h-8 text-slate-550" />
              </div>
              <h3 className="text-base font-bold text-slate-300 mt-4">No se encontraron productos</h3>
              <p className="text-xs text-slate-550 mt-1 max-w-xs">
                Intente ajustar su búsqueda u otra categoría, o presione el botón inferior para agregar uno nuevo.
              </p>
              <button
                id="btn-no-products-add"
                onClick={onNavigateToAdd}
                className="mt-4 px-4 py-2 bg-[#9d4edd] hover:bg-[#7b2cbf] text-white rounded-lg text-xs font-semibold shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Agregar su primer Taco
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
