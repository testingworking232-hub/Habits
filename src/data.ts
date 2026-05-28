import { CosmeticItem, LeaderboardUser } from './types';

export const SPECIAL_ITEMS: CosmeticItem[] = [
  { id: 'banner_twilight', name: 'Twilight Banner', price: 400, category: 'special', description: 'Unlocks twilight scene background on profile' },
  { id: 'banner_sunny', name: 'Sunny Banner', price: 400, category: 'special', description: 'Unlocks morning sunny beach background on profile' },
  { id: 'border_hawaii', name: 'Hawaii Border', price: 380, category: 'special', description: 'Flower crown profile border' },
  { id: 'badge_elite', name: 'Elite Badge', price: 4500, category: 'special', description: 'Exclusive Elite badge displayed proudly on your profile' },
  { id: 'color_profile', name: 'Color Your Profile', price: 300, category: 'special', description: 'Allows changing app/profile theme color at will' }
];

export const ACCESSORIES_ITEMS: CosmeticItem[] = [
  { id: 'acc_starfish_clip', name: 'Starfish Hair Clip', price: 15, category: 'accessories' },
  { id: 'acc_straw_hat', name: 'Straw Sun Hat', price: 60, category: 'accessories' },
  { id: 'acc_heart_sunglasses', name: 'Heart-Shaped Sunglasses', price: 45, category: 'accessories' },
  { id: 'acc_crossbody_bag', name: 'Mini Crossbody Bag', price: 70, category: 'accessories' },
  { id: 'acc_keychain_charm', name: 'Surfboard Keychain Charm', price: 10, category: 'accessories' },
  { id: 'acc_flower_crown', name: 'Flower Crown', price: 40, category: 'accessories' },
  { id: 'acc_choker_necklace', name: 'Choker Necklace', price: 18, category: 'accessories' },
  { id: 'acc_bucket_hat', name: 'Bucket Hat', price: 55, category: 'accessories' },
  { id: 'acc_beach_visor', name: 'Beach Visor', price: 50, category: 'accessories' },
  { id: 'acc_friendship_bracelets', name: 'Friendship Bracelets', price: 15, category: 'accessories' },
  { id: 'acc_camera_pouch', name: 'Camera Strap Pouch', price: 65, category: 'accessories' },
  { id: 'acc_butterfly_hairpin', name: 'Butterfly Hairpin', price: 14, category: 'accessories' },
  { id: 'acc_flipflop_charms', name: 'Flip-Flop Charms', price: 10, category: 'accessories' },
  { id: 'acc_oversized_sunglasses', name: 'Oversized Sunglasses', price: 58, category: 'accessories' },
  { id: 'acc_waist_chain', name: 'Waist Chain', price: 48, category: 'accessories' },
  { id: 'acc_plush_keychain', name: 'Plush Keychain', price: 20, category: 'accessories' },
  { id: 'acc_tropical_clip', name: 'Tropical Flower Hair Clip', price: 16, category: 'accessories' },
  { id: 'acc_towel_cape', name: 'Beach Towel Cape', price: 80, category: 'accessories' },
  { id: 'acc_leg_warmers', name: 'Leg Warmers', price: 42, category: 'accessories' },
  { id: 'acc_water_sling', name: 'Water Bottle Sling', price: 55, category: 'accessories' }
];

export const TOPS_ITEMS: CosmeticItem[] = [
  { id: 'top_beach_hoodie', name: 'Oversized Beach Hoodie', price: 95, category: 'top' },
  { id: 'top_cropped_tank', name: 'Cropped Tank Top', price: 35, category: 'top' },
  { id: 'top_shoulder_blouse', name: 'Off-Shoulder Blouse', price: 65, category: 'top' },
  { id: 'top_bikini_top', name: 'Bikini Top', price: 30, category: 'top' },
  { id: 'top_hawaiian_shirt', name: 'Hawaiian Button-Up', price: 75, category: 'top' },
  { id: 'top_crochet_crop', name: 'Crochet Crop Top', price: 68, category: 'top' },
  { id: 'top_sailor_blouse', name: 'Sailor-Style Blouse', price: 82, category: 'top' },
  { id: 'top_mesh_coverup', name: 'Mesh Cover-Up Shirt', price: 50, category: 'top' },
  { id: 'top_anime_tee', name: 'Graphic Anime Tee', price: 45, category: 'top' },
  { id: 'top_puffy_sleeve', name: 'Puffy Sleeve Top', price: 72, category: 'top' },
  { id: 'top_tube_top', name: 'Tube Top', price: 28, category: 'top' },
  { id: 'top_sporty_jacket', name: 'Zip-Up Sporty Jacket', price: 90, category: 'top' },
  { id: 'top_halter_top', name: 'Halter Top', price: 40, category: 'top' },
  { id: 'top_knit_sweater', name: 'Striped Knit Sweater', price: 88, category: 'top' },
  { id: 'top_ruffled_camisole', name: 'Ruffled Camisole', price: 52, category: 'top' },
  { id: 'top_surf_jersey', name: 'Surf Jersey', price: 70, category: 'top' },
  { id: 'top_lace_cardigan', name: 'Lace Cardigan', price: 84, category: 'top' },
  { id: 'top_tropical_shirt', name: 'Tropical Print Shirt', price: 66, category: 'top' },
  { id: 'top_oneshoulder_top', name: 'One-Shoulder Top', price: 48, category: 'top' },
  { id: 'top_kimono_coverup', name: 'Lightweight Kimono', price: 92, category: 'top' }
];

export const BOTTOMS_ITEMS: CosmeticItem[] = [
  { id: 'bot_beach_skirt', name: 'Flowy Beach Skirt', price: 60, category: 'bottom' },
  { id: 'bot_pleated_skirt', name: 'Pleated Mini Skirt', price: 50, category: 'bottom' },
  { id: 'bot_sarong_skirt', name: 'Sarong Wrap Skirt', price: 45, category: 'bottom' },
  { id: 'bot_maxi_skirt', name: 'Tiered Maxi Skirt', price: 78, category: 'bottom' },
  { id: 'bot_skater_skirt', name: 'Skater Skirt', price: 48, category: 'bottom' },
  { id: 'bot_pareo_wrap', name: 'Paréo Wrap', price: 35, category: 'bottom' },
  { id: 'bot_tennis_skirt', name: 'Tennis Skirt', price: 57, category: 'bottom' }
];

export const WIG_ITEMS: CosmeticItem[] = [
  { id: 'wig_sunset_braids', name: 'Sunset Beach Braids', price: 200, category: 'wig', description: 'Warm sunset-gold dual-draped side braids' },
  { id: 'wig_beachy_dawn_wavy', name: 'Beachy Dawn Waves', price: 280, category: 'wig', description: 'Long cascading rosy-pink wavy hair with light highlights' },
  { id: 'wig_starry_night_midnight', name: 'Midnight Galaxy Buns', price: 320, category: 'wig', description: 'Deep starry-blue double space buns with glowing sparkle clips' },
  { id: 'wig_silver_flowing', name: 'Elite Silver Flowing Locks', price: 400, category: 'wig', description: 'Glistening silver-white flowing radiant hair fit for champions' }
];

export const ALL_COSMETICS: CosmeticItem[] = [
  ...SPECIAL_ITEMS,
  ...ACCESSORIES_ITEMS,
  ...TOPS_ITEMS,
  ...BOTTOMS_ITEMS,
  ...WIG_ITEMS
];


export const MOCK_CONTESTANTS: LeaderboardUser[] = [
  {
    uid: 'contestant_1',
    displayName: 'Mika_Fit',
    level: 4,
    xp: 2450,
    profileBanner: 'sunny',
    profileBorder: 'hawaii',
    specialBadge: 'none',
    votes: 412,
    bio: 'Neon Surfer Vibe 🤙 Gym motivation & beach runs daily!',
    colorTheme: '#F7B2B7',
    equipped: {
      accessories: 'acc_starfish_clip',
      top: 'top_cropped_tank',
      bottom: 'bot_denim_shorts',
      wig: 'wig_beachy_dawn_wavy'
    }, characterSettings: { skinColor: '#FFF0E5', hairColor: '#2B2B2B', eyeColor: '#7A5C43', headType: 'cute', torsoType: 'athletic', legsType: 'slender' }
  },
  {
    uid: 'contestant_2',
    displayName: 'SunnyDays',
    level: 3,
    xp: 1320,
    profileBanner: 'sunny',
    profileBorder: 'default',
    specialBadge: 'none',
    votes: 384,
    bio: 'Retro Beach Club member. Study hard, tan under the sun!',
    colorTheme: '#FFD166',
    equipped: {
      accessories: 'acc_straw_hat',
      top: 'top_tropical_shirt',
      bottom: 'bot_sarong_skirt',
      wig: 'wig_sunset_braids'
    },
    characterSettings: { skinColor: '#F5C6A5', hairColor: '#8a5a36', eyeColor: '#5a8f5a', headType: 'wink', torsoType: 'sunkissed', legsType: 'classic' }
  },
  {
    uid: 'contestant_3',
    displayName: 'Kai_Z',
    level: 5,
    xp: 3620,
    profileBanner: 'twilight',
    profileBorder: 'hawaii',
    specialBadge: 'elite',
    votes: 320,
    bio: 'Pastel power warrior! Study mode is ALWAYS activated.',
    colorTheme: '#06D6A0',
    equipped: {
      accessories: 'acc_heart_sunglasses',
      top: 'top_surf_jersey',
      bottom: 'bot_high_shorts',
      wig: 'wig_starry_night_midnight'
    },
    characterSettings: { skinColor: '#FFF0E5', hairColor: '#1A1A1A', eyeColor: '#435e7a', headType: 'cool', torsoType: 'classic', legsType: 'active' }
  },
  {
    uid: 'contestant_4',
    displayName: 'Breezy_Bee',
    level: 2,
    xp: 750,
    profileBanner: 'default',
    profileBorder: 'default',
    specialBadge: 'none',
    votes: 219,
    bio: 'Sunset runner. Developing the daily habit loop 🌅',
    colorTheme: '#F7B2B7',
    equipped: {
      accessories: 'acc_flower_crown',
      top: 'top_ruffled_camisole',
      bottom: 'bot_beach_skirt',
      wig: 'wig_sunset_braids'
    },
    characterSettings: { skinColor: '#FFE5EC', hairColor: '#A06CD5', eyeColor: '#FF6E7F', headType: 'cute', torsoType: 'sunkissed', legsType: 'slender' }
  }
];
