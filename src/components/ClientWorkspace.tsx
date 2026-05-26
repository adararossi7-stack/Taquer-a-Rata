import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Mail, Phone, MapPin, ShoppingCart, Plus, Minus, 
  Trash2, Ticket, CreditCard, DollarSign, CheckCircle2, 
  ArrowLeft, ChefHat, Info, HelpCircle, Utensils, Award
} from 'lucide-react';
import { DishCRUD, OrderCRUD, ClientProfile, OrderItem, BeverageCRUD } from '../types';
import mouseChefLogo from '../assets/images/mouse_chef_logo_1779753633327.png';

interface ClientWorkspaceProps {
  dishes: DishCRUD[];
  beverages: BeverageCRUD[];
  onAddOrder: (order: OrderCRUD) => void;
  onBackToWelcome: () => void;
  ingredientsAvailability?: {[key: string]: boolean};
}

const PRESET_INGREDIENTS = ['Cebolla', 'Cilantro', 'Piña', 'Limón', 'Salsa Roja', 'Salsa Verde', 'Guacamole Extra'];

export default function ClientWorkspace({
  dishes,
  beverages,
  onAddOrder,
  onBackToWelcome,
  ingredientsAvailability
}: ClientWorkspaceProps) {
  // Client login/profile states
  const [profile, setProfile] = useState<ClientProfile | null>(() => {
    const saved = localStorage.getItem('tacos_la_rata_client_profile');
    return saved ? JSON.parse(saved) : null;
  });
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [addressInput, setAddressInput] = useState('');
  const [loginError, setLoginError] = useState('');

  // Active ordering states
  const [selectedDish, setSelectedDish] = useState<DishCRUD | null>(null);
  const [tacoCount, setTacoCount] = useState<number>(1);
  const [activeIngredients, setActiveIngredients] = useState<string[]>(['Cebolla', 'Cilantro', 'Limón', 'Salsa Roja']);
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);
  
  // Shopping Cart state
  const [cart, setCart] = useState<OrderItem[]>(() => {
    try {
      const saved = localStorage.getItem('tacos_la_rata_client_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Save cart to local storage
  useEffect(() => {
    localStorage.setItem('tacos_la_rata_client_cart', JSON.stringify(cart));
  }, [cart]);

  // Checkout & Ticket states
  const [paymentMethod, setPaymentMethod] = useState<'Efectivo' | 'Tarjeta'>('Efectivo');
  const [showTicketModal, setShowTicketModal] = useState<boolean>(false);
  const [generatedOrder, setGeneratedOrder] = useState<OrderCRUD | null>(null);
  const [orderConfirmed, setOrderConfirmed] = useState<boolean>(false);

  // Auto-fill login if mail matches
  const handleEmailBlur = () => {
    if (!emailInput.trim()) return;
    const key = `client_profile_${emailInput.trim().toLowerCase()}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      const data: ClientProfile = JSON.parse(saved);
      setNameInput(data.nombre);
      setPhoneInput(data.telefono);
      setAddressInput(data.direccion);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!emailInput.trim() || !nameInput.trim() || !phoneInput.trim() || !addressInput.trim()) {
      setLoginError('Por favor complete todos los datos para poder realizar pedidos.');
      return;
    }

    if (!emailInput.includes('@')) {
      setLoginError('El correo electrónico no es válido.');
      return;
    }

    const uniqueId = `CTE-${Math.floor(1000 + Math.random() * 9000)}`;
    const newProfile: ClientProfile = {
      id_cliente: uniqueId,
      nombre: nameInput.trim(),
      telefono: phoneInput.trim(),
      direccion: addressInput.trim(),
      correo: emailInput.trim().toLowerCase()
    };

    // Save profile securely
    const emailKey = `client_profile_${newProfile.correo}`;
    localStorage.setItem(emailKey, JSON.stringify(newProfile));
    localStorage.setItem('tacos_la_rata_client_profile', JSON.stringify(newProfile));
    setProfile(newProfile);
  };

  const handleLogout = () => {
    setProfile(null);
    localStorage.removeItem('tacos_la_rata_client_profile');
    setCart([]);
  };

  // Dish selectors
  const selectDishToCustomize = (dish: DishCRUD) => {
    setSelectedDish(dish);
    setTacoCount(1);
    
    // Refresh default core ingredients, filtered by active availability!
    const defaults = ['Cebolla', 'Cilantro', 'Limón', 'Salsa Roja'];
    const availableDefaults = defaults.filter(ing => ingredientsAvailability?.[ing] !== false);
    const unavailableDefaults = defaults.filter(ing => ingredientsAvailability?.[ing] === false);

    setActiveIngredients(availableDefaults);
    setRemovedIngredients(unavailableDefaults);
  };

  // Custom ingredients customization
  const toggleIngredient = (ing: string) => {
    if (activeIngredients.includes(ing)) {
      // Remove it
      setActiveIngredients(activeIngredients.filter(i => i !== ing));
      if (!removedIngredients.includes(ing)) {
        setRemovedIngredients([...removedIngredients, ing]);
      }
    } else {
      // Add it back
      setActiveIngredients([...activeIngredients, ing]);
      setRemovedIngredients(removedIngredients.filter(i => i !== ing));
    }
  };

  // Cart operations helper functions
  const handleAddTacoToCart = () => {
    if (!selectedDish) return;
    const hasGuacExtra = activeIngredients.includes('Guacamole Extra') ? 5 : 0;
    const finalPrice = selectedDish.precio + hasGuacExtra;

    // Check if matching item exists in cart
    const existingIndex = cart.findIndex(item => 
      item.dishId === selectedDish.id_platillo &&
      JSON.stringify([...item.ingredients].sort()) === JSON.stringify([...activeIngredients].sort()) &&
      JSON.stringify([...item.removedIngredients].sort()) === JSON.stringify([...removedIngredients].sort())
    );

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += tacoCount;
      setCart(updated);
    } else {
      setCart([...cart, {
        dishId: selectedDish.id_platillo,
        nombre_platillo: selectedDish.nombre_platillo,
        precio: finalPrice,
        quantity: tacoCount,
        ingredients: [...activeIngredients],
        removedIngredients: [...removedIngredients]
      }]);
    }

    // Reset selection/customizer to return to menu
    setSelectedDish(null);
    setTacoCount(1);
  };

  const handleAddDrinkToCart = (bevId: string) => {
    const bev = beverages.find(b => b.id === bevId);
    if (!bev || bev.disponible === false) return;

    const existingIndex = cart.findIndex(item => item.dishId === bevId);
    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += 1;
      setCart(updated);
    } else {
      setCart([...cart, {
        dishId: bev.id,
        nombre_platillo: bev.name,
        precio: bev.price,
        quantity: 1,
        ingredients: [],
        removedIngredients: []
      }]);
    }
  };

  const handleUpdateCartItemQty = (index: number, change: number) => {
    const item = cart[index];
    if (!item) return;

    const newQty = item.quantity + change;
    if (newQty <= 0) {
      setCart(cart.filter((_, idx) => idx !== index));
    } else {
      const updated = [...cart];
      updated[index].quantity = newQty;
      setCart(updated);
    }
  };

  const handleRemoveCartItem = (index: number) => {
    setCart(cart.filter((_, idx) => idx !== index));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Legacy counts/calculations for tickets/rendering compatibility
  const getTacoCountFromCart = () => {
    return cart
      .filter(item => !item.dishId.startsWith('DRK-'))
      .reduce((sum, item) => sum + item.quantity, 0);
  };

  const getRefrescoCountFromCart = () => {
    return cart
      .filter(item => item.dishId.startsWith('DRK-'))
      .reduce((sum, item) => sum + item.quantity, 0);
  };

  const getCombinedTotal = () => {
    return cart.reduce((sum, item) => sum + (item.precio * item.quantity), 0);
  };

  const getCombinedQuantity = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  // Checkout process (Triggers Ticket Generator)
  const handleProceedCheckout = () => {
    if (!profile || cart.length === 0) return;

    const uniqueOrderId = `PED-${Math.floor(100 + Math.random() * 900)}`;
    const summarizationText = cart.map(item => {
      const isDrink = item.dishId.startsWith('DRK-');
      return `${item.quantity}x ${item.nombre_platillo}${isDrink ? ' 🥤' : ' 🌮'}`;
    }).join(', ');
    
    // Create new Order CRUD entity
    const finalOrder: OrderCRUD = {
      id_pedido: uniqueOrderId,
      nombre_platillo: summarizationText,
      id_categoria: cart[0]?.dishId || 'Varios', // associated reference
      precio: getCombinedTotal(),
      total: getCombinedTotal(),
      idCliente: profile.id_cliente,
      nombreCliente: profile.nombre,
      telefonoCliente: profile.telefono,
      direccionCliente: profile.direccion,
      items: cart,
      refrescoCount: getRefrescoCountFromCart(),
      tacoCount: getTacoCountFromCart(),
      status: 'Recibido',
      metodoPago: paymentMethod,
      fecha: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setGeneratedOrder(finalOrder);
    setOrderConfirmed(false);
    setShowTicketModal(true);
  };

  const handleFinalConfirmOrder = () => {
    if (!generatedOrder) return;
    
    // Inject the final payment method in actual object
    const finalOrderWithPayment = {
      ...generatedOrder,
      metodoPago: paymentMethod
    };

    onAddOrder(finalOrderWithPayment);
    setOrderConfirmed(true);
    
    // Clear selection & cart
    setCart([]);
    setSelectedDish(null);
    setTacoCount(1);
  };

  // If no email/profile is logged in, show registration
  if (!profile) {
    return (
      <div className="min-h-full bg-gradient-to-b from-[#1a0b2e] to-[#0f051d] text-slate-100 flex flex-col justify-between p-6 overflow-y-auto relative">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#9d4edd]/10 blur-[80px] pointer-events-none rounded-full" />
        
        {/* Navigation Return */}
        <div className="text-center mt-4 shrink-0 z-10">
          <button 
            type="button"
            onClick={onBackToWelcome}
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-[#c77dff] bg-[#110620] px-3 py-1.5 rounded-xl border border-[#3c096c]/40 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver a Bienvenida
          </button>

          <div className="mx-auto w-12 h-12 bg-[#9d4edd]/10 border border-[#9d4edd]/30 rounded-full flex items-center justify-center mt-4">
            <User className="w-6 h-6 text-[#9d4edd]" />
          </div>
          <h1 className="text-xl font-black text-white mt-1.5">Regístrate para Ordenar</h1>
          <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1 leading-relaxed">
            Completa tus datos de envío una sola vez y disfruta los mejores tacos de la GAM CDMX.
          </p>
        </div>

        {/* Login form code */}
        <form onSubmit={handleLogin} className="my-auto max-w-sm w-full mx-auto bg-[#160a28]/80 border border-[#3c096c]/40 p-5 rounded-2xl shadow-xl z-10 flex flex-col gap-3.5">
          {loginError && (
            <div className="bg-[#590d22]/40 border border-[#dc2f02]/30 text-[10px] text-red-300 px-3 py-2 rounded-lg font-semibold">
              {loginError}
            </div>
          )}

          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
              Correo Electrónico (Para Ingresar)
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#9d4edd]" />
              <input
                id="input-login-email"
                type="email"
                required
                placeholder="Inglesa tu correo..."
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                onBlur={handleEmailBlur}
                className="w-full bg-[#0f051d] border border-[#3c096c] rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#9d4edd] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
              Nombre Completo
            </label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                id="input-login-nombre"
                type="text"
                required
                placeholder="Nombre y apellido..."
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full bg-[#0f051d] border border-[#3c096c] rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-550 focus:outline-none focus:border-[#9d4edd]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
              Teléfono Celular
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                id="input-login-telefono"
                type="tel"
                required
                placeholder="Ejem. 55-1234-5678"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="w-full bg-[#0f051d] border border-[#3c096c] rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-550 focus:outline-none focus:border-[#9d4edd]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
              Dirección de Entrega CDMX
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                id="input-login-direccion"
                type="text"
                required
                placeholder="Colonia, calle, # exterior..."
                value={addressInput}
                onChange={(e) => setAddressInput(e.target.value)}
                className="w-full bg-[#0f051d] border border-[#3c096c] rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-550 focus:outline-none focus:border-[#9d4edd]"
              />
            </div>
          </div>

          <button
            id="btn-login-submit"
            type="submit"
            className="w-full py-2.5 bg-[#9d4edd] hover:bg-[#7b2cbf] text-white rounded-xl text-xs uppercase tracking-wider font-extrabold transition-all duration-200 mt-2 shadow-lg shadow-[#9d4edd]/20"
          >
            Entrar a Ordenar
          </button>
        </form>

        <span className="text-[10px] text-center text-slate-500 font-serif italic mt-4 z-10">
          "¡Rápido y al instante directo al paladar!" 🌮
        </span>
      </div>
    );
  }

  // Active Customer Ordering View
  return (
    <div className="flex flex-col h-full bg-[#0f051d] text-slate-100">
      {/* Mini Customer Profile Header with visual exit/back button to welcome page */}
      <div className="bg-[#1a0b2e]/90 border-b border-[#3c096c]/40 px-4 py-3 shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBackToWelcome}
            className="p-2 bg-[#0f051d] hover:bg-[#3c096c] border border-[#3c096c]/60 hover:border-[#9d4edd] rounded-xl text-slate-300 hover:text-white transition-all cursor-pointer flex items-center justify-center shadow-inner"
            title="Regresar a Página Principal / Inicio"
            id="btn-client-back-to-home"
          >
            <ArrowLeft className="w-4 h-4 text-[#9d4edd]" />
          </button>
          
          <div className="w-8 h-8 rounded-full bg-[#3c096c] flex items-center justify-center border border-[#9d4edd]/30 select-none">
            <User className="w-4 h-4 text-[#c77dff]" />
          </div>
          <div>
            <h4 className="text-xs font-black text-slate-100 leading-none">
              Hola, {profile.nombre}
            </h4>
            <span className="text-[9px] text-[#c77dff] font-mono select-all">
              ID Cliente: {profile.id_cliente}
            </span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="text-[9px] font-mono text-red-400 bg-red-950/25 border border-red-900/30 px-2.5 py-1.5 rounded-lg hover:bg-red-900/30 transition-colors cursor-pointer"
        >
          CAMBIAR PERFIL
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 pb-24 flex flex-col gap-4">
        {/* Step 1: Menu selections list */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
            1. SELECCIONA TUS TACOS 🌮
          </span>
          <div className="grid grid-cols-2 gap-2">
            {dishes.map((dish) => {
              const isAvailable = dish.disponible !== false;
              return (
                <button
                  key={dish.id_platillo}
                  id={`customer-dish-btn-${dish.id_platillo}`}
                  disabled={!isAvailable}
                  onClick={() => isAvailable && selectDishToCustomize(dish)}
                  className={`p-3 rounded-xl border transition-all text-left flex flex-col justify-between h-25 relative overflow-hidden group ${
                    !isAvailable
                      ? 'bg-[#12071d]/60 border-red-950/40 opacity-55 cursor-not-allowed text-slate-500'
                      : selectedDish?.id_platillo === dish.id_platillo
                        ? 'bg-[#3c096c]/80 border-[#9d4edd] shadow-lg shadow-[#9d4edd]/10 cursor-pointer'
                        : 'bg-[#1a0b2e]/60 border-[#3c096c]/30 hover:bg-[#1a0b2e] cursor-pointer'
                  }`}
                >
                  <div className="flex justify-between items-start w-full relative z-10">
                    <span className={`text-[10px] font-black uppercase tracking-wide truncate max-w-[95px] ${isAvailable ? 'text-[#c77dff] group-hover:text-white' : 'text-slate-500'}`}>
                      {dish.nombre_platillo}
                    </span>
                    <span className="text-xs font-black shrink-0 flex flex-col items-end">
                      {isAvailable ? (
                        <span className="text-white">${dish.precio} <span className="text-[8px] text-slate-400">MXN</span></span>
                      ) : (
                        <span className="text-red-400 text-[8px] font-extrabold uppercase bg-red-950/40 border border-red-500/20 px-1 py-0.5 rounded animate-pulse">🔴 Agotado</span>
                      )}
                    </span>
                  </div>
                  
                  <p className={`text-[9px] leading-tight relative z-10 line-clamp-2 ${isAvailable ? 'text-slate-400 group-hover:text-slate-300' : 'text-slate-600'}`}>
                    {dish.descripcion}
                  </p>

                  {/* Subdued design highlight */}
                  <div className="absolute right-0 bottom-0 translate-y-2 translate-x-2 opacity-5">
                    <Utensils className="w-16 h-16 text-white" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Customization controls modal/panel */}
        <AnimatePresence mode="wait">
          {selectedDish && (
            <motion.div
              key="customizer"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-[#1a0b2e] border border-[#3c096c] rounded-2xl p-4 flex flex-col gap-4 shadow-xl"
            >
              <div className="flex justify-between items-center border-b border-[#3c096c]/20 pb-2">
                <div>
                  <span className="text-[9px] font-mono uppercase text-[#c77dff]">
                    Estilo de Receta del Chef 🐭
                  </span>
                  <h3 className="text-xs font-black text-white uppercase">
                    Personalizar {selectedDish.nombre_platillo}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedDish(null)}
                  className="text-[9px] font-mono text-slate-400 hover:text-white bg-[#0f051d] border border-[#3c096c]/30 px-2 py-1 rounded cursor-pointer"
                >
                  Cerrar
                </button>
              </div>

              {/* Toppings customization */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-[#9d4edd]" />
                  Añadir / Quitar Toppings
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_INGREDIENTS.map((ing) => {
                    const isAvailable = ingredientsAvailability?.[ing] !== false;
                    const isActive = activeIngredients.includes(ing);
                    
                    if (!isAvailable) {
                      return (
                        <div
                          key={ing}
                          className="text-[9px] font-bold px-3 py-1.5 rounded-lg border border-red-950/60 bg-red-950/25 text-red-400/60 line-through select-none cursor-not-allowed flex items-center gap-1"
                          title="Este topping está actualmente agotado en cocina"
                        >
                          <span>{ing} (Agotado)</span>
                        </div>
                      );
                    }

                    return (
                      <button
                        key={ing}
                        type="button"
                        onClick={() => toggleIngredient(ing)}
                        className={`text-[9px] font-bold px-3 py-1.5 rounded-lg transition-all border cursor-pointer ${
                          isActive
                            ? 'bg-[#3c096c] border-[#9d4edd] text-[#c77dff]'
                            : 'bg-[#0f051d] border-[#3c096c]/30 text-slate-400'
                        }`}
                      >
                        {isActive ? `Con ${ing}` : `Sin ${ing}`}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantities selector for this customized taco type */}
              <div className="bg-[#0f051d]/60 border border-[#3c096c]/20 rounded-xl p-3 flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-bold text-white uppercase">Suma de este estilo</span>
                  <span className="text-[9px] text-[#c77dff] block mt-0.5">Define cuántos tacos preparar con esta receta</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setTacoCount(Math.max(1, tacoCount - 1))}
                    className="w-8 h-8 bg-[#1a0b2e] border border-[#3c096c] rounded-lg text-white flex items-center justify-center cursor-pointer hover:bg-[#3c096c]"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-black text-white w-4 text-center">{tacoCount}</span>
                  <button
                    type="button"
                    onClick={() => setTacoCount(tacoCount + 1)}
                    className="w-8 h-8 bg-[#1a0b2e] border border-[#3c096c] rounded-lg text-white flex items-center justify-center cursor-pointer hover:bg-[#3c096c]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Add customized taco to cart */}
              <button
                type="button"
                onClick={handleAddTacoToCart}
                className="w-full py-2.5 bg-[#9d4edd] hover:bg-[#7b2cbf] text-white font-extrabold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition duration-155 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Agregar receta de Taco al Carrito
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step 2: Beverage Selection list */}
        <div className="flex flex-col gap-2 mt-1">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
            2. SELECCIONA TUS BEBIDAS FRÍAS 🥤
          </span>
          <div className="grid grid-cols-2 gap-2">
            {beverages.map((bev) => {
              const countInCart = cart.find(item => item.dishId === bev.id)?.quantity || 0;
              const isAvailable = bev.disponible !== false;
              
              return (
                <div
                  key={bev.id}
                  className={`p-3 rounded-xl border transition-all text-left flex flex-col justify-between h-25 relative overflow-hidden ${
                    !isAvailable
                      ? 'bg-[#12071d]/60 border-red-950/40 opacity-55 text-slate-500'
                      : 'bg-[#1a0b2e]/40 border-[#3c096c]/25'
                  }`}
                >
                  <div className="flex justify-between items-start w-full relative z-10">
                    <span className={`text-[10px] font-black uppercase tracking-wide truncate max-w-[105px] ${isAvailable ? 'text-[#9d4edd]' : 'text-slate-600'}`}>
                      {bev.name}
                    </span>
                    <span className="text-xs font-black shrink-0">
                      {isAvailable ? (
                        <span className="text-white">${bev.price} <span className="text-[8px] text-slate-400">MXN</span></span>
                      ) : (
                        <span className="text-red-400 text-[8px] font-extrabold uppercase bg-red-950/40 border border-red-500/20 px-1 py-0.5 rounded">Agotado</span>
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between items-center relative z-10 mt-1">
                    {isAvailable ? (
                      countInCart > 0 ? (
                        <span className="text-[9px] text-[#52b788] bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-500/20 font-bold">
                          En Carrito: {countInCart}
                        </span>
                      ) : (
                        <span className="text-[8px] text-slate-500 italic">Fresca al instante</span>
                      )
                    ) : (
                      <span className="text-[8px] text-red-500 italic">No disponible</span>
                    )}

                    <button
                      type="button"
                      disabled={!isAvailable}
                      onClick={() => isAvailable && handleAddDrinkToCart(bev.id)}
                      className={`px-2 py-1 rounded text-[9px] font-black uppercase tracking-wider transition ${
                        isAvailable
                          ? 'bg-[#3c096c]/40 hover:bg-[#9d4edd] border border-[#9d4edd]/30 text-white cursor-pointer'
                          : 'bg-red-950/20 border border-red-900/10 text-red-400/50 cursor-not-allowed'
                      }`}
                    >
                      {isAvailable ? '+ AGREGAR' : '🚫 AGOTADO'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 3: Shopping Cart Details Panel */}
        <div className="flex flex-col gap-2.5 mt-2">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1">
            <ShoppingCart className="w-3.5 h-3.5 text-[#9d4edd]" />
            3. MI CARRITO DE COMPRAS ({getCombinedQuantity()} productos)
          </span>

          {cart.length === 0 ? (
            <div className="text-center py-7 px-4 bg-[#1a0b2e]/20 border border-dashed border-[#3c096c]/20 rounded-2xl">
              <Utensils className="w-8 h-8 text-slate-600 mx-auto animate-pulse" />
              <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                ¡Tu carrito está vacío! Selecciona arriba tus recetas favoritas de tacos y agrega bebidas frías para armar tu orden.
              </p>
            </div>
          ) : (
            <div className="bg-[#1a0b2e]/80 border border-[#3c096c]/40 rounded-2xl p-4 flex flex-col gap-3">
              <div className="flex justify-between items-center border-b border-[#3c096c]/20 pb-2">
                <span className="text-[10px] font-extrabold text-[#c77dff] uppercase">Detalle del Pedido</span>
                <button
                  type="button"
                  onClick={handleClearCart}
                  className="text-[9px] font-bold text-red-400 hover:underline cursor-pointer"
                >
                  Vaciar Carrito
                </button>
              </div>

              {/* Items List Inside Cart */}
              <div className="flex flex-col gap-2">
                {cart.map((item, idx) => {
                  const isDrink = item.dishId.startsWith('DRK-');
                  return (
                    <div 
                      key={idx} 
                      className="bg-[#0f051d]/70 p-2.5 rounded-xl border border-[#3c096c]/20 flex justify-between items-center"
                    >
                      <div className="flex-1 min-w-0 pr-2">
                        <div className="flex items-center gap-1">
                          <span className="text-xs font-black text-white uppercase truncate">
                            {item.nombre_platillo}
                          </span>
                          <span className="text-[9px] font-mono text-[#52b788] px-1.5 py-0.2 bg-emerald-950/40 rounded border border-emerald-500/20">
                            ${item.precio} c/u
                          </span>
                        </div>

                        {/* Ingredients detail */}
                        {!isDrink && (
                          <div className="mt-1 flex flex-wrap gap-x-1.5 gap-y-0.5 max-w-full">
                            {item.ingredients.map(ing => (
                              <span key={ing} className="text-[8px] text-[#52b788] px-1.5 py-0.2 bg-emerald-950/25 rounded">
                                Con {ing}
                              </span>
                            ))}
                            {item.removedIngredients.map(ing => (
                              <span key={ing} className="text-[8px] text-red-400 px-1.5 py-0.2 bg-red-950/25 rounded">
                                Sin {ing}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2.5 font-mono">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleUpdateCartItemQty(idx, -1)}
                            className="w-5.5 h-5.5 bg-[#1a0b2e] border border-[#3c096c]/60 rounded text-slate-300 hover:text-white flex items-center justify-center text-xs cursor-pointer"
                          >
                            -
                          </button>
                          <span className="text-xs font-black text-white w-4 text-center">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => handleUpdateCartItemQty(idx, 1)}
                            className="w-5.5 h-5.5 bg-[#1a0b2e] border border-[#3c096c]/60 rounded text-slate-300 hover:text-white flex items-center justify-center text-xs cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveCartItem(idx)}
                          className="p-1 text-slate-500 hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Total Summary */}
              <div className="border-t border-[#3c096c]/45 pt-3 my-2 flex flex-col gap-2 bg-[#120522] p-3 rounded-xl border border-[#3c096c]/20">
                <span className="text-[10px] uppercase font-bold text-[#c77dff] tracking-widest block border-b border-[#3c096c]/25 pb-1 mb-1">
                  Resumen y Sumatoria de Compra:
                </span>
                <div className="flex justify-between items-center text-xs text-slate-300">
                  <span>Tacos Ordenados (🌮):</span>
                  <span className="font-bold text-white font-mono">{getTacoCountFromCart()} pzas</span>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-300">
                  <span>Bebidas Seleccionadas (🥤):</span>
                  <span className="font-bold text-white font-mono">{getRefrescoCountFromCart()} pzas</span>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-200 border-t border-[#3c096c]/15 pt-1.5">
                  <span className="font-bold">Total de Artículos:</span>
                  <span className="font-black text-[#52b788] font-mono">{getCombinedQuantity()} productos</span>
                </div>
                <div className="flex justify-between items-center text-sm border-t border-[#3c096c]/30 pt-2">
                  <span className="font-black text-white text-xs uppercase tracking-wider">Monto Total a Pagar:</span>
                  <span className="text-base font-black text-emerald-400 font-mono scale-105 transform origin-right transition-transform">${getCombinedTotal()} MXN</span>
                </div>
              </div>

              {/* Payment selection & Checkout CTA */}
              <div className="flex flex-col gap-3 pt-2 border-t border-[#3c096c]/20">
                <div>
                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block mb-1.5 text-center">
                    Selecciona tu Método de Pago para el Ticket
                  </span>
                  
                  {/* Botones interactivos para pagar con Tarjeta o con Efectivo */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Efectivo')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-black flex flex-col items-center justify-center gap-1 border transition-all cursor-pointer ${
                        paymentMethod === 'Efectivo'
                          ? 'bg-emerald-950/60 border-emerald-400 text-emerald-300 scale-102 shadow-lg shadow-emerald-500/10'
                          : 'bg-[#0f051d] border-[#3c096c]/40 text-slate-400 hover:border-[#9d4edd]/40'
                      }`}
                    >
                      <DollarSign className={`w-5 h-5 ${paymentMethod === 'Efectivo' ? 'text-emerald-400 animate-pulse' : 'text-slate-500'}`} />
                      <span className="uppercase tracking-wider">💲 En Efectivo</span>
                      <span className="text-[8px] text-slate-400 font-normal text-center">Pagas al recibir o en caja</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Tarjeta')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-black flex flex-col items-center justify-center gap-1 border transition-all cursor-pointer ${
                        paymentMethod === 'Tarjeta'
                          ? 'bg-blue-950/60 border-blue-400 text-blue-300 scale-102 shadow-lg shadow-blue-500/10'
                          : 'bg-[#0f051d] border-[#3c096c]/40 text-slate-400 hover:border-[#9d4edd]/40'
                      }`}
                    >
                      <CreditCard className={`w-5 h-5 ${paymentMethod === 'Tarjeta' ? 'text-blue-400 animate-pulse' : 'text-slate-500'}`} />
                      <span className="uppercase tracking-wider">💳 Con Tarjeta</span>
                      <span className="text-[8px] text-slate-400 font-normal text-center">Terminal Comal POS</span>
                    </button>
                  </div>
                </div>

                <button
                  id="btn-customer-proceed-checkout"
                  type="button"
                  onClick={handleProceedCheckout}
                  className="w-full flex items-center justify-center gap-2 bg-[#9d4edd] hover:bg-[#7b2cbf] text-white font-black py-3 rounded-xl text-xs uppercase tracking-widest shadow-lg shadow-[#9d4edd]/20 active:scale-97 transition-all mt-1 cursor-pointer border-b-4 border-[#5a189a]"
                >
                  <Ticket className="w-4 h-4 text-purple-200" />
                  CONFIRMAR ORDEN Y CONSEGUIR TICKET 🎫
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Ticket Generator modal (HI-RES Ticket visualizer) */}
      {showTicketModal && generatedOrder && (
        <div className="fixed inset-0 z-50 bg-[#070110]/95 backdrop-blur flex items-center justify-center p-6 text-slate-100 overflow-y-auto">
          <div className="bg-white text-[#110125] font-sans rounded-2xl max-w-sm w-full p-5 shadow-2xl flex flex-col gap-4 relative overflow-hidden my-auto">
            
            {/* Real aesthetic design with a thermal-cut paper edge indicator */}
            <div className="absolute top-0 inset-x-0 h-1 bg-[#9d4edd]" />

            {/* Ticket Header */}
            <div className="text-center border-b border-dashed border-slate-300 pb-3 mt-1">
              <h2 className="text-sm font-black tracking-widest text-[#9d4edd] uppercase font-mono">
                TAQUERÍA LA RATA
              </h2>
              <p className="text-[10px] text-slate-500 uppercase font-mono mt-0.5">
                Sucursal GAM · CDMX
              </p>
              <p className="text-[9px] text-slate-400 font-mono mt-0.5">
                Ticket de Facturación No: #{generatedOrder.id_pedido}
              </p>
              <p className="text-[9px] text-slate-400 font-mono">
                Emitido: {generatedOrder.fecha}
              </p>
            </div>

            {/* Customer Details info block */}
            <div className="text-xs flex flex-col gap-1 border-b border-dashed border-slate-300 pb-3">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest font-mono">
                DATOS DEL COMENSAL
              </span>
              <div className="grid grid-cols-2 gap-y-1 mt-1 text-[11px]">
                <span className="text-slate-500 font-bold">ID Cliente:</span>
                <span className="text-slate-800 font-mono select-all text-right">{profile.id_cliente}</span>
                <span className="text-slate-500 font-bold">Nombre:</span>
                <span className="text-slate-800 font-bold text-right">{profile.nombre}</span>
                <span className="text-slate-500 font-bold">Teléfono:</span>
                <span className="text-slate-800 text-right">{profile.telefono}</span>
                <span className="text-slate-500 font-bold">Dirección:</span>
                <span className="text-slate-800 truncate text-right">{profile.direccion}</span>
                <span className="text-slate-500 font-bold">Correo:</span>
                <span className="text-slate-800 truncate text-right font-mono">{profile.correo}</span>
              </div>
            </div>

            {/* Product description and ingredients details */}
            <div className="text-xs flex flex-col gap-1.5 border-b border-dashed border-slate-300 pb-3 max-h-[220px] overflow-y-auto">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest font-mono block mb-1 font-mono">
                DESGLOSE DEL PEDIDO
              </span>
              {generatedOrder.items.map((item, idx) => {
                const isDrink = item.dishId.startsWith('DRK-');
                return (
                  <div key={idx} className="bg-slate-50 rounded-lg p-2.5 border border-slate-100 flex flex-col gap-1">
                    <div className="flex justify-between font-black text-[#110125] text-[11px]">
                      <span>{item.nombre_platillo} ({item.quantity} pzas)</span>
                      <span>${item.precio * item.quantity}</span>
                    </div>
                    
                    {/* Ingredients choices listed beautifully */}
                    {!isDrink && (
                      <div className="flex flex-col gap-0.5 mt-0.5">
                        {item.ingredients.length > 0 && (
                          <span className="text-[9px] text-[#2d6a4f] font-semibold leading-relaxed">
                            Con: {item.ingredients.join(', ')}
                          </span>
                        )}
                        {item.removedIngredients.length > 0 && (
                          <span className="text-[9px] text-[#dc2f02] font-semibold leading-relaxed">
                            Excluido: {item.removedIngredients.join(', ')}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Totals & payment code */}
            <div className="flex flex-col gap-1 text-xs px-1.5">
              <div className="flex justify-between text-slate-500">
                <span>Total de productos:</span>
                <span className="font-mono font-bold text-slate-800">{getCombinedQuantity()} pzas</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Método de Pago Seleccionado:</span>
                <span className="font-extrabold text-[#9d4edd] uppercase font-mono">{paymentMethod}</span>
              </div>
              <div className="flex justify-between font-black text-lg border-t border-dashed border-slate-300 pt-2 text-slate-900">
                <span>NETO A PAGAR:</span>
                <span className="text-emerald-700 font-mono">${getCombinedTotal()} MXN</span>
              </div>
            </div>

            {/* Call to actions to confirm receipt */}
            <div className="flex flex-col gap-2 pt-3 border-t border-slate-200 text-center">
              {orderConfirmed ? (
                <div className="flex flex-col items-center gap-2.5 bg-purple-50 border border-purple-200 p-4 rounded-xl text-center shadow-inner animate-in fade-in zoom-in-95 duration-300">
                  <div className="relative">
                    <img 
                      src={mouseChefLogo} 
                      alt="Rigoberto la Rata" 
                      className="w-14 h-14 rounded-full object-cover border-2 border-[#9d4edd] shadow-md mx-auto"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute -bottom-1 -right-1 bg-[#9d4edd] text-white text-[7px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                      Chef 🐭
                    </span>
                  </div>
                  
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] font-black text-[#5a189a] uppercase tracking-wider block">
                      Rigoberto dice:
                    </span>
                    <p className="text-sm font-serif italic font-extrabold text-[#3c096c] leading-snug font-sans">
                      "Gracias por ordenar, vuelve pronto"
                    </p>
                    <span className="text-[9px] text-[#2d6a4f] font-bold mt-1.5 uppercase tracking-wider flex items-center justify-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 animate-bounce" />
                      Pedido enviado con éxito
                    </span>
                  </div>
                </div>
              ) : (
                <button
                  id="btn-confirm-save-receipt"
                  type="button"
                  onClick={handleFinalConfirmOrder}
                  className="w-full py-3 bg-[#9d4edd] text-white hover:bg-[#7b2cbf] rounded-xl text-xs uppercase tracking-widest font-black transition-colors shadow-md cursor-pointer"
                >
                  Enviar Pedido a Cocina
                </button>
              )}

              <button
                id="btn-customer-close-receipt"
                type="button"
                onClick={() => setShowTicketModal(false)}
                className="w-full py-2 border border-slate-300 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Cerrar Ticket
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
