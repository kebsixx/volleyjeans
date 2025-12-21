import { createClient } from "@sanity/client";
import { seedProducts } from "../sanity/lib/seed-data.js";
import fetch from "node-fetch";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  useCdn: false,
  apiVersion: "2025-12-20",
  token: process.env.SANITY_API_TOKEN, // You need to add this to .env.local
});

async function uploadImageFromUrl(imageUrl, productName) {
  try {
    console.log(`Downloading image for ${productName}...`);
    const response = await fetch(imageUrl);
    const buffer = await response.arrayBuffer();

    console.log(`Uploading image for ${productName}...`);
    const asset = await client.assets.upload("image", Buffer.from(buffer), {
      filename: `${productName.toLowerCase().replace(/\s+/g, "-")}.jpg`,
    });

    return {
      _type: "image",
      asset: {
        _type: "reference",
        _ref: asset._id,
      },
    };
  } catch (error) {
    console.error(`Error uploading image for ${productName}:`, error.message);
    return null;
  }
}

async function seedData() {
  console.log("🌱 Starting to seed Sanity data...\n");

  if (!process.env.SANITY_API_TOKEN) {
    console.error("❌ ERROR: SANITY_API_TOKEN not found in .env.local");
    console.log("\n📝 To get your token:");
    console.log("1. Go to https://sanity.io/manage");
    console.log("2. Select your project");
    console.log("3. Go to API > Tokens");
    console.log('4. Create a new token with "Editor" permissions');
    console.log("5. Add to .env.local: SANITY_API_TOKEN=your-token-here\n");
    process.exit(1);
  }

  try {
    for (let i = 0; i < seedProducts.length; i++) {
      const product = seedProducts[i];
      console.log(
        `\n[${i + 1}/${seedProducts.length}] Processing: ${product.name}`
      );

      // Upload image
      const imageAsset = await uploadImageFromUrl(
        product.imageUrl,
        product.name
      );

      if (!imageAsset) {
        console.log(`⚠️  Skipping ${product.name} - Image upload failed`);
        continue;
      }

      // Create product document
      const { imageUrl, ...productData } = product;
      const doc = {
        ...productData,
        image: imageAsset,
      };

      console.log(`Creating document for ${product.name}...`);
      const result = await client.create(doc);
      console.log(`✅ Created: ${result.name} (ID: ${result._id})`);
    }

    console.log("\n\n🎉 Seeding completed successfully!");
    console.log(`\n📊 Total products created: ${seedProducts.length}`);
    console.log("\n🚀 You can now view your products at:");
    console.log("   - Studio: http://localhost:3000/studio");
    console.log("   - Catalogue: http://localhost:3000/catalogue\n");
  } catch (error) {
    console.error("\n❌ Error seeding data:", error.message);
    process.exit(1);
  }
}

seedData();
