export function scoreParagraphs(text: string): string[] {
  if (text.length < 165) return [text];
  const parts = text.split(/(?<=。)/u).filter(Boolean);
  return parts.reduce<string[]>((groups, sentence) => {
    const n = groups.length;
    if (!n || groups[n - 1].length >= 85) groups.push(sentence);
    else groups[n - 1] += sentence;
    return groups;
  }, []);
}
