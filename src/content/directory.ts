export * from "./tracks";
import index from "../../.generated/directory.json" with { type: "json" };

export const directory = index;
export const directoryById = new Map(index.map(item => [item.id, item]));

export function detailPath(id: string) {
  const entry = directoryById.get(id);
  if (!entry) throw new Error(`Unknown benchmark: ${id}`);
  return `details/${id}.${entry.version}.json`;
}
