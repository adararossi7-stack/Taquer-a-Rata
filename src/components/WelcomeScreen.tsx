/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Utensils, Compass, ChevronRight, User, ShieldAlert, ChefHat } from 'lucide-react';
import mouseChefLogo from '../assets/images/mouse_chef_logo_1779753633327.png';

interface WelcomeScreenProps {
  onEnterRole: (role: 'client' | 'admin' | 'employee') => void;
  onEnterInventory: () => void;
}

export default function WelcomeScreen({ onEnterRole, onEnterInventory }: WelcomeScreenProps) {
  return (
    <div className="min-h-full bg-gradient-to-b from-[#1a0b2e] to-[#0f051d] text-slate-100 flex flex-col justify-between p-6 overflow-y-auto relative">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#9d4edd]/15 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 left-10 w-48 h-48 bg-[#3c096c]/20 blur-[80px] pointer-events-none rounded-full" />

      {/* Top Banner / Hero Header */}
      <motion.div 
        className="w-full text-center mt-2 shrink-0 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold bg-[#3c096c]/40 text-[#c77dff] border border-[#9d4edd]/25 mb-2 backdrop-blur-md uppercase tracking-wider font-mono">
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-[#9d4edd]" />
          Nueva Sucursal Premium
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#9d4edd] drop-shadow-[0_0_15px_rgba(157,78,221,0.2)]">
          Tacos La Rata
        </h1>
        <p className="text-[#c77dff]/70 mt-1.5 font-serif italic text-xs">
          "Sabor de CDMX, directo al paladar" 🐭🌮
        </p>
      </motion.div>

      {/* Mid Section: Mouse Chef Mascot Logo & Interactive Welcome */}
      <motion.div 
        className="my-auto flex flex-col items-center justify-center py-4 z-10"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="relative group">
          {/* Animated Purple Halo behind the logo */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#9d4edd] to-[#3c096c] rounded-full blur-xl scale-95 opacity-55 group-hover:scale-105 group-hover:opacity-75 transition duration-500" />
          
          <div className="relative bg-[#1a0b2e]/60 p-3.5 border border-[#3c096c] backdrop-blur-md rounded-full max-w-[220px]">
            <img 
              id="img-welcome-chef"
              src={mouseChefLogo} 
              alt="Ratón Chef - Tacos La Rata" 
              className="w-36 h-36 object-cover rounded-full pointer-events-none ring-4 ring-[#9d4edd]/30"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Promo details */}
        <div className="text-center mt-4 max-w-sm px-4">
          <h2 className="text-sm font-serif italic text-white flex items-center justify-center gap-2">
            <Utensils className="w-4 h-4 text-[#9d4edd]" />
            ¡Elige tu tipo de Perfil!
          </h2>
          <p className="text-[11px] text-slate-400 mt-1 lines-clamp-2 leading-relaxed">
            Hemos configurado portales específicos para nuestros clientes, personal de cocina y gerencia. Selecciona tu perfil abajo:
          </p>
        </div>
      </motion.div>

      {/* Role Gateways - Three different forms in different pages */}
      <motion.div 
        className="w-full max-w-sm mx-auto mb-2 z-10 flex flex-col gap-2.5 mt-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        {/* 1. Formulario Cliente */}
        <button
          id="btn-role-client"
          onClick={() => onEnterRole('client')}
          className="w-full flex items-center justify-between bg-[#3c096c] hover:bg-[#5a189a] text-white font-extrabold py-3 px-4 rounded-xl shadow-md border border-[#9d4edd]/30 transition-all cursor-pointer text-xs uppercase tracking-wider"
        >
          <span className="flex items-center gap-2">
            <User className="w-4 h-4 text-[#c77dff]" />
            1. Portal Cliente (Ordenar Tacos)
          </span>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>

        {/* 2. Formulario Empleado */}
        <button
          id="btn-role-employee"
          onClick={() => onEnterRole('employee')}
          className="w-full flex items-center justify-between bg-[#1b4332] hover:bg-[#2d6a4f] text-white font-extrabold py-3 px-4 rounded-xl shadow-md border border-emerald-500/30 transition-all cursor-pointer text-xs uppercase tracking-wider"
        >
          <span className="flex items-center gap-2">
            <ChefHat className="w-4 h-4 text-emerald-400" />
            2. Portal Empleado (Cocina)
          </span>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>

        {/* 3. Formulario Administrador */}
        <button
          id="btn-role-admin"
          onClick={() => onEnterRole('admin')}
          className="w-full flex items-center justify-between bg-[#240b36] hover:bg-[#3c096c]/80 text-white font-extrabold py-3 px-4 rounded-xl shadow-md border border-red-500/10 transition-all cursor-pointer text-xs uppercase tracking-wider"
        >
          <span className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-red-400" />
            3. Portal Administrador (Contraseña)
          </span>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>

        {/* Disliked old/default menu gate */}
        <div className="flex justify-between items-center mt-2.5 pt-2 border-t border-[#3c096c]/30 text-[9px] text-slate-500 font-mono">
          <span>SUCURSAL CDMX · GAM</span>
          <button 
            onClick={onEnterInventory}
            className="text-[#c77dff] hover:underline font-bold"
          >
            Ver Inventario General Original →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
