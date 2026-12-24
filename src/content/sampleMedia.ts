export interface SampleMediaInput {
  prompt: string;
  raw: unknown;
  assets?: { kind: string }[];
}

const audioPrompt =
  /听(?:这段|一下|以下|这则|下面).{0,40}(?:录音|音频|对话|语音)|\blisten to (?:this|the following) (?:audio|recording)\b/i;
const videoPrompt =
  /看(?:这段|一下|以下|这则|下面).{0,20}视频|观看(?:这段|以下|这个).{0,20}视频|\bwatch (?:this|the following) (?:video|clip)\b/i;

/** A sample that asks the reader to listen/watch must carry that media itself. */
export function sampleMediaIssue(sample: SampleMediaInput): string | null {
  const raw =
    typeof sample.raw === "string"
      ? sample.raw
      : JSON.stringify(sample.raw ?? "");
  const text = `${sample.prompt} ${raw}`;
  if (
    audioPrompt.test(text) &&
    !sample.assets?.some((asset) => asset.kind === "audio")
  )
    return "题目要求听音频，必须提供真实的 audio 附件";
  if (
    videoPrompt.test(text) &&
    !sample.assets?.some((asset) => asset.kind === "video")
  )
    return "题目要求观看视频，必须提供真实的 video 附件";
  return null;
}
