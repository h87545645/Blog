<div align="center">

# 🎮 Tim's Dev Notes

**游戏开发 · 引擎实践 · 工程工具 · 算法与技术随笔**

> Stay hungry. Stay foolish. 把踩过的坑，整理成下一次能复用的经验。

[📚 按主题阅读](#-知识地图) · [🧰 实用工具](#-实用工具与代码) · [🗒️ 更新说明](#-关于这些笔记)

</div>

---

## 👋 关于这个仓库

这里记录了我在 **Cocos Creator、Unity、游戏发布、图形渲染、算法和工程实践** 中的学习与排错经验。

内容既包括可运行的工具代码，也包括早期学习笔记。与其追求篇篇完整，我更希望它们能帮助自己和其他开发者快速定位问题、找到思路。文章会尽可能注明使用场景与适用版本；**早期文章不应直接视为最新 SDK、应用商店或平台政策指南**。

## 🚀 从这里开始

| 方向 | 推荐入口 | 能学到什么 |
| --- | --- | --- |
| 🎮 **Cocos Creator** | [编辑器扩展与资源检查](./cocos-creator/cocos-creator扩展编辑器.md) | Bundle 资源引用检查、Editor API、工具制作 |
| 🕹️ **Unity / ET** | [ET 7.0 学习记录](./unity3d/Unity_ET框架7.0_Learn.md) | 框架结构、使用与踩坑 |
| ✨ **Shader** | [Shader 入门](./shader/shader入门.md) | 从概念到 Unity 中的使用 |
| 🧩 **算法** | [DFS 与 BFS](./algorithm/DFS&BFS.md) · [动态规划](./algorithm/Dynamic%20programming%20动态规划.md) | 常见算法思想与笔记 |
| 🏗️ **设计模式** | [用状态模式实现角色行为](./design-pattern/README.md) | 游戏角色状态解耦及 C# 示例 |
| 📦 **游戏发布** | [Google Play 上架笔记](./game-publish-record/Google%20Play.md) · [TapTap](./game-publish-record/TapTap上架.md) | 历史上架问题与处理记录 |

## 🗺️ 知识地图

### 游戏引擎与图形

- **Cocos Creator**
  - [编辑器扩展：检查非法资源、生成资源配置](./cocos-creator/cocos-creator扩展编辑器.md)
  - [Camera 截图](./cocos-creator/cococ-creator%20利用camera截图.md)
  - [Spine 编辑器预览](./cocos-creator/creator%20spine%20preview.md)
  - [相机渲染 cullingMask 技巧](./cocos-creator/cocos设置相机渲染cullingMask技巧.md)
  - [事件冒泡与穿透](./cocos-creator/cocos事件冒泡穿透.md)
- **Unity / ET Framework**
  - [ET 7.0 学习记录](./unity3d/Unity_ET框架7.0_Learn.md)
  - [ET 框架文件夹结构](./unity3d/ET框架文件夹结构.md)
  - [Job System](./unity3d/unity3d-JobSystem.md)
  - [Unity 发布微信小游戏](./unity3d/Unity发布微信小游戏.md)
  - [TextMeshPro 踩坑](./unity3d/记录一个使用TextMeshPro的坑.md)
  - [UI 灰度 Shader](./unity3d/Shader%20UIGray.md)
  - [Unity Gizmos 工具](./unity3d/Gizmos.md)
  - [UI 事件监听](./unity3d/UGUIEventListener.md)
  - [虚拟摇杆](./unity3d/ScrollRocker.md)
  - [错误日志捕获](./unity3d/DebugLogWindow.md)
- **图形渲染**
  - [Shader 基础](./shader/shader入门.md)

### 算法、数据结构与设计模式

| 算法 | 数据结构 | 设计 |
| --- | --- | --- |
| [DFS / BFS](./algorithm/DFS&BFS.md) | [Trie 字典树](./data-structure/字典树.md) | [状态模式 / FSM](./design-pattern/README.md) |
| [动态规划](./algorithm/Dynamic%20programming%20动态规划.md) | [跳表 Skip List](./data-structure/跳表%20SkipList.md) | [C# 开发经验](./c%23/c%23经验总结.md) |
| [贪心算法](./algorithm/贪心算法.md) | [优先级队列](./data-structure/优先级队列PriorityQueue.md) | [LeetCode 笔记仓库](https://github.com/h87545645/leetcode_note) |
| [选择排序](./algorithm/选择排序.md) | [SortedDictionary](./data-structure/SortedDictionary.md) | [Tuple 元组](./data-structure/c%23%20元组%20Tuple.md) |

### 发布、服务器与开发效率

- [Google Play 上架记录](./game-publish-record/Google%20Play.md) / [TapTap 上架](./game-publish-record/TapTap上架.md)
- [Linux 云服务器踩坑](./Linux云服务器/Linux云服务器踩坑.md) / [ET7 服务器部署](./Linux云服务器/ET7%20部署云服务器.md)
- [Git 常用技巧](./git/git.md)
- [一些游戏创意与想法](./ideas/ideas.md)

## 🧰 实用工具与代码

这些目录不仅是文章，也包含可参考的实现或编辑器扩展：

| 工具 / 示例 | 入口 | 说明 |
| --- | --- | --- |
| Bundle 资源检查 | [check-unused-invaild-res](./cocos-creator/编辑器扩展/check-unused-invaild-res) | 检查 Bundle 之间的不合理资源引用 |
| Cocos 编辑器工具集 | [client-tools](./cocos-creator/编辑器扩展/client-tools) | 资源配置、编辑器相关脚本及模板 |
| 状态模式 C# 示例 | [example-code](./design-pattern/example-code) | 将角色站立、蓄力、跳跃等状态拆分 |
| Cocos 拖拽吸附辅助 | [DragAttachHelper.ts](./cocos-creator/DragAttachHelper.ts) | TypeScript 工具源码 |
| Camera 截图辅助 | [SnapShot.ts](./cocos-creator/SnapShot.ts) | TypeScript 工具源码 |

其他独立项目：[PaperPlaneAnim](https://github.com/h87545645/PaperPlaneAnim) · [UIScrollPullView](https://github.com/h87545645/UIScrollPullView) · [tabButtonGroup](https://github.com/h87545645/tabButtonGroup)

## 📝 阅读与贡献约定

- **版本先行**：优先留意文章中的记录时间、引擎与 SDK 版本。
- **历史内容保留**：旧方案用于理解当时的问题，不保证在当前工具链或平台政策下仍适用。
- **优先可复现**：新笔记建议包含环境、现象、原因、解决方案与验证方法。
- **路径保持稳定**：为尽量避免旧外链失效，本轮整理主要改进导航，不批量移动或删除原文。
- **问题与纠错**：如发现失效链接、版本差异或错误，欢迎在仓库提交 Issue。

## 📌 关于这些笔记

这是持续更新的个人开发知识库，不是官方文档。涉及应用商店审核、SDK 集成、安全或线上部署时，请以最新官方文档为准。

> **整理不等于重写历史。** 保留探索过程，让经验更容易被检索和复用。
