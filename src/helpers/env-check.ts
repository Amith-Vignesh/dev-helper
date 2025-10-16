import fs from "fs";
import path from "path";

/**
 * Loads environment variables from a .env file into process.devHelperEnv
 * @param filePath - Path to the .env file (default: ".env")
 */
export function loadEnv(filePath = ".env") {
  const fullPath = path.resolve(process.cwd(), filePath);

  if (!fs.existsSync(fullPath)) {
    console.warn(`⚠️  .env file not found at ${fullPath}`);
    return;
  }

  const contents = fs.readFileSync(fullPath, "utf-8");
  const envVars: Record<string, string> = {};

  contents.split("\n").forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;

    const [key, ...rest] = trimmed.split("=");
    const value = rest.join("=").trim().replace(/^"|"$/g, "");

    if (key) envVars[key] = value;
  });

  // Store in process.devHelperEnv instead of process.env
  process.devHelperEnv = {
    ...(process.devHelperEnv || {}),
    ...envVars,
  };

  console.log("✅ Environment variables loaded successfully into process.devHelperEnv!");
}

/**
 * Verifies that the required environment variables are present in process.devHelperEnv
 * @param requiredKeys - Array of variable names to check
 */
export function checkEnv(requiredKeys: string[]) {
  const env = process.devHelperEnv || {};
  const missing = requiredKeys.filter((key) => !env[key]);

  if (missing.length) {
    console.error(`❌ Missing environment variables: ${missing.join(", ")}`);
    process.exit(1);
  } else {
    console.log("✅ All required environment variables are set in process.devHelperEnv.");
  }
}

/**
 * Automatically loads .env and checks for required keys
 */
export async function autoCheckEnv(requiredKeys: string[], filePath = ".env") {
  loadEnv(filePath);
  checkEnv(requiredKeys);
  process.exit(0);
}
