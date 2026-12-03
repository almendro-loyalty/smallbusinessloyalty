// Small business ideas: twelve ideas, three per trade, each with a start-up cost sheet.
// Pure functions (rankIdeas, sheetTotal) are shared by the page and its script.
export const TRADES: Record<string, string> = { food: 'Food', beauty: 'Beauty', retail: 'Retail', services: 'Services' };
export const HOURS: Record<string, string> = { part: 'Under 20 hours a week', most: '20 to 40 hours a week', full: 'Full time and more' };
export const ROWS = [
  { k: 'equipment', t: 'Equipment and tools' },
  { k: 'permits', t: 'Permits, licenses and insurance' },
  { k: 'stock', t: 'First inventory and supplies' },
  { k: 'place', t: 'Premises: rent, deposit, booth or stall fee' },
];
export type Idea = { id: string; name: string; trade: string; home: boolean; hours: string; line: string; hints: Record<string, string> };
export const IDEAS: Idea[] = [
  { id: 'home-bakery', name: 'Home bakery', trade: 'food', home: true, hours: 'part', line: 'Bread, cakes or cookies baked to order from your own kitchen.', hints: { equipment: 'Mixer, pans, scale, boxes', permits: 'Home food rules where you live', stock: 'Flour, butter, sugar, labels', place: 'Your kitchen' } },
  { id: 'coffee-cart', name: 'Coffee cart', trade: 'food', home: false, hours: 'full', line: 'Espresso and drip coffee from a cart at markets, offices or events.', hints: { equipment: 'Cart, machine, grinder, water', permits: 'Mobile food permit, insurance', stock: 'Beans, milk, cups, lids', place: 'Pitch or event fees' } },
  { id: 'meal-prep', name: 'Weekly meal prep', trade: 'food', home: false, hours: 'most', line: 'A set menu of meals cooked once a week for neighbors and busy families.', hints: { equipment: 'Containers, cooler bags, labels', permits: 'Food handler card, kitchen permit', stock: 'First week of ingredients', place: 'Hours in a rented kitchen' } },
  { id: 'mobile-nails', name: 'Mobile nail tech', trade: 'beauty', home: true, hours: 'part', line: 'Manicures and pedicures at the client\'s home or office.', hints: { equipment: 'Lamp, tools, portable table', permits: 'State license, insurance', stock: 'Polishes, files, sanitizer', place: 'None: you travel' } },
  { id: 'braiding', name: 'Hair braiding studio', trade: 'beauty', home: true, hours: 'most', line: 'Braids and protective styles booked by appointment.', hints: { equipment: 'Chair, mirror, dryer', permits: 'Check your state\'s braiding rules', stock: 'Hair, gels, combs', place: 'A room at home or a booth' } },
  { id: 'booth-barber', name: 'Booth-rent barber', trade: 'beauty', home: false, hours: 'full', line: 'Your own chair inside an existing barbershop, with your own clients.', hints: { equipment: 'Clippers, trimmers, capes', permits: 'Barber license, insurance', stock: 'Blades, products, towels', place: 'Weekly booth rent and deposit' } },
  { id: 'vintage-online', name: 'Online vintage shop', trade: 'retail', home: true, hours: 'part', line: 'Second-hand clothes or homeware sourced locally and sold online.', hints: { equipment: 'Phone, light, rail, scale', permits: 'Seller\'s permit for sales tax', stock: 'First batch of pieces', place: 'A corner at home' } },
  { id: 'market-stall', name: 'Market stall', trade: 'retail', home: false, hours: 'part', line: 'Handmade or small-batch goods sold at weekend markets.', hints: { equipment: 'Tent, table, display, card reader', permits: 'Seller\'s permit, market insurance', stock: 'Enough stock for three markets', place: 'Stall fees per market' } },
  { id: 'plant-shop', name: 'Plant pop-up shop', trade: 'retail', home: false, hours: 'most', line: 'House plants and pots sold from a pop-up or a shared storefront.', hints: { equipment: 'Shelves, watering, signage', permits: 'Business license, seller\'s permit', stock: 'Plants, pots, soil', place: 'Pop-up rent or shared space' } },
  { id: 'pet-sitting', name: 'Dog walking and pet sitting', trade: 'services', home: true, hours: 'part', line: 'Walks and visits for neighbors\' pets on a regular weekly schedule.', hints: { equipment: 'Leads, bags, first aid kit', permits: 'Business license, insurance', stock: 'Treats, cleaning supplies', place: 'None: you go to them' } },
  { id: 'cleaning', name: 'House cleaning', trade: 'services', home: true, hours: 'most', line: 'Recurring home cleaning, sold as a weekly or every-other-week visit.', hints: { equipment: 'Vacuum, mop, caddies', permits: 'Business license, insurance', stock: 'Products, cloths, gloves', place: 'None: you go to them' } },
  { id: 'handyman', name: 'Small repairs (handyman)', trade: 'services', home: true, hours: 'full', line: 'Small fixes around the house: shelves, doors, taps, paint touch-ups.', hints: { equipment: 'Drill, tool kit, ladder', permits: 'Check license limits in your state', stock: 'Screws, fillers, spare parts', place: 'Storage for tools' } },
];
// Worked example: the home bakery sheet. Made-up numbers to show the arithmetic, not prices.
export const EXAMPLE: Record<string, number> = { equipment: 600, permits: 150, stock: 250, place: 0 };

const H = ['part', 'most', 'full'];
// Score: trade match 2, home match 1, hours that fit 1. Ties keep the list order.
export function rankIdeas(ideas: Idea[], q: { trade: string; hours: string; home: string }) {
  return ideas
    .map((it, i) => {
      const t = q.trade === 'any' || it.trade === q.trade;
      const h = H.indexOf(it.hours) <= H.indexOf(q.hours);
      const o = q.home !== 'yes' || it.home;
      const score = (t ? 2 : 0) + (o ? 1 : 0) + (h ? 1 : 0);
      return { it, i, fits: t && h && o, score };
    })
    .sort((a, b) => b.score - a.score || a.i - b.i);
}
export function sheetTotal(values: (string | number)[]) {
  return values.reduce<number>((s, v) => { const n = parseFloat(String(v).replace(/,/g, '')); return s + (isFinite(n) && n > 0 ? n : 0); }, 0);
}
