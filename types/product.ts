export type Product = {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  variants: ProductVariant[];
};

export type ProductVariant = {
  id: string;
  name: string;
  price: number;
  productId: string;
  stock: number;
};
