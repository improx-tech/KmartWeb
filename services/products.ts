import { supabase } from '../lib/supabase/client';
import { Product } from '../types';

// Blacklisted IDs of images containing fruits or vegetables
const FORBIDDEN_FRUIT_VEG_IMAGE_IDS = [
  'photo-1542838132-92c53300491e', // Vegetable display racks
  'photo-1588964895597-cfccd6e2dbf9', // Paper bag with apples, bananas & cabbage
  'photo-1610832958506-aa56368176cf', // Vegetables & fruits produce table
  'photo-1619566636858-adf3ef46400b', // Fruit bowl
  'photo-1597362925123-77861d3fbac7', // Vegetable market
  'photo-1571771894821-ce9b6c11b08e', // Bananas
  'photo-1560806887-1e4cd0b6cbd6', // Apples
  'photo-1592924357228-91a4daadcfea', // Tomatoes
  'photo-1518977676601-b53f82aba655', // Potatoes
  'photo-1618512496248-a07fe83aa8cb', // Onions
];

export function resolveImage(_productName: string, imageUrl: string | null | undefined): string {
  // Only return a valid database image URL; no predefined fallback product images.
  if (imageUrl && typeof imageUrl === 'string') {
    let trimmed = imageUrl.trim();
    if (trimmed.startsWith('//')) {
      trimmed = `https:${trimmed}`;
    }
    if (
      trimmed.length > 0 &&
      trimmed.toLowerCase() !== 'null' &&
      trimmed.toLowerCase() !== 'undefined' &&
      !FORBIDDEN_FRUIT_VEG_IMAGE_IDS.some((badId) => trimmed.includes(badId))
    ) {
      // Request a 480px resized image directly from Shopify CDN to avoid downloading multi-MB originals
      if (trimmed.includes('cdn.shopify.com') && !/[?&]width=/.test(trimmed)) {
        trimmed += (trimmed.includes('?') ? '&' : '?') + 'width=480';
      }
      return trimmed;
    }
  }

  return '';
}

export function categoryNameToSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

const POOJA_CATEGORY_REGEX = /(?:pooja|puja|agarbatti|dhoop|camphor|kapoor|diya|samagri|havan|kumkum|rangoli|chandan|akhand vat|devpooja|khapus)/i;
const HOUSEHOLD_CATEGORY_REGEX = /(?:surf|detergent|rin|vim|cleaner|clean|wash|scrub|wipe|mosquito|liquid|refill|tissue|foil|odonil|harpic|mop|broom|dishwash|phenyl|duster|freshwrapp|aluminium)/i;
const PERSONAL_CARE_CATEGORY_REGEX = /(?:brush|toothpaste|colgate|shampoo|soap|bath|handwash|dant|kanti|aloe|gel|cream|lotion|face|skin|shave|blade|sanitary|diaper|hair|powder|talc|deodorant|perfume|vaseline|boroplus)/i;
const SNACKS_CATEGORY_REGEX = /(?:tea|coffee|chai|biscuit|cookie|noodle|maggi|pasta|snack|chips|namkeen|chocolate|wafer|toast|rusk|kurkure|lays|cadbury|sauce|ketchup|jam|spread|beverage|drink|juice|soup|kellogg|corn flakes)/i;
const DAIRY_CATEGORY_REGEX = /(?:milk|dairy|amul|butter|cheese|paneer|ghee|curd|dahi|yogurt|egg)/i;

export function detectCategorySlug(name: string): string {
  const n = (name || '').toLowerCase();
  if (POOJA_CATEGORY_REGEX.test(n)) {
    return 'pooja-samagri';
  }
  if (HOUSEHOLD_CATEGORY_REGEX.test(n)) {
    return 'household';
  }
  if (PERSONAL_CARE_CATEGORY_REGEX.test(n)) {
    return 'personal-care';
  }
  if (SNACKS_CATEGORY_REGEX.test(n)) {
    return 'snacks-and-beverages';
  }
  if (DAIRY_CATEGORY_REGEX.test(n)) {
    return 'dairy-and-eggs';
  }
  return 'groceries';
}

const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes cache
const memoryCache: { [storeId: string]: { timestamp: number; data: Product[] } } = {};

export function getCachedProducts(storeId?: string): Product[] | null {
  const key = storeId || 'default';
  if (memoryCache[key] && Date.now() - memoryCache[key].timestamp < CACHE_TTL_MS && memoryCache[key].data.length > 0) {
    return memoryCache[key].data;
  }
  if (typeof window !== 'undefined') {
    try {
      const raw = sessionStorage.getItem(`kmart_cached_prods_v4_${key}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Date.now() - parsed.timestamp < CACHE_TTL_MS && Array.isArray(parsed.data) && parsed.data.length > 0) {
          memoryCache[key] = parsed;
          return parsed.data;
        }
      }
    } catch {}
  }
  return null;
}

export function setCachedProducts(storeId: string | undefined, data: Product[]) {
  const key = storeId || 'default';
  const entry = { timestamp: Date.now(), data };
  memoryCache[key] = entry;
  if (typeof window !== 'undefined') {
    try {
      sessionStorage.setItem(`kmart_cached_prods_v4_${key}`, JSON.stringify(entry));
    } catch {}
  }
}

export function clearProductCache(storeId?: string) {
  if (storeId) {
    delete memoryCache[storeId];
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.removeItem(`kmart_cached_prods_v4_${storeId}`);
      } catch {}
    }
  } else {
    Object.keys(memoryCache).forEach((k) => delete memoryCache[k]);
    if (typeof window !== 'undefined') {
      try {
        Object.keys(sessionStorage).forEach((k) => {
          if (k.startsWith('kmart_cached_prods_')) {
            sessionStorage.removeItem(k);
          }
        });
      } catch {}
    }
  }
}

const WEIGHT_REGEX = /(\d+(?:\.\d+)?\s*(?:kg|g|gm|gms|gram|grams|l|ltr|litre|litres|ml|pcs|pc|pack|units|tabs|tablets|wash))\b/i;
const LEADING_PUNCT_REGEX = /^[\s.•·]+/;
const DIGITS_ONLY_REGEX = /^\d+$/;

export function extractWeightFromName(name: string): string | null {
  if (!name) return null;
  const match = name.match(WEIGHT_REGEX);
  return match ? match[1].toUpperCase() : null;
}

export function extractBrandFromName(name: string): string {
  if (!name) return 'K MART';
  const clean = name.replace(LEADING_PUNCT_REGEX, '').trim();
  const firstWord = clean.split(' ')[0];
  if (firstWord && firstWord.length > 2 && !DIGITS_ONLY_REGEX.test(firstWord)) {
    return firstWord.charAt(0).toUpperCase() + firstWord.slice(1).toLowerCase();
  }
  return 'K MART';
}

const POPULAR_BRAND_REGEX = /\b(?:maggi|amul|tata|surf\s*excel|parle|britannia|colgate|dettol|dairy\s*milk|cadbury|fortune|saffola|kellogg|haldiram|nescafe|bru|lizol|harpic|vim|lifebuoy|dove|lux|pears|clinic\s*plus|pantene|garnier|dabur|patanjali|everest|mdh|kissan|oreo|good\s*day|lays|kurkure|red\s*label|taj\s*mahal|india\s*gate|daawat|whisper|stayfree|pampers|mamypoko|good\s*knight|ariel|tide|rin|wheel|nivea|vaseline|himalaya|horlicks|bournvita|sunfeast|yippee|knorr|mtr|maaza|frooti|coca\s*cola|pepsi|sprite|bisleri|kitkat|5\s*star|munch|gillette|santoor|cinthol|sunsilk|parachute|closeup|sensodyne|oral-b|comfort|vanish|odonil|mortein|colin|domex|scotch-brite|scotch\s*brite|freshwrapp|eno|hajmola)\b/i;
const EVERYDAY_STAPLE_REGEX = /\b(?:salt|sugar|ghee|butter|milk|cheese|paneer|rice|basmati|atta|oil|dal|poha|tea|coffee|biscuit|biscuits|noodles|ketchup|jam|soap|shampoo|toothpaste|detergent|dishwash|handwash|chocolate)\b/i;
const MESSY_OR_BULK_REGEX = /^(?:\s*[.•·]+)|\bbulk\b/i;

function hasValidDbImage(imageUrl: string | null | undefined): boolean {
  if (!imageUrl || typeof imageUrl !== 'string') return false;
  const trimmed = imageUrl.trim();
  return (
    trimmed.length > 0 &&
    trimmed.toLowerCase() !== 'null' &&
    trimmed.toLowerCase() !== 'undefined' &&
    !FORBIDDEN_FRUIT_VEG_IMAGE_IDS.some((badId) => trimmed.includes(badId))
  );
}

export function computePopularityScore(
  rawName: string,
  imageUrl: string | null | undefined,
  discountPercent: number,
  stockQty: number,
  salesCount = 0
): number {
  let score = 0;

  // Real order volume dominates ranking whenever orders exist
  score += salesCount * 1000;

  // Prefer products with real catalog images
  if (hasValidDbImage(imageUrl)) {
    score += 500;
  }

  // Boost well-known FMCG brands and everyday grocery staples
  if (POPULAR_BRAND_REGEX.test(rawName)) {
    score += 300;
  }
  if (EVERYDAY_STAPLE_REGEX.test(rawName)) {
    score += 120;
  }

  // Demote wholesale/bulk entries or items with leading punctuation
  if (MESSY_OR_BULK_REGEX.test(rawName)) {
    score -= 250;
  }

  // Retail signals: active discounts and healthy stock levels
  score += Math.min(Math.max(0, discountPercent), 50) * 3;
  score += Math.min(Math.max(0, stockQty), 100);

  return score;
}

export function sortProductsByPopularity(products: Product[]): Product[] {
  return [...products].sort((a, b) => {
    const scoreDiff = (b.popularityScore ?? 0) - (a.popularityScore ?? 0);
    if (scoreDiff !== 0) return scoreDiff;
    return a.name.localeCompare(b.name);
  });
}

export function mapDbProductToProduct(p: any, stockQty = 50, salesCount = 0): Product {
  const rawName = (p.name as string || '');
  const cleanName = rawName.replace(LEADING_PUNCT_REGEX, '').trim();
  const mrp = Number(p.mrp || 0);
  const sellingPrice = Number(p.selling_price || 0);
  const discountPercent =
    mrp > sellingPrice
      ? Math.round(((mrp - sellingPrice) / mrp) * 100)
      : 0;

  const dbCategoryName: string = p.categories?.name || '';
  const categorySlug = (dbCategoryName && dbCategoryName.toLowerCase() !== 'all')
    ? categoryNameToSlug(dbCategoryName)
    : detectCategorySlug(cleanName);

  const resolvedImg = resolveImage(cleanName, p.image_url);
  const extractedWeight = extractWeightFromName(cleanName);
  const weight = p.weight_unit || extractedWeight || '1 unit';
  
  const rawBrand = (p.brand || '').trim();
  const brand = (rawBrand && rawBrand.toLowerCase() !== 'my store' && rawBrand.toLowerCase() !== 'generic')
    ? rawBrand
    : extractBrandFromName(cleanName);

  const popularityScore = computePopularityScore(
    rawName,
    p.image_url,
    discountPercent,
    stockQty,
    salesCount
  );

  return {
    id: p.id,
    sku: p.sku || undefined,
    barcode: p.barcode || undefined,
    categoryId: p.category_id || p.categories?.id || undefined,
    name: cleanName,
    category: categorySlug,
    storeTag: `K MART | ${dbCategoryName ? dbCategoryName.toUpperCase() : 'GROCERIES'}`,
    weight,
    price: sellingPrice,
    originalPrice: mrp,
    discountPercent,
    rating: 4.6,
    reviewCount: 78,
    salesCount,
    popularityScore,
    image: resolvedImg,
    inStock: stockQty > 0,
    stockCount: stockQty,
    maxPurchaseUnits: 24,
    badge: discountPercent > 0 ? `${discountPercent}% OFF` : undefined,
    brand,
    deliveryTime: 'Delivery on time',
    highlights: [
      '100% Genuine Branded Pack',
      'Quality Guaranteed & Freshness Checked',
      'Best Market Price',
      'Hygienically Packed & Delivered',
    ],
    description: p.description || undefined,
  };
}

function mapInventoryRowsToProducts(allInventoryRows: any[]): Product[] {
  const productMap = new Map<string, { p: any; stockQty: number }>();

  for (const row of allInventoryRows) {
    const p = row.products;
    if (!p || !p.id) continue;

    const existing = productMap.get(p.id);
    const currentQty = Number(row.stock_quantity || 0);

    if (!existing) {
      productMap.set(p.id, { p, stockQty: currentQty });
    } else {
      existing.stockQty = Math.max(existing.stockQty, currentQty);
    }
  }

  const mapped: Product[] = [];

  productMap.forEach(({ p, stockQty }) => {
    if (stockQty < 5) return;
    const product = mapDbProductToProduct(p, stockQty);
    if (!product.image) return;
    mapped.push(product);
  });

  return sortProductsByPopularity(mapped);
}

export const productService = {
  getCachedProducts,
  setCachedProducts,
  clearProductCache,

  async fetchDbProducts(
    storeId?: string,
    client = supabase,
    onInitialBatch?: (batch: Product[]) => void
  ): Promise<Product[]> {
    try {
      const cacheKey = storeId || 'default';
      const cached = getCachedProducts(cacheKey);
      if (cached && cached.length > 0) {
        if (onInitialBatch) {
          onInitialBatch(cached);
        }
        return cached;
      }

      // ── Step 0: Try secure server-side API proxy (hides database credentials from client network) ──
      if (typeof window !== 'undefined') {
        try {
          const qs = storeId ? `?storeId=${encodeURIComponent(storeId)}` : '';
          const res = await fetch(`/api/products${qs}`);
          if (res.ok) {
            const json = await res.json();
            if (Array.isArray(json.products) && json.products.length > 0) {
              if (onInitialBatch) {
                onInitialBatch(json.products);
              }
              setCachedProducts(cacheKey, json.products);
              return json.products;
            }
          }
        } catch {
          // Gracefully fallback to client-side query
        }
      }

      const buildInventoryQuery = (offset: number, limit: number) => {
        let q = client
          .from('inventory')
          .select(`
            product_id,
            stock_quantity,
            products!inner (
              id,
              name,
              description,
              sku,
              barcode,
              mrp,
              selling_price,
              weight_unit,
              image_url,
              brand,
              active,
              category_id,
              categories ( id, name )
            )
          `)
          .gte('stock_quantity', 5)
          .eq('products.active', true)
          .not('products.image_url', 'is', null)
          .neq('products.image_url', '')
          .range(offset, offset + limit - 1);

        if (storeId) {
          q = q.eq('store_id', storeId);
        }
        return q;
      };

      // ── Step 1: Blazing fast initial batch (1000 items in ~250ms) ──
      const { data: firstBatch, error: firstErr } = await buildInventoryQuery(0, 1000);

      let allRows: any[] = [];
      if (!firstErr && firstBatch) {
        if (firstBatch.length > 0) {
          allRows.push(...firstBatch);
          const initialMapped = mapInventoryRowsToProducts(allRows);

          // Immediately notify UI so products render instantly
          if (onInitialBatch && initialMapped.length > 0) {
            onInitialBatch(initialMapped);
          }

          // ── Step 2: Fetch remaining chunks concurrently via Promise.all ──
          if (firstBatch.length === 1000) {
            const remainingOffsets = [1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000];
            const remainingResults = await Promise.all(
              remainingOffsets.map((offset) => buildInventoryQuery(offset, 1000))
            );

            for (const res of remainingResults) {
              if (res.data && res.data.length > 0) {
                allRows.push(...res.data);
              }
            }
          }

          const fullMapped = mapInventoryRowsToProducts(allRows);
          setCachedProducts(cacheKey, fullMapped);
          return fullMapped;
        }

        // If a specific store was requested and has 0 matching inventory rows, return empty
        if (storeId) {
          return [];
        }
      }

      // Fallback query if no inventory rows found
      let fallbackQuery = client
        .from('products')
        .select(`
          *,
          categories ( id, name ),
          inventory ( store_id, stock_quantity )
        `)
        .eq('active', true)
        .order('name');

      const { data: dbProducts, error: fallbackError } = await fallbackQuery;

      if (fallbackError || !dbProducts || dbProducts.length === 0) {
        return [];
      }

      const mappedDb: Product[] = dbProducts
        .map((p: any) => {
          let stockQty = 50;
          if (Array.isArray(p.inventory) && p.inventory.length > 0) {
            if (storeId) {
              const storeInv = p.inventory.find((inv: any) => inv.store_id === storeId);
              stockQty = storeInv?.stock_quantity ?? 0;
            } else {
              stockQty = p.inventory.reduce(
                (sum: number, inv: any) => sum + (inv.stock_quantity || 0),
                0
              );
            }
          } else if (p.inventory?.stock_quantity != null) {
            stockQty = p.inventory.stock_quantity;
          }

          return mapDbProductToProduct(p, stockQty);
        })
        .filter((p) => (p.stockCount ?? 0) >= 5);

      return mappedDb;
    } catch (err: any) {
      console.warn('[productService] exception:', err?.message);
      return [];
    }
  },

  async fetchProductById(id: string, storeId?: string): Promise<Product | null> {
    try {
      if (!id) return null;

      // 1. Try secure server-side API proxy first (hides database credentials & queries from client network)
      if (typeof window !== 'undefined') {
        try {
          const qs = storeId ? `?storeId=${encodeURIComponent(storeId)}` : '';
          const res = await fetch(`/api/products/${encodeURIComponent(id)}${qs}`);
          if (res.ok) {
            const json = await res.json();
            if (json.product) return json.product;
          }
        } catch {
          // Fallback to client query if server proxy fails
        }
      }

      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          categories ( id, name ),
          inventory ( id, store_id, stock_quantity )
        `)
        .eq('id', id)
        .maybeSingle();

      if (error || !data) {
        console.warn('[fetchProductById] Not found or error:', error?.message);
        return null;
      }

      let stockQty = 50;
      if (Array.isArray(data.inventory) && data.inventory.length > 0) {
        if (storeId) {
          const storeInv = data.inventory.find((inv: any) => inv.store_id === storeId);
          stockQty = storeInv?.stock_quantity ?? 0;
        } else {
          stockQty = data.inventory.reduce(
            (sum: number, inv: any) => sum + (inv.stock_quantity || 0),
            0
          );
        }
      } else if (data.inventory?.stock_quantity != null) {
        stockQty = Number(data.inventory.stock_quantity);
      }

      return mapDbProductToProduct(data, stockQty);
    } catch (err: any) {
      console.warn('[fetchProductById] Exception:', err?.message);
      return null;
    }
  },

  async fetchRelatedProducts(
    categoryId?: string,
    currentProductId?: string,
    limit = 4
  ): Promise<Product[]> {
    try {
      // 1. Try secure server-side API proxy first
      if (typeof window !== 'undefined') {
        try {
          const params = new URLSearchParams();
          if (categoryId) params.set('categoryId', categoryId);
          if (currentProductId) params.set('productId', currentProductId);
          if (limit) params.set('limit', String(limit));
          const res = await fetch(`/api/products/related?${params.toString()}`);
          if (res.ok) {
            const json = await res.json();
            if (Array.isArray(json.products)) return json.products;
          }
        } catch {
          // Fallback to client query if server proxy fails
        }
      }

      let query = supabase
        .from('products')
        .select(`
          *,
          categories ( id, name ),
          inventory ( id, store_id, stock_quantity )
        `)
        .eq('active', true);

      if (currentProductId) {
        query = query.neq('id', currentProductId);
      }

      if (categoryId) {
        query = query.eq('category_id', categoryId);
      }

      const { data, error } = await query.limit(limit);
      if (error || !data || data.length === 0) {
        // Fallback without category filter if category had 0 other products
        if (categoryId) {
          const { data: fallbackData } = await supabase
            .from('products')
            .select(`
              *,
              categories ( id, name ),
              inventory ( id, store_id, stock_quantity )
            `)
            .eq('active', true)
            .neq('id', currentProductId || '')
            .limit(limit);
          if (fallbackData) {
            return fallbackData.map((row: any) => mapDbProductToProduct(row, 50));
          }
        }
        return [];
      }

      return data.map((row: any) => mapDbProductToProduct(row, 50));
    } catch (err: any) {
      console.warn('[fetchRelatedProducts] Exception:', err?.message);
      return [];
    }
  },
};
