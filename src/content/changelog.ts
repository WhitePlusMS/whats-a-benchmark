import rawEntries from "../../content/changelog.json";

export type ChangelogTag = "feature" | "polish" | "content" | "fix";

export interface RawChangelogItem {
  date: string;
  tag: ChangelogTag;
  title: string;
  summary: string;
  details?: string[];
}

export interface ChangelogEntry extends RawChangelogItem {
  id: string;
  tagLabel: string;
}

export interface ChangelogDayGroup {
  date: string;
  dateLabel: string;
  entries: ChangelogEntry[];
}

const WEEKDAYS = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

const TAG_LABELS: Record<ChangelogTag, string> = {
  feature: "功能更新",
  polish: "体验优化",
  content: "内容收录",
  fix: "修复核验",
};

function formatDayLabel(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  const weekday = WEEKDAYS[new Date(y, m - 1, d).getDay()];
  return `${y} 年 ${m} 月 ${d} 日 · ${weekday}`;
}

function groupChangelog(items: readonly RawChangelogItem[]): ChangelogDayGroup[] {
  const byDate = new Map<string, ChangelogEntry[]>();
  items.forEach((item, index) => {
    const entry: ChangelogEntry = {
      ...item,
      id: `${item.date}-${index}`,
      tagLabel: TAG_LABELS[item.tag],
    };
    const bucket = byDate.get(item.date);
    if (bucket) bucket.push(entry);
    else byDate.set(item.date, [entry]);
  });

  return [...byDate.entries()].map(([date, entries]) => ({
    date,
    dateLabel: formatDayLabel(date),
    entries,
  }));
}

export const changelogGroups: ChangelogDayGroup[] = groupChangelog(
  rawEntries as RawChangelogItem[],
);
