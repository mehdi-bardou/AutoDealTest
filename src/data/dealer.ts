export const threads = [
  ['Yassine Amrani', 'Is the car still available?'],
  ['Salma Bennani', 'Can I see it on Saturday?'],
  ['Omar Idrissi', 'Is the price negotiable?'],
  ['Imane Alaoui', 'Thank you for the keys!'],
].map(([name, text], i) => ({
  id: String(i + 1),
  name,
  vehicle: ['Dacia Logan', 'Renault Clio', 'Hyundai Tucson', 'Toyota Corolla'][i],
  unread: i < 3,
  lines: [{ mine: false, text }],
}));
