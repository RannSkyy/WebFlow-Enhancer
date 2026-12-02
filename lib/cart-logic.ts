import type { Product, ProductCategory, StoreLocation } from './store-data';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discountRate: number;
  discountAmount: number;
  shipping: number;
  freeShippingRemaining: number;
  total: number;
  appliedPromo: string | null;
}

export interface ContactFormInput {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export const FREE_SHIPPING_THRESHOLD = 75;
export const STANDARD_SHIPPING_FEE = 6.95;

const PROMO_CODES: Record<string, number> = {
  ONE20: 0.2,
  FIRST15: 0.15,
  PROTEIN10: 0.1,
};

export function addItemToCart(
  items: CartItem[],
  product: Product,
  quantity = 1
): CartItem[] {
  const safeQty = Math.max(1, Math.floor(quantity));
  const existing = items.find((item) => item.product.id === product.id);
  if (existing) {
    return items.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + safeQty }
        : item
    );
  }
  return [...items, { product, quantity: safeQty }];
}

export function updateItemQuantity(
  items: CartItem[],
  productId: string,
  delta: number
): CartItem[] {
  return items
    .map((item) =>
      item.product.id === productId
        ? { ...item, quantity: item.quantity + delta }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeItemFromCart(items: CartItem[], productId: string): CartItem[] {
  return items.filter((item) => item.product.id !== productId);
}

export function calculateCartTotals(
  items: CartItem[],
  promoCode = ''
): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = Number(
    items.reduce((sum, item) => sum + item.product.price * item.quantity, 0).toFixed(2)
  );

  const normalizedCode = promoCode.trim().toUpperCase();
  const discountRate = PROMO_CODES[normalizedCode] ?? 0;
  const appliedPromo = discountRate > 0 ? normalizedCode : null;
  const discountAmount = Number((subtotal * discountRate).toFixed(2));
  const discountedSubtotal = Number((subtotal - discountAmount).toFixed(2));

  const shipping =
    itemCount === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;

  const freeShippingRemaining = Math.max(
    0,
    Number((FREE_SHIPPING_THRESHOLD - discountedSubtotal).toFixed(2))
  );

  const total = Number((discountedSubtotal + shipping).toFixed(2));

  return {
    itemCount,
    subtotal,
    discountRate,
    discountAmount,
    shipping,
    freeShippingRemaining,
    total,
    appliedPromo,
  };
}

export function filterProducts(
  products: Product[],
  query = '',
  category: ProductCategory | 'All' = 'All'
): Product[] {
  const q = query.trim().toLowerCase();
  return products.filter((p) => {
    const matchesCat = category === 'All' || p.categories.includes(category);
    if (!matchesCat) return false;
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  });
}

export function filterStores(stores: StoreLocation[], query = ''): StoreLocation[] {
  const q = query.trim().toLowerCase();
  if (!q) return stores;
  return stores.filter(
    (s) =>
      s.city.toLowerCase().includes(q) ||
      s.state.toLowerCase().includes(q) ||
      s.zip.includes(q) ||
      s.name.toLowerCase().includes(q) ||
      s.address.toLowerCase().includes(q)
  );
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateNewsletterEmail(email: string): { valid: boolean; error?: string } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function validateContactForm(input: ContactFormInput): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!input.email.trim() || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.topic.trim()) {
    errors.topic = 'Please select a topic.';
  }
  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
