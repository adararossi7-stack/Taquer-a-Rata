/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CategoryCRUD {
  id_categoria: string;
  nombre_platillo: string; // "nombre-platillo" from user request
  descripcion: string;
}

export interface DishCRUD {
  id_platillo: string;
  nombre_platillo: string; // "nombre-platillo" from user request
  descripcion: string;
  precio: number;
  image?: string; // Optative beautiful photo
  disponible?: boolean; // Toggleable availability state
}

export interface OrderItem {
  dishId: string;
  nombre_platillo: string;
  precio: number;
  quantity: number;
  ingredients: string[]; // List of chosen ingredients
  removedIngredients: string[]; // List of removed ingredients
}

export interface OrderCRUD {
  id_pedido: string;
  nombre_platillo: string; // Summarized list or primary item
  id_categoria: string;     // Primary category ID associated
  precio: number;           // Cost of dishes
  total: number;            // Total de todo lo que ordenó (including drinks/tacos)
  
  // Extra detailed structural fields for order processing
  idCliente: string;
  nombreCliente: string;
  telefonoCliente: string;
  direccionCliente: string;
  items: OrderItem[];
  refrescoCount: number;
  tacoCount: number;
  status: 'Recibido' | 'Preparando' | 'Listo' | 'Entregado' | 'Enviado';
  metodoPago: 'Efectivo' | 'Tarjeta';
  fecha: string;
}

export interface ClientProfile {
  id_cliente: string;
  nombre: string;
  telefono: string;
  direccion: string;
  correo: string;
}

export type UserRole = 'welcome' | 'admin' | 'client' | 'employee';

export type Category = 'Carnes' | 'Cortes' | 'Órganos';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  description?: string;
}

export interface BeverageCRUD {
  id: string;
  name: string;
  price: number;
  disponible?: boolean;
}

