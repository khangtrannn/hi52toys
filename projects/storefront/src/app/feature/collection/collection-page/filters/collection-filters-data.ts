import { CollectionFilterGroup } from './collection-filter-types';

/**
 * Static filter content mirrored from the live `/collections/all` facet panel.
 * Counts and IP thumbnails are a point-in-time snapshot; nothing here filters
 * the product results.
 */

export const COLLECTION_PRODUCT_COUNT = 188;

export const COLLECTION_FILTER_GROUPS: readonly CollectionFilterGroup[] = [
  {
    kind: 'checkbox',
    title: 'CATEGORY',
    options: [
      { label: 'BLIND BOXES', count: 100, value: 'BLIND BOXES' },
      { label: 'PLUSH TOY', count: 56, value: 'PLUSH TOY' },
      { label: 'FIGURINE', count: 49, value: 'FIGURINE' },
      { label: 'MINI FIGURES', count: 8, value: 'MINI FIGURES' },
      { label: 'ACCESSORY', count: 49, value: 'ACCESSORY' },
      { label: 'KEYCHAIN', count: 1, value: 'KEYCHAIN' },
      { label: 'FLUSH TOY', count: 1, value: 'FLUSH TOY' },
    ],
  },
  {
    kind: 'ip',
    title: 'IP',
    entries: [
      {
        label: 'BOONIE BEARS',
        value: 'gid://shopify/Metaobject/177633263931',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/7_98b91274-dab8-4af1-9d1d-c98e166e1314.webp?v=1770207045&width=160',
      },
      {
        label: 'CICILU',
        value: 'gid://shopify/Metaobject/166745932091',
        imageUrl: 'https://hi52toys.com/cdn/shop/files/16.webp?v=1762842129&width=160',
      },
      {
        label: 'CRAYON SHINCHAN',
        value: 'gid://shopify/Metaobject/166746358075',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/CRAYON_SHIN-CHAN_Daily_3rd_series_Z_01.png?v=1763353980&width=160',
      },
      {
        label: 'DISNEY',
        value: 'gid://shopify/Metaobject/177393959227',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/4_330d32bc-0359-4e8b-913b-865d024ae089.webp?v=1776322845&width=160',
      },
      {
        label: 'DODOWO',
        value: 'gid://shopify/Metaobject/175874277691',
        imageUrl: 'https://hi52toys.com/cdn/shop/files/chanpin16.webp?v=1768886690&width=160',
      },
      {
        label: 'GHODY',
        value: 'gid://shopify/Metaobject/183615914299',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/2_7a016ef1-ad53-4c29-a465-7bffa88f4d59.webp?v=1773303647&width=160',
      },
      {
        label: 'LAPLLY',
        value: 'gid://shopify/Metaobject/166871007547',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/Laplly_Vintage_Memory_Series_Z_01.png?v=1763482973&width=160',
      },
      {
        label: 'LILITH',
        value: 'gid://shopify/Metaobject/166872351035',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/Lilith_Secret_Experiment_Z_01.png?v=1763450765&width=160',
      },
      {
        label: 'LITTLE BUNS',
        value: 'gid://shopify/Metaobject/175390163259',
        imageUrl: 'https://hi52toys.com/cdn/shop/files/20260115-153058.webp?v=1768462301&width=160',
      },
      {
        label: 'LULU THE PIGGY',
        value: 'gid://shopify/Metaobject/166873235771',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/Lulu_The_Piggy_in_Bloom_Sakura2_Z_01.png?v=1763450092&width=160',
      },
      {
        label: 'MEIJI & DASHU',
        value: 'gid://shopify/Metaobject/182044688699',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/7_865101b2-ba7e-433a-b441-edb902c5e334.webp?v=1772678425&width=160',
      },
      {
        label: 'MINIONS',
        value: 'gid://shopify/Metaobject/166746161467',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/Bob_Tim_Best_Buddies_Forever_Series_Vinyl_Plush_Keychain_Blind_Box_Z_01.png?v=1763364568&width=160',
      },
      {
        label: 'MODERN ANCIENTS',
        value: 'gid://shopify/Metaobject/177630380347',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/1_6fe4e4d7-7a7b-4548-8304-d92575fba8d4.webp?v=1770183598&width=160',
      },
      {
        label: 'NINNIC',
        value: 'gid://shopify/Metaobject/166940508475',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/NINNIC_Wild_Free_Plush_Keychain_Blind_Box-Z-07.webp?v=1763523060&width=160',
      },
      {
        label: 'NOOK',
        value: 'gid://shopify/Metaobject/166305497403',
        imageUrl: 'https://hi52toys.com/cdn/shop/files/20251112-140344.png?v=1762927469&width=160',
      },
      {
        label: 'PANDA ROLL',
        value: 'gid://shopify/Metaobject/166873465147',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/PandaRollPartySeriesPlushToyBlindBox_Z_02.webp?v=1763427456&width=160',
      },
      {
        label: 'POOPOO PUPS',
        value: 'gid://shopify/Metaobject/189857464635',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/9_6806564e-63eb-42c6-b31f-bd646902115b.webp?v=1776846983&width=160',
      },
      {
        label: 'POUKAPOUKA',
        value: 'gid://shopify/Metaobject/166873923899',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/3_3fb94c48-763b-4b65-8475-012b671321f1.webp?v=1769574136&width=160',
      },
      {
        label: 'QUESERA',
        value: 'gid://shopify/Metaobject/166872973627',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/QUESERA_Series-Fortune_Wheel_Z_01.png?v=1763365195&width=160',
      },
      {
        label: 'SLEEP',
        value: 'gid://shopify/Metaobject/166872252731',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/SleepDreamlandElves-TalesofEnchantedDreams_Z_04.webp?v=1763483839&width=160',
      },
      {
        label: 'TOM AND JERRY',
        value: 'gid://shopify/Metaobject/181316190523',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/1_86a16cbd-8856-4172-865e-36a3a445bd3b.webp?v=1772675914&width=160',
      },
      {
        label: 'ZOGGY',
        value: 'gid://shopify/Metaobject/199973667131',
        imageUrl:
          'https://hi52toys.com/cdn/shop/files/2_1f7a6c30-c4a0-4db3-804e-b1c5c4125919.webp?v=1781145243&width=160',
      },
    ],
  },
  {
    kind: 'checkbox',
    title: 'LIFESTYLE ACCESSORIES',
    options: [
      { label: 'BAG', count: 7, value: 'BAG' },
      { label: 'BOTTLE POPPER', count: 2, value: 'BOTTLE POPPER' },
      { label: 'BROOCH', count: 2, value: 'BROOCH' },
      { label: 'FRIDGE MAGNET', count: 8, value: 'FRIDGE MAGNET' },
      { label: 'KEYCHAIN', count: 71, value: 'KEYCHAIN' },
      { label: 'LUGGAGE TAG', count: 5, value: 'LUGGAGE TAG' },
      { label: 'MIRROR', count: 1, value: 'MIRROR' },
      { label: 'PHONE STRAP', count: 5, value: 'PHONE STRAP' },
      { label: 'PILLOW', count: 3, value: 'PILLOW' },
      { label: 'PROTECTIVE CASE', count: 1, value: 'PROTECTIVE CASE' },
    ],
  },
  {
    kind: 'checkbox',
    title: 'AVAILABILITY',
    options: [
      { label: 'BEST SELLER', count: 15, value: 'BEST SELLER' },
      { label: 'LIMITED', count: 3, value: 'LIMITED' },
      { label: 'LIMITED EDITION', count: 15, value: 'LIMITED EDITION' },
      { label: 'NEW', count: 25, value: 'NEW' },
      { label: 'PERFECT FOR GIFTING', count: 7, value: 'PERFECT FOR GIFTING' },
      { label: 'TRENDING', count: 18, value: 'TRENDING' },
    ],
  },
];
