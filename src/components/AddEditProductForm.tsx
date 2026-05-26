/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Camera, Check, X, Tag, DollarSign, RefreshCw, Sparkles, Image as ImageIcon } from 'lucide-react';
import { Product, Category } from '../types';

interface AddEditProductFormProps {
  productToEdit?: Product | null;
  onSaveProduct: (product: Product) => void;
  onCancel: () => void;
}

// Generates a UNIQUEID() like random pattern
const generateUniqueId = () => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const prefix = 'TLR'; // Tacos La Rata
  let randomLetters = '';
  let randomNumbers = '';
  
  for (let i = 0; i < 3; i++) {
    randomLetters += letters.charAt(Math.floor(Math.random() * letters.length));
    randomNumbers += numbers.charAt(Math.floor(Math.random() * numbers.length));
  }
  return `${prefix}-${randomNumbers}-${randomLetters}`;
};

// Preset high quality food images users can choose from if they don't have an online url
const TACO_PRESET_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&auto=format&fit=crop&q=80', name: 'Al Pastor' },
  { url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=80', name: 'Corte Asada' },
  { url: 'https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=600&auto=format&fit=crop&q=80', name: 'Barbacoa' },
  { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop&q=80', name: 'Ribeye Costra' },
  { url: 'https://images.unsplash.com/photo-1599974511568-dd1d9785d0bb?w=600&auto=format&fit=crop&q=80', name: 'Tripa Dorada' }
];

export default function AddEditProductForm({ productToEdit, onSaveProduct, onCancel }: AddEditProductFormProps) {
  const isEditing = !!productToEdit;

  // Form states
  const [formId, setFormId] = useState('');
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number | ''>('');
  const [category, setCategory] = useState<Category>('Carnes');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  
  // Photo selection visual modal
  const [showPhotoPicker, setShowPhotoPicker] = useState(false);
  const [customUrlInput, setCustomUrlInput] = useState('');
  const [validationError, setValidationError] = useState('');

  // Pre-fill or generate on load
  useEffect(() => {
    if (productToEdit) {
      setFormId(productToEdit.id);
      setName(productToEdit.name);
      setPrice(productToEdit.price);
      setCategory(productToEdit.category);
      setImageUrl(productToEdit.image);
      setCustomUrlInput(productToEdit.image);
      setDescription(productToEdit.description || '');
    } else {
      setFormId(generateUniqueId());
      // Randomly default to a preset image for ease of use
      const randomPreset = TACO_PRESET_IMAGES[Math.floor(Math.random() * TACO_PRESET_IMAGES.length)].url;
      setImageUrl(randomPreset);
    }
  }, [productToEdit]);

  const handleRegenerateId = () => {
    if (!isEditing) {
      setFormId(generateUniqueId());
    }
  };

  const selectPresetImage = (url: string) => {
    setImageUrl(url);
    setCustomUrlInput(url);
    setShowPhotoPicker(false);
  };

  const handleApplyCustomUrl = () => {
    if (customUrlInput.trim().startsWith('http')) {
      setImageUrl(customUrlInput.trim());
      setShowPhotoPicker(false);
    } else {
      alert('Por favor introduce una dirección URL válida que empiece con http o https');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!name.trim()) {
      setValidationError('El nombre del taco es obligatorio');
      return;
    }

    if (price === '' || price <= 0) {
      setValidationError('El precio debe ser un número mayor a 0');
      return;
    }

    onSaveProduct({
      id: formId,
      name: name.trim(),
      price: Number(price),
      category,
      image: imageUrl || 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&auto=format&fit=crop&q=80',
      description: description.trim()
    });
  };

  return (
    <div className="flex flex-col h-full bg-[#0f051d] text-slate-100">
      {/* Dynamic Form Header */}
      <div className={`px-5 py-4 shrink-0 shadow-sm relative overflow-hidden rounded-b-2xl text-white border-b ${
        isEditing 
          ? 'from-[#3c096c] via-[#5a189a] to-[#240b36] bg-gradient-to-r border-[#9d4edd]/30' 
          : 'from-[#1b4332] via-[#2d6a4f] to-[#1b4332] bg-gradient-to-r border-[#2d6a4f]/30'
      }`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-xl rounded-full" />
        <span className="text-[10px] uppercase font-mono tracking-widest text-[#c77dff]">
          {isEditing ? 'Administrar Registro' : 'Nuevo Registro'}
        </span>
        <h1 className="text-xl font-extrabold tracking-tight mt-0.5">
          {isEditing ? 'Editar Taco' : 'Agregar Taco'}
        </h1>
      </div>

      {/* Main Form container */}
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-5 pt-4 pb-24 flex flex-col gap-5">
        
        {/* Error notification */}
        {validationError && (
          <div className="bg-[#590d22]/50 border border-[#dc2f02]/30 text-[#f7a49b] text-xs font-semibold px-4 py-3 rounded-xl flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#e85d04] shrink-0 animate-ping" />
            <p>{validationError}</p>
          </div>
        )}

        {/* 1. AUTO-GENERATED ID (disabled but highly visible) */}
        <div className="bg-[#1a0b2e] rounded-xl border border-[#3c096c]/40 p-4 shadow-sm flex items-center justify-between">
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              ID de Producto (Auto-Generado)
            </label>
            <span className="text-sm font-mono font-extrabold text-[#c77dff] mt-0.5 block select-all">
              {formId}
            </span>
          </div>
          {!isEditing && (
            <button
              id="btn-regenerate-id"
              type="button"
              onClick={handleRegenerateId}
              title="Volver a generar ID"
              className="p-2 text-slate-400 hover:text-emerald-400 rounded-lg bg-[#0f051d] hover:bg-[#1a0b2e] border border-[#3c096c]/40 transition cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Form elements card */}
        <div className="bg-[#1a0b2e] rounded-xl border border-[#3c096c]/40 p-4 shadow-sm flex flex-col gap-4">
          
          {/* Taco Name */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              Nombre de la Especialidad *
            </label>
            <input
              id="input-product-name"
              type="text"
              required
              placeholder="Ej: Taco de Campechano especial"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#0f051d] border border-[#3c096c] rounded-lg px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#9d4edd] transition"
            />
          </div>

          {/* Pricing with $ prefix */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              Precio al Público (MXN) *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-4 w-4 text-[#9d4edd] font-extrabold" />
              </div>
              <input
                id="input-product-price"
                type="number"
                required
                min="1"
                step="0.5"
                placeholder="0.00"
                value={price}
                onChange={(e) => setPrice(e.target.value === '' ? '' : Number(e.target.value))}
                className="w-full bg-[#0f051d] border border-[#3c096c] rounded-lg pl-8 pr-12 py-2 text-xs font-bold text-slate-100 placeholder-slate-550 focus:outline-none focus:border-[#9d4edd] transition"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <span className="text-[10px] font-bold text-[#c77dff] uppercase">MXN</span>
              </div>
            </div>
          </div>

          {/* Category SELECTOR Enum styled buttons */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Categoría del Menú *
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Carnes', 'Cortes', 'Órganos'] as const).map((cat) => {
                const isActive = category === cat;
                return (
                  <button
                    key={cat}
                    id={`btn-enum-category-${cat.toLowerCase()}`}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`py-2 px-2.5 rounded-lg text-xs font-bold transition flex flex-col items-center justify-center gap-1 border cursor-pointer ${
                      isActive
                        ? 'bg-[#3c096c] border-[#9d4edd] text-[#c77dff] shadow-sm shadow-[#9d4edd]/20'
                        : 'bg-[#0f051d] border-[#3c096c]/40 text-slate-400 hover:bg-[#1a0b2e] hover:border-[#3c096c]/80'
                    }`}
                  >
                    <Tag className="w-3.5 h-3.5 text-[#9d4edd]" />
                    <span>{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive photo picker with Camera icon */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Foto de la Especialidad
            </label>
            <div className="flex items-center gap-4">
              <div className="relative group w-20 h-20 bg-[#0f051d] border-2 border-dashed border-[#3c096c] rounded-lg overflow-hidden flex items-center justify-center shrink-0">
                {imageUrl ? (
                  <img
                    id="product-form-preview"
                    src={imageUrl}
                    alt="Previsualización"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImageIcon className="w-6 h-6 text-slate-600" />
                )}
                {/* Embedded Camera button icon */}
                <button
                  id="btn-trigger-picker"
                  type="button"
                  onClick={() => setShowPhotoPicker(!showPhotoPicker)}
                  className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition cursor-pointer"
                >
                  <Camera className="w-5 h-5 text-[#9d4edd]" />
                </button>
              </div>
              
              <div className="flex-1">
                <button
                  id="btn-photo-picker-open"
                  type="button"
                  onClick={() => setShowPhotoPicker(true)}
                  className="px-3 py-1.5 rounded-lg border border-[#3c096c]/80 bg-[#0f051d] text-slate-300 font-bold text-xs hover:bg-[#1a0b2e] flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5 text-[#9d4edd]" />
                  Cambiar Foto / Abrir Galería
                </button>
                <p className="text-[10px] text-slate-500 mt-1.5 leading-tight">
                  Prestablecemos deliciosas fotos de tacos, o puedes colocar tu propia URL de internet.
                </p>
              </div>
            </div>
          </div>

          {/* Optional description details of the Taco */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              Descripción Corta (Ingredientes o preparación)
            </label>
            <textarea
              id="input-product-desc"
              rows={2}
              placeholder="Ej: Tortilla doble, salsa de chile de árbol, limón y cebolla morada picadita..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#0f051d] border border-[#3c096c] rounded-lg px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#9d4edd] resize-none transition"
            />
          </div>

        </div>

        {/* Submit & Cancel (bien diferenciados por color) */}
        <div className="grid grid-cols-2 gap-4 mt-2">
          <button
            id="btn-form-cancel"
            type="button"
            onClick={onCancel}
            className="w-full inline-flex items-center justify-center gap-1.5 py-3 border border-[#3c096c]/40 rounded-xl bg-[#1a0b2e] hover:bg-[#0f051d] text-slate-300 font-bold text-xs transition cursor-pointer active:scale-95"
          >
            <X className="w-4 h-4 text-[#dc2f02]" />
            Cancelar
          </button>
          
          <button
            id="btn-form-submit"
            type="submit"
            className={`w-full inline-flex items-center justify-center gap-1.5 py-3 rounded-xl font-extrabold text-xs shadow-md transition cursor-pointer active:scale-95 ${
              isEditing 
                ? 'bg-[#9d4edd] hover:bg-[#7b2cbf] text-white shadow-[#9d4edd]/20' 
                : 'bg-[#2d6a4f] hover:bg-[#40916c] text-white shadow-[#2d6a4f]/20'
            }`}
          >
            <Check className="w-4 h-4" />
            {isEditing ? 'Guardar Cambios' : 'Agregar Taco'}
          </button>
        </div>
      </form>

      {/* Visual Photo Picker Overlay */}
      {showPhotoPicker && (
        <div className="fixed inset-0 z-50 bg-[#070110]/85 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-[#1a0b2e] border border-[#3c096c] rounded-2xl max-w-sm w-full p-5 shadow-2xl flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-150 text-slate-100">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-[#9d4edd] animate-pulse" />
                Seleccionar Foto de Calidad
              </h3>
              <button 
                id="btn-close-picker"
                type="button" 
                onClick={() => setShowPhotoPicker(false)}
                className="p-1 rounded-full bg-[#0f051d] hover:bg-[#3c096c]/30 text-slate-400 hover:text-slate-200 cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] text-slate-400">
              Escoge una foto típica de nuestros comales o pega una dirección de internet.
            </p>

            {/* Presets Grid */}
            <div className="grid grid-cols-5 gap-2 my-1">
              {TACO_PRESET_IMAGES.map((preset, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => selectPresetImage(preset.url)}
                  className="w-12 h-12 rounded-lg overflow-hidden border border-[#3c096c] hover:border-[#9d4edd] focus:outline-none transition shrink-0 relative group shadow-sm cursor-pointer"
                  title={preset.name}
                >
                  <img
                    src={preset.url}
                    alt={preset.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-transparent" />
                </button>
              ))}
            </div>

            {/* Manual URL Input */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                O escribe la dirección URL de una imagen
              </label>
              <div className="flex gap-1.5">
                <input
                  id="input-custom-photo-url"
                  type="url"
                  placeholder="https://ejemplo.com/taco.jpg"
                  value={customUrlInput}
                  onChange={(e) => setCustomUrlInput(e.target.value)}
                  className="flex-1 bg-[#0f051d] border border-[#3c096c] rounded-lg px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-[#9d4edd]"
                />
                <button
                  id="btn-apply-custom-url"
                  type="button"
                  onClick={handleApplyCustomUrl}
                  className="bg-[#9d4edd] hover:bg-[#7b2cbf] text-white font-extrabold text-xs px-3 rounded-lg cursor-pointer transition-colors"
                >
                  Usar
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-[#3c096c]/40 flex justify-end">
              <button
                id="btn-picker-confirm"
                type="button"
                onClick={() => setShowPhotoPicker(false)}
                className="px-4 py-1.5 bg-[#0f051d] hover:bg-[#1a0b2e] text-slate-300 rounded-lg text-xs font-bold cursor-pointer transition-colors border border-[#3c096c]/40"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
