/* =====================================================================
   POP HR — SITE SETTINGS
   This is the ONE file you edit for links and personalized headlines.
   Change the text between the quote marks, save, then commit + push.
   ===================================================================== */

window.POPHR_CONFIG = {

  // 1) Your booking link (Google Calendar appointment page)
  //    Every "Book a Strategy Call" button on the site uses this.
  bookingUrl: "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ3Hx4_uynumM1FiNxjVcbdUmE9Z4_zMre37879od8hJRSBkYzKVOW8IBQgOrovtDGn-QTYvUBF8",

  // 2) Where diagnostic emails get sent.
  //    Create a free form at https://formspree.io, copy its endpoint
  //    (looks like https://formspree.io/f/abcdwxyz) and paste it here.
  formEndpoint: "https://formspree.io/f/YOUR-FORM-ID",

  // 3) Optional trust line in the hero (right side). Leave "" to show nothing.
  //    Example: "Currently embedded with 6 scaling teams" (only if true!)
  credibilityStamp: "",

  // 4) Personalized heroes for outbound links.
  //    A link like  https://yoursite.com/?hook=compliance  swaps ONLY the
  //    headline, subhead and proof snippet. No hook = the master hero.
  //    Leave "proof" empty ("") to show the credibility stamp instead.
  hooks: {
    "manager-turnover": {
      headline: "Your best individual contributors are becoming your worst-supported managers.",
      subhead: "Most scaling companies promote their strongest people and hope. POP HR owns the People layer — role clarity, leadership expectations, and a real manager coaching cadence — as fractional people leadership for teams from 10 to 500.",
      proof: "Series B fintech, 80 → 240 people: regretted attrition fell from 18% to 7% after we installed a manager coaching cadence."
    },
    "compliance": {
      headline: "You're employing people in states you haven't fully accounted for. That's a fine waiting to happen.",
      subhead: "Every remote hire can trigger new obligations. POP HR owns the Operations layer — multi-state compliance, HR tech, and clear decision rights — as fractional people leadership for teams from 10 to 500.",
      proof: "" // TODO: add a real compliance-cleanup result here when you have one
    },
    "onboarding-chaos": {
      headline: "You're hiring fast. Your new people are ramping slow. The gap is your onboarding, not your talent.",
      subhead: "POP HR owns the Processes layer — onboarding that ramps in days, performance cycles, and full employee-lifecycle workflows — as fractional people leadership for teams from 10 to 500.",
      proof: "Series B fintech, 80 → 240 people: time-to-productivity for new hires fell 40% after we rebuilt onboarding."
    }
  },

  // 5) Optional analytics (Google Analytics 4 ID like "G-XXXXXXX").
  //    Loads only AFTER the visitor interacts, so it never slows the page.
  analyticsId: ""
};
