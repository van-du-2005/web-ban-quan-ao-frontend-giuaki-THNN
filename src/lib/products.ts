export type Product = {
  id: string;
  name: string;
  price: string;
  oldPrice: string;
  tag: string;
  color: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "prd-01",
    name: "Áo thun form rộng Studio",
    price: "289.000đ",
    oldPrice: "349.000đ",
    tag: "Mới",
    color: "Navy",
    image: "/products/photo-1.jpg",
  },
  {
    id: "prd-02",
    name: "Áo polo basic premium",
    price: "349.000đ",
    oldPrice: "429.000đ",
    tag: "Hot",
    color: "Trắng",
    image: "/products/photo-2.jpg",
  },
  {
    id: "prd-03",
    name: "Áo sơ mi linen relaxed",
    price: "459.000đ",
    oldPrice: "539.000đ",
    tag: "Bestseller",
    color: "Beige",
    image: "/products/photo-3.jpg",
  },
  {
    id: "prd-04",
    name: "Quần short utility",
    price: "319.000đ",
    oldPrice: "389.000đ",
    tag: "Sale",
    color: "Xám",
    image: "/products/photo-4.jpg",
  },
  {
    id: "prd-05",
    name: "Áo khoác gió city line",
    price: "649.000đ",
    oldPrice: "759.000đ",
    tag: "Premium",
    color: "Đen",
    image: "/products/photo-5.jpg",
  },
  {
    id: "prd-06",
    name: "Set đồ tối giản weekend",
    price: "579.000đ",
    oldPrice: "699.000đ",
    tag: "New",
    color: "Xanh",
    image: "/products/photo-6.jpg",
  },
  {
    id: "prd-07",
    name: "Quần jeans straight fit",
    price: "489.000đ",
    oldPrice: "589.000đ",
    tag: "Hot",
    color: "Denim",
    image: "/products/photo-7.jpg",
  },
  {
    id: "prd-08",
    name: "Túi chéo mini urban",
    price: "229.000đ",
    oldPrice: "279.000đ",
    tag: "Accessory",
    color: "Nâu",
    image: "/products/photo-8.jpg",
  },
];

export function slugifyProductName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function getProductSlug(product: Pick<Product, "name">): string {
  return slugifyProductName(product.name);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => getProductSlug(product) === slug);
}
