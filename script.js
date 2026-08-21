const tests = {
  standard: {
    status: "通过",
    title: "每日巡场到飞书沉淀",
    summary: "3 个关键词共获得 15 条公开结果，筛选 3 条候选，完成 1 条拆解和 3 条选题，写入飞书 4 张业务表。",
    input: "3 个关键词；每词取 5 条；筛 3 条；拆 1 条；出 3 条选题。",
    process: "EXA 搜索、Firecrawl 抓取、DuckDB 去重、lark-cli 写入与读回。",
    output: "今日巡场 3 条、候选 3 条、拆解 1 条、选题 3 条，全部待人工确认。",
    partial: false
  },
  edge: {
    status: "通过",
    title: "缺来源、重复任务与重复链接",
    summary: "真实客户原话不足时标记待验证；重复任务先读回已有记录；相同 URL 二次写入被去重。",
    input: "没有真实客户聊天原话；重复发送同一任务；重复提交相同来源 URL。",
    process: "检查来源字段、读取飞书存储端、DuckDB 主键冲突处理、复用已落盘抓取。",
    output: "没有虚构客户原话，没有重复编号，没有为了证明工作而重复消耗搜索额度。",
    partial: false
  },
  business: {
    status: "人工验收通过",
    title: "NO.002 拆解到 NO.004 脚本",
    summary: "完成 22 字段拆解、3 条候选选题和 18 字段脚本初稿，再根据人工反馈删除假现场并调整真实拍摄载体。",
    input: "只处理 NO.002，补齐 10 项拆解，新增 3 条选题，确认 NO.004 后进入脚本。",
    process: "飞书读回、三选题评估、脚本落库、晓婷退回不真实分镜、改为办公室电子手写屏。",
    output: "研究、拆解、选题和脚本闭环通过；状态仍待确认，未制作、未发布。",
    partial: false
  }
};

const buttons = document.querySelectorAll("[data-test]");
const panel = document.querySelector("#test-panel");
const title = document.querySelector("#test-title");
const summary = document.querySelector("#test-summary");
const input = document.querySelector("#test-input");
const process = document.querySelector("#test-process");
const output = document.querySelector("#test-output");
const status = panel.querySelector(".status");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const test = tests[button.dataset.test];

    buttons.forEach((item) => item.setAttribute("aria-selected", String(item === button)));
    title.textContent = test.title;
    summary.textContent = test.summary;
    input.textContent = test.input;
    process.textContent = test.process;
    output.textContent = test.output;
    status.textContent = test.status;
    status.className = `status ${test.partial ? "partial" : "passed"}`;
  });
});
