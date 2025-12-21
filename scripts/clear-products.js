import { createClient } from "@sanity/client";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import readline from "readline";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  useCdn: false,
  apiVersion: "2025-12-20",
  token: process.env.SANITY_API_TOKEN,
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function askQuestion(query) {
  return new Promise((resolve) => rl.question(query, resolve));
}

async function clearProducts() {
  console.log("🗑️  Product Cleaner\n");

  if (!process.env.SANITY_API_TOKEN) {
    console.error("❌ ERROR: SANITY_API_TOKEN not found in .env.local");
    process.exit(1);
  }

  try {
    // Get all products
    const products = await client.fetch('*[_type == "product"]{ _id, name }');

    if (products.length === 0) {
      console.log("✨ No products found. Database is already clean.\n");
      rl.close();
      return;
    }

    console.log(`Found ${products.length} product(s):\n`);
    products.forEach((p, i) => {
      console.log(`  ${i + 1}. ${p.name}`);
    });

    console.log("\n⚠️  WARNING: This will delete ALL products from Sanity!");
    const answer = await askQuestion("\nAre you sure? (yes/no): ");

    if (answer.toLowerCase() !== "yes") {
      console.log("\n✋ Operation cancelled.\n");
      rl.close();
      return;
    }

    console.log("\n🗑️  Deleting products...\n");

    for (const product of products) {
      await client.delete(product._id);
      console.log(`✅ Deleted: ${product.name}`);
    }

    console.log(`\n🎉 Successfully deleted ${products.length} product(s)!\n`);
  } catch (error) {
    console.error("\n❌ Error:", error.message);
    process.exit(1);
  }

  rl.close();
}

clearProducts();
