// How to get more customers: twelve months, one job per month.
// January to June get you found; July to December get them back.
export type Job = { m: string; job: string; what: string; time: string; check: string };
export const YEAR: Job[] = [
  { m: 'January', job: 'Fix your free listings', what: 'Search for your business the way a stranger would. Correct hours, address, phone and photos on every map and directory listing you find.', time: 'About two hours, once.', check: 'Ask every new customer this month how they found you and tally the answers.' },
  { m: 'February', job: 'Ask five regulars for a review', what: 'Ask five people who already like you to write a short review. Ask in person, then send the link the same day.', time: 'Ten minutes a day for a week.', check: 'Count the new reviews at the end of the month.' },
  { m: 'March', job: 'Make the window say what you sell', what: 'Stand across the street. If a passer-by cannot tell what you sell in three seconds, change the sign, the window or the sidewalk board.', time: 'One afternoon.', check: 'Note how many walk-ins say they saw the window or the sign.' },
  { m: 'April', job: 'Team up with a neighbor business', what: 'Pick a nearby business with the same kind of customer, not the same product. Swap flyers, a shelf or a small offer for each other\'s customers.', time: 'One conversation and an hour to set it up.', check: 'Count the customers who arrive with the neighbor\'s flyer or mention them.' },
  { m: 'May', job: 'Show up at one local event', what: 'Take a table at a market, a school fair or a street event. Bring something to sample or try, and a card with your address.', time: 'One day, plus prep.', check: 'Count the cards you hand out and the first visits that mention the event.' },
  { m: 'June', job: 'Post one photo a week of what you do best', what: 'One clear photo a week of your best product or service, with the price or how to book. The same day each week.', time: 'Fifteen minutes a week.', check: 'Note which post brought the most messages or visits.' },
  { m: 'July', job: 'Start a list of your regulars', what: 'Write down the people who come back: name, what they usually buy, how often they come. A notebook by the register is enough to start.', time: 'Five minutes a day.', check: 'At the end of the month, count the names on the list.' },
  { m: 'August', job: 'Give regulars a reason to come back', what: 'Start a loyalty card with one reward you can afford: stamps for visits, and a free item at the end.', time: 'One afternoon to set up.', check: 'Count the cards handed out and the first rewards claimed.' },
  { m: 'September', job: 'Call back the ones who stopped coming', what: 'Look at your list for anyone you have not seen in a month or more. Send a short, personal note.', time: 'Thirty minutes a week.', check: 'Count how many of them come back within two weeks.' },
  { m: 'October', job: 'Ask your regulars to bring a friend', what: 'Ask your best regulars, in person, to bring someone next time. Thank both of them at the counter when they do.', time: 'A few minutes a day.', check: 'Count first visits that came with a regular.' },
  { m: 'November', job: 'Thank your best regulars', what: 'A handwritten note, a small extra in the bag or first look at the holiday stock for the people at the top of your list.', time: 'One evening.', check: 'Note who comes back in December.' },
  { m: 'December', job: 'Count who came back this year', what: 'Look at your list and your sales. Write down how many regulars you have now and which month\'s job brought the most people in.', time: 'One quiet hour.', check: 'You have one number to beat next year: regulars on the list.' },
];
// Pure: progress for the done boxes and the month to open.
export function progress(done: boolean[], monthIndex: number) {
  const n = done.filter(Boolean).length;
  const half = (a: number, b: number) => done.slice(a, b).filter(Boolean).length;
  const next = done.findIndex((d, i) => !d && i >= monthIndex);
  return { done: n, left: 12 - n, found: half(0, 6), back: half(6, 12), next: next === -1 ? done.findIndex((d) => !d) : next };
}
