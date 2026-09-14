import type { Product, ProductVariant } from "@/data/catalogData";

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  variantCode: string;
  variantName: string;
  unitPrice: number;
  quantity: number;
}

const WHATSAPP_NUMBER = "5493493522047";
const SCROLL_OFFSET = 88;

export const parsePrice = (price: string) => Number(price.replace(/[^\d]/g, "") || 0);

export const formatPrice = (value: number) => `$${new Intl.NumberFormat("es-AR").format(value)}`;

export const getProductLowestPrice = (product: Product) =>
  product.variants.reduce(
    (lowest, variant) => Math.min(lowest, parsePrice(variant.price)),
    parsePrice(product.variants[0].price),
  );

export const createCartItem = (product: Product, variant: ProductVariant): CartItem => ({
  id: `${product.id}-${variant.code}`,
  productId: product.id,
  productName: product.name,
  productImage: product.image,
  variantCode: variant.code,
  variantName: variant.name,
  unitPrice: parsePrice(variant.price),
  quantity: 1,
});

export const getCartItemSubtotal = (item: CartItem) => item.unitPrice * item.quantity;

export const getCartTotalAmount = (items: CartItem[]) =>
  items.reduce((total, item) => total + getCartItemSubtotal(item), 0);

export const getCartTotalQuantity = (items: CartItem[]) =>
  items.reduce((total, item) => total + item.quantity, 0);

export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export interface ProductAccessory {
  name: string;
  price: string;
}

export const buildProductInquiryMessage = (product: Product, variant?: ProductVariant, accessory?: ProductAccessory) => {
  const accessoryLine = accessory
    ? ` Accesorio adicional: ${accessory.name} (+${accessory.price}).`
    : "";

  if (variant) {
    return [
      `Hola! Estoy interesado/a en ${variant.name} (${variant.code}) de MERPRO.`,
      `Vi el precio de ${variant.price} y quisiera consultar disponibilidad, formas de pago y envío.${accessoryLine}`,
      "Muchas gracias!",
    ].join(" ");
  }

  if (product.variants.length === 1) {
    return buildProductInquiryMessage(product, product.variants[0], accessory);
  }

  const variantList = product.variants.map((item) => `${item.name} (${item.code})`).join(", ");

  return [
    `Hola! Estoy interesado/a en ${product.name} de MERPRO.`,
    `Quisiera consultar disponibilidad y diferencias entre estas variantes: ${variantList}.${accessoryLine}`,
    "Muchas gracias!",
  ].join(" ");
};

export const buildCartInquiryMessage = (items: CartItem[]) => {
  if (items.length === 0) {
    return "Hola! Estoy interesado/a en productos de MERPRO. ¿Podrían brindarme más información sobre disponibilidad, formas de pago y envío? Muchas gracias!";
  }

  const lines = items.map(
    (item) =>
      `- ${item.quantity} x ${item.variantName} (${item.variantCode}) — ${formatPrice(item.unitPrice)} c/u — subtotal ${formatPrice(getCartItemSubtotal(item))}`,
  );

  return [
    "Hola! Estoy interesado/a en estos productos de MERPRO:",
    "",
    ...lines,
    "",
    `Cantidad total: ${getCartTotalQuantity(items)}`,
    `Monto total: ${formatPrice(getCartTotalAmount(items))}`,
    "",
    "¿Podrían pasarme información sobre disponibilidad, formas de pago y envío? Muchas gracias!",
  ].join("\n");
};

export const scrollToSection = (sectionId: string) => {
  if (typeof window === "undefined") {
    return;
  }

  const section = document.getElementById(sectionId);

  if (!section) {
    return;
  }

  const top = section.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
};

export const queueScrollToSection = (sectionId: string) => {
  if (typeof window === "undefined") {
    return;
  }

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => scrollToSection(sectionId));
  });
};