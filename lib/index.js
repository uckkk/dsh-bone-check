import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "骨密度筛查";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "bone_check",
    description: "骨密度筛查：按参数精确计算，返回健康建议（请遵医嘱）。",
    parameters: {"age":{"type":"number","description":"年龄，默认50"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const age = Number(a.age || 50);
  return { output: { age, advice: age >= 50 ? "建议骨密度检查（尤其女性绝经后）" : "补钙+维D+负重运动（预防）", note: "骨质疏松：绝经女性/50岁+查骨密度；预防=钙800-1000mg+维D+负重运动（快走/抗阻）。" } };
})(args),
  }));
}

export { apply, inject, name };
