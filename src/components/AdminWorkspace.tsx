import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, KeyRound, Database, Tag, BookOpen, ShoppingBag, 
  Plus, Edit2, Trash2, X, Check, RefreshCw, AlertTriangle, ArrowLeft, Sparkles, ChefHat, CupSoda
} from 'lucide-react';
import { CategoryCRUD, DishCRUD, OrderCRUD, BeverageCRUD } from '../types';

interface AdminWorkspaceProps {
  categories: CategoryCRUD[];
  dishes: DishCRUD[];
  beverages: BeverageCRUD[];
  orders: OrderCRUD[];
  onUpdateCategories: (cats: CategoryCRUD[]) => void;
  onUpdateDishes: (dishes: DishCRUD[]) => void;
  onUpdateBeverages: (beverages: BeverageCRUD[]) => void;
  onUpdateOrders: (orders: OrderCRUD[]) => void;
  onBackToWelcome: () => void;
  ingredientsAvailability?: {[key: string]: boolean};
  onToggleIngredientAvailability?: (ing: string) => void;
}

export default function AdminWorkspace({
  categories,
  dishes,
  beverages,
  orders,
  onUpdateCategories,
  onUpdateDishes,
  onUpdateBeverages,
  onUpdateOrders,
  onBackToWelcome,
  ingredientsAvailability,
  onToggleIngredientAvailability
}: AdminWorkspaceProps) {
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [passwordError, setPasswordError] = useState<string>('');
  const [showRecoveryHint, setShowRecoveryHint] = useState<boolean>(false);
  const [adminPassword, setAdminPassword] = useState<string>(() => {
    return localStorage.getItem('tacos_la_rata_admin_pass') || 'rata123';
  });
  const [newPasswordValue, setNewPasswordValue] = useState<string>('');
  const [savePasswordSuccess, setSavePasswordSuccess] = useState<boolean>(false);

  // Navigation states inside CRM
  const [activeCrud, setActiveCrud] = useState<'categories' | 'dishes' | 'orders' | 'ingredients' | 'beverages'>('categories');

  // Form states (Add/Edit)
  const [showModal, setShowModal] = useState<boolean>(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  
  // Selected IDs for editing
  const [selectedCatId, setSelectedCatId] = useState<string | null>(null);
  const [selectedDishId, setSelectedDishId] = useState<string | null>(null);
  const [selectedBevId, setSelectedBevId] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  // Category Fields
  const [catId, setCatId] = useState<string>('');
  const [catNombrePlatillo, setCatNombrePlatillo] = useState<string>('');
  const [catDescripcion, setCatDescripcion] = useState<string>('');

  // Dish Fields
  const [dishId, setDishId] = useState<string>('');
  const [dishNombre, setDishNombre] = useState<string>('');
  const [dishDescripcion, setDishDescripcion] = useState<string>('');
  const [dishPrecio, setDishPrecio] = useState<number>(18);

  // Beverage Fields
  const [bevId, setBevId] = useState<string>('');
  const [bevNombre, setBevNombre] = useState<string>('');
  const [bevPrecio, setBevPrecio] = useState<number>(18);

  // Order Fields
  const [orderId, setOrderId] = useState<string>('');
  const [orderNombre, setOrderNombre] = useState<string>('');
  const [orderCatId, setOrderCatId] = useState<string>('');
  const [orderPrecio, setOrderPrecio] = useState<number>(0);
  const [orderTotal, setOrderTotal] = useState<number>(0);

  // Form Validation
  const [formError, setFormError] = useState<string>('');

  // Password submission
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === adminPassword) {
      setIsAuthenticated(true);
      setPasswordError('');
      setPasswordInput('');
    } else {
      setPasswordError('Contraseña incorrecta. Pista: Es un roedor muy simpático de 7 letras seguida de números.');
    }
  };

  const handleRecoverPassword = () => {
    setShowRecoveryHint(true);
  };

  // Helper generators
  const generateRandomId = (prefix: string) => {
    return `${prefix}-${Math.floor(100 + Math.random() * 900)}`;
  };

  // Modal Triggers
  const openAddModal = () => {
    setFormError('');
    setModalMode('add');
    
    if (activeCrud === 'categories') {
      setCatId(generateRandomId('CAT'));
      setCatNombrePlatillo('');
      setCatDescripcion('');
    } else if (activeCrud === 'dishes') {
      setDishId(generateRandomId('DIS'));
      setDishNombre('');
      setDishDescripcion('');
      setDishPrecio(20);
    } else if (activeCrud === 'beverages') {
      setBevId('DRK-' + Math.floor(100 + Math.random() * 900));
      setBevNombre('');
      setBevPrecio(20);
    } else {
      setOrderId(generateRandomId('PED'));
      setOrderNombre('');
      setOrderCatId(categories[0]?.id_categoria || 'CAT-001');
      setOrderPrecio(20);
      setOrderTotal(20);
    }
    setShowModal(true);
  };

  const openEditModal = (item: any) => {
    setFormError('');
    setModalMode('edit');
    
    if (activeCrud === 'categories') {
      const data = item as CategoryCRUD;
      setSelectedCatId(data.id_categoria);
      setCatId(data.id_categoria);
      setCatNombrePlatillo(data.nombre_platillo);
      setCatDescripcion(data.descripcion);
    } else if (activeCrud === 'dishes') {
      const data = item as DishCRUD;
      setSelectedDishId(data.id_platillo);
      setDishId(data.id_platillo);
      setDishNombre(data.nombre_platillo);
      setDishDescripcion(data.descripcion);
      setDishPrecio(data.precio);
    } else if (activeCrud === 'beverages') {
      const data = item as BeverageCRUD;
      setSelectedBevId(data.id);
      setBevId(data.id);
      setBevNombre(data.name);
      setBevPrecio(data.price);
    } else {
      const data = item as OrderCRUD;
      setSelectedOrderId(data.id_pedido);
      setOrderId(data.id_pedido);
      setOrderNombre(data.nombre_platillo);
      setOrderCatId(data.id_categoria);
      setOrderPrecio(data.precio);
      setOrderTotal(data.total);
    }
    setShowModal(true);
  };

  // CRUD Submissions
  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (activeCrud === 'categories') {
      if (!catNombrePlatillo.trim() || !catDescripcion.trim()) {
        setFormError('Todos los campos son obligatorios');
        return;
      }

      if (modalMode === 'add') {
        const exists = categories.some(c => c.id_categoria === catId);
        if (exists) {
          setFormError('ID de Categoría ya existente');
          return;
        }
        const updated = [...categories, {
          id_categoria: catId,
          nombre_platillo: catNombrePlatillo.trim(),
          descripcion: catDescripcion.trim()
        }];
        onUpdateCategories(updated);
      } else {
        const updated = categories.map(c => 
          c.id_categoria === selectedCatId 
            ? { ...c, nombre_platillo: catNombrePlatillo.trim(), descripcion: catDescripcion.trim() }
            : c
        );
        onUpdateCategories(updated);
      }
    } 
    
    else if (activeCrud === 'dishes') {
      if (!dishNombre.trim() || !dishDescripcion.trim() || !dishPrecio) {
        setFormError('Todos los campos son obligatorios');
        return;
      }
      if (dishPrecio <= 0) {
        setFormError('El precio debe ser un número mayor a cero');
        return;
      }

      if (modalMode === 'add') {
        const exists = dishes.some(d => d.id_platillo === dishId);
        if (exists) {
          setFormError('ID de Platillo ya existente');
          return;
        }
        const updated = [...dishes, {
          id_platillo: dishId,
          nombre_platillo: dishNombre.trim(),
          descripcion: dishDescripcion.trim(),
          precio: Number(dishPrecio)
        }];
        onUpdateDishes(updated);
      } else {
        const updated = dishes.map(d => 
          d.id_platillo === selectedDishId 
            ? { ...d, nombre_platillo: dishNombre.trim(), descripcion: dishDescripcion.trim(), precio: Number(dishPrecio) }
            : d
        );
        onUpdateDishes(updated);
      }
    } 
    
    else if (activeCrud === 'beverages') {
      if (!bevNombre.trim() || !bevPrecio) {
        setFormError('Todos los campos son obligatorios');
        return;
      }
      if (bevPrecio <= 0) {
        setFormError('El precio debe ser un número mayor a cero');
        return;
      }

      if (modalMode === 'add') {
        const exists = beverages.some(b => b.id === bevId);
        if (exists) {
          setFormError('ID de Bebida ya existente');
          return;
        }
        const updated = [...beverages, {
          id: bevId,
          name: bevNombre.trim(),
          price: Number(bevPrecio),
          disponible: true
        }];
        onUpdateBeverages(updated);
      } else {
        const updated = beverages.map(b => 
          b.id === selectedBevId 
            ? { ...b, name: bevNombre.trim(), price: Number(bevPrecio) }
            : b
        );
        onUpdateBeverages(updated);
      }
    }

    else {
      // Pedidos
      if (!orderNombre.trim() || !orderPrecio || !orderTotal) {
        setFormError('Debe ingresar un nombre de platillo y precios coherentes');
        return;
      }

      if (modalMode === 'add') {
        const exists = orders.some(o => o.id_pedido === orderId);
        if (exists) {
          setFormError('ID de Pedido ya existente');
          return;
        }
        const newOrder: OrderCRUD = {
          id_pedido: orderId,
          nombre_platillo: orderNombre.trim(),
          id_categoria: orderCatId,
          precio: Number(orderPrecio),
          total: Number(orderTotal),
          idCliente: 'CLIENTE-ANON',
          nombreCliente: 'Cliente Mostrador',
          telefonoCliente: 'N/A',
          direccionCliente: 'Consumo Local',
          items: [],
          refrescoCount: 0,
          tacoCount: 1,
          status: 'Recibido',
          metodoPago: 'Efectivo',
          fecha: new Date().toLocaleDateString()
        };
        const updated = [newOrder, ...orders];
        onUpdateOrders(updated);
      } else {
        const updated = orders.map(o => 
          o.id_pedido === selectedOrderId 
            ? { ...o, nombre_platillo: orderNombre.trim(), id_categoria: orderCatId, precio: Number(orderPrecio), total: Number(orderTotal) }
            : o
        );
        onUpdateOrders(updated);
      }
    }

    setShowModal(false);
  };

  const handleDeleteItem = (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este registro?')) return;
    
    if (activeCrud === 'categories') {
      const updated = categories.filter(c => c.id_categoria !== id);
      onUpdateCategories(updated);
    } else if (activeCrud === 'dishes') {
      const updated = dishes.filter(d => d.id_platillo !== id);
      onUpdateDishes(updated);
    } else if (activeCrud === 'beverages') {
      const updated = beverages.filter(b => b.id !== id);
      onUpdateBeverages(updated);
    } else {
      const updated = orders.filter(o => o.id_pedido !== id);
      onUpdateOrders(updated);
    }
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-full bg-gradient-to-b from-[#1a0b2e] to-[#0f051d] text-slate-100 flex flex-col justify-between p-6 overflow-y-auto relative">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#9d4edd]/10 blur-[90px] pointer-events-none rounded-full" />
        
        {/* Top Header */}
        <div className="text-center mt-6 z-10">
          <button 
            onClick={onBackToWelcome}
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-[#c77dff] mb-4 bg-[#110620]/80 px-3 py-1.5 rounded-xl border border-[#3c096c]/40 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver a Bienvenida
          </button>

          <div className="mx-auto w-14 h-14 bg-[#3c096c]/40 border border-[#9d4edd]/40 rounded-2xl flex items-center justify-center mb-3">
            <Lock className="w-7 h-7 text-[#9d4edd] animate-pulse" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#9d4edd]">
            Acceso Administrativo
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
            Ingrese la contraseña del personal autorizado de Tacos La Rata.
          </p>
        </div>

        {/* Credentials form */}
        <form onSubmit={handleLogin} className="my-auto max-w-sm w-full mx-auto bg-[#160a28]/80 border border-[#3c096c]/50 p-6 rounded-2xl shadow-xl z-10 flex flex-col gap-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
              Contraseña de Acceso
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3 top-2.5 h-4 w-4 text-[#9d4edd]" />
              <input
                id="input-admin-password"
                type="password"
                placeholder="Introduzca contraseña..."
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full bg-[#0f051d] border border-[#3c096c] rounded-xl pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#9d4edd] transition-colors"
              />
            </div>
            {passwordError && (
              <span className="text-[10px] text-red-400 font-semibold mt-1.5 block leading-relaxed bg-red-950/20 px-2 py-1 rounded">
                {passwordError}
              </span>
            )}
          </div>

          <button
            id="btn-admin-submit-login"
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-[#9d4edd] hover:bg-[#7b2cbf] text-white font-extrabold py-3 px-4 rounded-xl shadow-lg shadow-[#9d4edd]/25 text-xs uppercase tracking-wider transition-all"
          >
            Validar Credenciales
          </button>

          {/* Recovery Tools */}
          <div className="flex flex-col gap-1.5 mt-2 pt-3 border-t border-[#3c096c]/30 text-center">
            <button
              id="btn-admin-recover"
              type="button"
              onClick={handleRecoverPassword}
              className="text-[#c77dff] hover:text-[#e0aaff] text-[10px] font-bold hover:underline transition-all"
            >
              ¿Olvidaste la contraseña? Recuperar
            </button>
          </div>

          <AnimatePresence>
            {showRecoveryHint && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-[#0f051d] border border-dashed border-[#9d4edd]/40 p-3 rounded-xl flex flex-col gap-2"
              >
                <div className="flex items-center gap-1 text-yellow-400 text-[10px] font-extrabold">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  PISTA DE SEGURIDAD RECOMENDADA
                </div>
                <p className="text-[9px] text-slate-400 leading-normal">
                  La contraseña inicial por defecto es <span className="text-[#9d4edd] font-mono font-bold select-all bg-[#1a0b2e] px-1.5 py-0.5 rounded border border-[#3c096c]">rata123</span>.
                </p>
                
                <div className="mt-1 pt-1 border-t border-[#3c096c]/30 flex flex-col gap-1.5">
                  <span className="text-[8px] text-slate-400 uppercase font-mono font-bold block text-left">Nueva Contraseña:</span>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      placeholder="Nueva contraseña..."
                      value={newPasswordValue}
                      onChange={(e) => {
                        setNewPasswordValue(e.target.value);
                        setSavePasswordSuccess(false);
                      }}
                      className="flex-1 bg-[#160a28] border border-[#3c096c] rounded-lg px-2 py-1 text-[10px] text-white focus:outline-none focus:border-[#9d4edd]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (newPasswordValue.trim()) {
                          const trimPass = newPasswordValue.trim();
                          setAdminPassword(trimPass);
                          localStorage.setItem('tacos_la_rata_admin_pass', trimPass);
                          setSavePasswordSuccess(true);
                          setNewPasswordValue('');
                        }
                      }}
                      className="bg-[#9d4edd] hover:bg-[#7b2cbf] text-white font-bold px-2 py-1 rounded-lg text-[9px] transition-colors cursor-pointer"
                    >
                      Guardar
                    </button>
                  </div>
                  {savePasswordSuccess && (
                    <span className="text-[8px] text-emerald-400 font-semibold block text-left">
                      ✓ ¡Contraseña cambiada! Prueba a iniciar sesión ahora.
                    </span>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
 
        <p className="text-[9px] text-center text-slate-500 mt-4 font-mono z-10 uppercase tracking-widest">
          Consola Maestra de Tacos La Rata v3.0
        </p>
      </div>
    );
  }

  // CRM Console Screen
  return (
    <div className="flex flex-col h-full bg-[#0f051d] text-slate-100">
      {/* Dynamic Master CRM Header */}
      <div className="bg-gradient-to-r from-[#240b36] via-[#3c096c] to-[#1a0b2e] px-5 py-4 shrink-0 shadow-lg border-b border-[#9d4edd]/20 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToWelcome}
            className="p-2 bg-[#0f051d] hover:bg-[#3c096c] border border-[#3c096c]/60 hover:border-[#9d4edd]/80 rounded-xl text-slate-300 hover:text-white transition-all cursor-pointer flex items-center justify-center shadow-inner"
            title="Regresar a Página Principal / Inicio"
            id="btn-admin-back-to-home"
          >
            <ArrowLeft className="w-4 h-4 text-[#9d4edd]" />
          </button>
          <div>
            <span className="text-[9px] font-mono uppercase tracking-widest text-[#c77dff]">
              CONSOLA DE ADMINISTRADOR
            </span>
            <h1 className="text-base font-extrabold tracking-tight mt-0.5 text-white flex items-center gap-1.5">
              <Database className="w-4 h-4 text-[#9d4edd]" />
              Consola Maestra de Tacos La Rata
            </h1>
          </div>
        </div>
        <button
          onClick={() => setIsAuthenticated(false)}
          className="text-[9px] font-mono font-extrabold text-[#c77dff] hover:text-white bg-[#0f051d] border border-[#3c096c] px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          CERRAR SESIÓN
        </button>
      </div>

      {/* CRUD Tabs Selector */}
      <div className="px-4 py-2 bg-[#1a0b2e]/60 border-b border-[#3c096c]/30 flex gap-1.5 shrink-0 overflow-x-auto select-none">
        {[
          { key: 'categories', label: 'Categorías', icon: Tag, color: 'text-[#9d4edd]' },
          { key: 'dishes', label: 'Platillos', icon: BookOpen, color: 'text-[#52b788]' },
          { key: 'beverages', label: 'Bebidas', icon: CupSoda, color: 'text-sky-400' },
          { key: 'orders', label: 'Pedidos', icon: ShoppingBag, color: 'text-amber-400' },
          { key: 'ingredients', label: 'Toppings', icon: ChefHat, color: 'text-violet-400' }
        ].map((tab) => {
          const isSelected = activeCrud === tab.key;
          const IconComp = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveCrud(tab.key as any)}
              className={`flex-1 py-2 px-1 rounded-lg text-[10px] uppercase font-bold tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer border ${
                isSelected 
                  ? 'bg-[#3c096c] text-[#c77dff] border-[#9d4edd]/50 scale-[1.02] shadow' 
                  : 'bg-[#0f051d] hover:bg-[#110620] text-slate-400 border-[#3c096c]/20'
              }`}
            >
              <IconComp className={`w-3 h-3 ${tab.color}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* CRUD Main lists */}
      <div className="flex-1 overflow-y-auto px-4 py-3 pb-24 flex flex-col gap-3">
        <div className="flex justify-between items-center px-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
            {activeCrud === 'categories' && `Mostrando ${categories.length} Categorías`}
            {activeCrud === 'dishes' && `Mostrando ${dishes.length} Platillos en Menú`}
            {activeCrud === 'beverages' && `Mostrando ${beverages.length} Bebidas Frías`}
            {activeCrud === 'orders' && `Mostrando ${orders.length} Registros de Pedidos`}
            {activeCrud === 'ingredients' && 'Ingredientes Toppings Disponibilidad'}
          </span>

          {activeCrud !== 'ingredients' && (
            <button
              id="btn-admin-add-item"
              onClick={openAddModal}
              className="inline-flex items-center gap-1 bg-[#9d4edd]/25 hover:bg-[#9d4edd]/40 border border-[#9d4edd]/50 px-2.5 py-1 rounded-lg text-[10px] font-bold text-white transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#9d4edd]" />
              NUEVO REGISTRO
            </button>
          )}
        </div>

        {/* 1. Categorías List View */}
        {activeCrud === 'categories' && (
          <div className="flex flex-col gap-2">
            {categories.length === 0 ? (
              <div className="text-center py-8 font-mono text-xs text-slate-500 bg-[#160a28]/40 border border-dashed border-[#3c096c]/40 rounded-xl">
                No hay categorías. Crea una nueva arriba.
              </div>
            ) : (
              categories.map(cat => (
                <div key={cat.id_categoria} className="bg-[#1a0b2e]/80 border border-[#3c096c]/30 rounded-xl p-3 flex flex-col gap-1.5 shadow-sm hover:border-[#9d4edd]/40 transition duration-150">
                  <div className="flex justify-between items-start">
                    <span className="font-mono text-[9px] bg-[#3c096c] border border-[#9d4edd]/30 text-[#c77dff] px-2 py-0.5 rounded">
                      ID: {cat.id_categoria}
                    </span>
                    <div className="flex gap-1.5">
                      <button 
                        onClick={() => openEditModal(cat)}
                        className="p-1 rounded bg-[#3c096c]/30 hover:bg-[#3c096c] text-[#c77dff] transition"
                        title="Editar"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                      <button 
                        onClick={() => handleDeleteItem(cat.id_categoria)}
                        className="p-1 rounded bg-red-950/20 hover:bg-red-900/40 text-red-400 transition"
                        title="Eliminar"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-[11px] font-extrabold text-[#c77dff] uppercase tracking-wide">
                      {cat.nombre_platillo}
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">
                      {cat.descripcion}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* 2. Platillos List View */}
        {activeCrud === 'dishes' && (
          <div className="flex flex-col gap-2">
            {dishes.length === 0 ? (
              <div className="text-center py-8 font-mono text-xs text-slate-500 bg-[#160a28]/40 border border-dashed border-[#3c096c]/40 rounded-xl">
                No hay platillos creados. Crea uno nuevo arriba.
              </div>
            ) : (
              dishes.map(dish => (
                <div key={dish.id_platillo} className="bg-[#1a0b2e]/80 border border-[#3c096c]/30 rounded-xl p-3 flex items-center justify-between shadow-sm hover:border-[#9d4edd]/40 transition duration-150">
                  <div className="flex flex-col gap-1 pr-4">
                    <div className="flex items-center gap-2 flex-wrap pb-1">
                      <span className="font-mono text-[9px] bg-[#3c096c]/60 text-[#c77dff] px-1.5 py-0.5 rounded border border-[#9d4edd]/20">
                        ID: {dish.id_platillo}
                      </span>
                      <span className="text-xs font-black text-white shrink-0">${dish.precio} MXN</span>
                      
                      {/* Availability Manage Toggle Button */}
                      <button
                        type="button"
                        onClick={() => {
                          const updated = dishes.map(d => 
                            d.id_platillo === dish.id_platillo 
                              ? { ...d, disponible: d.disponible === false ? true : false } 
                              : d
                          );
                          onUpdateDishes(updated);
                        }}
                        className={`text-[8px] font-extrabold px-2 py-0.5 rounded cursor-pointer uppercase transition-all ${
                          dish.disponible !== false
                            ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-900/50'
                            : 'bg-red-950/60 text-red-400 border border-red-500/20 hover:bg-red-900/50'
                        }`}
                        title="Haga clic para cambiar disponibilidad"
                      >
                        {dish.disponible !== false ? '● Disponible' : '○ Agotado'}
                      </button>
                    </div>
                    <h4 className="text-[11px] font-extrabold text-white uppercase tracking-wide">
                      {dish.nombre_platillo}
                    </h4>
                    <p className="text-[9px] text-slate-400 leading-normal max-w-[240px]">
                      {dish.descripcion}
                    </p>
                  </div>
                  
                  <div className="flex gap-1 shrink-0">
                    <button 
                      onClick={() => openEditModal(dish)}
                      className="p-1.5 rounded bg-[#3c096c]/30 hover:bg-[#3c096c] text-[#c77dff] transition cursor-pointer"
                      title="Editar"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                    <button 
                      onClick={() => handleDeleteItem(dish.id_platillo)}
                      className="p-1.5 rounded bg-red-950/20 hover:bg-red-900/40 text-red-400 transition cursor-pointer"
                      title="Eliminar"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* 2.5. Bebidas List View */}
        {activeCrud === 'beverages' && (
          <div className="flex flex-col gap-2">
            {beverages.length === 0 ? (
              <div className="text-center py-8 font-mono text-xs text-slate-500 bg-[#160a28]/40 border border-dashed border-[#3c096c]/40 rounded-xl">
                No hay bebidas creadas. Crea una nueva arriba.
              </div>
            ) : (
              beverages.map(bev => (
                <div key={bev.id} className="bg-[#1a0b2e]/80 border border-[#3c096c]/30 rounded-xl p-3 flex items-center justify-between shadow-sm hover:border-[#9d4edd]/40 transition duration-150">
                  <div className="flex flex-col gap-1 pr-4">
                    <div className="flex items-center gap-2 flex-wrap pb-1">
                      <span className="font-mono text-[9px] bg-sky-950/60 text-sky-400 px-1.5 py-0.5 rounded border border-sky-500/20">
                        ID: {bev.id}
                      </span>
                      <span className="text-xs font-black text-white shrink-0">${bev.price} MXN</span>
                      
                      {/* Beverage Availability Manage Toggle */}
                      <button
                        type="button"
                        onClick={() => {
                          const updated = beverages.map(b => 
                            b.id === bev.id 
                              ? { ...b, disponible: b.disponible === false ? true : false } 
                              : b
                          );
                          onUpdateBeverages(updated);
                        }}
                        className={`text-[8px] font-extrabold px-2 py-0.5 rounded cursor-pointer uppercase transition-all ${
                          bev.disponible !== false
                            ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-900/50'
                            : 'bg-red-950/60 text-red-400 border border-red-500/20 hover:bg-red-900/50'
                        }`}
                        title="Haga clic para cambiar disponibilidad"
                      >
                        {bev.disponible !== false ? '● Disponible' : '○ Agotado'}
                      </button>
                    </div>
                    <h4 className="text-[11px] font-extrabold text-white uppercase tracking-wide">
                      {bev.name}
                    </h4>
                  </div>
                  
                  <div className="flex gap-1 shrink-0">
                    <button 
                      onClick={() => openEditModal(bev)}
                      className="p-1.5 rounded bg-[#3c096c]/30 hover:bg-[#3c096c] text-[#c77dff] transition cursor-pointer"
                      title="Editar"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                    <button 
                      onClick={() => handleDeleteItem(bev.id)}
                      className="p-1.5 rounded bg-red-950/20 hover:bg-red-900/40 text-red-400 transition cursor-pointer"
                      title="Eliminar"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* 3. Pedidos List View */}
        {activeCrud === 'orders' && (
          <div className="flex flex-col gap-2">
            {orders.length === 0 ? (
              <div className="text-center py-8 font-mono text-xs text-slate-500 bg-[#160a28]/40 border border-dashed border-[#3c096c]/40 rounded-xl">
                No hay registros de pedidos disponibles. Los clientes generan pedidos en su sección.
              </div>
            ) : (
              orders.map(order => (
                <div key={order.id_pedido} className="bg-[#1a0b2e]/80 border border-[#3c096c]/30 rounded-xl p-3 flex flex-col gap-2 shadow-sm relative hover:border-[#9d4edd]/40 transition duration-150">
                  <div className="flex justify-between items-center border-b border-[#3c096c]/20 pb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[9px] bg-amber-950/50 text-amber-400 border border-amber-500/30 px-1.5 py-0.5 rounded">
                        ID: {order.id_pedido}
                      </span>
                      <span className="text-[9px] text-[#c77dff] font-sans font-semibold">
                        {order.status}
                      </span>
                    </div>
                    
                    <div className="flex gap-1">
                      <button 
                        onClick={() => openEditModal(order)}
                        className="p-1 rounded bg-[#3c096c]/20 hover:bg-[#3c096c] text-[#c77dff] transition"
                        title="Editar"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => handleDeleteItem(order.id_pedido)}
                        className="p-1 rounded bg-red-950/20 hover:bg-red-900/40 text-red-400 transition"
                        title="Eliminar"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-between items-start text-xs rounded-lg bg-[#0f051d]/60 p-2 border border-[#3c096c]/10">
                    <div>
                      <h4 className="text-[11px] font-extrabold text-slate-200">
                        {order.nombre_platillo}
                      </h4>
                      <p className="text-[9px] text-slate-400 mt-0.5">
                        Cliente: <strong className="text-[#c77dff]">{order.nombreCliente}</strong> | {order.telefonoCliente}
                      </p>
                      <p className="text-[9px] text-slate-400 mt-0.5">
                        Categoría: {order.id_categoria} | Precio Unitario: ${order.precio} MXN
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] font-bold text-slate-400 block uppercase">Total cobrado</span>
                      <span className="text-xs font-black text-emerald-400">${order.total} MXN</span>
                    </div>
                  </div>

                  {/* Actions for Administrator status workflows */}
                  <div className="mt-1 flex gap-1 bg-[#120522] p-1.5 rounded-lg border border-[#3c096c]/20 items-center justify-between">
                    <span className="text-[9px] text-slate-400 uppercase font-mono">
                      Flujo: <strong className="text-[#9d4edd]">{order.status}</strong>
                    </span>
                    <div className="flex gap-1.5">
                      {order.status !== 'Enviado' && (
                        <button
                          type="button"
                          onClick={() => {
                            const updated = orders.map(o => o.id_pedido === order.id_pedido ? { ...o, status: 'Enviado' as const } : o);
                            onUpdateOrders(updated);
                          }}
                          className="px-2 py-1.5 bg-violet-950/40 border border-violet-500/40 text-violet-400 hover:text-white rounded text-[8px] uppercase font-black hover:bg-violet-900/40 transition cursor-pointer"
                        >
                          Marcar ENVIADO
                        </button>
                      )}
                      {order.status !== 'Entregado' && (
                        <button
                          type="button"
                          onClick={() => {
                            const updated = orders.map(o => o.id_pedido === order.id_pedido ? { ...o, status: 'Entregado' as const } : o);
                            onUpdateOrders(updated);
                          }}
                          className="px-2 py-1.5 bg-[#1b4332]/30 border border-emerald-500/40 text-emerald-400 hover:text-white rounded text-[8px] uppercase font-black hover:bg-[#1b4332] transition cursor-pointer"
                        >
                          Marcar ENTREGADO
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* 4. Ingredientes Toppings List View */}
        {activeCrud === 'ingredients' && (
          <div className="flex flex-col gap-2">
            <div className="p-3 bg-[#110620]/80 border border-[#3c096c]/30 rounded-xl leading-normal shrink-0">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                Disponibilidad de Ingredientes (Control de Stock)
              </span>
              <p className="text-[10px] text-slate-400 leading-normal">
                Previene que los clientes ordenen ingredientes que estén agotados en cocina. Los cambios se reflejarán inmediatamente en su menú de personalización.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              {['Cebolla', 'Cilantro', 'Piña', 'Limón', 'Salsa Roja', 'Salsa Verde', 'Guacamole Extra'].map((ing) => {
                const isAvailable = ingredientsAvailability?.[ing] !== false;
                return (
                  <div 
                    key={ing} 
                    className="bg-[#1a0b2e]/80 border border-[#3c096c]/30 rounded-xl p-3 flex justify-between items-center hover:border-[#9d4edd]/40 transition duration-155"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-black text-slate-200 uppercase tracking-wide">
                        {ing}
                      </span>
                      <span className="text-[9px] text-[#52b788] font-mono">
                        {isAvailable ? '✓ Disponible para pedido' : '✗ Agotado - bloqueado'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleIngredientAvailability?.(ing)}
                      className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-colors cursor-pointer border ${
                        isAvailable
                          ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-400 font-extrabold hover:bg-emerald-900/40'
                          : 'bg-red-950/40 border-red-500/50 text-red-400 font-extrabold hover:bg-red-900/40'
                      }`}
                    >
                      {isAvailable ? 'Disponible' : 'Agotado'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* CRUD Overlay Form Modal (Unified Dialog) */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-[#070110]/90 backdrop-blur-sm flex items-center justify-center p-6 text-slate-100">
          <form 
            onSubmit={handleSaveItem}
            className="bg-[#1a0b2e] border border-[#3c096c] rounded-2xl max-w-sm w-full p-5 shadow-2xl flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex justify-between items-center border-b border-[#3c096c]/40 pb-2">
              <h3 className="text-xs uppercase font-extrabold tracking-widest text-[#9d4edd] flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-[#9d4edd] animate-pulse" />
                {modalMode === 'add' ? 'Crear' : 'Editar'} {
                  activeCrud === 'categories' ? 'Categoría' :
                  activeCrud === 'dishes' ? 'Platillo' :
                  activeCrud === 'beverages' ? 'Bebida' : 'Pedido'
                }
              </h3>
              <button 
                type="button" 
                onClick={() => setShowModal(false)}
                className="p-1 rounded-full bg-[#0f051d] hover:bg-[#3c096c]/30 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div className="bg-[#590d22]/50 border border-[#dc2f02]/30 text-[10px] text-red-300 font-semibold px-3 py-2 rounded-lg">
                {formError}
              </div>
            )}

            {/* A. CATEGORIES FORM INPUTS */}
            {activeCrud === 'categories' && (
              <div className="flex flex-col gap-3">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    ID Categoría (Fijo)
                  </label>
                  <input
                    type="text"
                    disabled
                    value={catId}
                    className="w-full bg-[#0f051d]/50 border border-[#3c096c]/80 text-[#c77dff] font-mono text-xs px-2.5 py-1.5 rounded-lg select-all"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    Nombre del Platillo Asociado
                  </label>
                  <input
                    type="text"
                    value={catNombrePlatillo}
                    onChange={(e) => setCatNombrePlatillo(e.target.value)}
                    placeholder="Ej. Tacos al Pastor"
                    className="w-full bg-[#0f051d] border border-[#3c096c] text-slate-100 text-xs px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-[#9d4edd]"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    Descripción de la Categoría
                  </label>
                  <textarea
                    rows={3}
                    value={catDescripcion}
                    onChange={(e) => setCatDescripcion(e.target.value)}
                    placeholder="Descripción para catalogar..."
                    className="w-full bg-[#0f051d] border border-[#3c096c] text-slate-100 text-xs px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-[#9d4edd] resize-none"
                  />
                </div>
              </div>
            )}

            {/* B. DISHES FORM INPUTS */}
            {activeCrud === 'dishes' && (
              <div className="flex flex-col gap-3">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    ID Platillo (Fijo)
                  </label>
                  <input
                    type="text"
                    disabled
                    value={dishId}
                    className="w-full bg-[#0f051d]/50 border border-[#3c096c]/80 text-[#c77dff] font-mono text-xs px-2.5 py-1.5 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    Nombre del Platillo
                  </label>
                  <input
                    type="text"
                    value={dishNombre}
                    onChange={(e) => setDishNombre(e.target.value)}
                    placeholder="Ej. Gringas de Res"
                    className="w-full bg-[#0f051d] border border-[#3c096c] text-slate-100 text-xs px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-[#9d4edd]"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    Precio Publico (MXN)
                  </label>
                  <input
                    type="number"
                    value={dishPrecio}
                    onChange={(e) => setDishPrecio(e.target.value === '' ? '' as any : Number(e.target.value))}
                    placeholder="0.00"
                    className="w-full bg-[#0f051d] border border-[#3c096c] text-slate-100 text-xs px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-[#9d4edd]"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    Descripción / Ingredientes
                  </label>
                  <textarea
                    rows={3}
                    value={dishDescripcion}
                    onChange={(e) => setDishDescripcion(e.target.value)}
                    placeholder="Escriba los ingredientes..."
                    className="w-full bg-[#0f051d] border border-[#3c096c] text-slate-100 text-xs px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-[#9d4edd] resize-none"
                  />
                </div>
              </div>
            )}

            {/* B.5. BEVERAGES FORM INPUTS */}
            {activeCrud === 'beverages' && (
              <div className="flex flex-col gap-3">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    ID Bebida (Fijo)
                  </label>
                  <input
                    type="text"
                    disabled
                    value={bevId}
                    className="w-full bg-[#0f051d]/50 border border-[#3c096c]/80 text-[#c77dff] font-mono text-xs px-2.5 py-1.5 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    Nombre de la Bebida
                  </label>
                  <input
                    type="text"
                    value={bevNombre}
                    onChange={(e) => setBevNombre(e.target.value)}
                    placeholder="Ej. Sidral Mundet 600ml"
                    className="w-full bg-[#0f051d] border border-[#3c096c] text-slate-100 text-xs px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-[#9d4edd]"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    Precio Público (MXN)
                  </label>
                  <input
                    type="number"
                    value={bevPrecio}
                    onChange={(e) => setBevPrecio(e.target.value === '' ? '' as any : Number(e.target.value))}
                    placeholder="0.00"
                    className="w-full bg-[#0f051d] border border-[#3c096c] text-slate-100 text-xs px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-[#9d4edd]"
                  />
                </div>
              </div>
            )}

            {/* C. ORDERS FORM INPUTS */}
            {activeCrud === 'orders' && (
              <div className="flex flex-col gap-3">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    ID Pedido (Fijo)
                  </label>
                  <input
                    type="text"
                    disabled
                    value={orderId}
                    className="w-full bg-[#0f051d]/50 border border-[#3c096c]/80 text-[#c77dff] font-mono text-xs px-2.5 py-1.5 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    Platillo Ordenado
                  </label>
                  <input
                    type="text"
                    value={orderNombre}
                    onChange={(e) => setOrderNombre(e.target.value)}
                    placeholder="Ej. Orden de 3 Tacos al Pastor y refresco"
                    className="w-full bg-[#0f051d] border border-[#3c096c] text-slate-100 text-xs px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-[#9d4edd]"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    ID de Categoría Asociada
                  </label>
                  <select
                    value={orderCatId}
                    onChange={(e) => setOrderCatId(e.target.value)}
                    className="w-full bg-[#0f051d] border border-[#3c096c] text-slate-100 text-xs px-2.5 py-1.5 rounded-lg"
                  >
                    {categories.map(c => (
                      <option key={c.id_categoria} value={c.id_categoria}>
                        {c.nombre_platillo} ({c.id_categoria})
                      </option>
                    ))}
                    {categories.length === 0 && (
                      <option value="CAT-001">Predeterminado General</option>
                    )}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                      Precio Platillo
                    </label>
                    <input
                      type="number"
                      value={orderPrecio}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setOrderPrecio(val);
                        setOrderTotal(val); // By default matching
                      }}
                      className="w-full bg-[#0f051d] border border-[#3c096c] text-white text-xs px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-[#c77dff]"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                      Total Pedido
                    </label>
                    <input
                      type="number"
                      value={orderTotal}
                      onChange={(e) => setOrderTotal(Number(e.target.value))}
                      className="w-full bg-[#0f051d] border border-[#3c096c] text-white text-xs px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-[#c77dff]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Modal submit buttons */}
            <div className="flex gap-2.5 pt-3 border-t border-[#3c096c]/40 mt-1">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="w-1/3 text-slate-400 hover:text-white bg-[#0f051d] border border-[#3c096c]/80 rounded-xl text-xs font-semibold py-2.5 transition"
              >
                Cerrar
              </button>
              <button
                type="submit"
                className="flex-1 text-white bg-[#9d4edd] hover:bg-[#7b2cbf] rounded-xl text-xs font-black py-2.5 transition flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Confirmar Registro</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
