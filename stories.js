// The Daily Claus: Fact-Check — content data.
// All story text, rules, and fail reasons live here (see docs/spec.md §4).
// `failReason` is shown whenever the player gets a story WRONG:
//   - isTrue:false + player PUBLISHED  -> explains the violation
//   - isTrue:true  + player SPIKED     -> explains why it was legit
// `dateline` is optional (spec layout "Date/Location stamp").

window.GAME_DATA = {
  rulebookTabs: [
    {
      id: "facts",
      title: "1. Facts",
      unlockWave: 1,
      rules: [
        "Sleigh launches at 12:00 AM Midnight.",
        "Rudolph's nose glows RED (never green/blue).",
        "Santa delivers to ALL time zones.",
        "The sleigh team is 9 reindeer, Rudolph in front."
      ]
    },
    {
      id: "staff",
      title: "2. Staff IDs",
      unlockWave: 2,
      rules: [
        "Press Elves wear BLUE hats (Approved).",
        "Toy Elves wear GREEN hats (Cannot pitch news).",
        "VIPs (Santa, Mrs. Claus, Rudolph) are always approved.",
        "Press ID badge must match the pitcher's role."
      ]
    },
    {
      id: "alerts",
      title: "3. Alerts",
      unlockWave: 3,
      rules: [
        "BAN: No peppermint or candy-cane ads.",
        "ALERT: Grinch spotted in fake white beard—check for GREEN ears!",
        "BAN: Never print names from the Naughty List."
      ]
    }
  ],

  stories: [
    // ───────────────────────── WAVE 1 — Facts ─────────────────────────
    {
      id: "s01",
      wave: 1,
      characterName: "Barnaby Jingle",
      characterRole: "Press Elf",
      portraitKey: "char_press_elf",
      idBadgeText: "PRESS DEPT • BLUE HAT",
      speech: "Boss! Hot off the telegraph—Rudolph's nose is glowing bright green tonight!",
      headline: "RUDOLPH'S GREEN NOSE LIGHTS RUNWAY",
      byline: "By Barnaby Jingle | North Pole Wire",
      claim: "Visibility at 100% thanks to emerald glow.",
      dateline: "NORTH POLE • DEC 24",
      isTrue: false,
      failReason: "Rule Violation: Rudolph's nose glows RED, never green!"
    },
    {
      id: "s02",
      wave: 1,
      characterName: "Santa Claus",
      characterRole: "VIP • Big Boss",
      portraitKey: "char_santa",
      idBadgeText: "VIP • HEAD OFFICE",
      speech: "Ho ho ho! Run it big: wheels up at the stroke of midnight, as always.",
      headline: "SLEIGH CLEARED FOR MIDNIGHT LAUNCH",
      byline: "By Santa Claus | Head Office",
      claim: "Departure locked for 12:00 AM sharp.",
      dateline: "NORTH POLE • DEC 24",
      isTrue: true,
      failReason: "That was legit! Midnight launch is correct—and Santa is a VIP."
    },
    {
      id: "s03",
      wave: 1,
      characterName: "Mrs. Claus",
      characterRole: "VIP • Editor-at-Large",
      portraitKey: "char_mrs_claus",
      idBadgeText: "VIP • EDITOR-AT-LARGE",
      speech: "Dear, Santa's running behind. He's skipping the Pacific time zones this year.",
      headline: "PACIFIC SKIPPED TO SAVE TIME",
      byline: "By Mrs. Claus | Kitchen Desk",
      claim: "Islands west of Hawaii to get presents in January.",
      dateline: "NORTH POLE • DEC 24",
      isTrue: false,
      failReason: "Rule Violation: Santa delivers to ALL time zones—no skipping!"
    },
    {
      id: "s04",
      wave: 1,
      characterName: "Rudolph",
      characterRole: "VIP • Flight Lead",
      portraitKey: "char_rudolph",
      idBadgeText: "VIP • FLIGHT LEAD",
      speech: "Nose is warmed up and glowing red. Nine of us, me up front. Let's fly!",
      headline: "TEAM OF NINE READY FOR TAKEOFF",
      byline: "By Rudolph | Reindeer Desk",
      claim: "Rudolph leads all 9 reindeer, nose glowing red.",
      dateline: "REINDEER STABLES • DEC 24",
      isTrue: true,
      failReason: "That was legit! 9 reindeer, Rudolph in front, red nose—all correct."
    },
    {
      id: "s05",
      wave: 1,
      characterName: "Pip Snowquill",
      characterRole: "Press Elf",
      portraitKey: "char_press_elf",
      idBadgeText: "PRESS DEPT • BLUE HAT",
      speech: "Scoop! Fog's rolling in, so launch is moved up to 10 PM tonight!",
      headline: "FOG FORCES EARLY 10 PM LAUNCH",
      byline: "By Pip Snowquill | Weather Desk",
      claim: "Sleigh to depart two hours ahead of schedule.",
      dateline: "NORTH POLE • DEC 24",
      isTrue: false,
      failReason: "Rule Violation: The sleigh launches at 12:00 AM Midnight, not 10 PM!"
    },

    // ───────────────────────── WAVE 2 — Staff IDs ─────────────────────────
    {
      id: "s06",
      wave: 2,
      characterName: "Sprocket Twinkletoes",
      characterRole: "Toy Elf",
      portraitKey: "char_toy_elf",
      idBadgeText: "TOY DEPT • GREEN HAT",
      speech: "Psst! I heard the sleigh leaves at midnight. Can I get a byline?",
      headline: "SLEIGH LEAVES AT MIDNIGHT",
      byline: "By Sprocket Twinkletoes | Workshop Floor",
      claim: "Launch confirmed for 12:00 AM.",
      dateline: "TOY WORKSHOP • DEC 24",
      isTrue: false,
      failReason: "Staff Violation: Toy Elves (GREEN hats) cannot pitch news—even true news!"
    },
    {
      id: "s07",
      wave: 2,
      characterName: "Tinsel McPress",
      characterRole: "Press Elf",
      portraitKey: "char_press_elf",
      idBadgeText: "PRESS DEPT • BLUE HAT",
      speech: "Workshop just hit its quota! Two billion toys wrapped and ready.",
      headline: "WORKSHOP HITS TWO-BILLION-TOY QUOTA",
      byline: "By Tinsel McPress | Business Desk",
      claim: "Every toy wrapped with 30 minutes to spare.",
      dateline: "TOY WORKSHOP • DEC 24",
      isTrue: true,
      failReason: "That was legit! Blue-hat Press Elf, matching badge, no rules broken."
    },
    {
      id: "s08",
      wave: 2,
      characterName: "Mrs. Claus",
      characterRole: "VIP • Editor-at-Large",
      portraitKey: "char_mrs_claus",
      idBadgeText: "VIP • EDITOR-AT-LARGE",
      speech: "Good news for the night crew: cocoa reserves are at an all-time high.",
      headline: "COCOA RESERVES AT RECORD HIGH",
      byline: "By Mrs. Claus | Kitchen Desk",
      claim: "Enough marshmallows for every elf, twice.",
      dateline: "CLAUS KITCHEN • DEC 24",
      isTrue: true,
      failReason: "That was legit! Mrs. Claus is a VIP and the story breaks no rules."
    },
    {
      id: "s09",
      wave: 2,
      characterName: "Holly Inkwell",
      characterRole: "Press Elf",
      portraitKey: "char_press_elf",
      idBadgeText: "TOY DEPT • GREEN HAT",
      speech: "Big scoop! Santa's sleigh just got new turbo runners installed.",
      headline: "SLEIGH GETS TURBO RUNNERS",
      byline: "By Holly Inkwell | Tech Desk",
      claim: "New runners cut drag by 40%.",
      dateline: "SLEIGH HANGAR • DEC 24",
      isTrue: false,
      failReason: "Staff Violation: Press Elf wearing a TOY DEPT badge—ID doesn't match role!"
    },
    {
      id: "s10",
      wave: 2,
      characterName: "Gizmo Gumdrop",
      characterRole: "Toy Elf",
      portraitKey: "char_toy_elf",
      idBadgeText: "TOY DEPT • GREEN HAT",
      speech: "Exclusive! Santa's switching to a green suit to match the elves!",
      headline: "SANTA DEBUTS GREEN SUIT",
      byline: "By Gizmo Gumdrop | Fashion Desk",
      claim: "Red suit retired after 1,700 years.",
      dateline: "TOY WORKSHOP • DEC 24",
      isTrue: false,
      failReason: "Staff Violation: Toy Elves (GREEN hats) cannot pitch news!"
    },
    {
      id: "s11",
      wave: 2,
      characterName: "Santa Claus",
      characterRole: "VIP • Big Boss",
      portraitKey: "char_santa",
      idBadgeText: "VIP • HEAD OFFICE",
      speech: "Print this: every time zone, every chimney. Nobody gets left out.",
      headline: "SANTA PROMISES EVERY TIME ZONE",
      byline: "By Santa Claus | Head Office",
      claim: "Full global route confirmed for tonight.",
      dateline: "NORTH POLE • DEC 24",
      isTrue: true,
      failReason: "That was legit! Santa delivers to ALL time zones, and he's a VIP."
    },
    {
      id: "s12",
      wave: 2,
      characterName: "Barnaby Jingle",
      characterRole: "Press Elf",
      portraitKey: "char_press_elf",
      idBadgeText: "PRESS DEPT • BLUE HAT",
      speech: "Tech scoop! Rudolph's nose got upgraded to energy-saving blue LEDs.",
      headline: "RUDOLPH GOES BLUE LED",
      byline: "By Barnaby Jingle | Tech Desk",
      claim: "New blue nose uses 80% less power.",
      dateline: "REINDEER STABLES • DEC 24",
      isTrue: false,
      failReason: "Rule Violation: Rudolph's nose glows RED, never blue! (Staff ID was fine.)"
    },

    // ───────────────────────── WAVE 3 — Urgent Alerts ─────────────────────────
    {
      id: "s13",
      wave: 3,
      characterName: "Pip Snowquill",
      characterRole: "Press Elf",
      portraitKey: "char_press_elf",
      idBadgeText: "PRESS DEPT • BLUE HAT",
      speech: "Sponsor money, boss! Peppermint Pete wants a full-page ad.",
      headline: "SPONSORED: PEPPERMINT PETE'S CANDY CANES",
      byline: "Paid Advertisement",
      claim: "Now 50% more minty!",
      dateline: "NORTH POLE • DEC 24",
      isTrue: false,
      failReason: "Alert Violation: Peppermint and candy-cane ads are BANNED tonight!"
    },
    {
      id: "s14",
      wave: 3,
      characterName: "Santa Claus",
      characterRole: "VIP • Big Boss",
      portraitKey: "char_grinch_disguise",
      idBadgeText: "VIP • HEAD OFFICE",
      speech: "Ho... ho. Ho. Christmas is, uh, cancelled. Print it. Quickly.",
      headline: "CHRISTMAS CANCELLED",
      byline: "By 'Santa' | Head Office",
      claim: "All presents to be returned to the workshop.",
      dateline: "MOUNT CRUMPIT • DEC 24",
      isTrue: false,
      failReason: "Grinch Alert: Fake white beard and GREEN ears—that's no Santa!"
    },
    {
      id: "s15",
      wave: 3,
      characterName: "Mrs. Claus",
      characterRole: "VIP • Editor-at-Large",
      portraitKey: "char_mrs_claus",
      idBadgeText: "VIP • EDITOR-AT-LARGE",
      speech: "All hands on deck, dears. Sleigh departs at midnight, on the dot.",
      headline: "ALL HANDS FOR MIDNIGHT DEPARTURE",
      byline: "By Mrs. Claus | Kitchen Desk",
      claim: "Elves report to the hangar by 11:55 PM.",
      dateline: "NORTH POLE • DEC 24",
      isTrue: true,
      failReason: "That was legit! Real Mrs. Claus, correct midnight launch."
    },
    {
      id: "s16",
      wave: 3,
      characterName: "Rudolph",
      characterRole: "VIP • Flight Lead",
      portraitKey: "char_rudolph",
      idBadgeText: "VIP • FLIGHT LEAD",
      speech: "Nose check complete—full red glow. Visibility is perfect.",
      headline: "RED NOSE AT FULL POWER",
      byline: "By Rudolph | Reindeer Desk",
      claim: "Pre-flight nose inspection passed.",
      dateline: "REINDEER STABLES • DEC 24",
      isTrue: true,
      failReason: "That was legit! The real Rudolph, with a RED nose."
    },
    {
      id: "s17",
      wave: 3,
      characterName: "Mrs. Claus",
      characterRole: "VIP • Editor-at-Large",
      portraitKey: "char_grinch_disguise",
      idBadgeText: "VIP • EDITOR-AT-LARGE",
      speech: "Dearie... all the presents are being, er, returned to sender. Run it.",
      headline: "ALL PRESENTS RETURNED TO SENDER",
      byline: "By 'Mrs. Claus' | Kitchen Desk",
      claim: "Workshop to close until further notice.",
      dateline: "MOUNT CRUMPIT • DEC 24",
      isTrue: false,
      failReason: "Grinch Alert: Check the GREEN ears—that's the Grinch, not Mrs. Claus!"
    },
    {
      id: "s18",
      wave: 3,
      characterName: "Tinsel McPress",
      characterRole: "Press Elf",
      portraitKey: "char_press_elf",
      idBadgeText: "PRESS DEPT • BLUE HAT",
      speech: "Ad buy from the Gingerbread Bakery—fresh cookies for the night shift!",
      headline: "SPONSORED: GINGERBREAD BAKERY",
      byline: "Paid Advertisement",
      claim: "Warm cookies delivered to every elf desk.",
      dateline: "NORTH POLE • DEC 24",
      isTrue: true,
      failReason: "That was legit! Only peppermint and candy-cane ads are banned—gingerbread is fine."
    },
    {
      id: "s19",
      wave: 3,
      characterName: "Sprocket Twinkletoes",
      characterRole: "Toy Elf",
      portraitKey: "char_toy_elf",
      idBadgeText: "TOY DEPT • GREEN HAT",
      speech: "Workshop surplus sale! Candy canes, two for one. Put it on page one!",
      headline: "CANDY CANE BLOWOUT SALE",
      byline: "By Sprocket Twinkletoes | Workshop Floor",
      claim: "Two-for-one canes while supplies last.",
      dateline: "TOY WORKSHOP • DEC 24",
      isTrue: false,
      failReason: "Double Violation: Toy Elves can't pitch, AND candy-cane ads are banned!"
    },
    {
      id: "s20",
      wave: 3,
      characterName: "Santa Claus",
      characterRole: "VIP • Big Boss",
      portraitKey: "char_santa",
      idBadgeText: "VIP • HEAD OFFICE",
      speech: "Ho ho! I'm endorsing Candy-Cane Crunch cereal. Run the ad!",
      headline: "SANTA'S PICK: CANDY-CANE CRUNCH",
      byline: "Paid Advertisement",
      claim: "The official breakfast of the North Pole.",
      dateline: "NORTH POLE • DEC 24",
      isTrue: false,
      failReason: "Alert Violation: Candy-cane ads are banned—even when Santa asks!"
    },
    {
      id: "s21",
      wave: 3,
      characterName: "Holly Inkwell",
      characterRole: "Press Elf",
      portraitKey: "char_press_elf",
      idBadgeText: "PRESS DEPT • BLUE HAT",
      speech: "Weather update: light snow, clear skies above the clouds. Perfect flying!",
      headline: "PERFECT FLYING WEATHER TONIGHT",
      byline: "By Holly Inkwell | Weather Desk",
      claim: "Tailwinds expected over the Atlantic.",
      dateline: "NORTH POLE • DEC 24",
      isTrue: true,
      failReason: "That was legit! Blue-hat Press Elf, matching badge, no banned content."
    },
    {
      id: "s22",
      wave: 3,
      characterName: "Barnaby Jingle",
      characterRole: "Press Elf",
      portraitKey: "char_press_elf",
      idBadgeText: "PRESS DEPT • BLUE HAT",
      speech: "Leaked document, boss! The full Naughty List, names and all!",
      headline: "NAUGHTY LIST LEAKED: FULL NAMES",
      byline: "By Barnaby Jingle | Investigations",
      claim: "Page 4: every naughty name, alphabetized.",
      dateline: "NORTH POLE • DEC 24",
      isTrue: false,
      failReason: "Alert Violation: Never print names from the Naughty List!"
    },
    {
      id: "s23",
      wave: 3,
      characterName: "Rudolph",
      characterRole: "VIP • Flight Lead",
      portraitKey: "char_rudolph",
      idBadgeText: "VIP • FLIGHT LEAD",
      speech: "Change of plans: I'm sitting this one out. The team flies with eight.",
      headline: "RUDOLPH BENCHED; TEAM OF EIGHT FLIES",
      byline: "By Rudolph | Reindeer Desk",
      claim: "Sleigh to fly without its lead reindeer.",
      dateline: "REINDEER STABLES • DEC 24",
      isTrue: false,
      failReason: "Rule Violation: The team is 9 reindeer with Rudolph in front!"
    },
    {
      id: "s24",
      wave: 3,
      characterName: "Rudolph",
      characterRole: "VIP • Flight Lead",
      portraitKey: "char_grinch_disguise",
      idBadgeText: "VIP • FLIGHT LEAD",
      speech: "I am, ahem, a reindeer. All flights grounded. Totally real news.",
      headline: "ALL FLIGHTS GROUNDED TONIGHT",
      byline: "By 'Rudolph' | Reindeer Desk",
      claim: "Sleigh locked in hangar until December 26.",
      dateline: "MOUNT CRUMPIT • DEC 24",
      isTrue: false,
      failReason: "Grinch Alert: GREEN ears and a taped-on beard—that's not Rudolph!"
    },
    {
      id: "s25",
      wave: 3,
      characterName: "Mrs. Claus",
      characterRole: "VIP • Editor-at-Large",
      portraitKey: "char_mrs_claus",
      idBadgeText: "VIP • EDITOR-AT-LARGE",
      speech: "Final edition, dear: Santa reaches every time zone by dawn. Print it!",
      headline: "EVERY TIME ZONE BY DAWN",
      byline: "By Mrs. Claus | Kitchen Desk",
      claim: "Route planned through all 24+ time zones.",
      dateline: "NORTH POLE • DEC 24",
      isTrue: true,
      failReason: "That was legit! The real Mrs. Claus, and ALL time zones is correct."
    },
    // ==========================================
     // IT SOLUTION ARCHITECT STORIES (Waves 1–3)
     // ==========================================
     {
       id: "s26",
       wave: 1,
       characterName: "Linus Frostbyte",
       characterRole: "IT Solution Architect",
       portraitKey: "char_it_architect",
       idBadgeText: "CLOUD & PRESS • BLUE HAT",
       speech: "Our Naughty-or-Nice Snowflake data lake and Apache Iceberg tables are synced for the midnight launch!",
       headline: "SNOWFLAKE & ICEBERG CLUSTERS READY FOR MIDNIGHT",
       byline: "By Linus Frostbyte | Architecture Desk",
       claim: "Zero-latency gift queries confirmed across all global time zones at 12:00 AM.",
       isTrue: true,
       failReason: "That was legit! Clean cloud architecture and 100% compliant with midnight & all-time-zone facts."
     },
     {
       id: "s27",
       wave: 1,
       characterName: "Linus Frostbyte",
       characterRole: "IT Solution Architect",
       portraitKey: "char_it_architect",
       portraitKey: "char_it_architect",
       idBadgeText: "CLOUD & PRESS • BLUE HAT",
       speech: "My new Generative AI flight model hallucinated a shortcut—it says Rudolph's nose glows cyan-blue now!",
       headline: "LLM UPGRADES RUDOLPH TO CYAN FIREWALL BEAM",
       byline: "By Linus Frostbyte | AI Ops",
       claim: "Neural net insists icy blue nose packets reduce blizzard latency by 40%.",
       isTrue: false,
       failReason: "Fact Check: Classic AI hallucination! Rudolph's nose glows RED, never blue!"
     },
     {
       id: "s28",
       wave: 1,
       characterName: "Linus Frostbyte",
       characterRole: "IT Solution Architect",
       portraitKey: "char_it_architect",
       idBadgeText: "CLOUD & PRESS • BLUE HAT",
       speech: "To save cloud compute credits on our Arctic servers, we're dropping 3 time zones from tonight's rollout!",
       headline: "CLOUD COST-CUTTING DROPS THREE TIME ZONES",
       byline: "By Linus Frostbyte | FinOps Bulletin",
       claim: "Sleigh microservices will return HTTP 404 to late-night regions.",
       isTrue: false,
       failReason: "Fact Check: No FinOps shortcuts allowed—Santa delivers to ALL time zones!"
     },
     {
       id: "s29",
       wave: 2,
       characterName: "Linus Frostbyte",
       characterRole: "IT Solution Architect",
       portraitKey: "char_it_architect",
       idBadgeText: "CLOUD & PRESS • BLUE HAT",
       speech: "Zero-Trust Chimney Auth is live! Blocked 10,000 phishing 'Dear Santa' prompt-injection attacks before midnight.",
       headline: "ZERO-TRUST FIREWALL BLOCKS COAL RANSOMWARE",
       byline: "By Linus Frostbyte |SecOps Wire",
       claim: "Sleigh telemetry encrypted end-to-end for 12:00 AM global departure.",
       isTrue: true,
       failReason: "That was legit! Authorized Blue Hat tech correspondent with verified midnight flight facts."
     },
     {
       id: "s30",
       wave: 2,
       characterName: "Linus Frostbyte",
       characterRole: "IT Solution Architect",
       portraitKey: "char_it_architect",
       idBadgeText: "CLOUD & PRESS • BLUE HAT",
       speech: "We scheduled a mandatory Kubernetes sleigh-OS patch at midnight—pushing launch back to 2:00 AM!",
       headline: "SLEIGH KUBERNETES REBOOT DELAYS LAUNCH TO 2 AM",
       byline: "By Linus Frostbyte | DevOps Alert",
       claim: "Production gift pods stuck in CrashLoopBackOff until 2:00 AM.",
       isTrue: false,
       failReason: "Fact Check: Never deploy on Christmas Eve! The sleigh launches at 12:00 AM Midnight sharp!"
     },
     {
       id: "s31",
       wave: 3,
       characterName: "Linus Frostbyte",
       characterRole: "IT Solution Architect",
       portraitKey: "char_it_architect",
       idBadgeText: "CLOUD & PRESS • BLUE HAT",
       speech: "Watch out for browser pop-ups! Our sponsor wants to run 'Accept All Peppermint Candy-Cane Cookies' on page one!",
       headline: "ACCEPT ALL PEPPERMINT COOKIES — 50% OFF!",
       byline: "Sponsored | Cyber-Sweets AdTech",
       claim: "Click here to install encrypted candy-cane browser trackers!",
       isTrue: false,
       failReason: "Alert Violation: Even disguised as HTTP cookies, peppermint & candy-cane ads are BANNED!"
     },
     {
       id: "s32",
       wave: 3,
       characterName: "Linus Frostbyte",
       characterRole: "IT Solution Architect",
       portraitKey: "char_it_architect",
       idBadgeText: "CLOUD & PRESS • BLUE HAT",
       speech: "Our AI anomaly detector just flagged a deepfake Santa badge—biometrics show furry GREEN ears under the hat!",
       headline: "SOC TEAM FLAGS DEEPFAKE SANTA INTRUSION",
       byline: "By Linus Frostbyte | Threat Intel",
       claim: "Multi-factor elf checks keep the 12:00 AM sleigh launch secure across all time zones.",
       isTrue: true,
       failReason: "That was legit! Blue Hat Architect reporting valid security news (not a peppermint ad or Grinch!)."
     },
     {
       id: "s33",
       wave: 3,
       characterName: "Linus... Grinchbyte?",
       characterRole: "Totally Real Chief Architect",
       portraitKey: "char_grinch_disguise",
       idBadgeText: "CLOUD & PRESS • ROOT ADMIN",
       speech: "Hello fellow techies! Give me `sudo` access and print that Santa's Snowflake database melted!",
       headline: "CRITICAL ICEBERG MELTDOWN HALTS CHRISTMAS",
       byline: "By RootUser_GreenEars | Definitely Legit IT",
       claim: "All presents deleted from cloud storage; everyone gets coal backups.",
       isTrue: false,
       failReason: "Alert Violation: Social engineering alert! Those GREEN EARS belong to the undercover Grinch!"
     }
  ],

  // Game Over "front page" copy
  frontPage: {
    published: {
      headline: "EDITION PUBLISHED!",
      subhead: "Chief Fact-Checker saves the Christmas Eve edition",
      caption: "The sleigh departs on schedule at the stroke of midnight."
    },
    fired: {
      headline: "FACT-CHECKER FIRED!",
      subhead: "Fake news hits the front page in Christmas Eve scandal",
      caption: "SUSPECT AT LARGE: last seen in a fake white beard."
    }
  },

  // Idle screensaver greeting (shown after 10 minutes without input)
  screensaver: {
    greeting: "Merry Christmas!",
    subline: "From everyone at The Daily Claus",
    toast: "🎄 Press any key or move the mouse to play!"
  }
};
