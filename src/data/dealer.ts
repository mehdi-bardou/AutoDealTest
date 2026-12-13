import { cars as inventory } from './cars';

export const dealerId = 'dealer-1';
export const cars = inventory.filter((car) => car.dealerId === dealerId);

export const threads = [
  ['Yassine Amrani', 'Is the car still available?'],
  ['Salma Bennani', 'Can I see it on Saturday?'],
  ['Omar Idrissi', 'Is the price negotiable?'],
  ['Imane Alaoui', 'Can you send more photos?'],
].map(([name, text], i) => ({
  id: String(i + 1),
  name,
  vehicle: cars[i] ? cars[i].brand + ' ' + cars[i].model : 'Auto Motos',
  unread: i < 3,
  lines: [{ mine: false, text }],
}));
export const plans = [
  { name: 'Starter', price: 0, limit: 10 },
  { name: 'Pro', price: 299, limit: 50 },
  { name: 'Premium', price: 599, limit: 100 },
];
