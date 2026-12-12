// Flow explorer content, from the wireframe. Nischal still has to check the logic and the wording.
export type Step = { k: string; t: string; yes?: string; no?: string };
export type Flow = { name: string; why: string; steps: Step[] };

export const flows: Flow[] = [
  {
    name: 'Welcome',
    why: 'A welcome that only sells loses the subscribers who are not ready yet. This one earns the first order, and the plain-text branch catches people the designed emails did not reach.',
    steps: [
      { k: 'Trigger', t: 'Joins the list from the pop-up' },
      { k: 'Check', t: 'Already ordered? Then skip to post-purchase' },
      { k: 'Email 1 · now', t: 'Welcome, brand story and the offer' },
      { k: 'Wait', t: '1 day' },
      { k: 'Email 2', t: 'Reviews and social proof' },
      { k: 'Split', t: 'Clicked email 2?', yes: "How it's made, us vs them", no: 'Plain-text note from the founder' },
      { k: 'Exit', t: 'Places an order' },
    ],
  },
  {
    name: 'Abandoned cart',
    why: 'Timing beats copy here, so we test it: 10 minutes, 1, 4 and 10 hours before the first reminder, and keep the winner.',
    steps: [
      { k: 'Trigger', t: 'Starts checkout, no order' },
      { k: 'Wait · A/B tested', t: '10 min / 1 h / 4 h / 10 h' },
      { k: 'Email 1', t: 'Reminder with the exact items' },
      { k: 'Wait', t: '1 day' },
      { k: 'Split', t: 'Cart over the free-shipping threshold?', yes: 'Reviews and the free-shipping line', no: 'Small tested incentive' },
      { k: 'Exit', t: 'Order placed' },
    ],
  },
  {
    name: 'Post-purchase',
    why: 'The second order is where profit starts. Cashback paid as store credit gives a reason to come back without discounting the brand.',
    steps: [
      { k: 'Trigger', t: 'Order placed' },
      { k: 'Email 1', t: 'Thank you, and what happens next' },
      { k: 'Wait', t: 'Delivered + 3 days' },
      { k: 'Email 2', t: 'How to get the most from what they bought' },
      { k: 'Email 3', t: 'Two-question survey (zero-party data)' },
      { k: 'Split', t: 'First order?', yes: 'Store credit towards a second order', no: 'Goes well with what you bought' },
      { k: 'Exit', t: 'Second order placed' },
    ],
  },
  {
    name: 'Winback',
    why: 'Offers are tested, not guessed: two winback offers run side by side before one becomes the default.',
    steps: [
      { k: 'Trigger', t: 'No order in 90 days' },
      { k: 'Check', t: 'Opened or clicked in the last 45 days?' },
      { k: 'Email 1', t: "What's new since your last order" },
      { k: 'Wait', t: '4 days' },
      { k: 'Email 2 · A/B', t: 'Offer A vs offer B' },
      { k: 'Wait', t: '5 days' },
      { k: 'Exit', t: 'Orders, or moves to the sunset segment' },
    ],
  },
];
