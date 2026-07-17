# 学生提交 JSON 结构

## 顶层字段

| 字段 | 含义 |
|---|---|
| `schemaVersion` | JSON 数据结构版本 |
| `appVersion` | 学生端页面版本 |
| `exportType` | `draft` 或 `final` |
| `exportedAt` | 生成文件的 ISO 时间 |
| `assessment` | 任务包标识、任务数、人工评阅模式和顺序/冷冻规则 |
| `student` | 学生编号、选填显示名称、精力和环境 |
| `session` | 开始、保存、提交时间、总可见作答时间及当前冷冻状态 |
| `finalDeclaration` | 三项最终真实性与日志确认 |
| `finalNote` | 学生给评阅者的补充说明 |
| `monitorSummary` | 页面离开、粘贴和全屏退出汇总 |
| `tasks` | 八项任务的题目、答案、过程和附件 |
| `activityLog` | 按时间记录的过程事件 |
| `integrity` | 导出内容的 SHA-256 摘要及其边界说明 |

## `tasks[]`

每项任务包含：

- `id`、`title`、`mode`、`recommendedMinutes`；
- `promptText`：便于提交文件独立阅读的纯文本题目；
- `markedComplete`：学生是否主动标记完成；
- `answers`：该任务的结构化答案和通用过程反思；
- `process.activeMs`：页面可见且当前任务打开时的累计时间；
- `process.completedAt`：该题提交并永久转为只读的时间；
- `process.editBursts`：相隔三秒以上的输入段数量，不是按键数；
- `process.pasteCount`：闭卷任务粘贴次数；
- `process.hiddenCount`、`hiddenMs`：闭卷任务页面隐藏次数和累计时间；
- `attachments`：附件元数据与 `dataUrl`。

## 主要活动事件

| `type` | 含义 |
|---|---|
| `session_start` / `session_resume` | 新建或恢复浏览器草稿 |
| `planned_pause` | 学生主动结束本次作答并保留草稿 |
| `task_open` | 打开某项任务 |
| `task_submit_locked` | 学生不可撤回地提交本题，本题转为只读 |
| `cooldown_start` / `cooldown_end` | 30 分钟强制休息开始与下一题实际解锁 |
| `page_hidden` / `page_visible` | 闭卷任务页面隐藏与返回 |
| `interruption_explained` | 学生选择的离开原因和补充说明 |
| `window_blur_period` | 页面仍可见但窗口暂时失去焦点 |
| `paste_in_closed_task` | 闭卷回答框发生粘贴，只记录字符数，不记录剪贴板内容 |
| `fullscreen_enter` / `fullscreen_exit` | 进入或退出专注全屏 |
| `attachment_add` / `attachment_remove` | 附件变化 |
| `draft_export` | 学生下载草稿备份 |
| `final_confirm` | 学生完成最终确认 |

## 附件读取

附件位于 `tasks[].attachments[]`：

```json
{
  "name": "task5-audio.webm",
  "type": "audio/webm",
  "size": 1428576,
  "dataUrl": "data:audio/webm;base64,..."
}
```

人工处理程序可以从第一个逗号处分开 `dataUrl`，对逗号后的文本进行 Base64 解码。不要在普通文本预览中完整打印附件内容。

## 解释原则

- 页面隐藏不等同于查资料；应结合持续时间、学生说明和答案内容判断。
- 粘贴可能来自输入法、预先录入或辅助功能，不能自动判定违规。
- `activeMs` 是当前页面可见时间，不等于连续专注或真实认知投入。
- 冷冻期间不累计 `activeMs`；`cooldown_start` 和 `cooldown_end` 记录的是墙钟休息边界，关闭页面不会重置结束时间。
- `editBursts` 只用于区分一次粘贴式完成与多阶段修改，不能评价努力程度。
- 原始答案和附件优先于评分表，过程日志只提供背景。
