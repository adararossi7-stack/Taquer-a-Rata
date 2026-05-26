/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, PlusCircle, Settings, ChefHat, Sparkles } from 'lucide-react';
import { CategoryCRUD, DishCRUD, OrderCRUD, UserRole, BeverageCRUD } from './types';
import { DEFAULT_PRODUCTS } from './data/defaultProducts';

// Existing legacy screens
import WelcomeScreen from './components/WelcomeScreen';
import InventoryScreen from './components/InventoryScreen';
import AddEditProductForm from './components/AddEditProductForm';
import ProductDetail from './components/ProductDetail';
import SettingsScreen from './components/SettingsScreen';

// Core Expanded Screens for requirements!
import AdminWorkspace from './components/AdminWorkspace';
import ClientWorkspace from './components/ClientWorkspace';
import EmployeeWorkspace from './components/EmployeeWorkspace';

export default function App() {
  // 1. Core State Hooks
  const [roleMode, setRoleMode] = useState<UserRole>('welcome');
  const [categories, setCategories] = useState<CategoryCRUD[]>([]);
  const [dishes, setDishes] = useState<DishCRUD[]>([]);
  const [beverages, setBeverages] = useState<BeverageCRUD[]>([]);
  const [orders, setOrders] = useState<OrderCRUD[]>([]);
  const [ingredientsAvailability, setIngredientsAvailability] = useState<{[key: string]: boolean}>(() => {
    try {
      const saved = localStorage.getItem('tacos_la_rata_ingredients_availability');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return {
      'Cebolla': true,
      'Cilantro': true,
      'Piña': true,
      'Limón': true,
      'Salsa Roja': true,
      'Salsa Verde': true,
      'Guacamole Extra': true
    };
  });

  const handleToggleIngredientAvailability = (ingredient: string) => {
    const updated = {
      ...ingredientsAvailability,
      [ingredient]: !ingredientsAvailability[ingredient]
    };
    setIngredientsAvailability(updated);
    localStorage.setItem('tacos_la_rata_ingredients_availability', JSON.stringify(updated));
  };

  // Legacy compatibility states (kept to prevent layout failures or missing refs)
  const [activeTab, setActiveTab] = useState<'home' | 'add' | 'settings'>('home');
  const [legacyProducts, setLegacyProducts] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // 2. Local Storage Bootstrap
  useEffect(() => {
    try {
      // Bootstrap 1: Platillos/Dishes
      const storedDishes = localStorage.getItem('tacos_la_rata_dishes_crud');
      if (storedDishes) {
        setDishes(JSON.parse(storedDishes));
      } else {
        // Adapt DEFAULT_PRODUCTS with user keys: id_platillo, nombre_platillo, descripcion, precio
        const adaptedDishes: DishCRUD[] = DEFAULT_PRODUCTS.map(p => ({
          id_platillo: p.id,
          nombre_platillo: p.name,
          descripcion: p.description || 'Ingrediente secreto de Tacos La Rata.',
          precio: p.price
        }));
        setDishes(adaptedDishes);
        localStorage.setItem('tacos_la_rata_dishes_crud', JSON.stringify(adaptedDishes));
      }

      // Bootstrap 2: Categorías (id_categoria, nombre_platillo, descripcion)
      const storedCategories = localStorage.getItem('tacos_la_rata_categories_crud');
      if (storedCategories) {
        setCategories(JSON.parse(storedCategories));
      } else {
        const defaultCats: CategoryCRUD[] = [
          {
            id_categoria: 'CAT-1',
            nombre_platillo: 'Carnes de Cerdo',
            descripcion: 'Deliciosos preparados al trompo y marinados tradicionales de nuestra taquería.'
          },
          {
            id_categoria: 'CAT-2',
            nombre_platillo: 'Cortes Seleccionados',
            descripcion: 'Finos filetes asados al comal acompañados con sal de grano premium.'
          },
          {
            id_categoria: 'CAT-3',
            nombre_platillo: 'Órganos y Joyas',
            descripcion: 'Especialidades de tripa y lengua sazonadas con el toque maestro.'
          }
        ];
        setCategories(defaultCats);
        localStorage.setItem('tacos_la_rata_categories_crud', JSON.stringify(defaultCats));
      }
      
      // Bootstrap 3: Pedidos
      const storedOrders = localStorage.getItem('tacos_la_rata_orders_crud');
      if (storedOrders) {
        setOrders(JSON.parse(storedOrders));
      } else {
        // Initial clean list
        setOrders([]);
        localStorage.setItem('tacos_la_rata_orders_crud', JSON.stringify([]));
      }

      // Bootstrap 4: Bebidas / Beverages
      const storedBeverages = localStorage.getItem('tacos_la_rata_beverages_crud');
      if (storedBeverages) {
        setBeverages(JSON.parse(storedBeverages));
      } else {
        const defaultBeverages: BeverageCRUD[] = [
          { id: 'DRK-COCA', name: 'Coca-Cola 600ml', price: 22, disponible: true },
          { id: 'DRK-JARR', name: 'Jarrito Mandarina', price: 18, disponible: true },
          { id: 'DRK-HORCH', name: 'Agua de Horchata Grande 1L', price: 25, disponible: true },
          { id: 'DRK-JAMA', name: 'Agua de Jamaica Grande 1L', price: 25, disponible: true },
          { id: 'DRK-BOING', name: 'Boing de Mango 500ml', price: 18, disponible: true }
        ];
        setBeverages(defaultBeverages);
        localStorage.setItem('tacos_la_rata_beverages_crud', JSON.stringify(defaultBeverages));
      }

      // Legacy products synchrony
      const storedLegacy = localStorage.getItem('tacos_la_rata_products');
      if (storedLegacy) {
        setLegacyProducts(JSON.parse(storedLegacy));
      } else {
        setLegacyProducts(DEFAULT_PRODUCTS);
        localStorage.setItem('tacos_la_rata_products', JSON.stringify(DEFAULT_PRODUCTS));
      }
    } catch (e) {
      console.error('Core localstorage error', e);
    }
  }, []);

  // 3. Save Wrappers
  const handleUpdateCategories = (newCats: CategoryCRUD[]) => {
    setCategories(newCats);
    localStorage.setItem('tacos_la_rata_categories_crud', JSON.stringify(newCats));
  };

  const handleUpdateDishes = (newDishes: DishCRUD[]) => {
    setDishes(newDishes);
    localStorage.setItem('tacos_la_rata_dishes_crud', JSON.stringify(newDishes));

    // Also sync back to legacy list for the simple inventory view if needed
    const syncedLegacy = newDishes.map(d => ({
      id: d.id_platillo,
      name: d.nombre_platillo,
      price: d.precio,
      category: 'Carnes' as any,
      description: d.descripcion,
      image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&auto=format&fit=crop&q=80'
    }));
    setLegacyProducts(syncedLegacy);
    localStorage.setItem('tacos_la_rata_products', JSON.stringify(syncedLegacy));
  };

  const handleUpdateBeverages = (newBeverages: BeverageCRUD[]) => {
    setBeverages(newBeverages);
    localStorage.setItem('tacos_la_rata_beverages_crud', JSON.stringify(newBeverages));
  };

  const handleUpdateOrders = (newOrders: OrderCRUD[]) => {
    setOrders(newOrders);
    localStorage.setItem('tacos_la_rata_orders_crud', JSON.stringify(newOrders));
  };

  // Customer places a order
  const handleAddOrder = (newOrder: OrderCRUD) => {
    const updated = [newOrder, ...orders];
    handleUpdateOrders(updated);
  };

  // Staff/Cook updates cooking progression
  const handleOrderStatusChange = (orderId: string, newStatus: OrderCRUD['status']) => {
    const updated = orders.map(o => o.id_pedido === orderId ? { ...o, status: newStatus } : o);
    handleUpdateOrders(updated);
    
    // Also notify on screen for immersive feel
    alert(`Pedido #${orderId} actualizado a: "${newStatus}"`);
  };

  // Legacy Actions
  const handleSaveLegacyProduct = (updatedProduct: any) => {
    let newList: any[];
    if (isEditing) {
      newList = legacyProducts.map(p => p.id === updatedProduct.id ? updatedProduct : p);
      setIsEditing(false);
    } else {
      newList = [updatedProduct, ...legacyProducts];
    }
    setLegacyProducts(newList);
    localStorage.setItem('tacos_la_rata_products', JSON.stringify(newList));
    // Back sync with dishes
    const syncedDishes = newList.map(p => ({
      id_platillo: p.id,
      nombre_platillo: p.name,
      descripcion: p.description || '',
      precio: p.price
    }));
    setDishes(syncedDishes);
    localStorage.setItem('tacos_la_rata_dishes_crud', JSON.stringify(syncedDishes));
    setSelectedProduct(null);
  };

  const handleDeleteLegacyProduct = (id: string) => {
    const newList = legacyProducts.filter(p => p.id !== id);
    setLegacyProducts(newList);
    localStorage.setItem('tacos_la_rata_products', JSON.stringify(newList));
    setSelectedProduct(null);
  };

  // 4. Content Selector based on roleMode
  const renderRoleWorkspace = () => {
    switch (roleMode) {
      case 'welcome':
        return (
          <motion.div 
            key="portal-welcome" 
            className="h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <WelcomeScreen 
              onEnterRole={(role) => setRoleMode(role as any)} 
              onEnterInventory={() => setRoleMode('inventory_legacy' as any)}
            />
          </motion.div>
        );

      case 'client':
        return (
          <motion.div 
            key="portal-client" 
            className="h-full"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ type: 'tween', duration: 0.25 }}
          >
            <ClientWorkspace 
              dishes={dishes}
              beverages={beverages}
              onAddOrder={handleAddOrder}
              onBackToWelcome={() => setRoleMode('welcome')}
              ingredientsAvailability={ingredientsAvailability}
            />
          </motion.div>
        );

      case 'employee':
        return (
          <motion.div 
            key="portal-employee" 
            className="h-full"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ type: 'tween', duration: 0.25 }}
          >
            <EmployeeWorkspace 
              orders={orders}
              onStatusChange={handleOrderStatusChange}
              onBackToWelcome={() => setRoleMode('welcome')}
            />
          </motion.div>
        );

      case 'admin':
        return (
          <motion.div 
            key="portal-admin" 
            className="h-full"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ type: 'tween', duration: 0.25 }}
          >
            <AdminWorkspace 
              categories={categories}
              dishes={dishes}
              beverages={beverages}
              orders={orders}
              onUpdateCategories={handleUpdateCategories}
              onUpdateDishes={handleUpdateDishes}
              onUpdateBeverages={handleUpdateBeverages}
              onUpdateOrders={handleUpdateOrders}
              onBackToWelcome={() => setRoleMode('welcome')}
              ingredientsAvailability={ingredientsAvailability}
              onToggleIngredientAvailability={handleToggleIngredientAvailability}
            />
          </motion.div>
        );

      // Legacy Menu / Inventory (keeping fallback access integrated beautiful)
      case 'inventory_legacy' as any:
        if (selectedProduct) {
          if (isEditing) {
            return (
              <AddEditProductForm
                productToEdit={selectedProduct}
                onSaveProduct={handleSaveLegacyProduct}
                onCancel={() => setIsEditing(false)}
              />
            );
          }
          return (
            <ProductDetail
              product={selectedProduct}
              onBack={() => setSelectedProduct(null)}
              onEdit={() => setIsEditing(true)}
              onDelete={handleDeleteLegacyProduct}
            />
          );
        }

        switch (activeTab) {
          case 'home':
            return (
              <div className="flex flex-col h-full bg-[#0f051d]">
                <div className="bg-[#1b4332]/15 border-b border-brand-green/20 px-5 py-2 flex justify-between items-center text-xs shrink-0">
                  <button 
                    onClick={() => setRoleMode('welcome')}
                    className="text-[#c77dff] hover:text-white font-bold flex items-center gap-1.5 transition text-[10px]"
                  >
                    ← Regresar a Canales
                  </button>
                  <span className="text-slate-400 font-mono text-[9px]">CDMX · GUSTAVO A. MADERO</span>
                </div>
                <InventoryScreen
                  products={legacyProducts}
                  onSelectProduct={(p) => setSelectedProduct(p)}
                  onNavigateToAdd={() => setActiveTab('add')}
                />
              </div>
            );
          case 'add':
            return (
              <AddEditProductForm
                productToEdit={null}
                onSaveProduct={handleSaveLegacyProduct}
                onCancel={() => setActiveTab('home')}
              />
            );
          case 'settings':
            return (
              <SettingsScreen
                products={legacyProducts}
                onResetFactoryData={() => {
                  if (confirm('¿Restablecer datos originales del menú de Tacos La Rata?')) {
                    handleUpdateDishes(DEFAULT_PRODUCTS.map(p => ({
                      id_platillo: p.id,
                      nombre_platillo: p.name,
                      descripcion: p.description || '',
                      precio: p.price
                    })));
                    alert('Menú restablecido.');
                  }
                }}
                onClearAll={() => {
                  if (confirm('¿Vaciar menú?')) {
                    handleUpdateDishes([]);
                    alert('Menú vaciado.');
                  }
                }}
              />
            );
        }
    }
  };

  return (
    <div className="flex justify-center bg-[#070110] min-h-screen">
      {/* Precision wrapper to maintain pristine mobile aspect ratio with custom styled borders */}
      <div className="relative w-full max-w-md bg-[#0f051d] shadow-[0_0_55px_rgba(157,78,221,0.18)] border-x border-[#3c096c]/40 flex flex-col h-screen overflow-hidden text-slate-100">
        
        {/* Component display zone with animated transitions */}
        <div className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            {renderRoleWorkspace()}
          </AnimatePresence>
        </div>

        {/* Unified Bottom Tab navigation, only displays when examining old legacy stock panels */}
        {roleMode === ('inventory_legacy' as any) && !selectedProduct && (
          <div className="absolute bottom-0 inset-x-0 bg-[#160a28]/95 backdrop-blur-md border-t border-[#3c096c]/40 py-2.5 px-6 flex items-center justify-around shadow-[0_-8px_24px_rgba(15,5,29,0.5)] z-40 shrink-0">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center gap-1 py-1 px-4 rounded-xl transition ${
                activeTab === 'home' ? 'text-brand-purple font-bold scale-105' : 'text-slate-500'
              }`}
            >
              <Home className={`w-5 h-5 ${activeTab === 'home' ? 'text-[#9d4edd]' : ''}`} />
              <span className="text-[10px] tracking-wider uppercase font-semibold">Home</span>
            </button>

            <button
              onClick={() => setActiveTab('add')}
              className={`flex flex-col items-center gap-1 py-1 px-4 rounded-xl transition ${
                activeTab === 'add' ? 'text-emerald-400 font-bold scale-105' : 'text-slate-500'
              }`}
            >
              <PlusCircle className={`w-5 h-5 ${activeTab === 'add' ? 'text-emerald-400' : ''}`} />
              <span className="text-[10px] tracking-wider uppercase font-semibold">Agregar</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`flex flex-col items-center gap-1 py-1 px-4 rounded-xl transition ${
                activeTab === 'settings' ? 'text-slate-100 font-bold scale-105' : 'text-slate-500'
              }`}
            >
              <Settings className={`w-5 h-5 ${activeTab === 'settings' ? 'text-[#c77dff]' : ''}`} />
              <span className="text-[10px] tracking-wider uppercase font-semibold">Estadísticas</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
