import { ALL_COSMETICS } from '../data';

export interface FashionScoreBreakdown {
  themeMatchScore: number;     // out of 40 (Bonus synergy matching)
  colorHarmonyScore: number;   // out of 30 (Cohesive matching color tones/hair harmony)
  stylingDepthScore: number;   // out of 30 (starter items vs custom purchased ones)
  totalScore: number;          // out of 100
  styleName: string;           // E.g. "Bare Beach Starter", "Island Dream Princess"
  activeBonuses: { name: string; bonus: number; desc: string }[];
  juryComments: {
    sloth: string;
    crab: string;
    seagull: string;
  };
}

export interface StylingStats {
  accessories?: string;
  top?: string;
  bottom?: string;
  skinColor: string;
  hairColor: string;
  eyeColor: string;
}

// Check if a cosmetic ID matches keywords
const matchesKey = (id: string, keys: string[]): boolean => {
  return keys.some(k => id.toLowerCase().includes(k.toLowerCase()));
};

export function calculateFashionScore(stats: StylingStats, displayName: string): FashionScoreBreakdown {
  const acc = stats.accessories || '';
  const top = stats.top || '';
  const bot = stats.bottom || '';

  const activeBonuses: { name: string; bonus: number; desc: string }[] = [];
  
  // 1. THEMATIC SYNERGY (Max 40 pts)
  let themeMatchScore = 15; // default base for trying
  let styleName = "Casual Beachside Stroller";

  // Check custom synergy sets
  const isTropicalTop = matchesKey(top, ['hawaiian', 'tropical']);
  const isTropicalBot = matchesKey(bot, ['skirt', 'pants', 'floral', 'sarong']);
  const isTropicalAcc = matchesKey(acc, ['straw_hat', 'tropical', 'flower_crown']);

  const isOceanTop = matchesKey(top, ['bikini', 'cropped_tank', 'tube']);
  const isOceanBot = matchesKey(bot, ['skirt', 'bikini_bottoms', 'sarong', 'pareo']);
  const isOceanAcc = matchesKey(acc, ['seashell_necklace', 'seashell_earrings', 'starfish']);

  const isBlossomTop = matchesKey(top, ['shoulder_blouse', 'crochet_crop', 'puffy_sleeve', 'camisole']);
  const isBlossomBot = matchesKey(bot, ['skirt', 'maxi_skirt', 'sarong', 'pleated_skirt']);
  const isBlossomAcc = matchesKey(acc, ['flower_crown', 'butterfly_hairpin', 'satin_ribbon', 'tropical_clip']);

  const isSurferTop = matchesKey(top, ['surf_jersey', 'beach_hoodie', 'sporty_jacket']);
  const isSurferBot = matchesKey(bot, ['cargo_shorts', 'athletic_shorts', 'denim_shorts']);
  const isSurferAcc = matchesKey(acc, ['keychain', 'visor', 'water_sling', 'camera_pouch']);

  const isRivieraTop = matchesKey(top, ['halter_top', 'kimono_coverup', 'lace_cardigan', 'knit_sweater']);
  const isRivieraBot = matchesKey(bot, ['linen_pants', 'high_shorts', 'tennis_skirt']);
  const isRivieraAcc = matchesKey(acc, ['sunglasses']);

  if (isTropicalTop && isTropicalBot && isTropicalAcc) {
    themeMatchScore = 40;
    styleName = "🌺 Tropical Paradise Royalty";
    activeBonuses.push({
      name: "Tropical Holiday Combo",
      bonus: 25,
      desc: "Perfect sync of tropical prints with a wide straw sun accessory!"
    });
  } else if (isOceanTop && isOceanBot && isOceanAcc) {
    themeMatchScore = 38;
    styleName = "🧜‍♀️ Ocean Siren Reef-Seeker";
    activeBonuses.push({
      name: "Ocean Reef Collector Combo",
      bonus: 23,
      desc: "Bare-skin summer crop with natural shell or starfish accents!"
    });
  } else if (isBlossomTop && isBlossomBot && isBlossomAcc) {
    themeMatchScore = 37;
    styleName = "🌸 Sun-Kissed Island Princess";
    activeBonuses.push({
      name: "Island Blossom Combo",
      bonus: 22,
      desc: "Flowing skirts coupled with lovely floral crown and crop ribbons!"
    });
  } else if (isSurferTop && isSurferBot && isSurferAcc) {
    themeMatchScore = 36;
    styleName = "🌊 Pro Windsurfer Elite";
    activeBonuses.push({
      name: "Pro Beach Surfer Set",
      bonus: 21,
      desc: "Highly functional activewear with water sling, visor or dry bags!"
    });
  } else if (isRivieraTop && isRivieraBot && isRivieraAcc) {
    themeMatchScore = 35;
    styleName = "🕶️ Elite Riviera Beach Clubber";
    activeBonuses.push({
      name: " Riviera Elite Sunglasses Set",
      bonus: 20,
      desc: "Elegant knitwear or cardigans with high-lifestyle classic sunglasses!"
    });
  } else {
    // Partial micro-synergies
    let partialBonus = 0;
    if (top && bot && !top.includes('starter') && !bot.includes('starter')) {
      themeMatchScore += 10;
      partialBonus += 5;
    }
    if (acc && acc !== '') {
      themeMatchScore += 5;
      partialBonus += 5;
    }
    if (partialBonus > 0) {
      activeBonuses.push({
        name: "Casual Cohesiveness",
        bonus: partialBonus,
        desc: "You have equipped customized gears rather than default starter uniforms!"
      });
    } else {
      themeMatchScore = 10; // Starter/Empty
      styleName = "Bare Beach Starter Look";
    }
  }

  // 2. COLOR PALETTE HARMONY (Max 30 pts)
  let colorHarmonyScore = 15; // default base
  
  // Custom Hair dyes are more harmony positive: pink (#F7B2B7), purple (#9F2B68), blonde (#E9C46A)
  const isPremiumHair = ['#F7B2B7', '#9F2B68', '#E9C46A'].includes(stats.hairColor);
  const isPremiumSkin = ['#F5C6A5', '#C68B59'].includes(stats.skinColor); // Beautiful beach tans

  if (isPremiumHair && isPremiumSkin) {
    colorHarmonyScore = 30;
    activeBonuses.push({
      name: "Sunkissed Hair-Skin Harmony",
      bonus: 15,
      desc: "Premium beach tan combined with stylish vibrant hair-dye tones!"
    });
  } else if (isPremiumHair || isPremiumSkin) {
    colorHarmonyScore = 24;
    activeBonuses.push({
      name: "Warm Hair Tone Balance",
      bonus: 9,
      desc: "Your hair color contrasts beautifully with your ocean surroundings!"
    });
  } else {
    colorHarmonyScore = 16; // baseline plain black hair and white tone skin
  }

  // 3. STYLING DEPTH (Max 30 pts)
  // Scoring whether they have loaded elements in all three slots to avoid leaving spaces bare
  let stylingDepthScore = 5;
  if (acc && acc !== '') stylingDepthScore += 10;
  if (top && top !== '') stylingDepthScore += 10;
  if (bot && bot !== '') stylingDepthScore += 5;

  const totalScore = Math.min(100, themeMatchScore + colorHarmonyScore + stylingDepthScore);

  // 4. JURY DISCUSSIONS / COMMENTARY ENGINE
  const getJuryCritiques = () => {
    let slothComment = '';
    let crabComment = '';
    let seagullComment = '';

    // Sloth comments (Sleepy, cares about comfort and relaxation hats)
    if (acc.includes('hat') || acc.includes('crown') || acc.includes('visor')) {
      slothComment = `*yawns* "Ah, a lovely hat to shade my big round eyes while I sleep on my palm tree. Extremely comfortable and sensible styling, dear ${displayName}!"`;
    } else if (acc === '') {
      slothComment = `*stretches lazily* "Your forehead looks so bare and sunburned, child. I can't look. Get a nice Flower Crown or Straw Hat from the shop so we can nap in the shade."`;
    } else {
      slothComment = `"That accessory is cute, but does it shield your head from the blinding 12 PM sun? I prefer cozy giant sun hats. Comfort is the zenith of couture."`;
    }

    // Crab comments (Grumpy, obsessed with sand, water, and shoreline shiny things)
    if (acc.includes('necklace') || acc.includes('earrings') || acc.includes('clip')) {
      crabComment = `*clacks claws excitedly* "YES! Shell accessories! Starfish! Shiny layered beach bracelets! The shoreline loves people who wear remnants of the sea! +10 Clacking Approval from me!"`;
    } else if (top.includes('bikini') || top.includes('crop') || top.includes('tank')) {
      crabComment = `"Refreshing beachwear, fits the hot tide. But where are the seashells? A beach outfit without seashells is just fabric!"`;
    } else {
      crabComment = `*glares with googly eyes* "You look too dry and fabric-heavy for our damp tide pools! Throw on a seashell charm or a shiny bracelet before the foam ruins those sneakers."`;
    }

    // Seagull comments (Loud, diva, obsessed with premium luxury and color synergy)
    if (totalScore >= 85) {
      seagullComment = `*SQUAWK! SQUAWK!* "Fabulous! Absolutely breathtaking! The color matching, the accessory synergy! You are a soaring style superstar! Get ready for the cover of Sand & Surf Magazine!"`;
    } else if (totalScore >= 65) {
      seagullComment = `*flaps wings approvingly* "Pretty decent look, darling! It's cohesive, but it lacks that grand 'OMPH!' splash. Have you tried dying your hair gold-blonde to pair with a bright pink theme?"`;
    } else {
      seagullComment = `*screeches dramatically* "SQUAWK! Call the fashion police! starter shirts and bare heads on our professional runway? I've seen fish bait styled better!"`;
    }

    return {
      sloth: slothComment,
      crab: crabComment,
      seagull: seagullComment
    };
  };

  const juryComments = getJuryCritiques();

  return {
    themeMatchScore,
    colorHarmonyScore,
    stylingDepthScore,
    totalScore,
    styleName,
    activeBonuses,
    juryComments
  };
}

// Generate scores for contestants so they fluctuate dynamically
export function getCompetitorScore(contId: string, dayOfWeekOffset: number): number {
  // Each contestant has a base maximum styling aptitude based on their mock outfits
  // contestant_1 (Mika_Fit): 83pts
  // contestant_2 (SunnyDays): 80pts
  // contestant_3 (Kai_Z): 89pts (has elite badge)
  // contestant_4 (Breezy_Bee): 62pts

  let base = 70;
  if (contId === 'contestant_1') base = 82;
  if (contId === 'contestant_2') base = 79;
  if (contId === 'contestant_3') base = 88; // Kai_Z is dressed in sunglasses + oversized hoodie + elite badge
  if (contId === 'contestant_4') base = 64;

  // Add small dynamic look variation depending on the day of the week
  const randomShift = Math.sin(dayOfWeekOffset * 4.5) * 4;
  return Math.round(base + randomShift);
}
