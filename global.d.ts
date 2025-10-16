declare namespace NodeJS {
  interface Process {
    devHelperEnv: Record<string, string>; // now required, not optional
  }
}
