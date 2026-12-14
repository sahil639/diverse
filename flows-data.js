/* Generated from the Figma flows (Equal AI <> Tibba): incoming call, outgoing AI call, messages. */
window.FLOWS = {
 "photos": {
  "rahul": "assets/flows/rahul.webp",
  "equal": "assets/flows/equal-app.svg",
  "gradcap": "assets/flows/gradcap.webp"
 },
 "incoming": {
  "title": "Incoming call flow",
  "intro": "Every state, grouped into before, during and after the call. Live Activity states show the locked Lock Screen and the unlocked Dynamic Island; notification states say what happens on each screen.",
  "legendNote": "· iPhones without a Dynamic Island show nothing while unlocked; Alerts appear as a banner.",
  "transitions": [
   {
    "from": "picks-up-unknown",
    "to": "in-progress-reason-found",
    "label": "Equal answers"
   },
   {
    "from": "picks-up-unknown-memory",
    "to": "in-progress-reason-found",
    "label": "Equal answers"
   },
   {
    "from": "picks-up-saved-declined",
    "to": "in-progress-reason-found",
    "label": "Equal answers"
   },
   {
    "from": "in-progress-reason-found",
    "to": "caller-asks-patch",
    "label": "Caller asks for you"
   },
   {
    "from": "in-progress-reason-found",
    "to": "you-take-over",
    "label": "You tap Takeover"
   },
   {
    "from": "in-progress-reason-found",
    "to": "muted",
    "label": "Muted"
   },
   {
    "from": "caller-asks-patch",
    "to": "patch-rejected-failed",
    "label": "Rejected or failed"
   },
   {
    "from": "patch-rejected-failed",
    "to": "in-progress-reason-found",
    "label": "Back to Equal"
   },
   {
    "from": "you-take-over",
    "to": "takeover-failed",
    "label": "Failed"
   },
   {
    "from": "takeover-failed",
    "to": "in-progress-reason-found",
    "label": "Back to Equal"
   },
   {
    "from": "picks-up-unknown",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "picks-up-unknown-memory",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "picks-up-saved-declined",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "caller-asks-patch",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "in-progress-reason-found",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "you-take-over",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "patch-rejected-failed",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "muted",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "takeover-failed",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "picks-up-urgent",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "instruction-applied",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "nola-picks-up",
    "to": "nola-in-progress",
    "label": "Reason found"
   },
   {
    "from": "nola-in-progress",
    "to": "nola-patch-takeover",
    "label": "Patch or Takeover"
   }
  ],
  "groups": [
   {
    "id": "before",
    "title": "Before call",
    "desc": "Equal shows nothing until it picks up.",
    "states": [
     {
      "id": "unknown-number",
      "title": "Unknown number",
      "desc": "Equal picks up directly. The phone never rings.",
      "tiers": [],
      "captions": [],
      "visuals": [
       {
        "kind": "other",
        "label": null,
        "description": "Nothing on screen"
       }
      ]
     },
     {
      "id": "saved-contact-rings",
      "title": "Saved contact rings",
      "desc": "Answer: a normal call, Equal stays out. Decline: the call goes to Equal.",
      "tiers": [],
      "captions": [],
      "visuals": [
       {
        "kind": "other",
        "label": null,
        "description": "iOS incoming-call screen. Equal can’t see it or draw on it."
       }
      ]
     }
    ]
   },
   {
    "id": "during",
    "title": "During call",
    "desc": "One Live Activity carries the call. Every update is silent; when Equal needs the user it rings their phone, and the ring is the alert.",
    "states": [
     {
      "id": "picks-up-unknown",
      "title": "Picks up · unknown number",
      "desc": "",
      "tiers": [
       "soft"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "avatar": "phone-illustration",
        "name": "+91 98765 43210",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "status": "Your assistant is on call...",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "footer": null,
        "notes": "Standard Live Activity card (black 376x166, r16, two lime/green glow ellipses top and bottom). Header: avatar, name 14 white, timer pill (black, border #ffffff52, lime signal bars, 12px #ffffffb3); Equal logo top-right. Takeover button bottom-left: phone icon, bg #baff2929, border #baff29, pill, 12 semibold white. Hidden 'Promotional' category chip skipped."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "equal-logo-lime",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       }
      ]
     },
     {
      "id": "picks-up-unknown-memory",
      "title": "Picks up · unknown number with memory",
      "desc": "",
      "tiers": [
       "soft"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "avatar": "photo:gradcap",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "status": "Your assistant is on call...",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "footer": null,
        "notes": "Same standard card; name is ellipsized in the card ('Chinnaswami Muttuswami Ve…'). Avatar is the graduation-cap illustration (the remembered caller's topic)."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "equal-logo-lime",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       }
      ]
     },
     {
      "id": "picks-up-saved-declined",
      "title": "Picks up · saved contact you declined",
      "desc": "",
      "tiers": [
       "soft",
       "new"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "avatar": "photo:rahul",
        "name": "Rahul",
        "chip": null,
        "timer": "00:00",
        "badge": null,
        "status": "Assistant is handling this call...",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "footer": null,
        "notes": "Standard card. Avatar: round 40px Rahul photo with 16px Equal app-icon badge at bottom-right."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "equal-logo-lime",
        "trailing": "00:00",
        "content": null,
        "tone": "lime"
       }
      ]
     },
     {
      "id": "caller-asks-patch",
      "title": "Caller asks for you · patch",
      "desc": "Equal rings your phone; the ring is the alert.",
      "tiers": [
       "silent"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "status": "IIT Hyderabad is offering an 18 month UX design course. ",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [],
        "footer": {
         "text": "You’ll receive a call",
         "color": "white italic 12"
        },
        "notes": "Card 376x174, status wraps to two lines (w344). No buttons. Footer: 343px divider line at y122, italic 12 'You’ll receive a call' left, small 30x8 indicator graphic right (indicator-pending). Timer pill border #262626."
       },
       {
        "kind": "card",
        "label": null,
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "chip": "Promotional",
        "timer": "00:06",
        "badge": null,
        "status": "IIT Hyderabad is offering an 18 month UX design course. ",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [],
        "footer": {
         "text": "Ongoing call",
         "color": "lime #baff29 italic 12"
        },
        "notes": "timer pill sits inside a wider #ffffff1f pill (138w) with category text \"Promotional\" (10px semibold #f7f6f4) to its right. Footer: divider + italic lime 'Ongoing call' + 30x8 indicator (indicator-ongoing). No buttons. Second card in the Locked column (after ↓).",
        "seq": true
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "equal-logo-lime",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       },
       {
        "kind": "island",
        "label": null,
        "mode": "expanded",
        "leading": "lime signal bars + 00:06",
        "trailing": "equal-logo",
        "avatar": "phone-illustration",
        "name": "+91 98765 43210",
        "chip": "Promotional",
        "content": "Your assistant is on call...",
        "cta": null,
        "footer": {
         "text": "You’ll receive a call",
         "color": "white italic 12"
        },
        "tone": "lime",
        "notes": "DI expanded: black 367x160 r20, 1px #baff29 border, drop shadow 0 8 16 #00000040; top row lime signal bars + timer (14 white) left, Equal logo right; middle row 24px avatar (circle bg #fffeec) + name (14 semibold white) + optional chip (bg #ffffff3d, 10px); status line gradient white->#e8ffb8; bottom row CTA or footer",
        "card": {
         "avatar": "phone-illustration",
         "name": "+91 98765 43210",
         "chip": "Promotional",
         "timer": "00:06",
         "status": "Your assistant is on call...",
         "buttons": [],
         "footer": {
          "text": "You’ll receive a call",
          "color": "white italic 12"
         }
        }
       }
      ]
     },
     {
      "id": "in-progress-reason-found",
      "title": "In progress · reason found",
      "desc": "Long-press the Dynamic Island to expand it.",
      "tiers": [
       "silent"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "avatar": "phone-illustration",
        "name": "+91 98765 43210",
        "chip": "Promotional",
        "timer": "00:06",
        "badge": null,
        "status": "Your assistant is on call...",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "footer": null,
        "notes": "timer pill sits inside a wider #ffffff1f pill (138w) with category text \"Promotional\" (10px semibold #f7f6f4) to its right."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "equal-logo-lime",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       },
       {
        "kind": "island",
        "label": null,
        "mode": "expanded",
        "leading": "lime signal bars + 00:06",
        "trailing": "equal-logo",
        "avatar": "phone-illustration",
        "name": "+91 98765 43210",
        "chip": "Promotional",
        "content": "Your assistant is on call...",
        "cta": {
         "label": "Takeover",
         "icon": "phone 16px",
         "style": "lime-outline (bg #baff2929, border #baff29, px16 py6, 14 medium white, soft shadow)"
        },
        "footer": null,
        "tone": "lime",
        "notes": "DI expanded: black 367x160 r20, 1px #baff29 border, drop shadow 0 8 16 #00000040; top row lime signal bars + timer (14 white) left, Equal logo right; middle row 24px avatar (circle bg #fffeec) + name (14 semibold white) + optional chip (bg #ffffff3d, 10px); status line gradient white->#e8ffb8; bottom row CTA or footer",
        "card": {
         "avatar": "phone-illustration",
         "name": "+91 98765 43210",
         "chip": "Promotional",
         "timer": "00:06",
         "status": "Your assistant is on call...",
         "buttons": [
          {
           "label": "Takeover",
           "icon": "phone",
           "style": "lime-outline"
          }
         ],
         "footer": null
        }
       }
      ]
     },
     {
      "id": "you-take-over",
      "title": "You take over",
      "desc": "",
      "tiers": [
       "silent"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "avatar": "phone-illustration",
        "name": "+91 98765 43210",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "status": "Your assistant is on call...",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [],
        "footer": {
         "text": "You’ll receive a call",
         "color": "white italic 12"
        },
        "notes": "No buttons. Footer divider + italic white text + indicator-pending."
       },
       {
        "kind": "card",
        "label": null,
        "avatar": "phone-illustration",
        "name": "+91 98765 43210",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "status": "You're on the call now.",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [],
        "footer": {
         "text": "Ongoing call",
         "color": "lime #baff29 italic 12"
        },
        "notes": "No buttons. Footer divider + italic lime text + indicator-ongoing.",
        "seq": true
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "equal-logo-lime",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       }
      ]
     },
     {
      "id": "patch-rejected-failed",
      "title": "Patch rejected or failed",
      "desc": "",
      "tiers": [
       "silent"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "chip": "Promotional",
        "timer": "00:06",
        "badge": null,
        "status": "IIT Hyderabad is offering an 18 month UX design course. ",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "footer": {
         "text": "You rejected the call",
         "color": "white italic 12"
        },
        "notes": "Card 376x174, status wraps two lines. timer pill sits inside a wider #ffffff1f pill (138w) with category text \"Promotional\" (10px semibold #f7f6f4) to its right. Footer text sits on the same bottom row, to the right of the Takeover button (right-aligned area); no divider; the indicator graphic is pushed off-card (not visible)."
       },
       {
        "kind": "card",
        "label": null,
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "chip": "Promotional",
        "timer": "00:06",
        "badge": null,
        "status": "IIT Hyderabad is offering an 18 month UX design course. ",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "footer": {
         "text": "Failed to connect",
         "color": "white italic 12"
        },
        "notes": "Second variant stacked below (no ↓ arrow). Same layout, footer 'Failed to connect' right of Takeover."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "equal-logo-lime",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       }
      ]
     },
     {
      "id": "muted",
      "title": "Muted",
      "desc": "",
      "tiers": [
       "silent"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "chip": "Promotional",
        "timer": "00:06",
        "badge": null,
        "status": "This call was identified as promotional and we have muted it for you.",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "footer": null,
        "notes": "Card 376x177. A 16px bell-off (notifications_off) icon precedes the name. timer pill sits inside a wider #ffffff1f pill (138w) with category text \"Promotional\" (10px semibold #f7f6f4) to its right. Status wraps two lines."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "equal-logo-lime",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       }
      ]
     },
     {
      "id": "takeover-failed",
      "title": "Takeover failed",
      "desc": "",
      "tiers": [
       "silent"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "avatar": "phone-illustration",
        "name": "+91 98765 43210",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "status": "Your assistant is on call...",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "footer": {
         "text": "Failed to connect",
         "color": "white italic 12"
        },
        "notes": "Card 376x173. Footer text 'Failed to connect' on the bottom row to the right of Takeover; no divider; indicator off-card."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "equal-logo-lime",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       }
      ]
     },
     {
      "id": "picks-up-urgent",
      "title": "Picks up · urgent caller",
      "desc": "The caller says it’s urgent: the update alerts with full sound, time-sensitive so it breaks through Focus if the user allowed it. Without a Live Activity, the notification is Active and time-sensitive.",
      "tiers": [
       "alert"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "avatar": "phone-illustration",
        "name": "Mom",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "status": "Says it’s urgent: about Papa’s appointment.",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "footer": null,
        "notes": "Standard card; timer pill border #262626. No red accents on the card itself; urgency is conveyed by the Alert tier (#ff7354)."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "equal-logo-lime",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       },
       {
        "kind": "island",
        "label": null,
        "mode": "expanded",
        "leading": "lime signal bars + 00:06",
        "trailing": "equal-logo",
        "avatar": "phone-illustration",
        "name": "Mom",
        "chip": null,
        "content": "Says it’s urgent: about Papa’s appointment.",
        "cta": {
         "label": "Takeover",
         "icon": "phone 16px",
         "style": "lime-outline"
        },
        "footer": null,
        "tone": "lime",
        "notes": "DI expanded: black 367x160 r20, 1px #baff29 border, drop shadow 0 8 16 #00000040; top row lime signal bars + timer (14 white) left, Equal logo right; middle row 24px avatar (circle bg #fffeec) + name (14 semibold white) + optional chip (bg #ffffff3d, 10px); status line gradient white->#e8ffb8; bottom row CTA or footer",
        "card": {
         "avatar": "phone-illustration",
         "name": "Mom",
         "chip": null,
         "timer": "00:06",
         "status": "Says it’s urgent: about Papa’s appointment.",
         "buttons": [
          {
           "label": "Takeover",
           "icon": "phone",
           "style": "lime-outline"
          }
         ],
         "footer": null
        }
       }
      ]
     },
     {
      "id": "stale-no-updates",
      "title": "Stale · no updates",
      "desc": "Neutral Refresh state; hands off to a notification at the ttl.",
      "tiers": [
       "silent"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "avatar": "phone-illustration",
        "name": "+91 98765 43210",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "status": "Your assistant is on call...",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Refresh",
          "icon": "refresh",
          "style": "lime-outline (12 regular white)"
         }
        ],
        "footer": null,
        "notes": "Standard card but the bottom button is 'Refresh' (refresh icon) instead of Takeover."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "equal-logo-lime",
        "trailing": "00:06",
        "content": null,
        "tone": "lime",
        "notes": "Stale look: logo is the non-lime card logo, trailing '00:06' is grey #555 instead of lime."
       }
      ]
     },
     {
      "id": "picks-up-spam",
      "title": "Picks up · likely spam or promotional",
      "desc": "Passive: no Live Activity, no banner, no wake. It goes straight to Notification Center, and the outcome lands in chat.",
      "tiers": [
       "silent",
       "notification"
      ],
      "captions": [
       "Locked: added to the Lock Screen list; the screen stays dark.",
       "Unlocked: no banner; straight to Notification Center."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "equal",
        "title": "+91 92182 98120",
        "body": "Likely promotional. Assistant is handling this call.",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": "iOS collapsed notification, 362w, r24, glass bg #ffffff12 (screen blend), shadow 0 8 40 #00000033, no app-name line; title SF semibold 15 white, body SF regular 15 white, time 15 #4d4d4d."
       }
      ]
     },
     {
      "id": "nola-picks-up",
      "title": "No Live Activity · picks up",
      "desc": "iOS below 17.2 or Live Activities off. One notification per call: the first post is Active with no sound, every later update Passive, rewritten in place.",
      "tiers": [
       "silent",
       "notification"
      ],
      "captions": [
       "Locked: the screen lights up with the notification, no sound. Later updates stay dark, in place.",
       "Unlocked: a banner once, no sound. Later updates rewrite it with no banner."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "equal",
        "title": "+91 92182 98120",
        "body": "Assistant will handle this call.",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": "iOS collapsed notification, 362w, r24, glass bg #ffffff12 (screen blend), shadow 0 8 40 #00000033, no app-name line; title SF semibold 15 white, body SF regular 15 white, time 15 #4d4d4d."
       },
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "title": "Rahul",
        "body": "You declined this call. Equal is taking it.",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": "iOS collapsed notification, 362w, r24, glass bg #ffffff12 (screen blend), shadow 0 8 40 #00000033, no app-name line; title SF semibold 15 white, body SF regular 15 white, time 15 #4d4d4d. Round 38px Rahul photo with 14px Equal app-icon badge bottom-right."
       }
      ]
     },
     {
      "id": "nola-in-progress",
      "title": "No Live Activity · in progress",
      "desc": "",
      "tiers": [
       "silent",
       "notification"
      ],
      "captions": [
       "Locked: added to the Lock Screen list; the screen stays dark.",
       "Unlocked: no banner; straight to Notification Center."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "equal",
        "title": "+91 92182 98120",
        "body": "Assistant is talking to the caller and understanding call purpose",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": "iOS collapsed notification, 362w, r24, glass bg #ffffff12 (screen blend), shadow 0 8 40 #00000033, no app-name line; title SF semibold 15 white, body SF regular 15 white, time 15 #4d4d4d."
       }
      ]
     },
     {
      "id": "nola-patch-takeover",
      "title": "No Live Activity · patch and takeover",
      "desc": "",
      "tiers": [
       "silent",
       "new"
      ],
      "captions": [
       "Locked: added to the Lock Screen list; the screen stays dark.",
       "Unlocked: no banner; straight to Notification Center."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "title": "Rahul",
        "body": "Rahul wants to talk to you. Connecting the call…",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": "iOS collapsed notification, 362w, r24, glass bg #ffffff12 (screen blend), shadow 0 8 40 #00000033, no app-name line; title SF semibold 15 white, body SF regular 15 white, time 15 #4d4d4d. Round 38px Rahul photo with 14px app badge."
       },
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "title": "Rahul",
        "body": "You’re on the call now.",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": "iOS collapsed notification, 362w, r24, glass bg #ffffff12 (screen blend), shadow 0 8 40 #00000033, no app-name line; title SF semibold 15 white, body SF regular 15 white, time 15 #4d4d4d. Round 38px Rahul photo with 14px app badge."
       }
      ]
     },
     {
      "id": "instruction-applied",
      "title": "Instruction applied",
      "desc": "Equal acted on one of the user’s instructions. Like every update, the line reports what happened on the call, then credits the instruction (“as you asked”). Silent, in place; the badge slot stays free for the call type.",
      "tiers": [
       "silent"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "avatar": "phone-illustration",
        "name": "Delivery partner",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "status": "Order’s at the gate. Told them to leave it with the watchman, as you asked.",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "footer": null,
        "notes": "Card 376x186 (taller), status wraps (w316). Timer pill border #262626. No category label."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "equal-logo-lime",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       },
       {
        "kind": "island",
        "label": null,
        "mode": "expanded",
        "leading": "lime signal bars + 00:06",
        "trailing": "equal-logo",
        "avatar": "phone-illustration",
        "name": "Delivery partner",
        "chip": null,
        "content": "Order’s at the gate. Told them to leave it with the watchman, as you asked.",
        "cta": {
         "label": "Takeover",
         "icon": "phone 16px",
         "style": "lime-outline"
        },
        "footer": null,
        "tone": "lime",
        "notes": "DI expanded: black 367x160 r20, 1px #baff29 border, drop shadow 0 8 16 #00000040; top row lime signal bars + timer (14 white) left, Equal logo right; middle row 24px avatar (circle bg #fffeec) + name (14 semibold white) + optional chip (bg #ffffff3d, 10px); status line gradient white->#e8ffb8; bottom row CTA or footer",
        "card": {
         "avatar": "phone-illustration",
         "name": "Delivery partner",
         "chip": null,
         "timer": "00:06",
         "status": "Order’s at the gate. Told them to leave it with the watchman, as you asked.",
         "buttons": [
          {
           "label": "Takeover",
           "icon": "phone",
           "style": "lime-outline"
          }
         ],
         "footer": null
        }
       }
      ]
     },
     {
      "id": "nola-instruction-applied",
      "title": "No Live Activity · instruction applied",
      "desc": "",
      "tiers": [
       "silent",
       "notification"
      ],
      "captions": [
       "Locked: added to the Lock Screen list; the screen stays dark.",
       "Unlocked: no banner; straight to Notification Center."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "equal",
        "title": "Delivery partner",
        "body": "Order’s at the gate. Equal told them to leave it with the watchman, as you asked.",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": "iOS collapsed notification, 362w, r24, glass bg #ffffff12 (screen blend), shadow 0 8 40 #00000033, no app-name line; title SF semibold 15 white, body SF regular 15 white, time 15 #4d4d4d."
       }
      ]
     }
    ]
   },
   {
    "id": "after",
    "title": "After call",
    "desc": "With a Live Activity, its ended state is the after-call surface and no notification is posted. The notification is only for calls without one. The chat holds the outcome either way.",
    "states": [
     {
      "id": "call-ends-la",
      "title": "Call ends · Live Activity",
      "desc": "The final state stays on the Lock Screen for up to 4 hours, or until the user clears it. No notification is posted. Silent: the outcome lands in chat.",
      "tiers": [
       "silent",
       "live-activity"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "chip": "Promotional",
        "timer": "00:06",
        "badge": null,
        "status": "Equal AI handled this call for you",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Call back",
          "icon": "phone",
          "style": "lime-outline"
         },
         {
          "label": "Mute caller",
          "icon": "bell-off",
          "style": "grey-translucent (bg #ffffff2e, border #ffffff47, text #ffffffe6 regular)"
         }
        ],
        "footer": null,
        "notes": "timer pill sits inside a wider #ffffff1f pill (138w) with category text \"Promotional\" (10px semibold #f7f6f4) to its right; timer pill has NO signal bars. Two equal-width buttons along the bottom (gap 16)."
       },
       {
        "kind": "card",
        "label": null,
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "chip": "Promotional",
        "timer": "Call ended",
        "badge": null,
        "status": "IIT Hyderabad is offering an 18 month UX design course. ",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Call back",
          "icon": "phone",
          "style": "lime-outline"
         },
         {
          "label": "Mute caller",
          "icon": "bell-off",
          "style": "grey-translucent (bg #ffffff2e, border #ffffff47, text #ffffffe6 regular)"
         }
        ],
        "footer": null,
        "notes": "Card 376x176. Timer pill text 'Call ended' (10px #ffffffb3, no bars) + 'Promotional'. Status wraps two lines.",
        "seq": true
       },
       {
        "kind": "other",
        "label": "Unlocked · Dynamic Island",
        "description": "Nothing. The outcome is silent, and the Dynamic Island goes away when the activity ends."
       }
      ]
     },
     {
      "id": "call-ends-needs-you",
      "title": "Call ends · needs you",
      "desc": "When the outcome needs the user (a callback request, time-bound info, or something Equal agreed to), the final update carries a soft alert. The final state stays on the Lock Screen; no notification.",
      "tiers": [
       "soft",
       "live-activity"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "chip": "Promotional",
        "timer": "00:06",
        "badge": null,
        "status": "Rahul wants a call back before 6 PM.",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Call back",
          "icon": "phone",
          "style": "lime-outline"
         },
         {
          "label": "Mute caller",
          "icon": "bell-off",
          "style": "grey-translucent (bg #ffffff2e, border #ffffff47, text #ffffffe6 regular)"
         }
        ],
        "footer": null,
        "notes": "timer pill sits inside a wider #ffffff1f pill (138w) with category text \"Promotional\" (10px semibold #f7f6f4) to its right; no signal bars."
       },
       {
        "kind": "card",
        "label": null,
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "chip": "Promotional",
        "timer": "Call ended",
        "badge": null,
        "status": "Rahul wants a call back before 6 PM.",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Call back",
          "icon": "phone",
          "style": "lime-outline"
         },
         {
          "label": "Mute caller",
          "icon": "bell-off",
          "style": "grey-translucent (bg #ffffff2e, border #ffffff47, text #ffffffe6 regular)"
         }
        ],
        "footer": null,
        "notes": "Card 376x176; pill shows 'Call ended' + 'Promotional'.",
        "seq": true
       },
       {
        "kind": "other",
        "label": "Unlocked · Dynamic Island",
        "description": "The Dynamic Island expands with the outcome and a soft sound, then goes away."
       }
      ]
     },
     {
      "id": "nola-outcome-needs-you",
      "title": "No Live Activity · outcome needs you",
      "desc": "Only when the call had no Live Activity: iOS below 17.2, Live Activities off, or displaced mid-call.",
      "tiers": [
       "soft"
      ],
      "captions": [
       "Locked: lights the screen with a soft sound.",
       "Unlocked: banner with a soft sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "equal",
        "title": "Rahul",
        "body": "Wants a call back before 6 PM.",
        "time": "9:41 AM",
        "stackCount": null,
        "actions": [],
        "notes": "iOS collapsed notification, 362w, r24, glass bg #ffffff12 (screen blend), shadow 0 8 40 #00000033, no app-name line; title SF semibold 15 white, body SF regular 15 white, time 15 #4d4d4d."
       }
      ]
     },
     {
      "id": "muted-call-ends-la",
      "title": "Muted call ends · Live Activity",
      "desc": "Same as above for a muted call: the final state stays on the Lock Screen, no notification.",
      "tiers": [
       "silent",
       "live-activity"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "chip": "Promotional",
        "timer": "Call ended",
        "badge": null,
        "status": "Equal AI handled this call for you",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Call back",
          "icon": "phone",
          "style": "lime-outline"
         },
         {
          "label": "Unmute caller",
          "icon": "bell-off",
          "style": "grey-translucent (bg #ffffff2e, border #ffffff47, text #ffffffe6 regular)"
         }
        ],
        "footer": null,
        "notes": "16px bell-off icon before the name. Pill: 'Call ended' (no bars) + 'Promotional'."
       },
       {
        "kind": "other",
        "label": "Unlocked · Dynamic Island",
        "description": "Nothing. The Dynamic Island goes away when the activity ends."
       }
      ]
     },
     {
      "id": "nola-reason-identified",
      "title": "No Live Activity · reason identified",
      "desc": "Only when the call had no Live Activity: iOS below 17.2, Live Activities off, or displaced mid-call.",
      "tiers": [
       "silent"
      ],
      "captions": [
       "Locked: added to the Lock Screen list; the screen stays dark.",
       "Unlocked: no banner; straight to Notification Center."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "equal",
        "title": "+91 92182 98120",
        "body": "IIT Hyderabad is offering an 18-month UX design course. Tap to view summary.",
        "time": "9:41 AM",
        "stackCount": null,
        "actions": [],
        "notes": "iOS collapsed notification, 362w, r24, glass bg #ffffff12 (screen blend), shadow 0 8 40 #00000033, no app-name line; title SF semibold 15 white, body SF regular 15 white, time 15 #4d4d4d."
       }
      ]
     },
     {
      "id": "nola-reason-not-identified",
      "title": "No Live Activity · reason not identified",
      "desc": "",
      "tiers": [
       "silent"
      ],
      "captions": [
       "Locked: added to the Lock Screen list; the screen stays dark.",
       "Unlocked: no banner; straight to Notification Center."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "equal",
        "title": "+91 92182 98120",
        "body": "Unknown caller. Equal AI couldn't identify call reason.",
        "time": "9:41 AM",
        "stackCount": null,
        "actions": [],
        "notes": "iOS collapsed notification, 362w, r24, glass bg #ffffff12 (screen blend), shadow 0 8 40 #00000033, no app-name line; title SF semibold 15 white, body SF regular 15 white, time 15 #4d4d4d."
       }
      ]
     },
     {
      "id": "nola-muted-call",
      "title": "No Live Activity · muted call",
      "desc": "",
      "tiers": [
       "silent"
      ],
      "captions": [
       "Locked: added to the Lock Screen list; the screen stays dark.",
       "Unlocked: no banner; straight to Notification Center."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "equal",
        "title": "Rajesh Telecom",
        "body": "Likely promotional. Call muted based on your preference.",
        "time": "9:41 AM",
        "stackCount": null,
        "actions": [],
        "notes": "iOS collapsed notification, 362w, r24, glass bg #ffffff12 (screen blend), shadow 0 8 40 #00000033, no app-name line; title SF semibold 15 white, body SF regular 15 white, time 15 #4d4d4d."
       }
      ]
     },
     {
      "id": "missed-unknown",
      "title": "Missed · unknown number",
      "desc": "No Live Activity ever starts. A first post: a banner once with no sound, and the locked screen lights up.",
      "tiers": [
       "silent"
      ],
      "captions": [
       "Locked: the screen lights up with the notification, no sound.",
       "Unlocked: a banner once, no sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "equal",
        "title": "+91 92182 98120",
        "body": "Call ended before assistant could answer.",
        "time": "9:41 AM",
        "stackCount": null,
        "actions": [],
        "notes": "iOS collapsed notification, 362w, r24, glass bg #ffffff12 (screen blend), shadow 0 8 40 #00000033, no app-name line; title SF semibold 15 white, body SF regular 15 white, time 15 #4d4d4d."
       }
      ]
     },
     {
      "id": "missed-saved-declined",
      "title": "Missed · saved contact you declined",
      "desc": "You expected Equal to take it, so you need to know it didn’t.",
      "tiers": [
       "alert"
      ],
      "captions": [
       "Locked: lights the screen with full sound.",
       "Unlocked: banner with full sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "title": "Rahul",
        "body": "Call ended before assistant could answer.",
        "time": "9:41 AM",
        "stackCount": null,
        "actions": [],
        "notes": "iOS collapsed notification, 362w, r24, glass bg #ffffff12 (screen blend), shadow 0 8 40 #00000033, no app-name line; title SF semibold 15 white, body SF regular 15 white, time 15 #4d4d4d. Round 38px Rahul photo with 14px app badge."
       }
      ]
     },
     {
      "id": "nola-long-press",
      "title": "No Live Activity · long press",
      "desc": "",
      "tiers": [
       "silent"
      ],
      "captions": [
       "Locked: added to the Lock Screen list; the screen stays dark.",
       "Unlocked: no banner; straight to Notification Center."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "equal",
        "title": "Call Ended",
        "body": "Rahul was asking about lunch tomorrow.",
        "time": "9:41 AM",
        "stackCount": null,
        "actions": [],
        "notes": "iOS collapsed notification, 362w, r24, glass bg #ffffff12 (screen blend), shadow 0 8 40 #00000033, no app-name line; title SF semibold 15 white, body SF regular 15 white, time 15 #4d4d4d."
       },
       {
        "kind": "menu",
        "label": null,
        "items": [
         "Call back",
         "Mute caller"
        ],
        "attachedTo": "notification",
        "notes": "iOS long-press menu below the banner: 190x92, bg #ffffffcc, r16, shadow 0 1 8 #00000040; rows SF 15 #242424 with 18px icon right-aligned (phone for Call back, bell-off for Mute caller), hairline divider between."
       }
      ]
     }
    ]
   }
  ]
 },
 "outgoing": {
  "title": "Outgoing AI call flow",
  "intro": "Every state, grouped into before, during and after the call. Live Activity states show the locked Lock Screen and the unlocked Dynamic Island; notification states say what happens on each screen.",
  "legendNote": "· iPhones without a Dynamic Island show nothing while unlocked; Alerts and soft sounds appear as a banner.",
  "transitions": [
   {
    "from": "immediate-call",
    "to": "dialling",
    "label": "Equal dials"
   },
   {
    "from": "scheduled-starting-now",
    "to": "dialling",
    "label": "Equal dials"
   },
   {
    "from": "dialling",
    "to": "in-progress-answered",
    "label": "Answered"
   },
   {
    "from": "dialling-saved-contact",
    "to": "in-progress-answered",
    "label": "Answered"
   },
   {
    "from": "dialling-saved-contact",
    "to": "no-answer",
    "label": "No answer, voicemail or busy → After call"
   },
   {
    "from": "dialling-saved-contact",
    "to": "voicemail",
    "label": "No answer, voicemail or busy → After call"
   },
   {
    "from": "dialling-saved-contact",
    "to": "busy-or-unreachable",
    "label": "No answer, voicemail or busy → After call"
   },
   {
    "from": "dialling",
    "to": "no-answer",
    "label": "No answer, voicemail or busy → After call"
   },
   {
    "from": "dialling",
    "to": "voicemail",
    "label": "No answer, voicemail or busy → After call"
   },
   {
    "from": "dialling",
    "to": "busy-or-unreachable",
    "label": "No answer, voicemail or busy → After call"
   },
   {
    "from": "in-progress-answered",
    "to": "needs-decision",
    "label": "Needs a decision"
   },
   {
    "from": "needs-decision",
    "to": "in-progress-answered",
    "label": "You decide"
   },
   {
    "from": "in-progress-answered",
    "to": "patch-to-you",
    "label": "Equal connects you"
   },
   {
    "from": "patch-to-you",
    "to": "patch-rejected-or-failed",
    "label": "Rejected or failed"
   },
   {
    "from": "patch-rejected-or-failed",
    "to": "in-progress-answered",
    "label": "Back to Equal"
   },
   {
    "from": "in-progress-answered",
    "to": "you-take-over",
    "label": "You tap Takeover"
   },
   {
    "from": "you-take-over",
    "to": "takeover-failed",
    "label": "Failed"
   },
   {
    "from": "takeover-failed",
    "to": "in-progress-answered",
    "label": "Back to Equal"
   },
   {
    "from": "in-progress-answered",
    "to": "wrapping-up",
    "label": "Call ends"
   },
   {
    "from": "wrapping-up",
    "to": "completed-live-activity",
    "label": "Outcome ready → After call"
   },
   {
    "from": "wrapping-up",
    "to": "not-completed-live-activity",
    "label": "Outcome ready → After call"
   },
   {
    "from": "dialling",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "dialling-saved-contact",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "needs-decision",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "in-progress-answered",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "you-take-over",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "patch-to-you",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "wrapping-up",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "takeover-failed",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "patch-rejected-or-failed",
    "to": "stale-no-updates",
    "label": "Any state, if updates stop"
   },
   {
    "from": "no-la-dialling-in-progress",
    "to": "no-la-decision",
    "label": "Needs a decision"
   },
   {
    "from": "scheduled-starting-now",
    "to": "no-la-dialling-in-progress",
    "label": "Without a Live Activity"
   }
  ],
  "groups": [
   {
    "id": "before",
    "title": "Before call",
    "desc": "Scheduled calls notify; an immediate call starts in the app.",
    "states": [
     {
      "id": "scheduled-10-min",
      "title": "Scheduled · 10 minutes out",
      "desc": "Last easy moment to stop the call. Cancel runs in the background; Change time opens the app.",
      "tiers": [
       "soft"
      ],
      "captions": [
       "Locked: lights the screen with a soft sound.",
       "Unlocked: banner with a soft sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "title": "Rahul",
        "body": "Calling at 11:00 about moving Saturday’s AC service.",
        "time": "10:50",
        "stackCount": null,
        "actions": [],
        "notes": ""
       },
       {
        "kind": "menu",
        "label": "Long press",
        "items": [
         "Change time",
         "Cancel call"
        ],
        "icons": [
         "clock",
         "phone-slash"
        ],
        "attachedTo": "notification"
       }
      ]
     },
     {
      "id": "limit-reached",
      "title": "Limit reached · scheduled calls only",
      "desc": "Checked at scheduling and again at the reminder, so there’s time to act. Soft, not Alert: it isn’t urgent, and it sits close to an upsell.",
      "tiers": [
       "soft"
      ],
      "captions": [
       "Locked: lights the screen with a soft sound.",
       "Unlocked: banner with a soft sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "equal",
        "title": "Equal AI",
        "body": "AI calls used up. Your 30 calls reset on 1 November.",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": ""
       },
       {
        "kind": "menu",
        "label": "Long press",
        "items": [
         "See plans",
         "Call myself"
        ],
        "icons": [
         "arrow-up-right",
         "phone-outgoing"
        ],
        "attachedTo": "notification"
       }
      ]
     },
     {
      "id": "immediate-call",
      "title": "Immediate call",
      "desc": "The user taps Call in the app. The app starts the Live Activity itself (iOS 16.1+); nothing shows outside the app while its call screen is open.",
      "tiers": [],
      "captions": [],
      "visuals": [
       {
        "kind": "other",
        "label": null,
        "description": "In-app call screen"
       }
      ]
     },
     {
      "id": "scheduled-starting-now",
      "title": "Scheduled · starting now",
      "desc": "Push-to-start opens the Live Activity (iOS 17.2+). Without one, this is the first post: Active, no sound.",
      "tiers": [
       "silent"
      ],
      "captions": [
       "Locked: the screen lights up with the notification, no sound. Later updates stay dark, in place.",
       "Unlocked: a banner once, no sound. Later updates rewrite it with no banner."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "title": "Rahul",
        "body": "Calling now. Tap to follow the call.",
        "time": "11:00",
        "stackCount": null,
        "actions": [],
        "notes": "Single-line banner (min-h 64), no long-press menu."
       }
      ]
     }
    ]
   },
   {
    "id": "during",
    "title": "During call",
    "desc": "One Live Activity carries the call. Only a decision alerts; when Equal connects the user it rings their phone, and the ring is the alert.",
    "states": [
     {
      "id": "dialling",
      "title": "Dialling",
      "desc": "",
      "tiers": [
       "silent"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "notes": "Timer pill: black chip [lime signal bars + 00:06] followed by 'Outgoing call' + phone.arrow.up.right.fill.",
        "avatar": "phone-illustration",
        "name": "+91 98765 43210",
        "status": "Calling Dr. Mehta’s clinic..."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "Equal logo mark",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       }
      ]
     },
     {
      "id": "dialling-saved-contact",
      "title": "Dialling · saved contact",
      "desc": "",
      "tiers": [
       "silent"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "notes": "Timer pill: black chip [lime signal bars + 00:06] followed by 'Outgoing call' + phone.arrow.up.right.fill.",
        "avatar": "photo:rahul",
        "name": "Rahul",
        "status": "Calling Rahul..."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "Equal logo mark",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       }
      ]
     },
     {
      "id": "needs-decision",
      "title": "Needs your decision",
      "desc": "Buttons need iOS 17; on iOS 16 tapping opens the app.",
      "tiers": [
       "alert",
       "new"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "notes": "Timer pill: black chip [lime signal bars + 00:06] followed by 'Outgoing call' + phone.arrow.up.right.fill. Status wraps to 2 lines (starts y≈64).",
        "avatar": "photo:rahul",
        "name": "Rahul",
        "status": "Rahul is asking about a ₹300 rescheduling fee. Open to decide."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island expands",
        "mode": "expanded",
        "leading": "lime signal bars + 00:06",
        "trailing": "Equal logo mark + wordmark",
        "content": "Rahul (24px photo avatar + name) / Rahul is asking about a ₹300 rescheduling fee. Open to decide. / [Takeover] lime-outline CTA",
        "tone": "lime",
        "notes": "Expanded island 367x160 with 1px lime #baff29 border.",
        "card": {
         "avatar": "photo:rahul",
         "name": "Rahul",
         "timer": "00:06",
         "buttons": [
          {
           "label": "Takeover",
           "icon": "phone",
           "style": "lime-outline"
          }
         ],
         "status": "Rahul is asking about a ₹300 rescheduling fee. Open to decide."
        }
       }
      ]
     },
     {
      "id": "in-progress-answered",
      "title": "In progress · answered",
      "desc": "Silent: answering is progress the user doesn’t act on. The outcome is this call’s one soft sound.",
      "tiers": [
       "silent"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "notes": "Timer pill: black chip [lime signal bars + 00:06] followed by 'Outgoing call' + phone.arrow.up.right.fill.",
        "avatar": "phone-illustration",
        "name": "+91 98765 43210",
        "status": "Confirming your appointment with Dr. Mehta..."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "Equal logo mark",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       }
      ]
     },
     {
      "id": "you-take-over",
      "title": "You take over",
      "desc": "",
      "tiers": [
       "silent"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "statusTone": "gradient-white",
        "body": "You’ll receive a call",
        "buttons": [],
        "notes": "Timer pill: black chip [lime signal bars + 00:06] followed by 'Outgoing call' + phone.arrow.up.right.fill. No button. Footer: hairline divider at y=122, then row with 'You’ll receive a call' (DM Sans Italic 12 white) left and loading-dots (30x8) right.",
        "avatar": "phone-illustration",
        "name": "+91 98765 43210",
        "status": "Connecting you to Dr. Mehta’s Clinic..."
       },
       {
        "kind": "card",
        "label": "Locked · Lock Screen (after)",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "statusTone": "gradient-white",
        "body": "Ongoing call",
        "buttons": [],
        "notes": "Timer pill: black chip [lime signal bars + 00:06] followed by 'Outgoing call' + phone.arrow.up.right.fill. Footer: divider, 'Ongoing call' in DM Sans Italic 12 lime #baff29 + ongoing-dots right.",
        "avatar": "phone-illustration",
        "name": "+91 98765 43210",
        "status": "You're on the call now.",
        "seq": true
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "Equal logo mark",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       }
      ]
     },
     {
      "id": "patch-to-you",
      "title": "Patch to you",
      "desc": "Equal rings your phone; the ring is the alert.",
      "tiers": [
       "silent"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "statusTone": "gradient-white",
        "body": "You’ll receive a call",
        "buttons": [],
        "notes": "Timer pill: black chip [lime signal bars + 00:06] followed by 'Outgoing call' + phone.arrow.up.right.fill. Card 376x174. Long name ellipsizes (name column 242px). Status 2 lines (gradient white→#e8ffb8 by 51%). Footer: divider + italic white 'You’ll receive a call' + loading-dots.",
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "status": "Getting a different slot for appointment. Connecting you to the clinic..."
       },
       {
        "kind": "card",
        "label": "Locked · Lock Screen (after)",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "statusTone": "gradient-white",
        "body": "Ongoing call",
        "buttons": [],
        "notes": "Timer pill: black chip [lime signal bars + 00:06] followed by 'Outgoing call' + phone.arrow.up.right.fill. Footer: divider + 'Ongoing call' italic lime + ongoing-dots.",
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "status": "Getting a different slot for appointment. Connected you to the clinic.",
        "seq": true
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "Equal logo mark",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       }
      ]
     },
     {
      "id": "wrapping-up",
      "title": "Wrapping up",
      "desc": "Held until the outcome is ready, instead of a bare “Call ended”.",
      "tiers": [
       "silent",
       "new"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "notes": "Timer pill: black chip [lime signal bars + 00:06] followed by 'Outgoing call' + phone.arrow.up.right.fill. Takeover button still shown.",
        "avatar": "phone-illustration",
        "name": "+91 98765 43210",
        "status": "Wrapping up…"
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "Equal logo mark",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       }
      ]
     },
     {
      "id": "takeover-failed",
      "title": "Takeover failed",
      "desc": "",
      "tiers": [
       "silent"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "statusTone": "gradient-white",
        "body": "Failed to connect",
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "notes": "Timer pill: black chip [lime signal bars + 00:06] followed by 'Outgoing call' + phone.arrow.up.right.fill. Card 376x173, no divider. Bottom row at y=122: Takeover lime-outline button at left 16, 'Failed to connect' (DM Sans Italic 12 white) right-aligned near x=260 (its dots are pushed off the card edge).",
        "avatar": "phone-illustration",
        "name": "+91 98765 43210",
        "status": "Connecting you to Dr. Mehta’s Clinic..."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "Equal logo mark",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       }
      ]
     },
     {
      "id": "patch-rejected-or-failed",
      "title": "Patch rejected or failed",
      "desc": "",
      "tiers": [
       "silent"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "statusTone": "gradient-white",
        "body": "You rejected the call",
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "notes": "Timer pill: black chip [lime signal bars + 00:06] followed by 'Outgoing call' + phone.arrow.up.right.fill. Card 376x174. Variant A (rejected). Bottom row: Takeover button left, 'You rejected the call' italic white 12 right.",
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "status": "Getting a different slot for appointment. Connecting you to the clinic..."
       },
       {
        "kind": "card",
        "label": "Locked · Lock Screen (variant: failed)",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "statusTone": "gradient-white",
        "body": "Failed to connect",
        "buttons": [
         {
          "label": "Takeover",
          "icon": "phone",
          "style": "lime-outline"
         }
        ],
        "notes": "Timer pill: black chip [lime signal bars + 00:06] followed by 'Outgoing call' + phone.arrow.up.right.fill. Variant B (failed), stacked 12px below variant A with no arrow. Bottom row: Takeover left, 'Failed to connect' italic white right.",
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "status": "Getting a different slot for appointment. Connecting you to the clinic..."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "Equal logo mark",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       }
      ]
     },
     {
      "id": "stale-no-updates",
      "title": "Stale · no updates",
      "desc": "",
      "tiers": [
       "silent"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Refresh",
          "icon": "refresh",
          "style": "lime-outline (label DM Sans Regular 12)"
         }
        ],
        "notes": "Timer pill is ONLY the black chip [lime signal + 00:06] (padding 12) — no 'Outgoing call' part.",
        "avatar": "phone-illustration",
        "name": "+91 98765 43210",
        "status": "Confirming appointment with Dr. Mehta..."
       },
       {
        "kind": "island",
        "label": "Unlocked · Dynamic Island",
        "mode": "compact",
        "leading": "Equal logo mark",
        "trailing": "00:06",
        "content": null,
        "tone": "lime"
       }
      ]
     },
     {
      "id": "no-la-dialling-in-progress",
      "title": "No Live Activity · dialling and in progress",
      "desc": "Scheduled call below iOS 17.2, iOS below 16.1, or Live Activities off. One notification per call, rewritten in place; answering is silent.",
      "tiers": [
       "silent",
       "notification"
      ],
      "captions": [
       "Locked: added to the Lock Screen list; the screen stays dark.",
       "Unlocked: no banner; straight to Notification Center."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "title": "Rahul",
        "body": "Calling +91 98717 46113…",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": "Dialling version. Single-line banner, min-h 64."
       },
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "title": "Rahul",
        "body": "Equal is speaking on your behalf · 01:12",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": "In-progress version (same notification rewritten in place); shown 12px below the first."
       }
      ]
     },
     {
      "id": "no-la-decision",
      "title": "No Live Activity · decision",
      "desc": "Takeover, Apply and Decline it on long press, on every iOS version.",
      "tiers": [
       "alert",
       "notification"
      ],
      "captions": [
       "Locked: lights the screen with full sound.",
       "Unlocked: banner with full sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "title": "Rahul",
        "body": "Rahul is asking about a ₹200 rescheduling fee. Apply it?",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": ""
       },
       {
        "kind": "menu",
        "label": "Long press",
        "items": [
         "Takeover",
         "Apply",
         "Decline it"
        ],
        "icons": [
         "microphone",
         "x",
         "x"
        ],
        "attachedTo": "notification"
       }
      ]
     }
    ]
   },
   {
    "id": "after",
    "title": "After call",
    "desc": "With a Live Activity, its ended state is the after-call surface and no notification is posted. Its final update carries a soft alert so an unlocked user still sees the outcome. The notification is only for calls without one.",
    "states": [
     {
      "id": "completed-live-activity",
      "title": "Completed · Live Activity",
      "desc": "The final update carries a soft alert with the outcome, then the activity ends and its final state stays on the Lock Screen (up to 4 hours, or until cleared). No notification is posted. Call back and View summary work from the Lock Screen on iOS 17+.",
      "tiers": [
       "soft",
       "live-activity"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Call back",
          "icon": "phone",
          "style": "lime-outline"
         },
         {
          "label": "View summary",
          "icon": "notifications-off",
          "style": "grey-translucent"
         }
        ],
        "notes": "Final update (soft alert). Two equal-width buttons (gap 16): 'Call back' lime-outline with phone icon; 'View summary' grey pill (bg #ffffff2e, border #ffffff47, label DM Sans Regular 12 #ffffffe6) with notifications-off icon. Timer chip shows '00:06' without signal icon, then 'Outgoing call' ↗.",
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "status": "Appointment confirmed for 10:30 am tomorrow at Dr. Mehta’s."
       },
       {
        "kind": "card",
        "label": "Locked · Lock Screen (after the activity ends)",
        "chip": null,
        "timer": null,
        "badge": "Call ended",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Call back",
          "icon": "phone",
          "style": "lime-outline"
         },
         {
          "label": "View summary",
          "icon": "notifications-off",
          "style": "grey-translucent"
         }
        ],
        "notes": "Ended state: timer pill widened to 168 with black chip (w85) reading 'Call ended' (no signal icon) + 'Outgoing call' ↗. Same two buttons.",
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "status": "Appointment confirmed for 10:30 am tomorrow at Dr. Mehta’s.",
        "seq": true
       },
       {
        "kind": "other",
        "label": "Unlocked · Dynamic Island",
        "description": "The Dynamic Island expands with the outcome and a soft sound (a banner on iPhones without one), then goes away when the activity ends."
       }
      ]
     },
     {
      "id": "not-completed-live-activity",
      "title": "Not completed · Live Activity",
      "desc": "Same as above when the task wasn’t done: soft alert with the outcome, then the final state stays on the Lock Screen. No notification.",
      "tiers": [
       "soft",
       "live-activity"
      ],
      "captions": [],
      "visuals": [
       {
        "kind": "card",
        "label": "Locked · Lock Screen",
        "chip": null,
        "timer": "00:06",
        "badge": null,
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Call back",
          "icon": "phone",
          "style": "lime-outline"
         },
         {
          "label": "View summary",
          "icon": "notifications-off",
          "style": "grey-translucent"
         }
        ],
        "notes": "Final update (soft alert). Two equal-width buttons (gap 16): 'Call back' lime-outline with phone icon; 'View summary' grey pill (bg #ffffff2e, border #ffffff47, label DM Sans Regular 12 #ffffffe6) with notifications-off icon. Timer chip shows '00:06' without signal icon, then 'Outgoing call' ↗.",
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "status": "Could not confirm appointment with Dr. Mehta at the slot you wanted."
       },
       {
        "kind": "card",
        "label": "Locked · Lock Screen (after the activity ends)",
        "chip": null,
        "timer": null,
        "badge": "Call ended",
        "statusTone": "gradient-white",
        "body": null,
        "buttons": [
         {
          "label": "Call back",
          "icon": "phone",
          "style": "lime-outline"
         },
         {
          "label": "View summary",
          "icon": "notifications-off",
          "style": "grey-translucent"
         }
        ],
        "notes": "Ended state: timer pill widened to 168 with black chip (w85) reading 'Call ended' (no signal icon) + 'Outgoing call' ↗. Same two buttons.",
        "avatar": "phone-illustration",
        "name": "Chinnaswami Muttuswami Venugopal Aiyar",
        "status": "Could not confirm appointment with Dr. Mehta at the slot you wanted.",
        "seq": true
       },
       {
        "kind": "other",
        "label": "Unlocked · Dynamic Island",
        "description": "The Dynamic Island expands with the outcome and a soft sound (a banner on iPhones without one), then goes away."
       }
      ]
     },
     {
      "id": "no-la-completed",
      "title": "No Live Activity · completed",
      "desc": "Only when the call had no Live Activity: iOS below 17.2, Live Activities off, or displaced mid-call.",
      "tiers": [
       "soft"
      ],
      "captions": [
       "Locked: lights the screen with a soft sound.",
       "Unlocked: banner with a soft sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "title": "Rahul",
        "body": "Service moved to Saturday, 9–10 AM. Visit charge stays ₹499.",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": ""
       },
       {
        "kind": "menu",
        "label": "Long press",
        "items": [
         "Add to Calendar",
         "View summary"
        ],
        "icons": [
         "calendar-plus",
         "play"
        ],
        "attachedTo": "notification"
       }
      ]
     },
     {
      "id": "no-la-completed-partial",
      "title": "No Live Activity · completed, partial",
      "desc": "",
      "tiers": [
       "soft"
      ],
      "captions": [
       "Locked: lights the screen with a soft sound.",
       "Unlocked: banner with a soft sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "title": "Rahul",
        "body": "Moved to Saturday. He’ll confirm the arrival window by evening.",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": ""
       },
       {
        "kind": "menu",
        "label": "Long press",
        "items": [
         "Set Reminder",
         "View summary"
        ],
        "icons": [
         "bell",
         "play"
        ],
        "attachedTo": "notification"
       }
      ]
     },
     {
      "id": "no-la-hung-up",
      "title": "No Live Activity · hung up mid-call",
      "desc": "",
      "tiers": [
       "soft"
      ],
      "captions": [
       "Locked: lights the screen with a soft sound.",
       "Unlocked: banner with a soft sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "title": "Rahul",
        "body": "Rahul ended the call at 0m 24s. Nothing was confirmed.",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": ""
       },
       {
        "kind": "menu",
        "label": "Long press",
        "items": [
         "Call back",
         "View summary"
        ],
        "icons": [
         "phone-outgoing",
         "play"
        ],
        "attachedTo": "notification"
       }
      ]
     },
     {
      "id": "no-la-decision-missed",
      "title": "No Live Activity · decision missed",
      "desc": "",
      "tiers": [
       "soft"
      ],
      "captions": [
       "Locked: lights the screen with a soft sound.",
       "Unlocked: banner with a soft sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "title": "Rahul",
        "body": "You didn’t reply about the ₹200 fee, so Equal ended the call without agreeing.",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": ""
       },
       {
        "kind": "menu",
        "label": "Long press",
        "items": [
         "Call back",
         "Leave it"
        ],
        "icons": [
         "phone-outgoing",
         "x"
        ],
        "attachedTo": "notification"
       }
      ]
     },
     {
      "id": "no-answer",
      "title": "No answer",
      "desc": "The Live Activity ends at Dialling, so the cause is always a notification. Try again runs in the background.",
      "tiers": [
       "soft"
      ],
      "captions": [
       "Locked: lights the screen with a soft sound.",
       "Unlocked: banner with a soft sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "title": "Rahul",
        "body": "Rang for 45 seconds, no answer. Do you want Equal to try again?",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": ""
       },
       {
        "kind": "menu",
        "label": "Long press",
        "items": [
         "Try again",
         "Not now"
        ],
        "icons": [
         "arrow-clockwise",
         "x"
        ],
        "attachedTo": "notification"
       }
      ]
     },
     {
      "id": "voicemail",
      "title": "Voicemail",
      "desc": "Always a notification. Leave a message opens the app.",
      "tiers": [
       "soft"
      ],
      "captions": [
       "Locked: lights the screen with a soft sound.",
       "Unlocked: banner with a soft sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "title": "Rahul",
        "body": "Voicemail picked up. Equal didn’t leave a message.",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": "Body has an explicit line break: 'Voicemail picked up. Equal didn’t leave' / 'a message.'"
       },
       {
        "kind": "menu",
        "label": "Long press",
        "items": [
         "Leave a message",
         "Try again"
        ],
        "icons": [
         "microphone",
         "arrow-clockwise"
        ],
        "attachedTo": "notification"
       }
      ]
     },
     {
      "id": "busy-or-unreachable",
      "title": "Busy or unreachable",
      "desc": "Always a notification.",
      "tiers": [
       "soft"
      ],
      "captions": [
       "Locked: lights the screen with a soft sound.",
       "Unlocked: banner with a soft sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "title": "Rahul",
        "body": "Line was busy. Could not place the call right now.",
        "time": "now",
        "stackCount": null,
        "actions": [],
        "notes": ""
       },
       {
        "kind": "menu",
        "label": "Long press",
        "items": [
         "Stop retrying",
         "Try again"
        ],
        "icons": [
         "x",
         "arrow-clockwise"
        ],
        "attachedTo": "notification"
       }
      ]
     },
     {
      "id": "no-la-several-calls",
      "title": "No Live Activity · several calls",
      "desc": "Each call keeps its own notification; iOS groups them.",
      "tiers": [
       "soft"
      ],
      "captions": [
       "Locked: lights the screen with a soft sound.",
       "Unlocked: banner with a soft sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": null,
        "app": "Equal AI",
        "avatar": "equal",
        "title": "Equal AI",
        "body": "3 AI calls completed · Rahul, Dr. Mehta’s Clinic, Aptronics",
        "time": "11:40",
        "stackCount": null,
        "actions": [],
        "notes": "Single banner 362x80 (2-line body); no stacked cards drawn behind it and no menu."
       }
      ]
     }
    ]
   }
  ]
 },
 "messages": {
  "title": "Messages flow",
  "intro": "Every notification a chat can send on iOS, outside and inside the app. Messages from people use iOS communication notifications: the sender’s photo with the Equal badge, one stack per chat, Focus can let chosen people through.",
  "legendNote": null,
  "transitions": [],
  "groups": [
   {
    "id": "setup",
    "title": "Set up and badge",
    "desc": "Ask for permission when it obviously helps, not at launch. The badge counts unread chats, not messages.",
    "states": [
     {
      "id": "ask-after-first-message",
      "title": "Ask after the first message",
      "desc": "After the user sends their first message, a sheet asks “Know when Rahul replies”. Turn on shows the iOS prompt; Not now asks again after 3 days, at most twice.",
      "tiers": [
       "new"
      ],
      "captions": [
       "If iOS permission was denied, the sheet’s button opens Equal’s page in Settings instead."
      ],
      "visuals": [
       {
        "kind": "screen",
        "label": "Permission",
        "theme": "light",
        "time": "9:41",
        "description": "Light in-app iPhone screen (340x560, radius 36, bg #f4f4f4) of Rahul's chat right after the user's first message. A 30% black scrim covers the screen and a white bottom sheet (top radius 28) rises from y=327.",
        "elements": [
         {
          "type": "header",
          "text": "Rahul",
          "photo": "rahul",
          "badge": "equal"
         },
         {
          "type": "bubble",
          "side": "out",
          "text": "Lunch tomorrow?",
          "notes": "green bubble #dff5d0, right side"
         },
         {
          "type": "sheet",
          "title": "Know when Rahul replies",
          "body": "Turn on notifications for messages. You choose which chats ring and which stay quiet.",
          "primary": "Turn on notifications",
          "secondary": "Not now",
          "notes": "grabber 36x4 #d9d9d9; title DM Sans Bold 20; body DM Sans 14 #595959; primary full-width pill #00b140 white text; secondary plain text DM Sans SemiBold 15 black"
         }
        ]
       }
      ]
     },
     {
      "id": "app-badge",
      "title": "App badge",
      "desc": "The number is unread chats (3), not unread messages (27). Reading a chat anywhere, including from a notification, lowers it. Muted chats don’t count.",
      "tiers": [
       "silent"
      ],
      "captions": [
       "Users can turn the badge off in Equal’s notification settings."
      ],
      "visuals": [
       {
        "kind": "badge",
        "label": "Home screen row",
        "apps": [
         {
          "name": "Equal AI",
          "badge": 3,
          "icon": "equal-icon-large"
         },
         {
          "name": "Messages",
          "badge": null,
          "icon": "solid #30a3ff rounded square (placeholder)"
         },
         {
          "name": "Phone",
          "badge": null,
          "icon": "solid #34c759 rounded square (placeholder)"
         }
        ],
        "notes": "Panel with vertical gradient #2b4c7e -> #a9b8d9, radius 28, padding 28, icons 64px (radius 15), gap 28, white 12px labels. Red (#ff3b30) pill badge '3' on Equal's top-right."
       }
      ]
     }
    ]
   },
   {
    "id": "person",
    "title": "From a person",
    "desc": "One stack per chat. The first message of a burst sounds; the rest of that minute arrive without sound, so a fast typist doesn’t ring the phone ten times.",
    "states": [
     {
      "id": "message-from-a-person",
      "title": "Message from a person",
      "desc": "A communication notification: Rahul’s photo with the Equal badge, his name, the message. Grouped under Rahul’s chat.",
      "tiers": [
       "alert"
      ],
      "captions": [
       "Locked: lights the screen with the message sound.",
       "Unlocked: banner with the message sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": "Notification",
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "badge": "equal",
        "title": "Rahul",
        "body": "Are we still on for lunch tomorrow at 1?",
        "time": "now",
        "stackCount": null,
        "thumbnail": null,
        "muted": false,
        "notes": "iOS collapsed communication notification, 362px wide, min-height 64, radius 24, translucent glass (#ffffff12 screen blend, shadow 0 8 40 #00000033) on a dark backdrop; 38px round avatar with a 14px Equal app-icon badge at its bottom-right; title SF Pro Semibold 15 white, body SF Pro Regular 15 white; time 'now' right-aligned in #4d4d4d."
       }
      ]
     },
     {
      "id": "more-messages-same-minute",
      "title": "More messages in the same minute",
      "desc": "Each message is added to Rahul’s stack. Only the first in a 60-second burst makes a sound.",
      "tiers": [
       "silent"
      ],
      "captions": [
       "Locked: added to Rahul’s stack, no sound.",
       "Unlocked: a banner without sound for each message."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": "Stacked",
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "badge": "equal",
        "title": "Rahul",
        "body": "Also, can you bring the contract?",
        "time": "now",
        "stackCount": 3,
        "thumbnail": null,
        "muted": false,
        "notes": "Stacked look: front notification plus two plain rounded plates peeking below it (340px wide #5a5a5e80 offset 9px down, 318px wide #5a5a5e4d offset 18px down), total height 82px. No count is printed."
       }
      ]
     },
     {
      "id": "photo-or-video",
      "title": "Photo or video",
      "desc": "The thumbnail shows on the right; the caption, or “Photo”, is the body. A video shows its first frame.",
      "tiers": [
       "alert"
      ],
      "captions": [
       "Locked: lights the screen with the message sound.",
       "Unlocked: banner with the message sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": "Notification",
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "badge": "equal",
        "title": "Rahul",
        "body": "Photo · The café, in case you forgot",
        "time": "now",
        "stackCount": null,
        "thumbnail": "gradient placeholder: 38px square radius 8, linear-gradient(135deg, #f7b267 0%, #4f6d7a 71%)",
        "muted": false,
        "notes": "Thumbnail sits at the far right of the banner after the time column."
       }
      ]
     },
     {
      "id": "reaction-to-your-message",
      "title": "Reaction to your message",
      "desc": "Worth knowing, not worth a sound. It joins Rahul’s stack and is replaced if he changes the reaction.",
      "tiers": [
       "silent"
      ],
      "captions": [
       "Locked: added to Rahul’s stack; the screen stays dark.",
       "Unlocked: no banner; straight to Notification Center."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": "Notification",
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "badge": "equal",
        "title": "Rahul",
        "body": "Liked “See you at 1”",
        "time": "now",
        "stackCount": null,
        "thumbnail": null,
        "muted": false,
        "notes": ""
       }
      ]
     },
     {
      "id": "long-press-equal-replies",
      "title": "Long press: Equal’s replies",
      "desc": "Press and hold opens the message with three replies Equal suggests. Tapping one sends it as the user’s reply, without opening the app. The system rows stay below.",
      "tiers": [
       "alert",
       "new"
      ],
      "captions": [
       "Built with a notification content extension (the pills are ours). If iOS can’t show the extension, the Reply row still works."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": "Expanded notification",
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "badge": "equal",
        "title": "Rahul",
        "body": "Are we still on for lunch tomorrow at 1?",
        "time": null,
        "stackCount": null,
        "thumbnail": null,
        "muted": false,
        "notes": "Expanded card 362px, bg #2c2c2ef0, border #ffffff1a, radius 24, padding 14. No time shown. 38px avatar with 16px Equal badge. A 1px #ffffff1f divider sits under the message, followed by the suggestions."
       },
       {
        "kind": "menu",
        "label": "Suggestions + actions",
        "suggestionsLabel": "Equal suggests",
        "suggestions": [
         "Yes, 1 PM works",
         "Can we do 1:30?",
         "Can’t make it tomorrow"
        ],
        "items": [
         "Reply",
         "Mark as read",
         "Mute for 1 hour"
        ],
        "attachedTo": "notification",
        "notes": "'Equal suggests' label has an 8px #8cea35 dot, text 12px #ffffff99. Pills wrap, 13px white SF Pro Medium; first pill highlighted green (#00b14052), others #ffffff1f. Suggestions live INSIDE the expanded notification card. System action menu below, separate: 250px wide, bg #ffffffd1, radius 14, rows 15px #1c1c1e with 0.5px dividers."
       }
      ]
     },
     {
      "id": "reply-from-notification",
      "title": "Reply from the notification",
      "desc": "Reply opens a text box with the keyboard over the Lock Screen. Once sent, the notification goes away and the chat marks as read.",
      "tiers": [
       "new"
      ],
      "captions": [
       "Works from the Lock Screen without unlocking, as in WhatsApp. A failed send posts “Couldn’t send to Rahul” with Retry."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": "Expanded notification",
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "badge": "equal",
        "title": "Rahul",
        "body": "Are we still on for lunch tomorrow at 1?",
        "time": null,
        "stackCount": null,
        "thumbnail": null,
        "muted": false,
        "notes": "Same dark expanded card as long-press, without suggestions."
       },
       {
        "kind": "reply",
        "label": "Text box + keyboard",
        "text": "Yes, 1 PM works",
        "suggestions": [],
        "keyboard": true,
        "notes": "Text box 362px, bg #1c1c1e, radius 20, white 15px text, green (#00b140) circular send button with white up-arrow at right (active). In Figma the box's height is fixed at 16px so it renders squashed/clipped; intended likely ~46px. Keyboard is a stylised grey (#d1d3d9) block with blank white keys: rows of 10, 9, 7, then 60/wide space/60. No letters."
       }
      ]
     }
    ]
   },
   {
    "id": "groups",
    "title": "In groups",
    "desc": "A group message that isn’t for you stays quiet. A mention, a reply to you or @all alerts, even in a muted group.",
    "states": [
     {
      "id": "group-message-not-for-you",
      "title": "Group message, not for you",
      "desc": "Title is the group, the body starts with the sender. Stacked under the group’s chat.",
      "tiers": [
       "silent"
      ],
      "captions": [
       "Locked: added to the Family stack; the screen stays dark.",
       "Unlocked: no banner; straight to Notification Center."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": "Notification",
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "badge": "equal",
        "title": "Family",
        "body": "Rahul: Reached home, all good.",
        "time": "now",
        "stackCount": null,
        "thumbnail": null,
        "muted": false,
        "notes": "Avatar uses Rahul's photo (same image as all other banners), not a group icon."
       }
      ]
     },
     {
      "id": "mention-reply-or-all",
      "title": "Mention, reply or @all",
      "desc": "Says why it reached you, so the user doesn’t wonder why a group rang.",
      "tiers": [
       "alert"
      ],
      "captions": [
       "Locked: lights the screen with the message sound.",
       "Unlocked: banner with the message sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": "Notification",
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "badge": "equal",
        "title": "Rahul in Family",
        "body": "@Shubham can you book the table for Sunday?",
        "time": "now",
        "stackCount": null,
        "thumbnail": null,
        "muted": false,
        "notes": ""
       }
      ]
     },
     {
      "id": "mention-in-muted-group",
      "title": "Mention in a muted group",
      "desc": "Muting a group silences its chatter, not messages meant for you. Users can turn this off per group.",
      "tiers": [
       "alert"
      ],
      "captions": [
       "Locked: lights the screen with the message sound.",
       "Unlocked: banner with the message sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": "Notification",
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "badge": "equal",
        "title": "Rahul in Office (muted)",
        "body": "@Shubham the deck is due at 5.",
        "time": "now",
        "stackCount": null,
        "thumbnail": null,
        "muted": false,
        "notes": ""
       }
      ]
     },
     {
      "id": "muted-chat",
      "title": "Muted chat",
      "desc": "Nothing is posted. The chat still counts in the app’s unread number, without a badge bump.",
      "tiers": [
       "silent"
      ],
      "captions": [
       "Locked: nothing.",
       "Unlocked: nothing; the chat shows unread in the app."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": "Notification (not posted)",
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "badge": "equal",
        "title": "Office (muted)",
        "body": "Priya: Lunch order closes at 12.",
        "time": "now",
        "stackCount": null,
        "thumbnail": null,
        "muted": true,
        "notes": "Whole banner rendered at 35% opacity to show it is NOT posted (ghost). Avatar is Rahul's photo."
       }
      ]
     }
    ]
   },
   {
    "id": "equal",
    "title": "Equal in your chats",
    "desc": "Equal never acts from a notification. Money and safety messages say the amount or the reason, and every button opens the app.",
    "states": [
     {
      "id": "money-request",
      "title": "Money request",
      "desc": "The amount is in the notification. The only action, Review ₹2,320, opens the app at the UPI chooser after Face ID. Nothing pays from the lock screen.",
      "tiers": [
       "alert"
      ],
      "captions": [
       "Locked: lights the screen with the message sound.",
       "Unlocked: banner with the message sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": "Notification",
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "badge": "equal",
        "title": "Rahul requested ₹2,320",
        "body": "Dinner at Toit, split 4 ways.",
        "time": "now",
        "stackCount": null,
        "thumbnail": null,
        "muted": false,
        "notes": "Collapsed banner only; the 'Review ₹2,320' action is described but not drawn."
       }
      ]
     },
     {
      "id": "likely-scam",
      "title": "Likely scam",
      "desc": "The suspicious message is not shown, so a link or number can’t be tapped from the lock screen. Actions: Block, Not spam.",
      "tiers": [
       "alert"
      ],
      "captions": [
       "Locked: lights the screen with the message sound.",
       "Unlocked: banner with the message sound."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": "Notification",
        "app": "Equal AI",
        "avatar": "equal",
        "badge": "none",
        "title": "Likely scam",
        "body": "+91 70421 88310 is asking for your OTP. Don’t share it.",
        "time": "now",
        "stackCount": null,
        "thumbnail": null,
        "muted": false,
        "notes": "Avatar is the Equal app icon itself (38px), no person photo, no badge. Block / Not spam actions described but not drawn."
       }
      ]
     }
    ]
   },
   {
    "id": "tray",
    "title": "Tray and housekeeping",
    "desc": "The tray always matches the app: what you read anywhere disappears, and the badge counts unread chats.",
    "states": [
     {
      "id": "many-chats-at-once",
      "title": "Many chats at once",
      "desc": "Each chat is its own stack. When the app group is collapsed it reads “6 messages from 3 chats”.",
      "tiers": [
       "silent"
      ],
      "captions": [
       "Locked: one stack per chat, collapsed under Equal.",
       "Unlocked: no extra banner; each message banners on its own."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": "Stacked (app group collapsed)",
        "app": "Equal AI",
        "avatar": "equal",
        "badge": "none",
        "title": "Equal AI",
        "body": "6 messages from Rahul, Family and Priya",
        "time": "now",
        "stackCount": 3,
        "thumbnail": null,
        "muted": false,
        "notes": "Avatar is the Equal app icon (no photo, no badge). Stacked look: front notification plus two plain rounded plates peeking below it (340px wide #5a5a5e80 offset 9px down, 318px wide #5a5a5e4d offset 18px down), total height 82px. No count is printed. Note: the banner copy differs from the description's “6 messages from 3 chats”."
       }
      ]
     },
     {
      "id": "previews-off",
      "title": "Previews off",
      "desc": "When Show previews is off in Equal (or iOS hides previews while locked), the name stays but the message doesn’t.",
      "tiers": [
       "alert"
      ],
      "captions": [
       "Locked: lights the screen with the message sound; no text.",
       "Unlocked: banner shows the message if iOS allows previews when unlocked."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": "Notification",
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "badge": "equal",
        "title": "Rahul",
        "body": "New message",
        "time": "now",
        "stackCount": null,
        "thumbnail": null,
        "muted": false,
        "notes": ""
       }
      ]
     },
     {
      "id": "focus-on",
      "title": "Focus on",
      "desc": "Communication notifications let people the user allowed in Focus break through. Everyone else waits for Focus to end.",
      "tiers": [
       "alert"
      ],
      "captions": [
       "Locked: Rahul gets through; others are held.",
       "Unlocked: banner for allowed people only."
      ],
      "visuals": [
       {
        "kind": "notification",
        "label": "Notification",
        "app": "Equal AI",
        "avatar": "photo:rahul",
        "badge": "equal",
        "title": "Rahul",
        "body": "Are we still on for lunch tomorrow at 1?",
        "time": "now",
        "stackCount": null,
        "thumbnail": null,
        "muted": false,
        "notes": "Identical to the basic person banner; no Focus indicator is drawn."
       }
      ]
     }
    ]
   },
   {
    "id": "inapp",
    "title": "Inside the app",
    "desc": "Equal’s own banner, not the system’s. A soft in-app tone and a light haptic; never the full message sound while the user is already in the app.",
    "states": [
     {
      "id": "in-another-chat",
      "title": "In another chat",
      "desc": "A banner drops in with a visible Reply button, so nobody has to discover the pull-down. It goes away after 4 s; tapping it opens Rahul’s chat.",
      "tiers": [
       "soft"
      ],
      "captions": [
       "Swipe up dismisses. More messages from the same chat update the same banner."
      ],
      "visuals": [
       {
        "kind": "screen",
        "label": "Banner",
        "theme": "light",
        "time": "9:41",
        "description": "User is in the Family group chat; Equal's in-app banner for Rahul overlaps the top (covering the Family header).",
        "elements": [
         {
          "type": "header",
          "text": "Family",
          "photo": null,
          "badge": null
         },
         {
          "type": "bubble",
          "side": "in",
          "text": "Papa reached?"
         },
         {
          "type": "bubble",
          "side": "out",
          "text": "Yes, train was on time"
         },
         {
          "type": "bubble",
          "side": "in",
          "text": "Good. Call when free"
         },
         {
          "type": "banner",
          "title": "Rahul",
          "body": "Are we still on for lunch tomo…",
          "action": "Reply",
          "avatar": "photo:rahul",
          "badge": "equal",
          "notes": "324px wide at top 39, bg #fffffff0 with blur, border #0000000f, radius 22, shadow 0 8 24 -4 #00000029; 34px avatar with 14px Equal badge; body truncated 13px #595959; Reply = #eaeaea pill; 32x4 grabber (#00000026) under the row.",
          "photo": "rahul"
         }
        ]
       }
      ]
     },
     {
      "id": "reply-from-banner",
      "title": "Reply from the banner",
      "desc": "Pull down or tap Reply: the banner opens into a text box with the keyboard and Equal’s suggestions. The user replies and stays in Family.",
      "tiers": [
       "new"
      ],
      "captions": [
       "Tapping a suggestion fills the box; Send is one more tap, so nothing goes out by accident."
      ],
      "visuals": [
       {
        "kind": "screen",
        "label": "Banner open",
        "theme": "light",
        "time": "9:41",
        "description": "Same Family chat; the in-app banner is expanded with Equal's suggestions and a reply field; keyboard at bottom (top 403).",
        "elements": [
         {
          "type": "header",
          "text": "Family",
          "photo": null,
          "badge": null
         },
         {
          "type": "bubble",
          "side": "in",
          "text": "Papa reached?"
         },
         {
          "type": "bubble",
          "side": "out",
          "text": "Yes, train was on time"
         },
         {
          "type": "bubble",
          "side": "in",
          "text": "Good. Call when free"
         },
         {
          "type": "banner",
          "title": "Rahul",
          "body": "Are we still on for lunch tomorrow at 1?",
          "action": null,
          "expanded": true,
          "avatar": "photo:rahul",
          "badge": "equal",
          "notes": "Full body, no Reply pill when open.",
          "photo": "rahul"
         },
         {
          "type": "suggestions",
          "label": "Equal suggests",
          "items": [
           "Yes, 1 PM works",
           "Can we do 1:30?",
           "Can’t make it tomorrow"
          ]
         },
         {
          "type": "input",
          "placeholder": "Reply to Rahul",
          "notes": "#eaeaea pill, grey (#d9d9d9) disabled send circle with white up-arrow"
         },
         {
          "type": "keyboard",
          "notes": "Keyboard is a stylised grey (#d1d3d9) block with blank white keys: rows of 10, 9, 7, then 60/wide space/60. No letters."
         }
        ]
       }
      ]
     },
     {
      "id": "in-same-chat",
      "title": "In the same chat",
      "desc": "No banner. The message appears with a quiet tick. If the user has scrolled up, a “1 new message” pill appears above the composer instead of jumping.",
      "tiers": [
       "silent"
      ],
      "captions": [
       "Read receipts go out only when the message is on screen."
      ],
      "visuals": [
       {
        "kind": "screen",
        "label": "Same chat",
        "theme": "light",
        "time": "9:41",
        "description": "Rahul's chat with the new incoming message at the bottom of the thread and a '1 new message' pill above the composer.",
        "elements": [
         {
          "type": "header",
          "text": "Rahul",
          "photo": "rahul",
          "badge": "equal"
         },
         {
          "type": "bubble",
          "side": "in",
          "text": "Lunch tomorrow?"
         },
         {
          "type": "bubble",
          "side": "out",
          "text": "Sure, where?"
         },
         {
          "type": "bubble",
          "side": "in",
          "text": "Are we still on for lunch tomorrow at 1?"
         },
         {
          "type": "newmsg",
          "text": "1 new message  ↓"
         },
         {
          "type": "input",
          "placeholder": "Message",
          "notes": "white pill 308px, placeholder #959595"
         }
        ]
       }
      ]
     },
     {
      "id": "in-chat-list",
      "title": "In the chat list",
      "desc": "No banner. Rahul’s row moves to the top with the unread count, and the tab badge updates.",
      "tiers": [
       "silent"
      ],
      "captions": [
       "The list stays calm; Equal’s suggestions appear only once the chat is open."
      ],
      "visuals": [
       {
        "kind": "screen",
        "label": "Chat list",
        "theme": "light",
        "time": "9:41",
        "description": "Chats list with Rahul's row on top, lightly tinted green (#00b1400f), green 'now' and unread badge 2. No tab bar is drawn.",
        "elements": [
         {
          "type": "title",
          "text": "Chats"
         },
         {
          "type": "row",
          "title": "Rahul",
          "body": "Are we still on for lunch tom…",
          "time": "now",
          "unread": 2,
          "avatar": "photo:rahul",
          "badge": "equal",
          "notes": "44px avatar, 18px Equal badge; time #006e2c; unread pill #00b140 white 11 bold",
          "photo": "rahul"
         },
         {
          "type": "row",
          "title": "Family",
          "body": "Papa: Good. Call when free",
          "time": "9:30",
          "unread": 0,
          "avatar": "group",
          "notes": "44px plain #eaeaea circle",
          "photo": null
         },
         {
          "type": "row",
          "title": "Priya",
          "body": "See you Sunday",
          "time": "Tue",
          "unread": 0,
          "avatar": "initials-less grey circle #eaeaea",
          "photo": null
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 }
};
