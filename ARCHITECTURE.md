# 架构

上游 doocs/md 29239cd 是 Vue 3、Pinia、CodeMirror 和 marked 的 pnpm 工作区。参考 situ2001/wechat-md 4d21a4e 的 src/components/CodemirrorEditor/LocalParseDialog.vue 将路径映射为 Blob URL 并替换 Markdown，EditorHeader/index.vue 对 DOM 选区执行 execCommand。两者均为 WTFPL v2。保留上游 LICENSE。

- apps/web/src 下 FileDropdown 通过 UI store 打开按需挂载的 ImportMarkdownDialog。LocalFolderImport 读取 webkitdirectory 和 File.text，创建独立文章。未来 ZIP 可提供等效文件列表。
- services/local-images/path.ts 解码并按文档目录规范化路径，区分大小写。盘符路径要求包含唯一的选中目录名。session.ts 用文章 ID 隔离文件索引，重复规范路径失效。只在渲染后处理 img，保留远程地址。对象 URL 按需生成，文章删除或会话替换时撤销，刷新失效。
- stores/render.ts 缓存包含会话版本。PreviewPanel 在输出节点外显示解码统计。services/export/clipboard.ts 等待预览、检查文章和缺图，原有样式内联完成后在副本解码并以 FileReader 读取原始字节。编辑器继续通过 ClipboardItem 写入 HTML 与纯文本，失败沿用选区复制。未改变原图床或全局过滤规则。

普通 Markdown 导入单独选择图片目录时，folder.ts 按解码后的路径从长到短查索引，同名冲突停止匹配。仅本地使用将勾选的文件按引用键注册到文章会话。

复制时按引用合计大小，超过 32 MiB 后以 20 MiB 除以引用数确定单图优化门槛。optimize.ts 逐张处理静态 PNG 和 JPEG，最大宽 1920、高 8192、800 万像素，仅采用更小的结果。透明图保留 PNG，跳过 GIF、WebP 和 APNG。优化后按引用累计超过 96 MiB 则中止，以控制内存。
