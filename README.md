# what's a benchmark?

**A Chinese-language reference for understanding AI and LLM benchmark tasks and the scores in model release reports.**

English · [简体中文](README_ZH.md)

**Website:** [https://benchmark.wplus.top/](https://benchmark.wplus.top/) (primary site) · [https://whiteplusms.github.io/whats-a-benchmark/](https://whiteplusms.github.io/whats-a-benchmark/) (overseas mirror)

<p align="center">
  <a href="https://benchmark.wplus.top/">
    <img src="assets/readme/hero-en.gif" width="100%" alt="what's a benchmark? — an AI benchmark reference illustrating tasks, examples, and scoring with the original HumanEval/0 example">
  </a>
</p>

[Static cover](assets/readme/hero-en.svg)

## Preview

![Current benchmark catalog with the task-card checkmark logo, search, category filters, and public example links](assets/readme/catalog.png)

Browse on desktop or mobile, with seven theme colors and light or dark appearance.

<details>
<summary>Mobile and appearance previews</summary>

<p><img src="assets/readme/catalog-mobile.png" width="300" alt="Mobile catalog showing search, filters, and benchmark cards"></p>

![Dark appearance with the teal theme, matching task-card logo, and seven-color theme menu](assets/readme/appearance.png)

</details>

## About

**what's a benchmark?** organizes task descriptions, public examples, scoring methods, version relationships, and official sources for each evaluation. When reading a model release report, readers can look up a benchmark to understand what a model receives, what it must produce, and the conditions behind the reported score.

The website is currently in **Simplified Chinese**. Original task material retains its source language, with explanations provided by the site. You can browse without signing in.

## Who it is for

AI users reading model reports can find explanations of unfamiliar benchmarks. Developers and product teams can check the capabilities covered and the conditions needed for comparison. Writers and learners can follow entries back to their original sources.

## What readers can learn

- **Tasks and examples:** inspect inputs, expected outputs, and available cases to understand the capabilities being tested. Original material, excerpts, and the site's explanations are labeled separately. Text, code, images, audio, and reference answers depend on the entry.
- **Scores and conditions:** read metric definitions, execution requirements, limitations, and version differences to assess whether two reported results can be compared.
- **Relationships and sources:** distinguish original evaluations, subsets, derivatives, and suites, then follow official papers, project pages, dataset documentation, and model reports.

The catalog supports search by name, capability, or publisher, and category filters. Readers can also compare two or three evaluations side by side and copy a link to share the comparison.

Coverage includes coding, mathematical and logical reasoning, knowledge, agents and tools, multimodal understanding, long context, instruction following, professional work, writing and design, and evaluations spanning multiple capabilities.

## A concrete example

[HumanEval](https://benchmark.wplus.top/benchmarks/human-eval/) asks models to complete Python functions from signatures and descriptions, then pass unit tests. The HumanEval/0 excerpt in the cover asks whether any two numbers are closer than a given threshold: for `[1.0, 2.0, 3.0]` and a threshold of `0.5`, the example's expected result is `False`.

The entry also explains `pass@k`, sampling and testing conditions, and links to original sources. The example explains the task; the scoring notes help readers interpret the result in a model report.

![HumanEval's original Python task, example selector, reference answer control, and scoring section](assets/readme/example.png)

## Usage

1. Open the [website](https://benchmark.wplus.top/) and search for a benchmark or browse by capability.
2. Open an entry to read its task description, explore available examples, and understand its scoring.
3. Select two or three related benchmarks to compare tasks and evaluation conditions, and copy the comparison URL to share it.
4. Follow the source links for the original material, or use the reading guides to explore further.

## Finding a benchmark from an old research link

If a `docs/research/` link has expired, search the [catalog](https://benchmark.wplus.top/) by name or open a public entry below for its sources.

- [HumanEval](https://benchmark.wplus.top/benchmarks/human-eval/) · [SWE-bench Pro](https://benchmark.wplus.top/benchmarks/swe-bench-pro/) · [Aider Polyglot](https://benchmark.wplus.top/benchmarks/aider-polyglot/)
- [Terminal-Bench 2.1](https://benchmark.wplus.top/benchmarks/terminal-bench-2-1/) · [DeepSWE v1.1](https://benchmark.wplus.top/benchmarks/deep-swe-v1-1/) · [Agents’ Last Exam](https://benchmark.wplus.top/benchmarks/agents-last-exam/)
- [FrontierCode 1.1 Main](https://benchmark.wplus.top/benchmarks/frontiercode-1-1-main/) · [MRCR v2 (DeepMind)](https://benchmark.wplus.top/benchmarks/mrcr-v2/) · [HealthBench Hard](https://benchmark.wplus.top/benchmarks/healthbench-hard/)

## Sources

Descriptions are based on papers, project pages, official repositories, and dataset documentation from benchmark publishers. Model release reports provide references to evaluation use and reported results.

On-site examples depend on public availability and permissions. Each entry explains access conditions and provides official links when needed. The site is a reading and discovery tool: it does not run model evaluations or produce a unified model ranking. Refer to original reports and leaderboards for model scores.

## Contributing

Corrections, suggestions for new benchmarks, and clearer sources are welcome through [GitHub Issues](https://github.com/WhitePlusMS/whats-a-benchmark/issues). Include the benchmark name, the information to add or correct, and an official source link.

### Edit content locally

1. From the repository root, run `npm run content -- new <id>` to create a draft. Use lowercase letters and digits separated by hyphens. The main record is `content/benchmarks/<id>/benchmark.json`, and its `id` must match the directory name. Fill in the task, metrics, official sources, and evidence using the template.
2. Add `samples.json` in the same directory when you have examples. Record the original material, source and locator, license, and display content. Resolve example attachment paths against the benchmark's `assets/` directory. Shared license files live in `content/assets/licenses/`, and attachments listed in `sharedAssets` resolve under `content/assets/shared/`.
3. Record publicly sourced scores by disclosure in `evaluations/<disclosure-id>.json`, with the source locator, evaluation conditions, and result rows. Store model identities in `content/models/` and category, tag, and brand dictionaries in `content/dictionaries/`. See the [GSM8K record](content/benchmarks/gsm8k/benchmark.json), [examples](content/benchmarks/gsm8k/samples.json), and [scores](content/benchmarks/gsm8k/evaluations/meta-llama31.json).
4. Run `npm run content -- review <id>` to prepare [the review](REVIEW.md) in `content/benchmarks/<id>/review.json`. Verify the facts, permissions, and publication scope. GSM8K keeps its sample permissions in `gsm8k/publication.json`. Deleting a card directory also removes its review and any publication rules. After review, run `npm run content -- publish <id>` to update the status and `npm run validate` to check the content.

Use `npm run content -- review-status` for a read-only inventory, or append one benchmark ID. `current` means the saved review matches local content. `pending` lists invalid reviews or changes to claims, dates, and other content such as samples. `legacy` identifies exempt cards without a review and `missing` identifies other cards without one. This check does not fetch sources or approve changes.

For partially reviewed cards, inspect `changes.outstanding` and keep supported claims intact. Record conflicts and evidence gaps separately. Leave the review date blank until all seven fields pass. Then synchronize the review and card dates, remove the ID from `content/verification-baseline.json`, and update the test that pins the remaining exemption list.

Run `npm run content -- help` for the command list. Use `draft <id>` to return a card to draft or `archive <id> [reason]` to archive it. Before removing a card, use `check-delete <id>` to check references and impact, then use `delete <id>` to remove its directory. Each subcommand starts with `npm run content --`.

### Review files offline

Run `node scripts/content-browser.mjs` from the repository root, then open the local `docs/schema-phase-0/full-files.html` in a browser. Search by benchmark name, ID, publisher, JSON path, or attachment path. Open any result to read the complete JSON, and use the attachment section to locate local media, licenses, and brand files.

The Git-ignored HTML contains the complete JSON, including drafts and unpublished content, for local review. It works without a server or Internet connection. To keep attachment links working in an offline package, preserve the repository layout between `docs/schema-phase-0/full-files.html` and `content/`.

Maintained by [WhitePlusMS](https://github.com/WhitePlusMS).

[Logo and brand assets](assets/brand/README.md) · [Screenshots and promotional images](assets/README.md)
