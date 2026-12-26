# 个性化评测组件（`custom/`）

此目录用于存放**高热度且靠文字或通用积木无法准确表达**的个性化 Vue 组件（例如矩阵对照、交互式画板、声波延迟演示、机器人轨迹回放）。

## 约定

1. 只有「高热度 + 强定制视觉/交互」才新建组件，其余优先使用 `../diagrams/` 的数据驱动积木或底层默认模板。
2. 新组件通过 `src/content/interactivePilots.ts` 以 `defineAsyncComponent` 懒加载注册，避免拖慢全站首屏包体积。
3. 既有 11 个 `*Pilot.vue` 目前保留在 `src/components/`，后续可单独 PR 归拢至本目录。
