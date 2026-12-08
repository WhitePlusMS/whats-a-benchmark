import assert from "node:assert/strict";
import test from "node:test";
import * as fc from "fast-check";
import { effectScope, ref } from "vue";
import { useArcGridCursor } from "../src/composables/arcGridCursor";
import { extractGsm8kAnswer } from "../src/content/gsm8kExperience";
import {
  balanceTrace,
  bracketTrace,
  distanceDisplay,
  distanceTrace,
  insertionTokens,
} from "../src/lib/humanEvalIllustration";

test("HumanEval 距离标签的舍入不能改变与阈值的大小关系", () => {
  fc.assert(
    fc.property(
      fc.integer({ min: 0, max: 1000000 }),
      fc.integer({ min: -5, max: 5 }),
      (units, delta) => {
        const limit = units / 1000;
        const distance = Math.abs(limit + delta / 100000000);
        const shown = Number(distanceDisplay(distance, limit).text);
        assert.equal(Math.sign(shown - limit), Math.sign(distance - limit));
        const [pair] = distanceTrace([0, distance], limit);
        assert.equal(pair.close, distance < limit);
        assert.notEqual(pair.left, pair.right);
      },
    ),
    {
      examples: [
        [1000, -1],
        [1000, 0],
        [1000, 1],
        [0, 0],
      ],
    },
  );
});

test("HumanEval 嵌套括号从最外层边界还原，空格不会切断一组", () => {
  const tree = fc
    .array(fc.integer({ min: 1, max: 6 }), { maxLength: 6 })
    .map(
      (depths) =>
        "(" + depths.map((d) => "(".repeat(d) + ")".repeat(d)).join("") + ")",
    );
  fc.assert(
    fc.property(
      fc.array(tree, { minLength: 1 }),
      fc.nat(4),
      (groups, spaces) => {
        const text = groups.join(" ").split("").join(" ".repeat(spaces));
        const steps = bracketTrace(text);
        assert.deepEqual(steps.at(-1)?.groups, groups);
        assert.equal(
          steps.filter((step) => step.boundary).length,
          groups.length,
        );
      },
    ),
  );
});

test("HumanEval 首次负余额后停止，余额恰好归零仍继续计算", () => {
  fc.assert(
    fc.property(fc.array(fc.integer({ min: -4, max: 4 })), (values) => {
      const prefixes = values.map((_, i) =>
        values.slice(0, i + 1).reduce((a, b) => a + b, 0),
      );
      const stop = prefixes.findIndex((sum) => sum < 0);
      const steps = balanceTrace(values);
      assert.deepEqual(
        steps.map((step) => step.balance),
        prefixes.map((sum, i) => (stop >= 0 && i > stop ? null : sum)),
      );
    }),
  );
});

test("HumanEval 重复数值与插入标记可分别还原", () => {
  fc.assert(
    fc.property(
      fc.array(fc.integer({ min: -4, max: 4 })),
      fc.integer({ min: -4, max: 4 }),
      (values, delimiter) => {
        const tokens = insertionTokens(values, delimiter);
        assert.deepEqual(
          tokens.filter((token) => !token.inserted).map((token) => token.value),
          values,
        );
        assert.deepEqual(
          tokens.filter((token) => token.inserted).map((token) => token.value),
          Array(Math.max(0, values.length - 1)).fill(delimiter),
        );
        assert.ok(tokens.every((token, i) => token.inserted === (i % 2 === 1)));
      },
    ),
  );
});

test("GSM8K 只采首个答案标记，忽略千分位但保留前导零与小数精度", () => {
  const digits = fc
    .array(fc.integer({ min: 0, max: 9 }), { minLength: 1, maxLength: 6 })
    .map((parts) => parts.join(""));
  fc.assert(
    fc.property(
      digits,
      digits,
      digits,
      fc.boolean(),
      (whole, middle, fraction, negative) => {
        const sign = negative ? "-" : "";
        const text =
          "#### 无数字\n#### " +
          sign +
          whole +
          "," +
          middle +
          "." +
          fraction +
          "\n#### 999";
        assert.equal(
          extractGsm8kAnswer(text),
          sign + whole + middle + "." + fraction,
        );
      },
    ),
  );
});

test("ARC 同尺寸绘色保留键盘焦点，改变行列数才回到第一格", () => {
  fc.assert(
    fc.property(
      fc.integer({ min: 1, max: 29 }),
      fc.integer({ min: 1, max: 30 }),
      fc.nat(),
      (rows, columns, position) => {
        const grid = ref(
          Array.from({ length: rows }, () => Array<number>(columns).fill(0)),
        );
        const scope = effectScope();
        const cursor = scope.run(() => useArcGridCursor(() => grid.value))!;
        try {
          const index = position % (rows * columns);
          cursor.value = index;
          grid.value = grid.value.map((row) => row.map(() => 1));
          assert.equal(cursor.value, index);
          grid.value = [...grid.value, Array<number>(columns).fill(0)];
          assert.equal(cursor.value, 0);
        } finally {
          scope.stop();
        }
      },
    ),
  );
});
