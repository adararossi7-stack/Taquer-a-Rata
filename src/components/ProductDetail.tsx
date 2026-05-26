/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Edit2, Trash2, Tag, Calendar, AlertTriangle, Check, ShieldAlert } from 'lucide-react';
import { Product, Category } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onEdit: (product: Product) => void;
  onDelete: (productId: string) => void;
}

export default function ProductDetail({ product, onBack, onEdit, onDelete }: ProductDetailProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const getCategoryTheme = (category: Category) => {
    switch (category) {
      case 'Carnes':
        return 'bg-[#3c096c] text-[#c77dff] border-[#9d4edd]/30';
      case 'Cortes':
        return 'bg-[#1b4332] text-[#52b788] border-[#2d6a4f]/30';
      case 'Órganos':
        return 'bg-[#5a189a] text-[#e0aaff] border-[#c77dff]/30';
    }
  };

  const handleDelete = () => {
    onDelete(product.id);
  };

  return (
    <div className="flex flex-col h-full bg-[#0f051d] text-slate-100 relative">
      {/* 1. Large Header Image Area with Back Arrow Overlay */}
      <div className="h-72 w-full relative bg-slate-900 shrink-0 shadow-md">
        <img
          id="product-detail-image"
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = `https://picsum.photos/seed/${product.id}/800/600`;
          }}
        />
        {/* Soft dark gradient on top of photo to let the back arrow and top menu pop */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent" />

        {/* Back Arrow Button */}
        <button
          id="btn-detail-back"
          onClick={onBack}
          className="absolute top-4 left-4 p-2.5 rounded-full bg-slate-950/40 backdrop-blur-md text-white hover:bg-slate-950/60 active:scale-95 transition cursor-pointer border border-[#3c096c]/40"
          title="Regresar al Inventario"
        >
          <ArrowLeft className="w-5 h-5 font-bold text-slate-100" />
        </button>
      </div>

      {/* 2. Interactive Details Content Area card (overlapped over the hero image slightly) */}
      <div className="flex-1 -mt-6 bg-[#0f051d] rounded-t-3xl relative z-10 px-6 pt-6 pb-24 overflow-y-auto border-t border-[#3c096c]/40">
        <div className="max-w-md mx-auto">
          {/* Header Info */}
          <div className="flex justify-between items-start gap-4">
            <div>
              {/* Category Badge */}
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 border rounded-full text-xs font-semibold tracking-wide ${getCategoryTheme(product.category)}`}>
                <Tag className="w-3 h-3" />
                {product.category}
              </span>

              {/* Product Name */}
              <h1 id="detail-product-name" className="text-2xl font-extrabold text-white mt-2.5 tracking-tight leading-tight font-serif italic">
                {product.name}
              </h1>
            </div>

            {/* Price badge */}
            <div className="bg-[#1a0b2e] border border-[#3c096c]/60 rounded-2xl px-4 py-2.5 text-center shrink-0 shadow-sm">
              <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Precio</span>
              <span id="detail-product-price" className="text-xl font-extrabold text-[#c77dff] block mt-0.5">
                ${product.price}
              </span>
              <span className="text-[9px] font-bold text-[#9d4edd] uppercase tracking-widest block">MXN</span>
            </div>
          </div>

          <hr className="border-[#3c096c]/20 my-5" />

          {/* Description Block */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Ingredientes y Preparación
            </h3>
            <p id="detail-product-description" className="text-slate-300 text-sm leading-relaxed bg-[#1a0b2e] border border-[#3c096c]/30 p-4 rounded-xl shadow-sm">
              {product.description || 'Esta deliciosa especialidad es una receta exclusiva de la casa, elaborada cuidadosamente en el comal con el inolvidable estilo de Tacos La Rata. ¡Pide tus tacos con todo para el sabor completo!'}
            </p>
          </div>

          {/* Logistics Metadata */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-[#1a0b2e]/50 rounded-lg p-3 border border-[#3c096c]/20">
              <span className="block text-[10px] text-slate-400 font-bold uppercase">Código Único</span>
              <span className="block text-xs font-mono font-bold text-[#c77dff] mt-0.5">{product.id}</span>
            </div>
            <div className="bg-[#1a0b2e]/50 rounded-lg p-3 border border-[#3c096c]/20 flex items-center justify-between">
              <div>
                <span className="block text-[10px] text-slate-400 font-bold uppercase">Registro</span>
                <span className="block text-xs font-bold text-[#9d4edd] mt-0.5">Estándar GAM</span>
              </div>
              <Calendar className="w-4 h-4 text-slate-550" />
            </div>
          </div>

          {/* Edit & Delete Action Buttons (bien diferenciados por color) */}
          <div className="grid grid-cols-2 gap-4 mt-8 pt-4 border-t border-[#3c096c]/30">
            <button
              id="btn-detail-edit"
              onClick={() => onEdit(product)}
              className="w-full inline-flex items-center justify-center gap-1.5 py-3 border border-[#3c096c]/50 rounded-xl bg-[#1a0b2e] hover:bg-[#0f051d] text-slate-200 font-bold text-xs transition shadow-sm cursor-pointer active:scale-95 hover:border-[#9d4edd]/50"
            >
              <Edit2 className="w-4 h-4 text-brand-purple" />
              Editar Taco
            </button>

            <button
              id="btn-detail-delete"
              onClick={() => setShowDeleteConfirm(true)}
              className="w-full inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#590d22]/30 hover:bg-[#590d22]/50 text-rose-300 border border-[#dc2f02]/30 font-bold text-xs transition shadow-sm cursor-pointer active:scale-95"
            >
              <Trash2 className="w-4 h-4 text-[#dc2f02]" />
              Eliminar Registro
            </button>
          </div>
        </div>
      </div>

      {/* Visual Confirm Dialog Overlay */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 bg-[#070110]/85 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-[#1a0b2e] border border-[#3c096c] rounded-2xl max-w-sm w-full p-6 shadow-2xl flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-150 text-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#590d22]/40 text-[#dc2f02] flex items-center justify-center shrink-0 border border-[#dc2f02]/30">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100">¿Eliminar esta Especialidad?</h3>
                <p className="text-xs text-slate-400 mt-0.5">Esta acción no se puede deshacer.</p>
              </div>
            </div>

            <div className="bg-[#0f051d] border border-[#3c096c]/40 rounded-lg p-3 text-xs flex flex-col gap-1">
              <span className="font-bold text-[#c77dff]">{product.name}</span>
              <span className="text-slate-400 font-mono text-[10px]">{product.id}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                id="btn-confirm-delete-cancel"
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 border border-[#3c096c] rounded-lg text-xs font-bold text-slate-300 hover:bg-[#0f051d] cursor-pointer transition-colors"
              >
                No, Conservar
              </button>
              <button
                id="btn-confirm-delete-apply"
                type="button"
                onClick={handleDelete}
                className="px-4 py-2 bg-[#dc2f02] text-white rounded-lg text-xs font-bold hover:bg-[#e85d04] shadow-md cursor-pointer transition-colors"
              >
                Sí, Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
