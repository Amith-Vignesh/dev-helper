/**
 * Loads environment variables from a .env file into process.devHelperEnv
 * @param filePath - Path to the .env file (default: ".env")
 */
export declare function loadEnv(filePath?: string): void;
/**
 * Verifies that the required environment variables are present in process.devHelperEnv
 * @param requiredKeys - Array of variable names to check
 */
export declare function checkEnv(requiredKeys: string[]): void;
/**
 * Automatically loads .env and checks for required keys
 */
export declare function autoCheckEnv(requiredKeys: string[], filePath?: string): Promise<void>;
//# sourceMappingURL=env-check.d.ts.map