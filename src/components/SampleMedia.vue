<script setup lang="ts">
import { mediaPresentation } from "../content/mediaPresentation";
import type { SampleAsset } from "../content/schema";
import { ref, computed } from "vue";
import { mediaUrl, isCurrentMediaEvent } from "../lib/mediaRetry";
import Icon from "./Icon.vue";
import SampleImageDialog from "./SampleImageDialog.vue";
const props = defineProps<{
  assets: SampleAsset[];
  title: string;
  failedAssets: readonly string[];
  overview?: boolean;
  retryToken?: string;
}>();
// 由查看器保留当前样例的失败记录，切换到原始数据再返回时不重复请求失败媒体。
const emit = defineEmits<{ assetError: [path: string] }>();
const baseUrl = import.meta.env.BASE_URL;
const openedImage = ref<Extract<SampleAsset, { kind: "image" }> | null>(null);
const imageOpen = ref(false);
function showImage(image: NonNullable<typeof openedImage.value>) {
  openedImage.value = image;
  imageOpen.value = true;
}
function assetUrl(asset: SampleAsset) {
  return mediaUrl(baseUrl, asset, props.retryToken);
}
function markAssetFailed(path: string, event?: Event) {
  if (!isCurrentMediaEvent(event)) return;
  emit("assetError", path);
}
function assetCaption(asset: SampleAsset) {
  return asset.kind === "file"
    ? asset.description || asset.label
    : asset.caption;
}
const imageGroup = computed(
  () =>
    props.assets.length > 1 && props.assets.every((a) => a.kind === "image"),
);
const groupCredit = computed(() => {
  const list = props.assets;
  const first = list[0];
  if (
    !imageGroup.value ||
    first.kind !== "image" ||
    !first.source ||
    !list.every((a) => a.kind === "image" && a.source === first.source)
  )
    return;
  const suffix = first.caption?.split(" · ").slice(1).join(" · ");
  if (
    suffix &&
    list.every((a) => a.kind === "image" && a.caption?.endsWith(" · " + suffix))
  )
    return { label: suffix, link: first.source, cut: suffix.length + 3 };
  return { label: "查看媒体原始来源", link: first.source, cut: 0 };
});
function captionText(a: SampleAsset) {
  const text = assetCaption(a);
  return groupCredit.value?.cut ? text?.slice(0, -groupCredit.value.cut) : text;
}
</script>
<template>
  <div
    class="sample-assets"
    :class="{
      'sample-assets-overview': overview,
      'image-group': imageGroup,
      'image-quad': imageGroup && assets.length === 4,
    }"
  >
    <figure
      v-for="asset in assets"
      :key="`${asset.kind}:${asset.path}:${retryToken || ''}`"
      class="sample-media"
      :class="{
        'image-media': asset.kind === 'image',
        'fixed-video':
          asset.kind === 'video' && mediaPresentation[asset.path]?.aspectRatio,
      }"
      :style="{ '--media-ratio': mediaPresentation[asset.path]?.aspectRatio }"
    >
      <button
        v-if="asset.kind === 'image' && !failedAssets.includes(asset.path)"
        class="sample-image-button"
        :aria-label="`放大图片：${asset.alt}`"
        aria-haspopup="dialog"
        @click="showImage(asset)"
      >
        <img
          :src="assetUrl(asset)"
          :alt="asset.alt"
          :width="asset.width"
          :height="asset.height"
          loading="lazy"
          @error="markAssetFailed(asset.path, $event)"
        /><span class="image-action"
          ><Icon name="image" :size="15" />点击放大</span
        >
      </button>
      <audio
        v-else-if="asset.kind === 'audio' && !failedAssets.includes(asset.path)"
        :src="assetUrl(asset)"
        :aria-label="asset.caption || title"
        controls
        preload="metadata"
        @error="markAssetFailed(asset.path, $event)"
      ></audio>
      <video
        v-else-if="asset.kind === 'video' && !failedAssets.includes(asset.path)"
        :src="assetUrl(asset)"
        :poster="asset.poster ? baseUrl + asset.poster : undefined"
        :aria-label="asset.caption || title"
        controls
        preload="metadata"
        @error="markAssetFailed(asset.path, $event)"
      >
        <track
          v-if="asset.captions"
          kind="captions"
          :src="baseUrl + asset.captions.path"
          :srclang="asset.captions.language"
          :label="asset.captions.label"
        />
      </video>
      <a
        v-else-if="asset.kind === 'file'"
        class="sample-file secondary-button"
        :href="assetUrl(asset)"
        target="_blank"
        rel="noreferrer"
        >{{ asset.label }} <Icon name="up" :size="16"
      /></a>
      <p v-else class="media-error" role="alert">
        媒体加载失败，请通过原始来源查看。
      </p>
      <figcaption v-if="assetCaption(asset)">
        {{ captionText(asset) }}
      </figcaption>
      <details
        v-if="
          (asset.kind === 'audio' || asset.kind === 'video') && asset.transcript
        "
        class="media-transcript"
      >
        <summary>查看官方转录文本</summary>
        <pre>{{ asset.transcript }}</pre>
      </details>
      <a
        v-if="asset.source && !groupCredit"
        class="text-link media-source"
        :href="asset.source"
        target="_blank"
        rel="noreferrer"
        >查看媒体原始来源 <Icon name="up" :size="14"
      /></a>
    </figure>
  </div>
  <a
    v-if="groupCredit"
    class="lesson-credit"
    :href="groupCredit.link"
    target="_blank"
    rel="noreferrer"
    >{{ groupCredit.label }} <Icon name="up" :size="13" /></a
  ><SampleImageDialog
    v-if="openedImage"
    :key="openedImage.path"
    v-model="imageOpen"
    :asset="openedImage"
    :url="assetUrl(openedImage)"
    @asset-error="markAssetFailed"
  />
</template>
<style scoped>
.sample-assets {
  margin: var(--ui-space-lg) 0;
  display: grid;
  gap: var(--ui-space);
}
.sample-media {
  margin: 0;
  min-width: 0;
}
.sample-image-button {
  display: block;
  max-width: 100%;
  padding: 0;
  text-align: left;
  border: var(--reader-rule);
  position: relative;
  width: 100%;
  border-radius: var(--reader-control-radius);
  overflow: hidden;
  background: var(--surface);
}
.sample-image-button:hover {
  border-color: var(--accent-border-strong);
}
.image-action {
  display: flex;
  align-items: center;
  gap: var(--ui-space-icon);
  position: absolute;
  inset: auto 5px 5px auto;
  border-radius: 4px;
  opacity: 0;
  transition: opacity var(--motion-fast);
  min-height: 38px;
  padding: var(--ui-space-icon) var(--reader-gap);
  color: var(--accent-text);
  font-size: var(--ui-text-meta);
  background: var(--surface-subtle);
}
@media (max-width: 700px) {
  .image-action {
    min-height: var(--ui-touch-target);
  }
}
.sample-media img,
.sample-media video {
  max-width: 100%;
  height: auto;
  display: block;
  border-radius: var(--ui-control-radius);
}
.sample-media .sample-image-button img {
  width: 100%;
  max-height: 430px;
  object-fit: contain;
  border-radius: 0;
}
.sample-image-button:hover .image-action,
.sample-image-button:focus-visible .image-action {
  opacity: 1;
}
.sample-media video {
  /* 小分辨率原片也需要足够大的原生播放控件。 */
  width: min(100%, 680px);
}
.sample-assets-overview {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
  align-items: start;
}
.sample-assets-overview .sample-media:not(.image-media) {
  grid-column: 1 / -1;
}

.sample-assets-overview video {
  width: 100%;
  max-height: 320px;
  object-fit: contain;
  background: var(--surface-sunken);
}
/* Reserve the same space for metadata, success and failure states. */
.fixed-video video,
.fixed-video .media-error {
  width: 100%;
  max-width: 320px;
  max-height: none;
  aspect-ratio: var(--media-ratio);
  object-fit: contain;
}
.fixed-video .media-error {
  display: grid;
  place-items: center;
  margin: 0;
}
.sample-media audio {
  display: block;
  width: 100%;
  max-width: 680px;
}
.sample-media figcaption {
  line-height: var(--reader-leading-caption);
  margin-top: var(--ui-space-sm);
  font-size: var(--ui-text-meta);
  color: var(--muted);
}
.sample-file {
  display: inline-flex;
}
.media-error {
  padding: var(--ui-space-md);
  border: var(--reader-rule);
  border-radius: var(--ui-control-radius);
  color: var(--muted);
}
.media-transcript {
  margin-top: var(--ui-space-md);
}
.media-transcript summary {
  cursor: pointer;
  font-size: var(--ui-text-meta);
  font-weight: 600;
}
.media-transcript pre {
  margin-top: var(--reader-gap);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.media-source {
  min-height: 0;
  margin-top: var(--ui-space-xs);
  font-size: var(--reader-text-credit);
  display: inline-flex;
  color: var(--muted);
}
.lesson-credit {
  display: flex;
  gap: var(--ui-space-xs);
  align-items: center;
  color: var(--muted);
  font-size: var(--reader-text-credit);
  width: fit-content;
  max-width: 100%;
  margin-top: 7px;
}
.lesson-credit:hover {
  color: var(--accent-text);
}

/* 第二份材料为图片时收紧图注和组尾，混排仍保留视频或文件的原布局。 */
.sample-assets:has(> .image-media:nth-child(2)) {
  margin-bottom: 0;
}
.sample-assets:has(> .image-media:nth-child(2)) .image-media figcaption {
  margin: 5px 0 0;
}
.sample-assets.image-group {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--ui-space-md) var(--reader-space-compact);
}
.sample-assets.image-quad {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--reader-gap);
}
@media (max-width: 1050px) {
  .sample-assets.image-quad {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
