/* Call Card · scripted calls
   Each call is a list of steps. A step is one moment of the card: what Equal is doing (state → colour),
   the live summary, the backend nudges, and on Android which screen the card sits on.
   Written from the store app's video (HDFC / Devan) and the Figma "Live card · all states v2" (Blue Dart).
   Swap in real summaries and nudges here; the card renders whatever these say. */

/* state → colour. Colour is the main signal; the words only back it up. */
const STATES = {
  handling: { color: 'lime', word: 'Equal is on it' },
  needs: { color: 'amber', word: 'Needs you' },
  ringing: { color: 'amber', word: 'Ringing you' },
  voice: { color: 'blue', word: 'Listening' },
  picked: { color: 'neutral', word: 'You’re on the call' },
  ended: { color: 'neutral', word: 'Call ended' },
  error: { color: 'red', word: 'Couldn’t send' },
};

const CALLS = [
  {
    id: 'delivery',
    title: 'Delivery at the gate',
    sub: 'Incoming · unknown number',
    caller: { name: 'Blue Dart courier', number: '+91 98••• ••210', initial: 'B', unknown: '+91 98••• ••210' },
    reply: 'Leave it with the guard please, I’ll pick it up tonight',
    steps: [
      {
        id: 'answering', label: 'Equal answers', state: 'handling', screen: 'home', clock: 3,
        anon: true, summary: 'Equal is finding out who’s calling and why…', nudges: [],
        note: 'The card is up from the first second, so you know Equal has the call. No nudges yet: Pickup and the mic are always there.',
      },
      {
        id: 'summary', label: 'Live summary', state: 'handling', screen: 'home', clock: 21,
        summary: 'Blue Dart delivery. He’s at the gate with your parcel and asking where to leave it.',
        nudges: [{ text: 'Leave it with the guard' }, { text: 'I’ll be down in 10 minutes' }],
        note: 'The summary rewrites in place. Nudges come from the backend and match what’s being said. iOS has room for one; Android stacks them.',
      },
      {
        id: 'voice', label: 'Hold to speak', state: 'voice', screen: 'home', clock: 34,
        summary: 'Blue Dart delivery. He’s at the gate with your parcel and asking where to leave it.',
        nudges: [{ text: 'Leave it with the guard' }, { text: 'I’ll be down in 10 minutes' }],
        voice: 'rec',
        note: 'Holding the mic turns the card blue. The dots become the moving circles, and only now: the motion never runs while Equal is just talking.',
      },
      {
        id: 'sending', label: 'Sending · Undo', state: 'voice', screen: 'home', clock: 39,
        summary: 'Blue Dart delivery. He’s at the gate with your parcel and asking where to leave it.',
        nudges: [{ text: 'Leave it with the guard' }, { text: 'I’ll be down in 10 minutes' }],
        voice: 'sending',
        note: 'Let go and it sends itself in 3 seconds. Undo is right there; nothing else on the card moves.',
      },
      {
        id: 'relayed', label: 'Equal passes it on', state: 'handling', screen: 'home', clock: 47,
        summary: 'Equal told him to leave it with the guard. He’s asking if he should take a photo.',
        nudges: [{ text: 'Yes, send a photo', done: false }, { text: 'Leave it with the guard', done: true }],
        note: 'Back to lime. A nudge you used stays on the card, marked done, until the call ends.',
      },
      {
        id: 'long', label: 'Long summary', state: 'handling', screen: 'home', clock: 58,
        summary: 'He says the guard isn’t at the gate right now, so he can either wait five minutes, leave it at the side door by the plants, or bring it back tomorrow between 9 and 11.',
        nudges: [{ text: 'Ask him to wait five minutes and ring the bell twice before leaving' }, { text: 'Bring it back tomorrow' }],
        note: 'Long text: iOS keeps 2 lines and the first nudge, cut with “…”. Android shows up to 4 lines and lets nudges wrap to two lines.',
      },
      {
        id: 'ended', label: 'Call ends', state: 'ended', screen: 'home', clock: 134,
        summary: 'Parcel left with the guard, as you asked. He sent a photo.',
        post: [{ text: 'Reply on WhatsApp', icon: 'chat' }, { text: 'Call back', icon: 'phone' }, { text: 'Set reminder', icon: 'bell' }],
        note: 'After the call the card turns neutral and keeps the outcome. Actions come from the call: iOS shows one, Android up to three.',
      },
    ],
  },
  {
    id: 'fan',
    title: 'Someone asks for you',
    sub: 'Incoming · from the store video',
    caller: { name: 'HDFC Bank', number: '+91 87124 43758', initial: 'H' },
    reply: 'Tell him I’ll call back after 6',
    steps: [
      {
        id: 'answering', label: 'Equal answers', state: 'handling', screen: 'home', clock: 6,
        summary: 'Unknown caller asking about a video for Devan.',
        nudges: [{ text: 'Ask for their name' }],
        note: 'Same moment as the store video, with one green action instead of three equal green buttons.',
      },
      {
        id: 'nudged', label: 'Nudge sent', state: 'handling', screen: 'home', clock: 14,
        summary: 'Unknown caller asking about a video for Devan.',
        nudges: [{ text: 'Ask for their name', undo: true }],
        note: 'A nudge confirms in place with Undo for 5 seconds, then stays as done.',
      },
      {
        id: 'update', label: 'Summary updates', state: 'handling', screen: 'home', clock: 27,
        summary: 'Gautam, a fan, wants to speak with Goutham about Devan’s video.',
        nudges: [{ text: 'Ask for more details' }, { text: 'Ask for their name', done: true }],
        note: 'The new line replaces the old one with a short blur. The card doesn’t change size on iOS.',
      },
      {
        id: 'needs', label: 'Needs you', state: 'needs', screen: 'home', clock: 41,
        summary: 'Gautam is asking to talk to you directly. He says it’s about a collab.',
        nudges: [{ text: 'Suggest a time' }, { text: 'Ask for contact details' }],
        note: 'Amber means the call needs a decision from you. It’s the only mid-call state that makes a sound.',
      },
      {
        id: 'ringing', label: 'Pickup → Equal rings you', state: 'ringing', screen: 'incoming', clock: 48,
        summary: 'Answer to join. Gautam wants to talk about Devan’s video.',
        nudges: [{ text: 'Suggest a time' }],
        noPickup: true,
        note: 'Pickup rings your phone. On Android the card sits between the caller and Answer / Decline, never over them. Answer and Decline stay the system’s.',
      },
      {
        id: 'picked', label: 'You’re on the call', state: 'picked', screen: 'incall', clock: 52,
        summary: 'Before you joined: Gautam, a fan, wants to talk about a collab on Devan’s video.',
        nudges: [], noPickup: true, noMic: true,
        note: 'Once you’re on the call, the card only keeps what you missed. No actions compete with the call.',
      },
      {
        id: 'ended', label: 'Call ends', state: 'ended', screen: 'home', clock: 214,
        summary: 'You talked with Gautam about a collab on Devan’s video. He’ll email the brief.',
        post: [{ text: 'Save contact', icon: 'person' }, { text: 'Set reminder', icon: 'bell' }],
        note: 'Outcome plus the actions this call needs.',
      },
    ],
  },
  {
    id: 'clinic',
    title: 'Equal calls the clinic',
    sub: 'Outgoing AI call',
    caller: { name: 'Dr. Mehta’s Clinic', number: '+91 22 4012 7788', initial: 'M' },
    reply: 'Ask if they can waive the fee since they moved it',
    steps: [
      {
        id: 'dialling', label: 'Equal dials', state: 'handling', screen: 'home', clock: 0,
        summary: 'Calling to move Friday’s appointment to the weekend.',
        nudges: [],
        note: 'Outgoing calls use the same card. Pickup joins you into the call at any point.',
      },
      {
        id: 'offer', label: 'Clinic offers a slot', state: 'handling', screen: 'home', clock: 38,
        summary: 'They can do Saturday 9–10 AM instead of Friday.',
        nudges: [{ text: 'Confirm Sat 9–10 AM' }, { text: 'Ask for an evening slot' }],
        note: 'Nudge labels carry the detail (“Confirm Sat 9–10 AM”, not “Confirm”).',
      },
      {
        id: 'fee', label: 'Money: tap twice', state: 'needs', screen: 'home', clock: 61,
        summary: 'They need your OK on a ₹300 rescheduling fee.',
        nudges: [{ text: 'Accept ₹300 fee', confirm: 'Tap again to confirm ₹300' }, { text: 'Ask them to waive it' }],
        note: 'Anything consequential, like money, asks for a second tap inside the card.',
      },
      {
        id: 'micdenied', label: 'Mic not allowed', state: 'error', screen: 'home', clock: 70,
        summary: 'They need your OK on a ₹300 rescheduling fee.',
        nudges: [{ text: 'Accept ₹300 fee', confirm: 'Tap again to confirm ₹300' }, { text: 'Ask them to waive it' }],
        voice: 'denied',
        note: 'Errors are red and stay inside the mic row, so the rest of the card keeps working.',
      },
      {
        id: 'ended', label: 'Call ends', state: 'ended', screen: 'home', clock: 125,
        summary: 'Appointment moved to Saturday, 9–10 AM. They waived the fee.',
        post: [{ text: 'Add to calendar', icon: 'cal' }, { text: 'Get directions', icon: 'pin' }, { text: 'Call myself', icon: 'phone' }],
        note: 'Done, with the outcome in one line.',
      },
    ],
  },
];
