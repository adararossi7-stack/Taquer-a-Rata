/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from '../types';

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'TLR-001-A',
    name: 'Tacos al Pastor',
    price: 18,
    category: 'Carnes',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&auto=format&fit=crop&q=80',
    description: 'Deliciosa carne de cerdo marinada al trompo, servida con piña fresca, cilantro, cebolla y la salsa especial de la rata cocinera.'
  },
  {
    id: 'TLR-002-B',
    name: 'Taco de Suadero',
    price: 20,
    category: 'Carnes',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=80',
    description: 'Carne de res tierna cocinada lentamente en su propia grasa, picada con destreza y frita ligeramente para un toque crujiente perfecto.'
  },
  {
    id: 'TLR-003-C',
    name: 'Taco de Arrachera Marinada',
    price: 35,
    category: 'Cortes',
    image: 'https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=600&auto=format&fit=crop&q=80',
    description: 'Fino corte de arrachera de res asada al carbón, servida sobre tortilla doble de maíz con guacamole fresco y cebollitas asadas.'
  },
  {
    id: 'TLR-004-D',
    name: 'Taco de Ribeye Angus',
    price: 45,
    category: 'Cortes',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop&q=80',
    description: 'Ribeye de calidad premium cocinado al término deseado con un toque de sal de grano, acompañado de costra de queso manchego.'
  },
  {
    id: 'TLR-005-E',
    name: 'Tacos de Tripa Dorada',
    price: 22,
    category: 'Órganos',
    image: 'https://images.unsplash.com/photo-1599974511568-dd1d9785d0bb?w=600&auto=format&fit=crop&q=80',
    description: 'Tripitas de res perfectamente limpias, cocidas y fritas al comal hasta quedar crujientes. ¡Una joya secreta de la casa!'
  },
  {
    id: 'TLR-006-F',
    name: 'Taco de Lengua de Res',
    price: 25,
    category: 'Órganos',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&auto=format&fit=crop&q=80',
    description: 'Lengua de res cocida al vapor con hierbas aromáticas, súper suave y jugosa, sazonada con cilantro, cebolla y salsa verde cruda.'
  }
];
