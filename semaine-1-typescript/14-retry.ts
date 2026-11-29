export async function retry<T>(
  fn: () => Promise<T>,
  attempts: number,
  delayMs = 0,
): Promise<T> {
  if (!Number.isInteger(attempts) || attempts < 1) {
    throw new RangeError("attempts doit être supérieur ou égal à 1");
  }
  for (let i = 1; i <= attempts; i++) {
    try {
      console.log(`Tentative ${i}...`);
      return await fn();
    } catch (error) {
      console.log(`Échec de la tentative ${i}`);
      if (attempts === i) {
        throw error;
      }
      if (delayMs > 0) {
        await new Promise<void>((resolve) => {
          setTimeout(resolve, delayMs);
        });
      }
    }
  }
  throw new Error("Unexpected error");
}
