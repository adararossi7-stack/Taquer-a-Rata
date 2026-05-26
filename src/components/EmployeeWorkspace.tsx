import React from 'react';
import { 
  ClipboardCheck, Clock, CheckCircle2, ShoppingBag, 
  ChefHat, RotateCw, MapPin, Landmark, ArrowLeft 
} from 'lucide-react';
import { OrderCRUD } from '../types';

interface EmployeeWorkspaceProps {
  orders: OrderCRUD[];
  onStatusChange: (orderId: string, newStatus: OrderCRUD['status']) => void;
  onBackToWelcome: () => void;
}

export default function EmployeeWorkspace({
  orders,
  onStatusChange,
  onBackToWelcome
}: EmployeeWorkspaceProps) {
  // Statistics for employee shift
  const receivedCount = orders.filter(o => o.status === 'Recibido').length;
  const preparingCount = orders.filter(o => o.status === 'Preparando').length;
  const readyCount = orders.filter(o => o.status === 'Listo').length;
  const completedCount = orders.filter(o => o.status === 'Entregado').length;

  const handleNextStatus = (order: OrderCRUD) => {
    let next: OrderCRUD['status'] = 'Recibido';
    if (order.status === 'Recibido') next = 'Preparando';
    else if (order.status === 'Preparando') next = 'Listo';
    else if (order.status === 'Listo') next = 'Entregado';
    else return; // Already delivered

    onStatusChange(order.id_pedido, next);
  };

  const getStatusBadgeStyles = (status: OrderCRUD['status']) => {
    switch (status) {
      case 'Recibido':
        return 'bg-amber-950/40 border border-amber-500/30 text-amber-400';
      case 'Preparando':
        return 'bg-blue-950/40 border border-blue-500/30 text-blue-400 animate-pulse';
      case 'Listo':
        return 'bg-[#2d6a4f]/30 border border-[#52b788]/30 text-emerald-400';
      case 'Entregado':
        return 'bg-[#1a0b2e] border border-[#3c096c]/40 text-slate-500';
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0f051d] text-slate-100">
      {/* Employee Space Header */}
      <div className="bg-gradient-to-r from-[#1b4332] via-[#2d6a4f] to-[#123122] px-5 py-4 shrink-0 shadow-lg border-b border-[#2d6a4f]/30 flex justify-between items-center">
        <div>
          <span className="text-[9px] font-mono uppercase tracking-widest text-[#52b788]">
            ÁREA DE COCINA Y REPARTO
          </span>
          <h1 className="text-base font-extrabold tracking-tight mt-0.5 text-white flex items-center gap-1.5">
            <ChefHat className="w-4 h-4 text-[#52b788]" />
            Panel del Empleado
          </h1>
        </div>
        
        <button
          onClick={onBackToWelcome}
          className="text-[9px] font-mono font-extrabold text-[#52b788] hover:text-white bg-[#0f051d] border border-[#2d6a4f]/30 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          SALIR
        </button>
      </div>

      {/* Shifts stats grid */}
      <div className="px-4 py-2 bg-[#1a0b2e]/60 border-b border-[#3c096c]/20 grid grid-cols-4 gap-1.5 shrink-0 text-center text-[10px] font-black uppercase">
        <div className="bg-[#110620] px-1 py-1.5 rounded border border-[#3c096c]/20">
          <span className="text-amber-400 block font-mono">{receivedCount}</span>
          <span className="text-slate-400 font-normal block text-[7px]">Recibidos</span>
        </div>
        <div className="bg-[#110620] px-1 py-1.5 rounded border border-[#3c096c]/20">
          <span className="text-blue-400 block font-mono">{preparingCount}</span>
          <span className="text-slate-400 font-normal block text-[7px]">Cocina</span>
        </div>
        <div className="bg-[#110620] px-1 py-1.5 rounded border border-[#3c096c]/20">
          <span className="text-emerald-400 block font-mono">{readyCount}</span>
          <span className="text-slate-400 font-normal block text-[7px]">Listo</span>
        </div>
        <div className="bg-[#110620] px-1 py-1.5 rounded border border-[#3c096c]/20">
          <span className="text-slate-500 block font-mono">{completedCount}</span>
          <span className="text-slate-400 font-normal block text-[7px]">Entregados</span>
        </div>
      </div>

      {/* Orders flow queue */}
      <div className="flex-1 overflow-y-auto px-4 py-3 pb-24 flex flex-col gap-3">
        <span className="text-[9px] font-mono uppercase tracking-widest text-slate-400 mt-1 block px-1">
          Cola de Preparación Activa
        </span>

        {orders.length === 0 ? (
          <div className="text-center py-12 px-4 bg-[#1a0b2e]/30 border border-dashed border-[#3c096c]/20 rounded-2xl">
            <ClipboardCheck className="w-8 h-8 text-slate-600 mx-auto" />
            <p className="text-xs text-slate-400 mt-2">
              No hay pedidos entrantes en este momento. Los pedidos de los clientes aparecerán aquí automáticamente.
            </p>
          </div>
        ) : (
          orders.map((order) => (
            <div 
              key={order.id_pedido} 
              className="bg-[#1a0b2e]/80 border border-[#3c096c]/30 rounded-xl p-3 flex flex-col gap-2.5 hover:border-[#9d4edd]/20 transition duration-150"
            >
              <div className="flex justify-between items-center bg-[#0f051d]/40 p-1.5 rounded-lg">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[9px] font-bold text-[#c77dff] select-all">
                    #{order.id_pedido}
                  </span>
                  <span className={`text-[8px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${getStatusBadgeStyles(order.status)}`}>
                    {order.status}
                  </span>
                </div>
                
                <span className="text-[9px] text-[#52b788] font-mono uppercase">
                  Pago: {order.metodoPago}
                </span>
              </div>

              {/* Order composition */}
              <div className="flex flex-col gap-1 px-1">
                <span className="text-xs font-semibold text-slate-200 uppercase">
                  {order.nombre_platillo}
                </span>

                {/* Ingredients customizations in bold */}
                {order.items.map((item, id) => (
                  <div key={id} className="text-[10px] bg-[#0c0418]/60 p-2 rounded border border-[#3c096c]/10 flex flex-col gap-1 mt-1 leading-normal">
                    {item.ingredients.length > 0 && (
                      <span className="text-[#52b788] font-bold">
                        • Prepara con: {item.ingredients.join(', ')}
                      </span>
                    )}
                    {item.removedIngredients.length > 0 && (
                      <span className="text-red-400 font-bold">
                        • EXCLUIR absolutamente: {item.removedIngredients.join(', ')}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Delivery info */}
              <div className="bg-[#160a28]/60 rounded-lg p-2 text-[9px] text-slate-400 border border-[#3c596c]/10 flex flex-col gap-1 leading-relaxed">
                <div className="flex items-center gap-1">
                  <Landmark className="w-3.5 h-3.5 text-[#52b788]" />
                  <span>Para: <strong className="text-slate-200">{order.nombreCliente}</strong> ({order.telefonoCliente})</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#52b788]" />
                  <span className="truncate">Lugar de entrega: {order.direccionCliente}</span>
                </div>
              </div>

              {/* Status workflow triggers */}
              {order.status !== 'Entregado' && (
                <button
                  onClick={() => handleNextStatus(order)}
                  className="w-full py-2 bg-[#2d6a4f]/70 hover:bg-[#2d6a4f] text-white border border-[#52b788]/20 rounded-lg text-[10px] uppercase font-bold tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1"
                >
                  <RotateCw className="w-3.5 h-3.5 text-[#52b788]" />
                  <span>
                    Avanzar a: {
                      order.status === 'Recibido' ? 'Preparando en Cocina' :
                      order.status === 'Preparando' ? 'Completado (Listo)' : 'Entregado a Cliente'
                    }
                  </span>
                </button>
              )}
            </div>
          ))
        )}
      </div>

      <div className="p-3 bg-[#110620]/80 border-t border-[#3c096c]/20 text-[9px] text-center text-slate-500 font-mono">
        ESTADO DEL CANAL DE COCINA: ONLINE
      </div>
    </div>
  );
}
