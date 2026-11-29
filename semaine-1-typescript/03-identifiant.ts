export function formatId(id: string | number): string {
  let result: string = `${id}`;
  if (typeof id === "number") {
    result = String(id).padStart(4, "0");
  } else if (typeof id === "string") {
    result = id.toUpperCase();
  }

  return `#${result}`;
}
