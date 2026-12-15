# 个人 Agent 协作模板

[English Version](README.md)

这是一个面向个人和小型全栈项目的轻量文档与校验脚手架，适用于需求频繁变化的开发过程。它让人类与 AI 共享持久化需求、当前设计与架构、独立评审的 Plan、真实验证、关闭证据和每日开发记录，而不引入重量级流程。

本模板不是应用生成器，也不限定前端、后端、数据库、包管理器或部署技术栈。

## 核心契约

1. 需要持久保留的原始材料放入 `docs/input/`。
2. 澄清歧义，在 `docs/requirements/<topic>/vNNN.md` 编写自包含需求版本。
3. 人工确认后激活版本，并从 `docs/requirements/README.md` 链接 exact 文件。已确认范围变化时创建新版本，旧正文保持不变。
4. 在 `docs/design/` 维护当前应用行为，在 `docs/architecture/` 维护当前技术结构。
5. 达到规划触发条件时，创建绑定 exact 需求版本的 flat dated Plan。
6. 经过独立草稿评审、独立执行、真实验证，再由不同于草稿评审者和执行者的独立审计者关闭。
7. 每个实际开发日更新 owner docs 和 `docs/logs/{year}/{month}-{day}.md`。

不需要自主运行器。独立 helper 可校验需求版本、Plan 绑定、receipt、角色独立性和验证证据，不要求 Git 元数据。

## 复制与初始化

阅读唯一的复制/初始化权威文档 **`template/START-HERE-after-copy.md`**。把 `template/` 的全部内容（包括 `.agents/`、`.githooks/` 和 `.gitignore`）直接复制到已有目标项目根目录，不要创建嵌套 `template/`，也不要复制 source tests、CI、真实 requirements、Plans、logs 或 bug notes。

仓库不再提供安装器、manifest、profile 参数、origin 元数据、drift 检查、自动升级或替代安装脚本。报告所有目标冲突并保留原有字节；继续复制非冲突内容。已有 `.gitignore` 只补充缺失的 `.env`、`_tmp/`、`tmp/`，不重写原有内容。

frontend 与 java 技能货架作为静态可选参考内容完整提供，不分发 `.pi` 镜像。

## 首次开发

1. 按复制后的 `START-HERE-after-copy.md` 替换占位符并创建 Plan/log/audit 位置。
2. 在 `docs/context/project-context.md` 填写项目身份、技术栈和真实验证命令。占位命令不能支持成功声明。
3. 填写 `docs/context/codebase-map.md`，调整 `docs/context/ai-autonomy-policy.md`，不得削弱独立接受要求。
4. 从 `docs/requirements/requirement-template.md` 创建首个需求，人工确认后添加 exact active 索引行。
5. 遵循 `docs/guides/application-development-workflow.md` 和 `docs/guides/plan-authoring-and-execution.md`。

直接运行复制后的 `tools/` 校验器。仓库提供可选 pre-commit hook 作为额外检查；需求与 Plan 校验及关闭不依赖 Git 初始化、提交或 hook。

## 复制内容

- `AGENTS.md` 与 `docs/index.md`：Agent 操作契约和路由器。
- `docs/context/`：身份、验证、autonomy 和 codebase map。
- `docs/requirements/`：active 版本索引和需求骨架，不包含 source 真实需求。
- `docs/design/` 与 `docs/architecture/`：owner-doc 骨架。
- `docs/guides/`：需求、Plan、审计、日志、测试和维护方法。
- `docs/plans/`、`docs/audits/`、`docs/logs/`：执行与证据位置。
- `docs/skills/` 与 `.agents/skills/`：可复用方法和操作技能。
- `tools/`：需求/Plan 校验器、文档守卫与 vendored YAML。
- `.gitignore` 与 `.githooks/pre-commit`：本地忽略项和可选 hook。

## 源仓库边界

本仓库包含完整 consumer template、真实 source 记录、回归测试以及 CI/release 资产。Consumer guides、skills 和 validators 只在 `template/` 保留 canonical 副本。Source-only 验证和真实执行记录不会复制到 consumer。

分发契约见 `docs/architecture/template-vs-realproject-boundary.md`，source 与复制后 helper 命令见 `tools/README.md`。

## 开发原则

- 一个事实只有一个 owner 文档。
- 已确认的需求历史不可变。
- 小型低风险修改可走文档化 no-plan 路径；契约和跨表面变更不可以。
- 独立评审与关闭不能由自我接受替代。
- 验证报告记录真实命令、退出码、测试计数和范围。
- 保留的需求历史与当前记录保持完整；当前指导原地更新。

## 许可证

MIT
