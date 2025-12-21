import { client } from "./client";
import imageUrlBuilder from "@sanity/image-url";
import {
  productsQuery,
  productBySlugQuery,
  productByIdQuery,
  searchProductsQuery,
} from "./queries";

// Image URL builder
const builder = imageUrlBuilder(client);

export function urlFor(source) {
  return builder.image(source);
}

// Fetch all products
export async function getAllProducts() {
  try {
    const products = await client.fetch(productsQuery);
    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

// Fetch a single product by slug
export async function getProductBySlug(slug) {
  try {
    const product = await client.fetch(productBySlugQuery, { slug });
    return product;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

// Fetch a single product by ID
export async function getProductById(id) {
  try {
    const product = await client.fetch(productByIdQuery, { id });
    return product;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

// Search products
export async function searchProducts(searchTerm) {
  try {
    // Convert search term to pattern for Sanity match
    const pattern = `*${searchTerm}*`;
    const products = await client.fetch(searchProductsQuery, {
      searchTerm: pattern,
    });
    return products;
  } catch (error) {
    console.error("Error searching products:", error);
    return [];
  }
}
