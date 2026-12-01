// The month page: one marketing, one bookkeeping and one operations job per week.
export const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
export const SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
export const TYPES: Record<string, string> = { retail: 'Shop or retail', food: 'Food or drink', beauty: 'Beauty or personal care', service: 'Services or trades' };
const HOOK = [
  'Post your January hours and any changes for the new year',
  'Plan one offer for your slowest week and tell your regulars',
  'Refresh your window, sign or front table for spring',
  "Update your listing photos with this season's products",
  'Plan something for the family-party and graduation season',
  'Post your summer hours where customers look',
  'Pick your slowest day and give people one reason to visit on it',
  'Plan your back-to-school message or offer',
  'Plan your fall change: window, menu or shelves',
  'Plan the holiday season: dates, stock and staff',
  'Post your holiday hours and three gift ideas',
  'Post your holiday hours where customers look',
];
const FEATURE: Record<string, string> = {
  retail: 'Feature one best seller in the window and online',
  food: 'Feature one item on the board and online',
  beauty: "Post one before-and-after, with the client's OK",
  service: "Share one finished job, with the customer's OK",
};
const OPS: Record<string, string[]> = {
  retail: ['Count stock and reorder best sellers', 'Check shelf prices match the register', 'Deep-clean and fix what broke', "Plan next month's staff schedule"],
  food: ['Count stock and the walk-in, then reorder', 'Check fridge and freezer temperatures are being written down', 'Deep-clean the equipment due this month', "Plan next month's staff schedule"],
  beauty: ['Count retail and back-bar supplies, then reorder', 'Clean, sanitize and service your tools', "Confirm next month's bookings and fill the gaps", "Plan next month's staff schedule"],
  service: ['Check parts and supplies, then reorder', 'Service your tools and vehicle', "Confirm next month's jobs and fill the gaps", "Plan next month's crew schedule"],
};
export type Job = { lane: string; text: string };
export type Week = { n: string; from: number; to: number; days: number; label: string; jobs: Job[] };
export function buildMonth(m: number, y: number, type: string) {
  const dim = new Date(y, m + 1, 0).getDate();
  const prev = MONTHS[(m + 11) % 12];
  const q = m % 3 === 2;
  const ranges = [[1, 7], [8, 14], [15, 21], [22, dim]];
  const mk = [HOOK[m], 'Ask five regulars for a review', FEATURE[type], 'Thank your regulars in person and write down who they are'];
  const bk = [
    `Reconcile ${prev}'s bank and card statements`,
    "Sort and file this month's receipts so far",
    'Chase unpaid invoices and pay what is due',
    m === 0 ? 'Gather year-end forms for your tax preparer' : q ? 'Close the quarter: review profit and set aside tax money' : 'Compare sales with last month and set aside tax money',
  ];
  const ops = OPS[type];
  const weeks: Week[] = ranges.map(([a, b], i) => ({
    n: ['I', 'II', 'III', 'IV'][i], from: a, to: b, days: b - a + 1,
    label: `${SHORT[m]} ${a}–${b}`,
    jobs: [{ lane: i === 3 ? 'Keep' : 'Mkt', text: mk[i] }, { lane: 'Books', text: bk[i] }, { lane: 'Ops', text: ops[i] }],
  }));
  return { month: MONTHS[m], no: m + 1, year: y, dim, quarter: q, weeks, jobs: weeks.length * 3 };
}
