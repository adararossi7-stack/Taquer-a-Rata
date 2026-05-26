/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Settings, BarChart3, Database, HelpCircle, HardDrive, RefreshCw, Smile, Landmark, MapPin } from 'lucide-react';
import { Product, Category } from '../types';

interface SettingsScreenProps {
  products: Product[];
  onResetFactoryData: () => void;
  onClearAll: () => void;
}

export default function SettingsScreen({ products, onResetFactoryData, onClearAll }: SettingsScreenProps) {
  // Compute analytics
  const total = products.length;
  const countByCategory = (cat: Category) => products.filter(p => p.category === cat).length;
  const carnesCount = countByCategory('Carnes');
  const cortesCount = countByCategory('Cortes');
  const organosCount = countByCategory('Órganos');
  
  const averagePrice = total > 0 
    ? Math.round(products.reduce((acc, p) => acc + p.price, 0) / total) 
    : 0;

  const getPercentage = (count: number) => {
    if (total === 0) return 0;
    return Math.round((count / total) * 100);
  };
  return (
    <div className="flex flex-col h-full bg-[#0f051d] text-slate-100">
      {/* Settings Header */}
      <div className="bg-gradient-to-r from-[#3c096c] via-[#5a189a] to-[#240b36] text-white px-5 py-4 shrink-0 shadow-sm rounded-b-2xl relative overflow-hidden border-b border-[#9d4edd]/30">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 blur-xl rounded-full" />
        <span className="text-[10px] uppercase font-mono tracking-widest text-[#c77dff]">
          Configuración y Métricas
        </span>
        <h1 className="text-xl font-extrabold tracking-tight mt-0.5 flex items-center gap-2">
          <Settings className="w-5 h-5 text-[#9d4edd] animate-spin-slow" />
          Ajustes Taquería GAM
        </h1>
      </div>

      {/* Main Settings Body */}
      <div className="flex-1 overflow-y-auto px-5 pt-4 pb-24 flex flex-col gap-5">
        
        {/* 1. Statistics Cards (Bento) */}
        <div className="flex flex-col gap-3">
          <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 px-1Prices">
            <BarChart3 className="w-3.5 h-3.5 text-[#9d4edd]" />
            Métricas de Inventario
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#1a0b2e] border border-[#3c096c]/40 p-3.5 rounded-xl shadow-sm text-center">
              <span className="text-2xl font-extrabold text-[#c77dff] block">
                {total}
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase block mt-1">
                Especialidades
              </span>
            </div>
            
            <div className="bg-[#1a0b2e] border border-[#3c096c]/40 p-3.5 rounded-xl shadow-sm text-center">
              <span className="text-2xl font-extrabold text-emerald-400 block">
                ${averagePrice} <span className="text-xs font-semibold">MXN</span>
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase block mt-1">
                Precio Promedio
              </span>
            </div>
          </div>

          {/* Category split visual meters */}
          <div className="bg-[#1a0b2e] border border-[#3c096c]/40 p-4 rounded-xl shadow-sm flex flex-col gap-3">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
              Distribución por Categorías
            </span>

            {/* Carnes bar */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs font-bold text-slate-300">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#9d4edd]" />
                  Carnes
                </span>
                <span>{carnesCount} ({getPercentage(carnesCount)}%)</span>
              </div>
              <div className="w-full bg-[#0f051d] h-2.5 rounded-full overflow-hidden border border-[#3c096c]/30">
                <div 
                  className="bg-[#9d4edd] h-full rounded-full transition-all duration-550" 
                  style={{ width: `${getPercentage(carnesCount)}%` }}
                />
              </div>
            </div>

            {/* Cortes bar */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs font-bold text-slate-300">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  Cortes Finos
                </span>
                <span>{cortesCount} ({getPercentage(cortesCount)}%)</span>
              </div>
              <div className="w-full bg-[#0f051d] h-2.5 rounded-full overflow-hidden border border-[#3c096c]/30">
                <div 
                  className="bg-[#2d6a4f] h-full rounded-full transition-all duration-550" 
                  style={{ width: `${getPercentage(cortesCount)}%` }}
                />
              </div>
            </div>

            {/* Órganos bar */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs font-bold text-slate-300">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#c77dff]" />
                  Órganos
                </span>
                <span>{organosCount} ({getPercentage(organosCount)}%)</span>
              </div>
              <div className="w-full bg-[#0f051d] h-2.5 rounded-full overflow-hidden border border-[#3c096c]/30">
                <div 
                  className="bg-[#7b2cbf] h-full rounded-full transition-all duration-555" 
                  style={{ width: `${getPercentage(organosCount)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 2. Database Controls */}
        <div className="flex flex-col gap-3">
          <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 px-1">
            <Database className="w-3.5 h-3.5 text-[#9d4edd]" />
            Mantenimiento de Datos
          </h2>

          <div className="bg-[#1a0b2e] border border-[#3c096c]/40 rounded-xl shadow-sm p-4 flex flex-col gap-4 text-slate-100">
            
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xs font-bold text-slate-200">Restablecer Menú Original</h3>
                <p className="text-[10px] text-slate-450 mt-0.5 leading-relaxed">
                  Recarga los 6 tacos predeterminados de la casa en la memoria del sistema.
                </p>
              </div>
              <button
                id="btn-settings-reset"
                type="button"
                onClick={onResetFactoryData}
                className="p-2 rounded-lg bg-[#1b4332]/30 hover:bg-[#1b4332]/60 text-emerald-450 border border-[#2d6a4f]/40 transition shrink-0 cursor-pointer text-xs font-bold flex items-center gap-1"
              >
                <RefreshCw className="w-4 h-4" /> RECARGAR
              </button>
            </div>

            <hr className="border-[#3c096c]/35" />

            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xs font-bold text-slate-200">Vaciar Todo el Catálogo</h3>
                <p className="text-[10px] text-slate-450 mt-0.5 leading-relaxed">
                  Borra todos los elementos actualmente ingresados en el inventario de Tacos La Rata.
                </p>
              </div>
              <button
                id="btn-settings-clear"
                type="button"
                onClick={onClearAll}
                className="p-2 rounded-lg bg-[#590d22]/30 hover:bg-[#590d22]/60 text-rose-350 border border-[#dc2f02]/40 transition shrink-0 cursor-pointer text-xs font-bold flex items-center gap-1"
              >
                VACIAR
              </button>
            </div>

          </div>
        </div>

        {/* 3. System Specs Info Section */}
        <div className="flex flex-col gap-2">
          <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-1">
            Información de la Sucursal
          </h2>
          
          <div className="bg-[#1a0b2e] border border-[#3c096c]/40 rounded-xl p-4 flex flex-col gap-2.5 text-slate-350">
            <div className="flex justify-between items-center text-xs">
              <span className="flex items-center gap-1 font-semibold text-slate-400">
                <Landmark className="w-3.5 h-3.5 text-[#9d4edd]" />
                Negocio:
              </span>
              <span className="font-bold text-[#c77dff] font-serif italic text-sm">Tacos La Rata</span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="flex items-center gap-1 font-semibold text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-[#9d4edd]" />
                Ubicación:
              </span>
              <span className="text-slate-200 font-semibold">CDMX · GAM</span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="flex items-center gap-1 font-semibold text-slate-400">
                <Landmark className="w-3.5 h-3.5 text-[#9d4edd]" />
                Estado del Servidor:
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-400 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Online / LocalStorage
              </span>
            </div>
            
            <div className="text-[10px] text-center text-slate-500 pt-2 border-t border-[#3c096c]/20 mt-1">
              Sabor premium garantizado en Tacos La Rata 🐭🌮
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
