"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEnv = loadEnv;
exports.checkEnv = checkEnv;
exports.autoCheckEnv = autoCheckEnv;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
/**
 * Loads environment variables from a .env file into process.devHelperEnv
 * @param filePath - Path to the .env file (default: ".env")
 */
function loadEnv(filePath = ".env") {
    const fullPath = path_1.default.resolve(process.cwd(), filePath);
    if (!fs_1.default.existsSync(fullPath)) {
        console.warn(`⚠️  .env file not found at ${fullPath}`);
        return;
    }
    const contents = fs_1.default.readFileSync(fullPath, "utf-8");
    const envVars = {};
    contents.split("\n").forEach((line) => {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#"))
            return;
        const [key, ...rest] = trimmed.split("=");
        const value = rest.join("=").trim().replace(/^"|"$/g, "");
        if (key)
            envVars[key] = value;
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
function checkEnv(requiredKeys) {
    const env = process.devHelperEnv || {};
    const missing = requiredKeys.filter((key) => !env[key]);
    if (missing.length) {
        console.error(`❌ Missing environment variables: ${missing.join(", ")}`);
        process.exit(1);
    }
    else {
        console.log("✅ All required environment variables are set in process.devHelperEnv.");
    }
}
/**
 * Automatically loads .env and checks for required keys
 */
async function autoCheckEnv(requiredKeys, filePath = ".env") {
    loadEnv(filePath);
    checkEnv(requiredKeys);
    process.exit(0);
}
//# sourceMappingURL=env-check.js.map