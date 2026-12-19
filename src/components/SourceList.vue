<script setup lang="ts">
import type { SourceReferenceGroup } from "../lib/sourceReferences";
import { sourceRoleLabels } from "../content/labels";
import Icon from "./Icon.vue";
import { formatDate } from "../lib/displayFormats";
defineProps<{ groups: SourceReferenceGroup[] }>();
</script>
<template>
  <div class="source-list">
    <article v-for="group in groups" :key="group.first.id" class="source-entry">
      <a
        :id="group.first.id"
        :href="group.first.source.url"
        target="_blank"
        rel="noreferrer"
        class="source-main"
      >
        <span class="source-number">[{{ group.first.number }}]</span>
        <span>
          <strong>{{ group.first.title }}</strong>
          <small
            >{{
              group.roles.map((role) => sourceRoleLabels[role]).join(" · ")
            }}
            · <span translate="no">{{ group.host }}</span>
            <span v-if="group.first.verifiedAt" class="source-verification">
              · 核验于
              <time :datetime="group.first.verifiedAt">{{
                formatDate(group.first.verifiedAt)
              }}</time>
            </span></small
          >
        </span>
        <Icon name="up" :size="18" />
      </a>
      <details v-if="group.locations.length" class="source-locations">
        <summary>其他段落定位 · {{ group.locations.length }}</summary>
        <ul>
          <li
            v-for="location in group.locations"
            :id="location.id"
            :key="location.id"
          >
            <a :href="location.source.url" target="_blank" rel="noreferrer"
              >[{{ location.number }}] {{ location.title }}
              <Icon name="up" :size="14"
            /></a>
            <small v-if="location.verifiedAt">
              核验于
              <time :datetime="location.verifiedAt">{{
                formatDate(location.verifiedAt)
              }}</time>
            </small>
          </li>
        </ul>
      </details>
    </article>
  </div>
</template>

<style scoped>
.source-entry {
  min-width: 0;
}
.source-entry:not(:last-child) {
  border-bottom: var(--reader-rule);
}
.source-main {
  display: grid;
  grid-template-columns: 30px minmax(0, 1fr) 18px;
  align-items: center;
  gap: var(--reader-space-compact);
  padding: 11px 3px;
  border-radius: var(--ui-control-radius);
  overflow-wrap: anywhere;
}
.source-main:focus-visible {
  background: var(--surface);
}
.source-main:hover {
  text-underline-offset: var(--reader-underline-offset);
  background: var(--surface-subtle);
}
.source-main:hover strong {
  text-decoration: underline;
}
.source-number {
  min-width: 28px;
  padding-top: 2px;
  font-size: var(--ui-text-fine);
  font-family: monospace;
  color: var(--muted);
}
.source-main > span:nth-child(2) {
  display: flex;
  min-width: 0;
  align-items: baseline;
  justify-content: space-between;
  gap: 2px var(--reader-space-block);
  flex-wrap: wrap;
}
.source-main strong {
  display: block;
  color: var(--text-strong);
  font-size: var(--ui-text-body);
  font-weight: 550;
  line-height: 1.5;
}
.source-list small {
  font-size: var(--ui-text-meta);
  display: block;
  margin-top: 2px;
  color: var(--muted);
  line-height: 1.5;
}
.source-verification {
  display: inline-block;
  white-space: nowrap;
}
.source-main > svg {
  margin-top: 2px;
  color: var(--muted);
}
.source-locations {
  border-top: var(--reader-rule);
  padding: var(--reader-gap) var(--ui-space-icon) var(--ui-space-md) 46px;
  font-size: var(--ui-text-meta);
  color: var(--muted);
}
.source-locations summary {
  cursor: pointer;
  font-weight: 600;
}
.source-locations ul {
  padding-left: var(--reader-space-block);
}
.source-locations li + li {
  margin-top: var(--reader-gap);
}
.source-locations a {
  color: var(--accent-text);
  overflow-wrap: anywhere;
}

@media (max-width: 700px) {
  .source-main {
    gap: var(--ui-space-icon);
  }
}
</style>
