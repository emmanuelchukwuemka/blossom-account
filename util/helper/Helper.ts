import { Currency, Product } from "../../types/product";

export const formatMoney = (
  symbol: string,
  amount: string | number,
  decimalPlaces: number = 2,
  symbolPosition: "before" | "after" = "before",
): string => {
  const numericAmount =
    typeof amount === "string" ? parseFloat(amount) : amount;

  if (isNaN(numericAmount)) {
    return `${symbol}0`;
  }

  // Format number with proper decimal places
  const formattedNumber = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(numericAmount);

  // Add currency symbol
  return symbolPosition === "before"
    ? `${symbol}${formattedNumber}`
    : `${formattedNumber}${symbol}`;
};

export const getOptionsWithLayout = (productData: any) => {
  const { options, metadata } = productData;
  const layoutConfig = metadata?.layout || {};

  if (!options || !Array.isArray(options)) {
    return [];
  }

  // Map options with their layout configuration
  const optionsWithLayout = options.map((option) => {
    const optionType = option.type; // "color" or "size"
    const layout = layoutConfig[optionType] || {};

    return {
      ...option,
      layout: {
        position: layout.position || "default", // horizontal, vertical, default
        priority: layout.priority || 99, // lower number = higher priority
        displayType: getDisplayTypeForOption(optionType), // swatch, button, etc.
        isRequired: true, // default
        sortOrder: layout.priority || 99, // alias for priority
      },
    };
  });

  // Sort options by priority (lower number first)
  return optionsWithLayout.sort(
    (a, b) => a.layout.priority - b.layout.priority,
  );
};

// Helper to determine display type based on option type
function getDisplayTypeForOption(optionType: string): string {
  const displayTypeMap: Record<string, string> = {
    color: "swatch",
    size: "button",
    material: "dropdown",
    style: "radio",
    // Add more mappings as needed
  };

  return displayTypeMap[optionType] || "button";
}

// Find current variant based on selections
export const findCurrentVariant = (product: any, selections: any) => {
  // Check if selections exists and has keys
  if (!selections || Object.keys(selections).length === 0) {
    return null;
  }

  return product?.variants?.find((v: any) =>
    Object.keys(selections).every(
      (key) => v?.options?.[key] === selections[key],
    ),
  );
};

// Find or construct an image for the variant
export const getVariantImage = (variant: any, product: any) => {
  // 1. Check variant.option_media first (highest priority)
  if (variant.option_media?.url) {
    return variant.option_media.url;
  }

  // 2. Check all option types in the variant for media
  if (variant.options && product.options) {
    // Loop through each option in the variant (color, size, etc.)
    for (const [optionType, optionValue] of Object.entries(variant.options)) {
      // Find the option definition in product
      const optionDef = product.options.find((o: any) => o.type === optionType);
      if (!optionDef) continue;

      // Find the specific value in the option's values array
      const valueDef = optionDef.values.find(
        (v: any) => v.value === optionValue,
      );
      if (!valueDef?.medias?.length) continue;

      // Return the first media URL found
      const mediaUrl = valueDef.medias[0]?.url;
      if (mediaUrl) {
        return mediaUrl;
      }
    }
  }

  // 3. Fallback to product media
  return product.productMedia?.[0]?.url || product.image;
};

// New and improved add to cart handler
export const createInstantCartItem = (
  product: any,
  selectedVariant: any,
  moqTier: any, // NEW: MOQ tier for pricing
  quantity = 1,
) => {
  // Validation
  if (!selectedVariant) {
    throw new Error("Please select a variant");
  }

  if (selectedVariant.stock <= 0) {
    throw new Error("This item is out of stock");
  }

  if (quantity > selectedVariant.stock) {
    throw new Error(`Only ${selectedVariant.stock} items available`);
  }

  // Get the best image for the variant
  const variantImage = getVariantImage(selectedVariant, product);

  console.log("variantImage==>", variantImage);

  // Calculate price with MOQ
  const unitPrice = moqTier?.unit_price
    ? parseFloat(moqTier.unit_price) +
      parseFloat(selectedVariant.price_offset || 0)
    : parseFloat(product.base_price || 0) +
      parseFloat(selectedVariant.price_offset || 0);

  const totalPrice = unitPrice * quantity;

  // Create cart item
  return {
    id: `${product.id}-${selectedVariant.id}-${Date.now()}`,
    product: {
      id: product.id,
      name: product.name,
      base_price: product.base_price,
      image: product.productMedia?.[0]?.url || product.image,
    },
    variant: {
      id: selectedVariant.id,
      sku: selectedVariant.sku,
      options: selectedVariant.options,
      price_offset: selectedVariant.price_offset,
      //stock: selectedVariant.stock,
      image: variantImage,
    },
    quantity: quantity,
    unit_price: unitPrice.toFixed(2), // NEW: Store unit price separately
    price: totalPrice,
    store: product.store,
    subdomain: product.subdomain,
    //added_at: new Date().toISOString(),
  };
};

/**
 * Get all cart items for a specific product and option value
 * Example: All cart items with color "black" for product 130
 */
export const getCartItemsByOptionValue = (
  cartItems: any[],
  productId: number,
  optionType: string,
  optionValue: string,
) => {
  return (
    cartItems?.filter(
      (cartItem) =>
        cartItem?.product?.id === productId &&
        cartItem?.variant?.options?.[optionType] === optionValue,
    ) || []
  );
};

/**
 * Get total quantity for a specific option value across all variants
 * Example: Total quantity of "black" items in cart (all sizes combined)
 */
export const getTotalQuantityByOptionValue = (
  cartItems: any[],
  productId: number,
  optionType: string,
  optionValue: string,
) => {
  const items = getCartItemsByOptionValue(
    cartItems,
    productId,
    optionType,
    optionValue,
  );
  return items.reduce((sum, cartItem) => sum + (cartItem.quantity || 0), 0);
};

/**
 * Check if exact variant (by ID) is in cart
 */
export const isExactVariantInCart = (
  cartItems: any[],
  productId: number,
  variantId: number,
) => {
  return (
    cartItems?.some(
      (cartItem) =>
        cartItem?.product?.id === productId &&
        cartItem?.variant?.id === variantId,
    ) || false
  );
};

/**
 * Get cart item for exact variant
 */
export const getCartItemByVariantId = (
  cartItems: any[],
  productId: number,
  variantId: number,
) => {
  return cartItems?.find(
    (cartItem) =>
      cartItem?.product?.id === productId &&
      cartItem?.variant?.id === variantId,
  );
};

/**
 * Check if specific option combination is in cart
 * Example: Is color "black" + size "m" in cart?
 */
export const isOptionCombinationInCart = (
  cartItems: any[],
  productId: number,
  options: Record<string, string>,
) => {
  return (
    cartItems?.some((cartItem) => {
      if (cartItem?.product?.id !== productId) return false;

      // Check if ALL provided options match
      return Object.keys(options).every(
        (key) => cartItem.variant.options?.[key] === options[key],
      );
    }) || false
  );
};

/**
 * Get cart item for specific option combination
 */
export const getCartItemByOptions = (
  cartItems: any[],
  productId: number,
  options: Record<string, string>,
) => {
  return cartItems?.find((cartItem) => {
    if (cartItem?.product?.id !== productId) return false;

    return Object.keys(options).every(
      (key) => cartItem.variant.options?.[key] === options[key],
    );
  });
};

/**
 * Calculate cart summary for instantCart
 */
export const calculateCartSummary = (instantCart: any[]) => {
  if (!instantCart || instantCart.length === 0) {
    return {
      distinctItems: 0,
      totalQuantity: 0,
      subtotal: 0,
      formattedSubtotal: "0.00",
    };
  }

  // 1. Distinct items (unique variants)
  const distinctItems = new Set(
    instantCart.map((item) => `${item.product.id}-${item.variant.id}`),
  ).size;

  // 2. Total quantity
  const totalQuantity = instantCart.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0,
  );

  // 3. Subtotal (price × quantity for each item)
  const subtotal = instantCart.reduce((sum, item) => {
    const itemPrice = parseFloat(item.price || 0);
    const quantity = item.quantity || 1;
    return sum + itemPrice * quantity;
  }, 0);

  return {
    distinctItems,
    totalQuantity,
    subtotal,
    formattedSubtotal: subtotal.toFixed(2),
  };
};

// Generic function
export const hasOptionValueInCart = (cart, optionType, optionValue) => {
  return cart.some(
    (item) => item.variant.options?.[optionType] === optionValue,
  );
};

/**
 * Check if an option value is available with current selections
 */
export const checkOptionAvailability = (
  product: any,
  selections: Record<string, string>,
  optionType: string,
  optionValue: string,
) => {
  const testSelections = {
    ...selections,
    [optionType]: optionValue,
  };

  // Find variant with these selections
  const variant = product?.variants?.find((v) =>
    Object.keys(testSelections).every(
      (key) => v.options[key] === testSelections[key],
    ),
  );

  return {
    available: !!variant,
    variant, // null if not available
    outOfStock: variant?.stock <= 0,
  };
};

/**
 * Get all available option values for an option type
 */
export const getAvailableOptionValues = (
  product: any,
  selections: Record<string, string>,
  optionType: string,
): string[] => {
  const testSelections = { ...selections };
  delete testSelections[optionType]; // Remove the option we're checking

  // Find variants matching other selections
  const matchingVariants =
    product?.variants?.filter((v) =>
      Object.keys(testSelections).every(
        (key) => v.options[key] === testSelections[key],
      ),
    ) || [];

  // Extract unique values for this option type
  const values = new Set<string>();
  matchingVariants.forEach((variant) => {
    if (variant.options[optionType]) {
      values.add(variant.options[optionType]);
    }
  });

  return Array.from(values);
};

/**
 * Check if current selections are valid and in stock
 */
export const validateCurrentSelections = (
  product: any,
  selections: Record<string, string>,
) => {
  const variant = product?.variants?.find((v) =>
    Object.keys(selections).every((key) => v.options[key] === selections[key]),
  );

  return {
    isValid: !!variant,
    variant,
    outOfStock: variant?.stock <= 0,
    stock: variant?.stock || 0,
    price: variant
      ? parseFloat(product.base_price || 0) +
        parseFloat(variant.price_offset || 0)
      : parseFloat(product.base_price || 0),
  };
};

// //////. MOQ //////////
export const getMoqTierForQuantity = (moqs: any[], quantity: number) => {
  if (!moqs || moqs.length === 0) return null;

  // Sort by min_qty to ensure correct tier selection
  const sortedMoqs = [...moqs].sort((a, b) => a.min_qty - b.min_qty);

  return (
    sortedMoqs.find(
      (tier) =>
        quantity >= tier.min_qty &&
        (tier.max_qty === null || quantity <= tier.max_qty),
    ) || null
  );
};

// //////// MOQ quality validation ////////////
export const validateMoqQuantity = (moqs: any[], quantity: number) => {
  if (!moqs || moqs.length === 0) {
    return { valid: true, message: "" };
  }

  const minQty = moqs[0]?.min_qty || 1;

  if (quantity < minQty) {
    return {
      valid: false,
      message: `Minimum order quantity is ${minQty} pieces`,
      requiredQty: minQty,
    };
  }

  return { valid: true, message: "" };
};

export const calculatePriceWithMoq = (
  basePrice: number,
  variantPriceOffset: number,
  moqTier: any,
  quantity: number,
) => {
  const unitPrice = moqTier?.unit_price
    ? parseFloat(moqTier.unit_price)
    : basePrice + variantPriceOffset;

  return {
    unitPrice,
    totalPrice: unitPrice * quantity,
    tier: moqTier,
  };
};

export const getNextMoqTier = (moqs: any[], currentQuantity: number) => {
  if (!moqs || moqs.length === 0) return null;

  const sortedMoqs = [...moqs].sort((a, b) => a.min_qty - b.min_qty);

  // Find current tier
  const currentTierIndex = sortedMoqs.findIndex(
    (tier) =>
      currentQuantity >= tier.min_qty &&
      (tier.max_qty === null || currentQuantity <= tier.max_qty),
  );

  // If not in any tier (below minimum), suggest first tier
  if (currentTierIndex === -1) {
    return sortedMoqs[0];
  }

  // If in last tier, no next tier
  if (currentTierIndex >= sortedMoqs.length - 1) {
    return null;
  }

  // Return next tier
  return sortedMoqs[currentTierIndex + 1];
};

export class CurrencyHelper {
  static getExchangeRate(product: Product | null | undefined): number {
    if (!product?.currency_info?.exchange_rate) return 1;
    return typeof product.currency_info.exchange_rate === "string"
      ? parseFloat(product.currency_info.exchange_rate)
      : product.currency_info.exchange_rate;
  }

  static getTargetSymbol(product: Product | null | undefined): string {
    return product?.currency_info?.target?.symbol || "$";
  }

  static getTargetCode(product: Product | null | undefined): string {
    return product?.currency_info?.target?.code || "USD";
  }

  static convertPrice(price: string | number, product: Product): number {
    const rate = this.getExchangeRate(product);
    const priceNum = typeof price === "string" ? parseFloat(price) : price;
    return priceNum * rate;
  }

  static formatPrice(amount: number, currencySymbol: string): string {
    const formatted = amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return `${currencySymbol}${formatted}`;
  }

  static convertAndFormat(price: string | number, product: Product): string {
    const converted = this.convertPrice(price, product);
    const symbol = this.getTargetSymbol(product);
    return this.formatPrice(converted, symbol);
  }

  static displayPrice(product: Product): string {
    if (!product?.price) return "";
    return this.convertAndFormat(product.price, product);
  }

  // Get original currency info
  static getOriginalCurrency(product: Product): Currency {
    return (
      product?.currency_info?.original || {
        id: 238,
        code: "USD",
        symbol: "$",
        decimal_places: 2,
      }
    );
  }
}
