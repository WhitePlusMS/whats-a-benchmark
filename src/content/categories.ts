import { DEFAULT_TRACK, perTrack, TRACKS } from "./tracks";
import { embodiedGroups } from "./embodiedCategories";
import type { Category } from "../types/benchmark";
import categoryData from "../../.generated/categories.json";

const allCategories: Category[] = [
  ...categoryData as Category[],
  ...embodiedGroups.map(group => ({ ...group, topics: [...group.topics] })),
];
export const categoriesByTrack = perTrack(track =>
  allCategories.filter(group => (group.track ?? DEFAULT_TRACK) === track.id),
);
export const categoryById = new Map(allCategories.map(group => [group.id, group]));
export const topicById = new Map(allCategories.flatMap(group =>
  (group.topics ?? []).map(topic => [topic.id, topic] as const),
));

export const categoryPath = (id: string) => "/categories/" + id + "/";
export const categoryPages = TRACKS.flatMap(({ id: track }) =>
  categoriesByTrack[track].map(category => ({ category, track, path: categoryPath(category.id) })),
);
export const categoryAt = (path: string) => categoryPages.find(page => page.path === path);
