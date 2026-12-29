import type { Category, Sauce, Skewer } from './types'

/**
 * CARDÁPIO: edite aqui.
 * - `price`: preço em reais (ex.: 9.5). Com null, o site não mostra preço.
 * - A foto de cada item é /images/cardapio/<id>.webp (e /images/molhos/<id>.webp).
 */
export const skewers: Skewer[] = [
  { id: 'carne-pimentao', name: 'Carne com pimentão e cebola', description: 'Cubos de carne intercalados com pimentão e cebola.', category: 'bovino', price: null },
  { id: 'carne', name: 'Carne sem pimentão e cebola', description: 'Só carne, do começo ao fim do espeto.', category: 'bovino', price: null },
  { id: 'kafta-queijo', name: 'Kafta com queijo', description: 'Carne moída temperada, com queijo.', category: 'bovino', price: null },
  { id: 'medalhao-frango', name: 'Medalhão de frango com bacon', description: 'Frango enrolado no bacon.', category: 'frango', price: null },
  { id: 'file-frango', name: 'Filé de frango', description: 'Cubos de filé dourados na brasa.', category: 'frango', price: null },
  { id: 'coracao', name: 'Coração de frango', description: 'O clássico do churrasco, no espeto.', category: 'frango', price: null, isNew: true },
  { id: 'sambiquira', name: 'Sambiquira', description: 'Para quem gosta de pele bem dourada.', category: 'frango', price: null },
  { id: 'lombo-barbecue', name: 'Lombo de porco no barbecue', description: 'Lombo suíno coberto com molho barbecue.', category: 'suino', price: null },
  { id: 'medalhao-porco', name: 'Medalhão de porco', description: 'Medalhões suínos grelhados na brasa.', category: 'suino', price: null },
  { id: 'linguica', name: 'Linguiça calabresa', description: 'Calabresa tostada por fora, suculenta por dentro.', category: 'suino', price: null },
  { id: 'queijo-coalho', name: 'Queijo coalho', description: 'Casquinha tostada e interior macio.', category: 'queijo', price: null },
]

export const categories: { id: Category; label: string }[] = [
  { id: 'bovino', label: 'Carne' },
  { id: 'frango', label: 'Frango' },
  { id: 'suino', label: 'Porco' },
  { id: 'queijo', label: 'Queijo' },
]

export const sauces: Sauce[] = [
  { id: 'pimenta', name: 'Pimenta' },
  { id: 'alho', name: 'Alho' },
  { id: 'chimichurri', name: 'Chimichurri' },
  { id: 'verde', name: 'Molho verde' },
  { id: '3-em-1', name: '3 em 1' },
  { id: 'goiabada', name: 'Doce de goiabada' },
]

export const payments = ['Pix', 'Cartão de crédito', 'Cartão de débito']

/** Posts do Instagram do Luiz, em /images/instagram/<id>.webp */
export const posts = [
  { id: 'carne-pimentao', alt: 'Post do espetinho de carne com pimentão' },
  { id: 'queijo-coalho', alt: 'Post do espetinho de queijo coalho' },
  { id: 'lombo-barbecue', alt: 'Post do lombo de porco no barbecue' },
  { id: 'carne', alt: 'Post do espetinho de carne sem pimentão' },
  { id: 'medalhao-porco', alt: 'Post do medalhão de porco' },
  { id: 'sambiquira', alt: 'Post do espetinho de sambiquira' },
]
