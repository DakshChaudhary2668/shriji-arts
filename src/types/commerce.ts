export type Variant = {
  id: string;
  label: string;
  price: number;
  image?: string;
  available?: boolean;
};
export type Product = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  price: number;
  images: string[];
  description: string;
  details: string;
  material: string | null;
  size: string | null;
  categories: string[];
  subcategory: string;
  deities?: string[];
  available: boolean;
  variants: Variant[];
  optionLabel?: string;
  source: string;
  verifiedAt: string;
  sku?: string | null;
  descriptionParagraphs?: string[];
  detailParagraphs?: string[];
  care?: string[];
};
export type CartLine = {
  productId: string;
  variantId: string;
  quantity: number;
};
export type OrderLine = CartLine & {
  name: string;
  image: string;
  unitPrice: number;
  variant: string;
};
export type DemoOrder = {
  id: string;
  createdAt: string;
  items: OrderLine[];
  subtotal: number;
  total: number;
  shipping: number;
  mode: "demo";
  status: "Demo placed";
};
export type Address = {
  id: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};
