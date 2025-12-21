import { groq } from "next-sanity";

// Get all products
export const productsQuery = groq`
  *[_type == "product"] | order(_createdAt desc) {
    _id,
    name,
    slug,
    price,
    image,
    description,
    sizes,
    inStock
  }
`;

// Get a single product by slug
export const productBySlugQuery = groq`
  *[_type == "product" && slug.current == $slug][0] {
    _id,
    name,
    slug,
    price,
    image,
    description,
    sizes,
    material,
    care,
    features,
    inStock
  }
`;

// Get a single product by ID
export const productByIdQuery = groq`
  *[_type == "product" && _id == $id][0] {
    _id,
    name,
    slug,
    price,
    image,
    description,
    sizes,
    material,
    care,
    features,
    inStock
  }
`;

// Search products by name
export const searchProductsQuery = groq`
  *[_type == "product" && name match $searchTerm] | order(_createdAt desc) {
    _id,
    name,
    slug,
    price,
    image,
    description,
    sizes,
    inStock
  }
`;
