import{n as e}from"./md-rolldown-runtime-9C0vUP4u.js";import{a as t,c as n,d as r,f as i,h as a,l as o,m as s,o as c,s as l}from"./md-storage-BysDfDso.js";import{n as u,r as d}from"./md-translate-mGUCN79p.js";import{H as f,R as p,U as m,_t as h,ht as g,n as _,nt as v,v as y}from"./md-vendor_vue-ZYaanVmS.js";import{n as b}from"./md-editor-BCD8JCWJ.js";function x(e){let t=[];for(let n of e.replace(/\\/g,`/`).split(`/`))if(n&&n!==`.`){if(n===`..`){if(!t.length)return null;t.pop()}else t.push(n.normalize(`NFC`))}return t.join(`/`)||null}function S(e){let t=e.trim();return/^[a-z]:[\\/]/i.test(t)||!!t&&!/^(?:[a-z][a-z\d+.-]*:|[/\\#])/i.test(t)}function C(e,t){if(!S(t))return null;let n=t.trim().split(/[?#]/,1)[0],r;try{r=decodeURIComponent(n)}catch{r=n}if(!S(r)||/\p{Cc}/u.test(r))return null;let i=e.replace(/\\/g,`/`).split(`/`).slice(0,-1).join(`/`);if(/^[a-z]:[\\/]/i.test(r)){let t=r.replace(/\\/g,`/`).split(`/`),n=e.split(`/`)[0],i=t.indexOf(n);return i<1||i!==t.lastIndexOf(n)||t.includes(`..`)?null:x(t.slice(i).join(`/`))}let a=x(`${i}/${r}`),o=e.split(`/`)[0].normalize(`NFC`);return a&&a.startsWith(`${o}/`)?a:null}var w={png:`image/png`,jpg:`image/jpeg`,jpeg:`image/jpeg`,gif:`image/gif`,webp:`image/webp`};function T(e){let t=e.split(`.`).pop()?.toLowerCase()??``;return Object.keys(w).includes(t)?w[t]:void 0}function E(e){let t=e.trim().replace(/^<(.+)>$/,`$1`).split(/[?#]/,1)[0];try{t=decodeURIComponent(t)}catch{}return t.replace(/\\/g,`/`).normalize(`NFC`).replace(/^(?:\.{1,2}\/)+/,``)}function D(e){let t=new Map;for(let n of e){let e=x(n.webkitRelativePath||n.name);if(!e||!n.size||!(n.type.startsWith(`image/`)||/\.(?:png|jpe?g|webp|gif|bmp|svg|avif)$/i.test(e)))continue;let r=e.toLowerCase().split(`/`);for(;r.length;){let e=r.join(`/`);t.set(e,t.has(e)?null:n),r.shift()}}return e=>{if(!S(e))return;let n=E(e).toLowerCase().split(`/`);for(;n.length;){let e=n.join(`/`);if(t.has(e))return t.get(e);n.shift()}}}async function O(e){let t=new DataView(await e.slice(0,65536).arrayBuffer());if(t.byteLength<8||t.getUint32(0)!==0x89504e47)return!1;for(let e=8;e+8<=t.byteLength;e+=12+t.getUint32(e)){let n=t.getUint32(e+4);if(n===0x6163544c)return!1;if(n===0x49444154)return!0}return!1}async function k(e,t,n,r){if(t.size<=r||n!==`image/jpeg`&&n!==`image/png`||n===`image/png`&&!await O(t))return;let i=document.createElement(`canvas`),{naturalWidth:a,naturalHeight:o}=e,s=Math.min(1,1920/a,8192/o,Math.sqrt(8e6/(a*o)));i.width=Math.max(1,Math.round(a*s)),i.height=Math.max(1,Math.round(o*s));try{let r=i.getContext(`2d`);if(!r)return;r.imageSmoothingQuality=`high`,r.drawImage(e,0,0,i.width,i.height);let a=n===`image/png`&&r.getImageData(0,0,i.width,i.height).data.some((e,t)=>t%4==3&&e!==255)?`image/png`:`image/jpeg`,o=await new Promise(e=>i.toBlob(e,a,.92));return o&&o.size<t.size?o:void 0}finally{i.width=i.height=0}}var A=new Map,j=0;function M(e){let t=A.get(e);if(t){for(let e of t.files.values())e.url&&URL.revokeObjectURL(e.url);A.delete(e)}}function N(e){for(let t of A.keys())e.includes(t)||M(t)}function P(e,t,n){let r=new Map,i=new Set;for(let e of n){let t=x(e.webkitRelativePath),n=t&&T(t);t&&n&&e.size&&(r.has(t)&&(r.delete(t),i.add(t)),i.has(t)||r.set(t,{file:e,mime:n}))}M(e),A.set(e,{markdownPath:t,files:r,revision:++j})}function F(e,t){let n=new Map;for(let[e,r]of t){let t=T(r.name);t&&n.set(e,{file:r,mime:t})}M(e),A.set(e,{markdownPath:``,files:n,revision:++j})}function I(e){return A.get(e)?.revision??0}function L(e,t){let n=A.get(t);if(!n)return{html:e,report:null};let r=document.createElement(`template`);r.innerHTML=e;let i=g({pending:0,failed:[],matched:0,missing:[]});return r.content.querySelectorAll(`img[src]`).forEach(e=>{let t=e.getAttribute(`src`)??``;if(!S(t))return;let r=n.markdownPath?C(n.markdownPath,t):E(t),a=r?n.files.get(r):void 0;a?(a.url??=URL.createObjectURL(new Blob([a.file],{type:a.mime})),e.setAttribute(`src`,a.url),e.removeAttribute(`srcset`),i.matched++,i.pending++,z(a.url).catch(()=>i.failed.push(`${t}（解码失败）`)).finally(()=>i.pending--)):(i.missing.push(t+(r?`（未找到、路径重复、格式不支持或文件为空）`:`（路径无效或超出目录）`)),e.removeAttribute(`src`),e.removeAttribute(`srcset`))}),{html:r.innerHTML,report:i}}function R(e){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>typeof r.result==`string`?t(r.result):n(Error(`图片读取失败`)),r.onerror=()=>n(r.error??Error(`图片读取失败`)),r.onabort=()=>n(Error(`图片读取取消`)),r.readAsDataURL(e)})}async function z(e){let t=new Image;return t.src=e,await t.decode(),t}async function B(e,t){let n=A.get(t);if(!n)return;let r=new Map;for(let e of n.files.values())e.url&&r.set(e.url,e);let i=Array.from(e.querySelectorAll(`img[src]`)).flatMap(e=>{let t=r.get(e.getAttribute(`src`)??``);return t?[{img:e,asset:t}]:[]}),a=i.reduce((e,t)=>e+t.asset.file.size,0),o=a>33554432?20971520/i.length:1/0,s=new Map,c=0;for(let{img:e,asset:t}of i){let n=s.get(t),r;if(n||(r=await k(await z(t.url).catch(()=>{throw Error(`本地图片无法解码：${t.file.name}`)}),t.file,t.mime,o).catch(()=>void 0)??new Blob([t.file],{type:t.mime})),c+=n?.size??r.size,c>0x6000000)throw Error(`优化后图片仍超过 96 MiB，请拆分文章或缩小大图后再复制`);n||(n={url:await R(r),size:r.size},s.set(t,n)),e.setAttribute(`src`,n.url),e.removeAttribute(`srcset`)}return c<a}var V={"zh-CN":`# 探索 Markdown 的奇妙世界\r
\r
欢迎来到 Markdown 的奇妙世界！无论你是写作爱好者、开发者、博主，还是想要简单记录点什么的人，Markdown 都能成为你新的好伙伴。它不仅让写作变得简单明了，还能轻松地将内容转化为漂亮的网页格式。今天，我们将全面探讨 Markdown 的基础和进阶语法，让你在这个过程中充分享受写作的乐趣！\r
\r
Markdown 是一种轻量级标记语言，用于格式化纯文本。它以简单、直观的语法而著称，可以快速地生成 HTML。Markdown 是写作与代码的完美结合，既简单又强大。\r
\r
## Markdown 基础语法\r
\r
### 1. 标题：让你的内容层次分明\r
\r
用 \`#\` 号来创建标题。标题从 \`#\` 开始，\`#\` 的数量表示标题的级别。\r
\r
\`\`\`markdown\r
# 一级标题\r
\r
## 二级标题\r
\r
### 三级标题\r
\r
#### 四级标题\r
\`\`\`\r
\r
以上代码将渲染出一组层次分明的标题，使你的内容井井有条。\r
\r
### 2. 段落与换行：自然流畅\r
\r
Markdown 中的段落就是一行接一行的文本。要创建新段落，只需在两行文本之间空一行。\r
\r
### 3. 字体样式：强调你的文字\r
\r
- **粗体**：用两个星号或下划线包裹文字，如 \`**粗体**\` 或 \`__粗体__\`。\r
- _斜体_：用一个星号或下划线包裹文字，如 \`*斜体*\` 或 \`_斜体_\`。\r
- ~~删除线~~：用两个波浪线包裹文字，如 \`~~删除线~~\`。\r
- ==高亮==：用两个等号包裹文字，如 \`==高亮==\`。\r
- ++下划线++：用两个加号包裹文字，如 \`++下划线++\`。\r
- ~波浪线~：用一个波浪线包裹文字，如 \`~波浪线~\`。\r
\r
这些简单的标记可以让你的内容更有层次感和重点突出。\r
\r
### 4. 列表：整洁有序\r
\r
- **无序列表**：用 \`-\`、\`*\` 或 \`+\` 加空格开始一行。\r
- **有序列表**：使用数字加点号（\`1.\`、\`2.\`）开始一行。\r
\r
在列表中嵌套其他内容？只需缩进即可实现嵌套效果。\r
\r
- 无序列表项 1\r
  1. 嵌套有序列表项 1\r
  2. 嵌套有序列表项 2\r
- 无序列表项 2\r
\r
1. 有序列表项 1\r
2. 有序列表项 2\r
\r
### 5. 链接与图片：丰富内容\r
\r
- **链接**：用方括号和圆括号创建链接 \`[显示文本](链接地址)\`。\r
- **图片**：和链接类似，只需在前面加上 \`!\`，如 \`![描述文本](图片链接)\`。\r
\r
[访问 Doocs](https://github.com/doocs)\r
\r
![doocs](https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/logo-2.png)\r
\r
轻松实现富媒体内容展示！\r
\r
> 因微信公众号平台不支持除公众号内容以外的链接，故其他平台的链接，会呈现链接样式但无法点击跳转。\r
\r
> 对于这些链接请注意明文书写，或点击左上角「格式->微信外链接转底部引用」开启引用，这样就可以在底部观察到链接指向。\r
\r
另外，使用 \`<![alt](url),![alt](url)>\` 语法可以创建横屏滑动幻灯片，支持微信公众号平台。建议使用相似尺寸的图片以获得最佳显示效果。\r
\r
### 6. 引用：引用名言或引人深思的句子\r
\r
使用 \`>\` 来创建引用，只需在文本前面加上它。多层引用？在前一层 \`>\` 后再加一个就行。\r
\r
> 这是一个引用\r
>\r
> > 这是一个嵌套引用\r
\r
这让你的引用更加富有层次感。\r
\r
### 7. 代码块：展示你的代码\r
\r
- **行内代码**：用反引号包裹，如 \`code\`。\r
- **代码块**：用三个反引号包裹，并指定语言，如：\r
\r
\`\`\`js\r
console.log(\`Hello, Doocs!\`)\r
\`\`\`\r
\r
语法高亮让你的代码更易读。\r
\r
### 8. 分割线：分割内容\r
\r
用三个或更多的 \`-\`、\`*\` 或 \`_\` 来创建分割线。\r
\r
---\r
\r
为你的内容添加视觉分隔。\r
\r
### 9. 表格：清晰展示数据\r
\r
Markdown 支持简单的表格，用 \`|\` 和 \`-\` 分隔单元格和表头。\r
\r
| 项目人员                                    | 邮箱                   | 微信号       |\r
| ------------------------------------------- | ---------------------- | ------------ |\r
| [yanglbme](https://github.com/yanglbme)     | contact@yanglibin.info | YLB0109      |\r
| [YangFong](https://github.com/YangFong)     | yangfong2022@gmail.com | yq2419731931 |\r
\r
这样的表格让数据展示更为清爽！\r
\r
> 手动编写标记太麻烦？我们提供了便捷方式。左上方点击「编辑->插入表格」，即可快速实现表格渲染。\r
\r
### 10. 目录：自动生成文档导航\r
\r
在文档中单独一行写入 \`[TOC]\`，即可根据文档标题自动生成层级目录，方便读者快速跳转。\r
\r
\`\`\`markdown\r
[TOC]\r
\`\`\`\r
\r
> 一级标题（\`#\`）不会出现在目录中，目录锚点根据标题在文档中的位置自动生成。\r
\r
## Markdown 进阶技巧\r
\r
### 1. LaTeX 公式：完美展示数学表达式\r
\r
Markdown 允许嵌入 LaTeX 语法展示数学公式：\r
\r
- **行内公式**：用 \`$\` 包裹公式，如 $E = mc^2$。\r
- **块级公式**：用 \`$$\` 包裹公式，如：\r
\r
$$\r
\\begin{aligned}\r
d_{i, j} &\\leftarrow d_{i, j} + 1 \\\\\r
d_{i, y + 1} &\\leftarrow d_{i, y + 1} - 1 \\\\\r
d_{x + 1, j} &\\leftarrow d_{x + 1, j} - 1 \\\\\r
d_{x + 1, y + 1} &\\leftarrow d_{x + 1, y + 1} + 1\r
\\end{aligned}\r
$$\r
\r
现在还支持 **LaTeX 标准格式**：\r
\r
- **行内公式**：用 \`\\(...\\)\` 包裹公式，如 \\(x^2 + y^2 = z^2\\)。\r
- **块级公式**：用 \`\\[...\\]\` 包裹公式，如：\r
\r
\\[\r
\\int\\_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}\r
\\]\r
\r
混合使用示例：传统格式 $a + b = c$ 和 LaTeX 格式 \\(d + e = f\\) 可以在同一段落中共存。\r
\r
1. 列表内块公式 1\r
\r
$$\r
\\chi^2 = \\sum \\frac{(O - E)^2}{E}\r
$$\r
\r
2. 列表内块公式 2\r
\r
$$\r
\\chi^2 = \\sum \\frac{(|O - E| - 0.5)^2}{E}\r
$$\r
\r
这是展示复杂数学表达的利器！\r
\r
> [!TIP]\r
> 预览区域的 LaTeX 公式支持点击编辑，点击后弹出公式编辑器，内置常用公式库，可快速完成公式修改。\r
\r
### 2. Mermaid 流程图：可视化流程\r
\r
Mermaid 是强大的可视化工具，可以在 Markdown 中创建流程图、时序图等。\r
\r
\`\`\`mermaid\r
graph LR\r
  A[GraphCommand] --> B[update]\r
  A --> C[goto]\r
  A --> D[send]\r
\r
  B --> B1[更新状态]\r
  C --> C1[流程控制]\r
  D --> D1[消息传递]\r
\`\`\`\r
\r
\`\`\`mermaid\r
graph TD;\r
  A-->B;\r
  A-->C;\r
  B-->D;\r
  C-->D;\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title Key elements in Product X\r
  "Calcium" : 42.96\r
  "Potassium" : 50.05\r
  "Magnesium" : 10.01\r
  "Iron" : 5\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title 为什么总是宅在家里？\r
  "喜欢宅" : 45\r
  "天气太热" : 70\r
  "穷" : 500\r
  "没人约" : 95\r
\`\`\`\r
\r
这种方式不仅能直观展示流程，还能提升文档的专业性。\r
\r
> 更多用法，参见：[Mermaid User Guide](https://mermaid.js.org/intro/getting-started.html)。\r
\r
### 3. PlantUML 流程图：可视化流程\r
\r
PlantUML 是强大的可视化工具，可以在 Markdown 中创建流程图、时序图等。\r
\r
\`\`\`plantuml\r
@startuml\r
participant Participant as Foo\r
actor       Actor       as Foo1\r
boundary    Boundary    as Foo2\r
control     Control     as Foo3\r
entity      Entity      as Foo4\r
database    Database    as Foo5\r
collections Collections as Foo6\r
queue       Queue       as Foo7\r
Foo -> Foo1 : To actor\r
Foo -> Foo2 : To boundary\r
Foo -> Foo3 : To control\r
Foo -> Foo4 : To entity\r
Foo -> Foo5 : To database\r
Foo -> Foo6 : To collections\r
Foo -> Foo7: To queue\r
@enduml\r
\`\`\`\r
\r
> 更多用法，参见：[PlantUML 主页](https://plantuml.com/zh/)。\r
\r
### 4. Infographic 信息图：可视化数据\r
\r
新一代信息图可视化引擎，让文字信息栩栩如生！\r
\r
\`\`\`infographic\r
infographic list-row-horizontal-icon-arrow\r
data\r
  title 客户增长引擎\r
  desc 多渠道触达与复购提升\r
  items\r
    - label 线索获取\r
      value 18.6\r
      desc 渠道投放与内容获客\r
      icon rocket-launch\r
    - label 转化提效\r
      value 12.4\r
      desc 线索评分与自动跟进\r
      icon progress-check\r
    - label 复购提升\r
      value 9.8\r
      desc 会员体系与权益运营\r
      icon account-sync\r
    - label 口碑传播\r
      value 6.2\r
      desc 社群激励与推荐裂变\r
      icon account-group\r
\`\`\`\r
\r
> 更多用法，参见：[AntV Infographic Gallery](https://infographic.antv.vision/gallery)。\r
\r
### 5. Ruby 注音：注音标注\r
\r
支持两种格式：\r
\r
\`\`\`md\r
1. [文字]{注音}\r
2. [文字]^(注音)\r
\`\`\`\r
\r
渲染效果如下：\r
\r
[你好]{nǐ hǎo} [世界]{shì jiè}\r
\r
支持四种分隔符： \`・\`（中点）、\`．\` (全角句点)、\`。\` (中文句号)、\`-\` (英文减号)\r
\r
示例：\r
\r
\`\`\`md\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\`\`\`\r
\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\r
当字符串数量与分隔符数量不匹配时，会自动匹配到最合适的分隔符。\r
\r
\`\`\`md\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\`\`\`\r
\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\r
### 6. 警告块与环境：突出重点内容\r
\r
使用 \`> [!类型]\` 或 \`::: 类型 ... :::\` 语法即可创建带样式的警告块。类型后还能跟一个**自定义标题**，正文支持完整的 Markdown 与公式。\r
\r
常用的提示类型：\r
\r
> [!NOTE]\r
> 提醒读者即使在快速浏览时也应留意的信息。\r
\r
> [!TIP]\r
> 帮助读者更顺利完成操作的小技巧。\r
\r
> [!IMPORTANT] 上线前必读\r
> 类型后可以跟自定义标题，覆盖默认标题。\r
\r
> [!WARNING]\r
> 需要立即引起注意的关键内容。\r
\r
也可以使用 \`:::\` 容器语法，效果相同：\r
\r
::: tip\r
这是一个使用容器语法的提示框。\r
:::\r
\r
还内置了定理、引理、定义等**学术环境**，正文可直接书写公式：\r
\r
::: theorem 勾股定理\r
在直角三角形中，斜边的平方等于两条直角边的平方和：$a^2 + b^2 = c^2$。\r
:::\r
\r
::: definition\r
若对任意 $\\varepsilon > 0$，存在 $\\delta > 0$，使得 $0 < |x - a| < \\delta$ 时有 $|f(x) - L| < \\varepsilon$，则称 $\\lim_{x \\to a} f(x) = L$。\r
:::\r
\r
::: proof\r
由上述定义直接可得，证毕。\r
:::\r
\r
类型名称可以是**任意文字**（包括中文），未匹配到内置样式时会使用统一的默认样式，并以名称作为标题：\r
\r
::: 推论\r
任意名称都会渲染成一个带标题的方框。\r
:::\r
\r
## 结语\r
\r
Markdown 是一种简单、强大且易于掌握的标记语言，通过学习基础和进阶语法，你可以快速创作内容并有效传达信息。无论是技术文档、个人博客还是项目说明，Markdown 都是你的得力助手。希望这篇内容能够带你全面了解 Markdown 的潜力，让你的写作更加丰富多彩！\r
\r
现在，拿起 Markdown 编辑器，开始创作吧！探索 Markdown 的世界，你会发现它远比想象中更精彩！\r
\r
### 推荐阅读\r
\r
- [阿里又一个 20k+ stars 开源项目诞生，恭喜 fastjson！](https://mp.weixin.qq.com/s/RNKDCK2KoyeuMeEs6GUrow)\r
- [刷掉 90% 候选人的互联网大厂海量数据面试题（附题解 + 方法总结）](https://mp.weixin.qq.com/s/rjGqxUvrEqJNlo09GrT1Dw)\r
- [好用！期待已久的文本块功能究竟如何在 Java 13 中发挥作用？](https://mp.weixin.qq.com/s/kalGv5T8AZGxTnLHr2wDsA)\r
- [2019 GitHub 开源贡献排行榜新鲜出炉！微软谷歌领头，阿里跻身前 12！](https://mp.weixin.qq.com/s/_q812aGD1b9QvZ2WFI0Qgw)\r
\r
---\r
\r
<center>\r
    <img src="https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/1648303220922-7e14aefa-816e-44c1-8604-ade709ca1c69.png" alt="qr code" style="width: 100px;">\r
</center>\r
`,"zh-TW":`# 探索 Markdown 的奇妙世界\r
\r
歡迎來到 Markdown 的奇妙世界！無論你是寫作愛好者、開發者、部落客，還是想要簡單記錄點什麼的人，Markdown 都能成為你新的好夥伴。它不僅讓寫作變得簡單明瞭，還能輕鬆地將內容轉化為漂亮的網頁格式。今天，我們將全面探討 Markdown 的基礎和進階語法，讓你在這個過程中充分享受寫作的樂趣！\r
\r
Markdown 是一種輕量級標記語言，用於格式化純文字。它以簡單、直觀的語法而著稱，可以快速地產生 HTML。Markdown 是寫作與程式碼的完美結合，既簡單又強大。\r
\r
## Markdown 基礎語法\r
\r
### 1. 標題：讓你的內容層次分明\r
\r
用 \`#\` 號來建立標題。標題從 \`#\` 開始，\`#\` 的數量表示標題的級別。\r
\r
\`\`\`markdown\r
# 一級標題\r
\r
## 二級標題\r
\r
### 三級標題\r
\r
#### 四級標題\r
\`\`\`\r
\r
以上程式碼將渲染出一組層次分明的標題，使你的內容井井有條。\r
\r
### 2. 段落與換行：自然流暢\r
\r
Markdown 中的段落就是一行接一行的文字。要建立新段落，只需在兩行文字之間空一行。\r
\r
### 3. 字體樣式：強調你的文字\r
\r
- **粗體**：用兩個星號或底線包裹文字，如 \`**粗體**\` 或 \`__粗體__\`。\r
- _斜體_：用一個星號或底線包裹文字，如 \`*斜體*\` 或 \`_斜體_\`。\r
- ~~刪除線~~：用兩個波浪線包裹文字，如 \`~~刪除線~~\`。\r
- ==醒目提示==：用兩個等號包裹文字，如 \`==醒目提示==\`。\r
- ++底線++：用兩個加號包裹文字，如 \`++底線++\`。\r
- ~波浪線~：用一個波浪線包裹文字，如 \`~波浪線~\`。\r
\r
這些簡單的標記可以讓你的內容更有層次感和重點突出。\r
\r
### 4. 列表：整潔有序\r
\r
- **無序列表**：用 \`-\`、\`*\` 或 \`+\` 加空格開始一行。\r
- **有序列表**：使用數字加點號（\`1.\`、\`2.\`）開始一行。\r
\r
在列表中巢狀其他內容？只需縮排即可實現巢狀效果。\r
\r
- 無序列表項 1\r
  1. 巢狀有序列表項 1\r
  2. 巢狀有序列表項 2\r
- 無序列表項 2\r
\r
1. 有序列表項 1\r
2. 有序列表項 2\r
\r
### 5. 連結與圖片：豐富內容\r
\r
- **連結**：用方括號和圓括號建立連結 \`[顯示文字](連結位址)\`。\r
- **圖片**：和連結類似，只需在前面加上 \`!\`，如 \`![描述文字](圖片連結)\`。\r
\r
[造訪 Doocs](https://github.com/doocs)\r
\r
![doocs](https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/logo-2.png)\r
\r
輕鬆實現富媒體內容展示！\r
\r
> 因微信公眾號平台不支援除公眾號內容以外的連結，故其他平台的連結，會呈現連結樣式但無法點擊跳轉。\r
\r
> 對於這些連結請注意明文繕寫，或點擊左上角「格式->微信外連結轉底部引用」開啟引用，這樣就可以在底部觀察到連結指向。\r
\r
另外，使用 \`<![alt](url),![alt](url)>\` 語法可以建立橫屏滑動投影片，支援微信公眾號平台。建議使用相似尺寸的圖片以獲得最佳顯示效果。\r
\r
### 6. 引用：引用名言或引人深思的句子\r
\r
使用 \`>\` 來建立引用，只需在文字前面加上它。多層引用？在前一層 \`>\` 後再加一個就行。\r
\r
> 這是一個引用\r
>\r
> > 這是一個巢狀引用\r
\r
這讓你的引用更加富有層次感。\r
\r
### 7. 程式碼區塊：展示你的程式碼\r
\r
- **行內程式碼**：用反引號包裹，如 \`code\`。\r
- **程式碼區塊**：用三個反引號包裹，並指定語言，如：\r
\r
\`\`\`js\r
console.log(\`Hello, Doocs!\`)\r
\`\`\`\r
\r
語法醒目提示讓你的程式碼更易讀。\r
\r
### 8. 分隔線：分割內容\r
\r
用三個或更多的 \`-\`、\`*\` 或 \`_\` 來建立分隔線。\r
\r
---\r
\r
為你的內容添加視覺分隔。\r
\r
### 9. 表格：清晰展示資料\r
\r
Markdown 支援簡單的表格，用 \`|\` 和 \`-\` 分隔儲存格和表頭。\r
\r
| 專案人員                                    | 信箱                   | 微信號       |\r
| ------------------------------------------- | ---------------------- | ------------ |\r
| [yanglbme](https://github.com/yanglbme)     | contact@yanglibin.info | YLB0109      |\r
| [YangFong](https://github.com/YangFong)     | yangfong2022@gmail.com | yq2419731931 |\r
\r
這樣的表格讓資料展示更為清爽！\r
\r
> 手動編寫標記太麻煩？我們提供了便捷方式。左上方點擊「編輯->插入表格」，即可快速實現表格渲染。\r
\r
### 10. 目錄：自動產生文件導覽\r
\r
在文件中單獨一行寫入 \`[TOC]\`，即可根據文件標題自動產生層級目錄，方便讀者快速跳轉。\r
\r
\`\`\`markdown\r
[TOC]\r
\`\`\`\r
\r
> 一級標題（\`#\`）不會出現在目錄中，目錄錨點根據標題在文件中的位置自動產生。\r
\r
## Markdown 進階技巧\r
\r
### 1. LaTeX 公式：完美展示數學運算式\r
\r
Markdown 允許嵌入 LaTeX 語法展示數學公式：\r
\r
- **行內公式**：用 \`$\` 包裹公式，如 $E = mc^2$。\r
- **塊級公式**：用 \`$$\` 包裹公式，如：\r
\r
$$\r
\\begin{aligned}\r
d_{i, j} &\\leftarrow d_{i, j} + 1 \\\\\r
d_{i, y + 1} &\\leftarrow d_{i, y + 1} - 1 \\\\\r
d_{x + 1, j} &\\leftarrow d_{x + 1, j} - 1 \\\\\r
d_{x + 1, y + 1} &\\leftarrow d_{x + 1, y + 1} + 1\r
\\end{aligned}\r
$$\r
\r
現在還支援 **LaTeX 標準格式**：\r
\r
- **行內公式**：用 \`\\(...\\)\` 包裹公式，如 \\(x^2 + y^2 = z^2\\)。\r
- **塊級公式**：用 \`\\[...\\]\` 包裹公式，如：\r
\r
\\[\r
\\int\\_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}\r
\\]\r
\r
混合使用示例：傳統格式 $a + b = c$ 和 LaTeX 格式 \\(d + e = f\\) 可以在同一段落中共存。\r
\r
1. 列表內塊公式 1\r
\r
$$\r
\\chi^2 = \\sum \\frac{(O - E)^2}{E}\r
$$\r
\r
2. 列表內塊公式 2\r
\r
$$\r
\\chi^2 = \\sum \\frac{(|O - E| - 0.5)^2}{E}\r
$$\r
\r
這是展示複雜數學表達的利器！\r
\r
> [!TIP]\r
> 預覽區域的 LaTeX 公式支援點擊編輯，點擊後彈出公式編輯器，內建常用公式庫，可快速完成公式修改。\r
\r
### 2. Mermaid 流程圖：視覺化流程\r
\r
Mermaid 是強大的視覺化工具，可以在 Markdown 中建立流程圖、時序圖等。\r
\r
\`\`\`mermaid\r
graph LR\r
  A[GraphCommand] --> B[update]\r
  A --> C[goto]\r
  A --> D[send]\r
\r
  B --> B1[更新狀態]\r
  C --> C1[流程控制]\r
  D --> D1[訊息傳遞]\r
\`\`\`\r
\r
\`\`\`mermaid\r
graph TD;\r
  A-->B;\r
  A-->C;\r
  B-->D;\r
  C-->D;\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title Key elements in Product X\r
  "Calcium" : 42.96\r
  "Potassium" : 50.05\r
  "Magnesium" : 10.01\r
  "Iron" : 5\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title 為什麼總是宅在家裡？\r
  "喜歡宅" : 45\r
  "天氣太熱" : 70\r
  "窮" : 500\r
  "沒人約" : 95\r
\`\`\`\r
\r
這種方式不僅能直觀展示流程，還能提升文件的專業性。\r
\r
> 更多用法，參見：[Mermaid User Guide](https://mermaid.js.org/intro/getting-started.html)。\r
\r
### 3. PlantUML 流程圖：視覺化流程\r
\r
PlantUML 是強大的視覺化工具，可以在 Markdown 中建立流程圖、時序圖等。\r
\r
\`\`\`plantuml\r
@startuml\r
participant Participant as Foo\r
actor       Actor       as Foo1\r
boundary    Boundary    as Foo2\r
control     Control     as Foo3\r
entity      Entity      as Foo4\r
database    Database    as Foo5\r
collections Collections as Foo6\r
queue       Queue       as Foo7\r
Foo -> Foo1 : To actor\r
Foo -> Foo2 : To boundary\r
Foo -> Foo3 : To control\r
Foo -> Foo4 : To entity\r
Foo -> Foo5 : To database\r
Foo -> Foo6 : To collections\r
Foo -> Foo7: To queue\r
@enduml\r
\`\`\`\r
\r
> 更多用法，參見：[PlantUML 主頁](https://plantuml.com/zh/)。\r
\r
### 4. Infographic 資訊圖：視覺化資料\r
\r
新一代資訊圖視覺化引擎，讓文字資訊栩栩如生！\r
\r
\`\`\`infographic\r
infographic list-row-horizontal-icon-arrow\r
data\r
  title 客戶增長引擎\r
  desc 多通路觸達與回購提升\r
  items\r
    - label 線索獲取\r
      value 18.6\r
      desc 通路投放與內容獲客\r
      icon rocket-launch\r
    - label 轉化提效\r
      value 12.4\r
      desc 線索評分與自動跟進\r
      icon progress-check\r
    - label 回購提升\r
      value 9.8\r
      desc 會員體系與權益運營\r
      icon account-sync\r
    - label 口碑傳播\r
      value 6.2\r
      desc 社群激勵與推薦裂變\r
      icon account-group\r
\`\`\`\r
\r
> 更多用法，參見：[AntV Infographic Gallery](https://infographic.antv.vision/gallery)。\r
\r
### 5. Ruby 注音：注音標註\r
\r
支援兩種格式：\r
\r
\`\`\`md\r
1. [文字]{注音}\r
2. [文字]^(注音)\r
\`\`\`\r
\r
渲染效果如下：\r
\r
[你好]{nǐ hǎo} [世界]{shì jiè}\r
\r
支援四種分隔符： \`・\`（中點）、\`．\` (全形句點)、\`。\` (中文句號)、\`-\` (英文減號)\r
\r
示例：\r
\r
\`\`\`md\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\`\`\`\r
\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\r
當字串數量與分隔符數量不相符時，會自動匹配到最適合的分隔符。\r
\r
\`\`\`md\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\`\`\`\r
\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\r
### 6. 警告區塊與環境：突出重點內容\r
\r
使用 \`> [!類型]\` 或 \`::: 類型 ... :::\` 語法即可建立帶樣式的警告區塊。類型後還能跟一個**自訂標題**，正文支援完整的 Markdown 與公式。\r
\r
常用的提示類型：\r
\r
> [!NOTE]\r
> 提醒讀者即使在快速瀏覽時也應留意的資訊。\r
\r
> [!TIP]\r
> 幫助讀者更順利完成操作的小技巧。\r
\r
> [!IMPORTANT] 上線前必讀\r
> 類型後可以跟自訂標題，覆蓋預設標題。\r
\r
> [!WARNING]\r
> 需要立即引起注意的關鍵內容。\r
\r
也可以使用 \`:::\` 容器語法，效果相同：\r
\r
::: tip\r
這是一個使用容器語法的提示框。\r
:::\r
\r
還內建了定理、引理、定義等**學術環境**，正文可直接書寫公式：\r
\r
::: theorem 勾股定理\r
在直角三角形中，斜邊的平方等於兩條直角邊的平方和：$a^2 + b^2 = c^2$。\r
:::\r
\r
::: definition\r
若對任意 $\\varepsilon > 0$，存在 $\\delta > 0$，使得 $0 < |x - a| < \\delta$ 時有 $|f(x) - L| < \\varepsilon$，則稱 $\\lim_{x \\to a} f(x) = L$。\r
:::\r
\r
::: proof\r
由上述定義直接可得，證畢。\r
:::\r
\r
類型名稱可以是**任意文字**（包括中文），未匹配到內建樣式時會使用統一的預設樣式，並以名稱作為標題：\r
\r
::: 推論\r
任意名稱都會渲染成一個帶標題的方框。\r
:::\r
\r
## 結語\r
\r
Markdown 是一種簡單、強大且易於掌握的標記語言，透過學習基礎和進階語法，你可以快速創作內容並有效傳達資訊。無論是技術文件、個人部落格還是專案說明，Markdown 都是你的得力助手。希望這篇內容能夠帶你全面了解 Markdown 的潛力，讓你的寫作更加豐富多彩！\r
\r
現在，拿起 Markdown 編輯器，開始創作吧！探索 Markdown 的世界，你會發現它遠比想像中更精彩！\r
\r
### 推薦閱讀\r
\r
- [阿里又一個 20k+ stars 開源專案誕生，恭喜 fastjson！](https://mp.weixin.qq.com/s/RNKDCK2KoyeuMeEs6GUrow)\r
- [刷掉 90% 候選人的互聯網大廠海量資料面試題（附題解 + 方法總結）](https://mp.weixin.qq.com/s/rjGqxUvrEqJNlo09GrT1Dw)\r
- [好用！期待已久的文字區塊功能究竟如何在 Java 13 中發揮作用？](https://mp.weixin.qq.com/s/kalGv5T8AZGxTnLHr2wDsA)\r
- [2019 GitHub 開源貢獻排行榜新鮮出爐！微軟谷歌領頭，阿里躋身前 12！](https://mp.weixin.qq.com/s/_q812aGD1b9QvZ2WFI0Qgw)\r
\r
---\r
\r
<center>\r
    <img src="https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/1648303220922-7e14aefa-816e-44c1-8604-ade709ca1c69.png" alt="qr code" style="width: 100px;">\r
</center>\r
`,"en-US":`# Explore the Wonderful World of Markdown\r
\r
Welcome to the wonderful world of Markdown! Whether you are a writer, developer, blogger, or someone who simply wants to jot things down, Markdown can be your new companion. It makes writing simple and clear, and turns plain text into beautiful web pages with ease. Today we will walk through Markdown basics and advanced syntax so you can enjoy writing along the way.\r
\r
Markdown is a lightweight markup language for formatting plain text. Known for its simple, intuitive syntax, it can generate HTML quickly. Markdown is the perfect blend of writing and code — simple yet powerful.\r
\r
## Markdown Basics\r
\r
### 1. Headings: Structure your content\r
\r
Create headings with \`#\`. The number of \`#\` characters indicates the heading level.\r
\r
\`\`\`markdown\r
# Heading 1\r
\r
## Heading 2\r
\r
### Heading 3\r
\r
#### Heading 4\r
\`\`\`\r
\r
The snippet above renders a clear hierarchy that keeps your content organized.\r
\r
### 2. Paragraphs and line breaks: Natural flow\r
\r
In Markdown, paragraphs are consecutive lines of text. To start a new paragraph, leave a blank line between two blocks of text.\r
\r
### 3. Text styles: Emphasize your words\r
\r
- **Bold**: Wrap text with two asterisks or underscores, e.g. \`**bold**\` or \`__bold__\`.\r
- _Italic_: Wrap text with one asterisk or underscore, e.g. \`*italic*\` or \`_italic_\`.\r
- ~~Strikethrough~~: Wrap text with two tildes, e.g. \`~~strikethrough~~\`.\r
- ==Highlight==: Wrap text with two equals signs, e.g. \`==highlight==\`.\r
- ++Underline++: Wrap text with two plus signs, e.g. \`++underline++\`.\r
- ~Wavy underline~: Wrap text with one tilde, e.g. \`~wavy~\`.\r
\r
These simple marks add hierarchy and emphasis to your writing.\r
\r
### 4. Lists: Clean and ordered\r
\r
- **Unordered list**: Start a line with \`-\`, \`*\`, or \`+\` followed by a space.\r
- **Ordered list**: Start a line with a number and a period (\`1.\`, \`2.\`).\r
\r
Need nested content? Indent to nest items.\r
\r
- Unordered item 1\r
  1. Nested ordered item 1\r
  2. Nested ordered item 2\r
- Unordered item 2\r
\r
1. Ordered item 1\r
2. Ordered item 2\r
\r
### 5. Links and images: Enrich your content\r
\r
- **Link**: Use brackets and parentheses — \`[display text](url)\`.\r
- **Image**: Same as a link, but prefix with \`!\`, e.g. \`![alt text](image url)\`.\r
\r
[Visit Doocs](https://github.com/doocs)\r
\r
![doocs](https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/logo-2.png)\r
\r
Rich media, made simple!\r
\r
> WeChat Official Accounts only allow links to other official-account content. External links may look like links but cannot be opened.\r
\r
> Write such URLs in plain text, or enable **Format → Convert external WeChat links to footnotes** so readers can see the destinations at the bottom.\r
\r
You can also create a horizontal image slider with \`<![alt](url),![alt](url)>\`, which works on WeChat Official Accounts. Use similarly sized images for the best result.\r
\r
### 6. Blockquotes: Quotes and thoughtful lines\r
\r
Create a quote with \`>\`. For nested quotes, add another \`>\` on the next level.\r
\r
> This is a quote\r
>\r
> > This is a nested quote\r
\r
Nested quotes give your citations more depth.\r
\r
### 7. Code blocks: Show your code\r
\r
- **Inline code**: Wrap with backticks, e.g. \`code\`.\r
- **Code block**: Wrap with three backticks and specify a language, e.g.:\r
\r
\`\`\`js\r
console.log(\`Hello, Doocs!\`)\r
\`\`\`\r
\r
Syntax highlighting makes code easier to read.\r
\r
### 8. Horizontal rules: Separate sections\r
\r
Create a rule with three or more \`-\`, \`*\`, or \`_\` characters.\r
\r
---\r
\r
Add visual separation to your content.\r
\r
### 9. Tables: Present data clearly\r
\r
Markdown supports simple tables with \`|\` and \`-\` to separate cells and headers.\r
\r
| Contributor                                 | Email                  | WeChat ID    |\r
| ------------------------------------------- | ---------------------- | ------------ |\r
| [yanglbme](https://github.com/yanglbme)     | contact@yanglibin.info | YLB0109      |\r
| [YangFong](https://github.com/YangFong)     | yangfong2022@gmail.com | yq2419731931 |\r
\r
Tables keep data neat and readable!\r
\r
> Tired of writing table markup by hand? Use **Edit → Insert table** in the top-left menu for a quick insert.\r
\r
### 10. Table of contents: Auto-generated navigation\r
\r
Put \`[TOC]\` on its own line to generate a hierarchical table of contents from your headings.\r
\r
\`\`\`markdown\r
[TOC]\r
\`\`\`\r
\r
> Level-1 headings (\`#\`) are excluded. Anchor links are generated from each heading’s position in the document.\r
\r
## Advanced Markdown\r
\r
### 1. LaTeX formulas: Math done right\r
\r
Markdown can embed LaTeX math:\r
\r
- **Inline**: Wrap with \`$\`, e.g. $E = mc^2$.\r
- **Block**: Wrap with \`$$\`, e.g.:\r
\r
$$\r
\\begin{aligned}\r
d_{i, j} &\\leftarrow d_{i, j} + 1 \\\\\r
d_{i, y + 1} &\\leftarrow d_{i, y + 1} - 1 \\\\\r
d_{x + 1, j} &\\leftarrow d_{x + 1, j} - 1 \\\\\r
d_{x + 1, y + 1} &\\leftarrow d_{x + 1, y + 1} + 1\r
\\end{aligned}\r
$$\r
\r
Standard LaTeX delimiters are also supported:\r
\r
- **Inline**: \`\\(...\\)\`, e.g. \\(x^2 + y^2 = z^2\\).\r
- **Block**: \`\\[...\\]\`, e.g.:\r
\r
\\[\r
\\int\\_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}\r
\\]\r
\r
You can mix styles in one paragraph: classic $a + b = c$ and LaTeX \\(d + e = f\\).\r
\r
1. Block formula inside a list 1\r
\r
$$\r
\\chi^2 = \\sum \\frac{(O - E)^2}{E}\r
$$\r
\r
2. Block formula inside a list 2\r
\r
$$\r
\\chi^2 = \\sum \\frac{(|O - E| - 0.5)^2}{E}\r
$$\r
\r
Perfect for complex math!\r
\r
> [!TIP]\r
> Click a LaTeX formula in the preview to open the formula editor, complete with a built-in formula library for quick edits.\r
\r
### 2. Mermaid diagrams: Visualize flows\r
\r
Mermaid lets you create flowcharts, sequence diagrams, and more inside Markdown.\r
\r
\`\`\`mermaid\r
graph LR\r
  A[GraphCommand] --> B[update]\r
  A --> C[goto]\r
  A --> D[send]\r
\r
  B --> B1[Update state]\r
  C --> C1[Flow control]\r
  D --> D1[Send message]\r
\`\`\`\r
\r
\`\`\`mermaid\r
graph TD;\r
  A-->B;\r
  A-->C;\r
  B-->D;\r
  C-->D;\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title Key elements in Product X\r
  "Calcium" : 42.96\r
  "Potassium" : 50.05\r
  "Magnesium" : 10.01\r
  "Iron" : 5\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title Why stay home all day?\r
  "Love staying in" : 45\r
  "Too hot outside" : 70\r
  "Broke" : 500\r
  "No plans" : 95\r
\`\`\`\r
\r
Diagrams make processes clear and documents more professional.\r
\r
> Learn more: [Mermaid User Guide](https://mermaid.js.org/intro/getting-started.html).\r
\r
### 3. PlantUML diagrams: Visualize flows\r
\r
PlantUML is another powerful tool for flowcharts, sequence diagrams, and more in Markdown.\r
\r
\`\`\`plantuml\r
@startuml\r
participant Participant as Foo\r
actor       Actor       as Foo1\r
boundary    Boundary    as Foo2\r
control     Control     as Foo3\r
entity      Entity      as Foo4\r
database    Database    as Foo5\r
collections Collections as Foo6\r
queue       Queue       as Foo7\r
Foo -> Foo1 : To actor\r
Foo -> Foo2 : To boundary\r
Foo -> Foo3 : To control\r
Foo -> Foo4 : To entity\r
Foo -> Foo5 : To database\r
Foo -> Foo6 : To collections\r
Foo -> Foo7: To queue\r
@enduml\r
\`\`\`\r
\r
> Learn more: [PlantUML homepage](https://plantuml.com/).\r
\r
### 4. Infographic: Visualize data\r
\r
A next-generation infographic engine that brings text to life!\r
\r
\`\`\`infographic\r
infographic list-row-horizontal-icon-arrow\r
data\r
  title Customer growth engine\r
  desc Multi-channel reach and repurchase\r
  items\r
    - label Lead acquisition\r
      value 18.6\r
      desc Ads and content acquisition\r
      icon rocket-launch\r
    - label Conversion lift\r
      value 12.4\r
      desc Lead scoring and follow-ups\r
      icon progress-check\r
    - label Repurchase\r
      value 9.8\r
      desc Membership and benefits\r
      icon account-sync\r
    - label Word of mouth\r
      value 6.2\r
      desc Community incentives and referrals\r
      icon account-group\r
\`\`\`\r
\r
> Learn more: [AntV Infographic Gallery](https://infographic.antv.vision/gallery).\r
\r
### 5. Ruby annotations: Phonetic markup\r
\r
Two formats are supported:\r
\r
\`\`\`md\r
1. [text]{reading}\r
2. [text]^(reading)\r
\`\`\`\r
\r
Rendered examples:\r
\r
[你好]{nǐ hǎo} [世界]{shì jiè}\r
\r
Supported separators: \`・\` (middle dot), \`．\` (full-width period), \`。\` (CJK period), \`-\` (hyphen)\r
\r
Examples:\r
\r
\`\`\`md\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\`\`\`\r
\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\r
When the number of syllables and separators does not match, the closest fit is chosen automatically.\r
\r
\`\`\`md\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\`\`\`\r
\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\r
### 6. Callouts and environments: Highlight key points\r
\r
Use \`> [!type]\` or \`::: type ... :::\` to create styled callouts. You can add a **custom title** after the type; the body supports full Markdown and math.\r
\r
Common callout types:\r
\r
> [!NOTE]\r
> Information readers should notice even when skimming.\r
\r
> [!TIP]\r
> Helpful tips that make a task easier.\r
\r
> [!IMPORTANT] Read before ship\r
> A custom title after the type overrides the default.\r
\r
> [!WARNING]\r
> Critical content that needs immediate attention.\r
\r
Container syntax works the same way:\r
\r
::: tip\r
This tip uses container syntax.\r
:::\r
\r
Built-in academic environments (theorem, lemma, definition, and more) also accept formulas in the body:\r
\r
::: theorem Pythagorean theorem\r
In a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides: $a^2 + b^2 = c^2$.\r
:::\r
\r
::: definition\r
If for every $\\varepsilon > 0$ there exists $\\delta > 0$ such that $0 < |x - a| < \\delta$ implies $|f(x) - L| < \\varepsilon$, then $\\lim_{x \\to a} f(x) = L$.\r
:::\r
\r
::: proof\r
Follows directly from the definition above. Q.E.D.\r
:::\r
\r
The type name can be **any text**. Unrecognized types use a default style with the name as the title:\r
\r
::: Corollary\r
Any name renders as a titled box.\r
:::\r
\r
## Closing\r
\r
Markdown is a simple, powerful, and easy-to-learn markup language. With the basics and advanced features above, you can create content quickly and communicate clearly — whether for technical docs, a personal blog, or project notes. We hope this guide helps you unlock Markdown’s potential and make writing more enjoyable.\r
\r
Open your Markdown editor and start creating. Explore Markdown — it is more delightful than you might expect!\r
\r
### Further reading\r
\r
- [Another Alibaba open-source project hits 20k+ stars — congrats, fastjson!](https://mp.weixin.qq.com/s/RNKDCK2KoyeuMeEs6GUrow)\r
- [Internet big-tech mass-data interview questions that eliminate 90% of candidates](https://mp.weixin.qq.com/s/rjGqxUvrEqJNlo09GrT1Dw)\r
- [How text blocks in Java 13 actually help](https://mp.weixin.qq.com/s/kalGv5T8AZGxTnLHr2wDsA)\r
- [2019 GitHub contribution rankings — Microsoft & Google lead, Alibaba in the top 12](https://mp.weixin.qq.com/s/_q812aGD1b9QvZ2WFI0Qgw)\r
\r
---\r
\r
<center>\r
    <img src="https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/1648303220922-7e14aefa-816e-44c1-8604-ade709ca1c69.png" alt="qr code" style="width: 100px;">\r
</center>\r
`,"ja-JP":`# Markdown の不思議な世界を探検しよう\r
\r
Markdown の世界へようこそ！ライター、開発者、ブロガー、あるいはちょっとしたメモを残したい人にとって、Markdown は頼れる相棒になります。書くことがシンプルで分かりやすくなり、プレーンテキストを美しいウェブページへ簡単に変換できます。今日は基礎から応用まで Markdown の文法を一通り見て、書く楽しさを味わいましょう。\r
\r
Markdown はプレーンテキストを整形するための軽量マークアップ言語です。シンプルで直感的な文法が特長で、すばやく HTML を生成できます。文章とコードの良いところをあわせ持った、簡単で強力な記法です。\r
\r
## Markdown の基礎文法\r
\r
### 1. 見出し：内容に階層をつける\r
\r
\`#\` で見出しを作ります。\`#\` の個数が見出しレベルです。\r
\r
\`\`\`markdown\r
# 見出し 1\r
\r
## 見出し 2\r
\r
### 見出し 3\r
\r
#### 見出し 4\r
\`\`\`\r
\r
上記のコードは階層のはっきりした見出しを描画し、内容を整理しやすくします。\r
\r
### 2. 段落と改行：自然な流れ\r
\r
Markdown の段落は連続したテキスト行です。新しい段落を始めるには、2 つのテキストブロックのあいだに空行を入れます。\r
\r
### 3. 文字スタイル：言葉を強調する\r
\r
- **太字**：アスタリスクまたはアンダースコア 2 つで囲む。例：\`**太字**\` または \`__太字__\`。\r
- _斜体_：アスタリスクまたはアンダースコア 1 つで囲む。例：\`*斜体*\` または \`_斜体_\`。\r
- ~~取り消し線~~：チルダ 2 つで囲む。例：\`~~取り消し線~~\`。\r
- ==ハイライト==：等号 2 つで囲む。例：\`==ハイライト==\`。\r
- ++下線++：プラス 2 つで囲む。例：\`++下線++\`。\r
- ~波線~：チルダ 1 つで囲む。例：\`~波線~\`。\r
\r
これらの簡単なマークで、文章に階層と重点を付けられます。\r
\r
### 4. リスト：すっきり整理\r
\r
- **箇条書き**：行頭に \`-\`、\`*\`、または \`+\` とスペース。\r
- **番号付きリスト**：行頭に数字とピリオド（\`1.\`、\`2.\`）。\r
\r
入れ子にするにはインデントします。\r
\r
- 箇条書き 1\r
  1. 入れ子の番号付き 1\r
  2. 入れ子の番号付き 2\r
- 箇条書き 2\r
\r
1. 番号付き 1\r
2. 番号付き 2\r
\r
### 5. リンクと画像：内容を豊かにする\r
\r
- **リンク**：角括弧と丸括弧で \`[表示テキスト](URL)\`。\r
- **画像**：リンクの前に \`!\` を付ける。例：\`![代替テキスト](画像URL)\`。\r
\r
[Doocs を見る](https://github.com/doocs)\r
\r
![doocs](https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/logo-2.png)\r
\r
リッチなメディア表現も簡単です！\r
\r
> 微信公式アカウントでは、他の公式アカウント以外へのリンクはクリックできない場合があります（見た目だけリンクになることがあります）。\r
\r
> そのような URL は本文にそのまま書くか、左上の「書式 → 微信外リンクを脚注に変換」を有効にして、末尾でリンク先を確認できるようにしてください。\r
\r
また \`<![alt](url),![alt](url)>\` 構文で横スクロールのスライドショーを作れ、微信公式アカウントでも利用できます。似たサイズの画像を使うと表示がきれいになります。\r
\r
### 6. 引用：名言や考えさせられる一文\r
\r
\`>\` で引用を作ります。入れ子の引用は、さらに \`>\` を重ねます。\r
\r
> これは引用です\r
>\r
> > これは入れ子の引用です\r
\r
引用にも階層を付けられます。\r
\r
### 7. コードブロック：コードを見せる\r
\r
- **インラインコード**：バッククォートで囲む。例：\`code\`。\r
- **コードブロック**：バッククォート 3 つで囲み、言語を指定します。例：\r
\r
\`\`\`js\r
console.log(\`Hello, Doocs!\`)\r
\`\`\`\r
\r
シンタックスハイライトで読みやすくなります。\r
\r
### 8. 区切り線：内容を分ける\r
\r
\`-\`、\`*\`、または \`_\` を 3 つ以上並べると区切り線になります。\r
\r
---\r
\r
視覚的な区切りを追加できます。\r
\r
### 9. 表：データをわかりやすく\r
\r
\`|\` と \`-\` でセルと見出しを区切るシンプルな表が使えます。\r
\r
| 貢献者                                      | メール                 | WeChat ID    |\r
| ------------------------------------------- | ---------------------- | ------------ |\r
| [yanglbme](https://github.com/yanglbme)     | contact@yanglibin.info | YLB0109      |\r
| [YangFong](https://github.com/YangFong)     | yangfong2022@gmail.com | yq2419731931 |\r
\r
表があるとデータが見やすくなります！\r
\r
> 手書きのマークアップが面倒なら、左上の「編集 → 表を挿入」からすばやく挿入できます。\r
\r
### 10. 目次：自動生成ナビ\r
\r
文書内の独立した 1 行に \`[TOC]\` と書くと、見出しから階層目次が自動生成されます。\r
\r
\`\`\`markdown\r
[TOC]\r
\`\`\`\r
\r
> レベル 1 の見出し（\`#\`）は目次に含まれません。アンカーは見出しの位置から自動生成されます。\r
\r
## Markdown の応用テクニック\r
\r
### 1. LaTeX 数式：数学表現を美しく\r
\r
Markdown には LaTeX 数式を埋め込めます。\r
\r
- **インライン**：\`$\` で囲む。例：$E = mc^2$。\r
- **ブロック**：\`$$\` で囲む。例：\r
\r
$$\r
\\begin{aligned}\r
d_{i, j} &\\leftarrow d_{i, j} + 1 \\\\\r
d_{i, y + 1} &\\leftarrow d_{i, y + 1} - 1 \\\\\r
d_{x + 1, j} &\\leftarrow d_{x + 1, j} - 1 \\\\\r
d_{x + 1, y + 1} &\\leftarrow d_{x + 1, y + 1} + 1\r
\\end{aligned}\r
$$\r
\r
**標準 LaTeX 記法**にも対応しています。\r
\r
- **インライン**：\`\\(...\\)\`。例：\\(x^2 + y^2 = z^2\\)。\r
- **ブロック**：\`\\[...\\]\`。例：\r
\r
\\[\r
\\int\\_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}\r
\\]\r
\r
同一段落で従来形式 $a + b = c$ と LaTeX 形式 \\(d + e = f\\) を混在できます。\r
\r
1. リスト内のブロック数式 1\r
\r
$$\r
\\chi^2 = \\sum \\frac{(O - E)^2}{E}\r
$$\r
\r
2. リスト内のブロック数式 2\r
\r
$$\r
\\chi^2 = \\sum \\frac{(|O - E| - 0.5)^2}{E}\r
$$\r
\r
複雑な数式表現に最適です！\r
\r
> [!TIP]\r
> プレビュー上の LaTeX 数式をクリックすると数式エディタが開き、よく使う数式ライブラリからすばやく編集できます。\r
\r
### 2. Mermaid フローチャート：流れを可視化\r
\r
Mermaid は強力な可視化ツールで、Markdown 内にフローチャートやシーケンス図などを作れます。\r
\r
\`\`\`mermaid\r
graph LR\r
  A[GraphCommand] --> B[update]\r
  A --> C[goto]\r
  A --> D[send]\r
\r
  B --> B1[状態を更新]\r
  C --> C1[フロー制御]\r
  D --> D1[メッセージ送信]\r
\`\`\`\r
\r
\`\`\`mermaid\r
graph TD;\r
  A-->B;\r
  A-->C;\r
  B-->D;\r
  C-->D;\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title Key elements in Product X\r
  "Calcium" : 42.96\r
  "Potassium" : 50.05\r
  "Magnesium" : 10.01\r
  "Iron" : 5\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title なぜいつも家にいるのか？\r
  "引きこもり好き" : 45\r
  "暑すぎる" : 70\r
  "お金がない" : 500\r
  "誘われない" : 95\r
\`\`\`\r
\r
流れを直感的に示し、文書の専門性も高められます。\r
\r
> 詳しくは：[Mermaid User Guide](https://mermaid.js.org/intro/getting-started.html)。\r
\r
### 3. PlantUML フローチャート：流れを可視化\r
\r
PlantUML も強力な可視化ツールで、Markdown 内にフローチャートやシーケンス図などを作れます。\r
\r
\`\`\`plantuml\r
@startuml\r
participant Participant as Foo\r
actor       Actor       as Foo1\r
boundary    Boundary    as Foo2\r
control     Control     as Foo3\r
entity      Entity      as Foo4\r
database    Database    as Foo5\r
collections Collections as Foo6\r
queue       Queue       as Foo7\r
Foo -> Foo1 : To actor\r
Foo -> Foo2 : To boundary\r
Foo -> Foo3 : To control\r
Foo -> Foo4 : To entity\r
Foo -> Foo5 : To database\r
Foo -> Foo6 : To collections\r
Foo -> Foo7: To queue\r
@enduml\r
\`\`\`\r
\r
> 詳しくは：[PlantUML 公式サイト](https://plantuml.com/ja/)。\r
\r
### 4. Infographic：データを可視化\r
\r
次世代のインフォグラフィックエンジンで、文字情報を生き生きと表現！\r
\r
\`\`\`infographic\r
infographic list-row-horizontal-icon-arrow\r
data\r
  title 顧客成長エンジン\r
  desc マルチチャネル接触とリピート促進\r
  items\r
    - label リード獲得\r
      value 18.6\r
      desc 広告配信とコンテンツ集客\r
      icon rocket-launch\r
    - label 転換効率化\r
      value 12.4\r
      desc リードスコアリングと自動フォロー\r
      icon progress-check\r
    - label リピート向上\r
      value 9.8\r
      desc 会員制度と特典運営\r
      icon account-sync\r
    - label 口コミ拡散\r
      value 6.2\r
      desc コミュニティ激励と紹介\r
      icon account-group\r
\`\`\`\r
\r
> 詳しくは：[AntV Infographic Gallery](https://infographic.antv.vision/gallery)。\r
\r
### 5. Ruby 振り仮名：読みの注釈\r
\r
2 つの形式に対応しています。\r
\r
\`\`\`md\r
1. [文字]{読み}\r
2. [文字]^(読み)\r
\`\`\`\r
\r
描画例：\r
\r
[你好]{nǐ hǎo} [世界]{shì jiè}\r
\r
対応する区切り文字：\`・\`（中黒）、\`．\`（全角ピリオド）、\`。\`（句点）、\`-\`（ハイフン）\r
\r
例：\r
\r
\`\`\`md\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\`\`\`\r
\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\r
読みの数と区切り文字の数が合わない場合は、最も近い区切りに自動調整されます。\r
\r
\`\`\`md\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\`\`\`\r
\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\r
### 6. 警告ブロックと環境：要点を目立たせる\r
\r
\`> [!種類]\` または \`::: 種類 ... :::\` でスタイル付きの警告ブロックを作れます。種類のあとに**カスタムタイトル**を付けられ、本文では Markdown と数式をそのまま使えます。\r
\r
よく使う種類：\r
\r
> [!NOTE]\r
> ざっと読むときでも気づいてほしい情報。\r
\r
> [!TIP]\r
> 作業をスムーズにするヒント。\r
\r
> [!IMPORTANT] リリース前必読\r
> 種類のあとにカスタムタイトルを付けると、既定タイトルを上書きします。\r
\r
> [!WARNING]\r
> すぐに注意が必要な重要な内容。\r
\r
\`:::\` コンテナ構文でも同じ効果が得られます。\r
\r
::: tip\r
これはコンテナ構文のヒントボックスです。\r
:::\r
\r
定理・補題・定義などの**学術環境**も内蔵しており、本文に数式を書けます。\r
\r
::: theorem ピタゴラスの定理\r
直角三角形では、斜辺の二乗は他の二辺の二乗の和に等しい：$a^2 + b^2 = c^2$。\r
:::\r
\r
::: definition\r
任意の $\\varepsilon > 0$ に対し、ある $\\delta > 0$ が存在し、$0 < |x - a| < \\delta$ のとき $|f(x) - L| < \\varepsilon$ ならば、$\\lim_{x \\to a} f(x) = L$ である。\r
:::\r
\r
::: proof\r
上記の定義から直ちに従う。証明終わり。\r
:::\r
\r
種類名は**任意の文字列**にできます。組み込みスタイルに一致しない場合は既定スタイルを使い、名前をタイトルにします。\r
\r
::: 系\r
任意の名前がタイトル付きの枠として描画されます。\r
:::\r
\r
## おわりに\r
\r
Markdown はシンプルで強力、しかも学びやすいマークアップ言語です。基礎と応用を押さえれば、技術文書、個人ブログ、プロジェクト説明など、すばやく内容を作り情報を伝えられます。このガイドが Markdown の可能性を知り、書くことをもっと楽しくする一助になれば幸いです。\r
\r
さあ Markdown エディタを開いて、創作を始めましょう。Markdown の世界は、想像以上に魅力的です！\r
\r
### おすすめの読みもの\r
\r
- [阿里巴巴のまた一つの 20k+ stars オープンソース誕生、fastjson おめでとう！](https://mp.weixin.qq.com/s/RNKDCK2KoyeuMeEs6GUrow)\r
- [候補者の 90% を落とすインターネット大企業の大量データ面接問題](https://mp.weixin.qq.com/s/rjGqxUvrEqJNlo09GrT1Dw)\r
- [便利！待ち望まれたテキストブロックは Java 13 でどう活きるか](https://mp.weixin.qq.com/s/kalGv5T8AZGxTnLHr2wDsA)\r
- [2019 GitHub オープンソース貢献ランキング公開！Microsoft・Google が先頭、阿里巴巴は Top 12](https://mp.weixin.qq.com/s/_q812aGD1b9QvZ2WFI0Qgw)\r
\r
---\r
\r
<center>\r
    <img src="https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/1648303220922-7e14aefa-816e-44c1-8604-ade709ca1c69.png" alt="qr code" style="width: 100px;">\r
</center>\r
`,"es-ES":`# Explora el maravilloso mundo de Markdown\r
\r
¡Bienvenido al maravilloso mundo de Markdown! Tanto si escribes, programas, tienes un blog o simplemente quieres anotar algo, Markdown puede ser tu nuevo compañero. Hace que escribir sea simple y claro, y convierte el texto plano en páginas web bonitas con facilidad. Hoy recorreremos la sintaxis básica y la avanzada de Markdown para que disfrutes del camino mientras escribes.\r
\r
Markdown es un lenguaje de marcado ligero para dar formato al texto plano. Se caracteriza por una sintaxis simple e intuitiva, y puede generar HTML con rapidez. Markdown une lo mejor de la escritura y del código: simple, pero potente.\r
\r
## Fundamentos de Markdown\r
\r
### 1. Encabezados: da estructura al contenido\r
\r
Crea encabezados con \`#\`. La cantidad de caracteres \`#\` indica el nivel del encabezado.\r
\r
\`\`\`markdown\r
# Heading 1\r
\r
## Heading 2\r
\r
### Heading 3\r
\r
#### Heading 4\r
\`\`\`\r
\r
El fragmento de arriba muestra una jerarquía clara que mantiene tu contenido organizado.\r
\r
### 2. Párrafos y saltos de línea: un flujo natural\r
\r
En Markdown, los párrafos son líneas de texto consecutivas. Para empezar un párrafo nuevo, deja una línea en blanco entre dos bloques de texto.\r
\r
### 3. Estilos de texto: destaca tus palabras\r
\r
- **Negrita**: rodea el texto con dos asteriscos o guiones bajos, p. ej. \`**negrita**\` o \`__negrita__\`.\r
- _Cursiva_: rodea el texto con un asterisco o guion bajo, p. ej. \`*cursiva*\` o \`_cursiva_\`.\r
- ~~Tachado~~: rodea el texto con dos virgulillas, p. ej. \`~~tachado~~\`.\r
- ==Resaltado==: rodea el texto con dos signos igual, p. ej. \`==resaltado==\`.\r
- ++Subrayado++: rodea el texto con dos signos más, p. ej. \`++subrayado++\`.\r
- ~Subrayado ondulado~: rodea el texto con una virgulilla, p. ej. \`~ondulado~\`.\r
\r
Estas marcas sencillas dan jerarquía y énfasis a tu escritura.\r
\r
### 4. Listas: claras y ordenadas\r
\r
- **Lista sin orden**: empieza la línea con \`-\`, \`*\` o \`+\` seguido de un espacio.\r
- **Lista ordenada**: empieza la línea con un número y un punto (\`1.\`, \`2.\`).\r
\r
¿Necesitas contenido anidado? Sangra para anidar elementos.\r
\r
- Elemento sin orden 1\r
  1. Elemento ordenado anidado 1\r
  2. Elemento ordenado anidado 2\r
- Elemento sin orden 2\r
\r
1. Elemento ordenado 1\r
2. Elemento ordenado 2\r
\r
### 5. Enlaces e imágenes: enriquece tu contenido\r
\r
- **Enlace**: usa corchetes y paréntesis: \`[texto visible](url)\`.\r
- **Imagen**: igual que un enlace, pero con el prefijo \`!\`, p. ej. \`![texto alt](url de la imagen)\`.\r
\r
[Visita Doocs](https://github.com/doocs)\r
\r
![doocs](https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/logo-2.png)\r
\r
¡Los medios enriquecidos, de forma sencilla!\r
\r
> Las cuentas oficiales de WeChat solo permiten enlaces a otro contenido de cuentas oficiales. Los enlaces externos pueden parecer enlaces, pero no se pueden abrir.\r
\r
> Escribe esas URL como texto plano, o activa **Formato → Enlace → cita** para que quien lee vea los destinos al final.\r
\r
También puedes crear un carrusel horizontal de imágenes con \`<![alt](url),![alt](url)>\`, que funciona en las cuentas oficiales de WeChat. Usa imágenes de tamaño parecido para un mejor resultado.\r
\r
### 6. Citas: frases y reflexiones\r
\r
Crea una cita con \`>\`. Para citas anidadas, añade otro \`>\` en el nivel siguiente.\r
\r
> Esto es una cita\r
>\r
> > Esto es una cita anidada\r
\r
Las citas anidadas dan más profundidad a tus referencias.\r
\r
### 7. Bloques de código: muestra tu código\r
\r
- **Código en línea**: rodéalo con acentos graves, p. ej. \`código\`.\r
- **Bloque de código**: rodéalo con tres acentos graves e indica un lenguaje, p. ej.:\r
\r
\`\`\`js\r
console.log(\`Hello, Doocs!\`)\r
\`\`\`\r
\r
El resaltado de sintaxis hace que el código sea más fácil de leer.\r
\r
### 8. Líneas horizontales: separa secciones\r
\r
Crea una línea con tres o más caracteres \`-\`, \`*\` o \`_\`.\r
\r
---\r
\r
Añade una separación visual a tu contenido.\r
\r
### 9. Tablas: presenta los datos con claridad\r
\r
Markdown admite tablas sencillas con \`|\` y \`-\` para separar celdas y encabezados.\r
\r
| Colaborador                                 | Correo                 | ID de WeChat |\r
| ------------------------------------------- | ---------------------- | ------------ |\r
| [yanglbme](https://github.com/yanglbme)     | contact@yanglibin.info | YLB0109      |\r
| [YangFong](https://github.com/YangFong)     | yangfong2022@gmail.com | yq2419731931 |\r
\r
¡Las tablas mantienen los datos ordenados y legibles!\r
\r
> ¿Cansado de escribir el marcado de la tabla a mano? Usa **Editar → Insertar tabla** en el menú superior izquierdo para insertarla rápido.\r
\r
### 10. Tabla de contenido: navegación generada automáticamente\r
\r
Pon \`[TOC]\` en su propia línea para generar una tabla de contenido jerárquica a partir de tus encabezados.\r
\r
\`\`\`markdown\r
[TOC]\r
\`\`\`\r
\r
> Los encabezados de nivel 1 (\`#\`) se excluyen. Los enlaces de ancla se generan a partir de la posición de cada encabezado en el documento.\r
\r
## Markdown avanzado\r
\r
### 1. Fórmulas LaTeX: las matemáticas, bien hechas\r
\r
Markdown puede incrustar matemáticas en LaTeX:\r
\r
- **En línea**: rodéalas con \`$\`, p. ej. $E = mc^2$.\r
- **En bloque**: rodéalas con \`$$\`, p. ej.:\r
\r
$$\r
\\begin{aligned}\r
d_{i, j} &\\leftarrow d_{i, j} + 1 \\\\\r
d_{i, y + 1} &\\leftarrow d_{i, y + 1} - 1 \\\\\r
d_{x + 1, j} &\\leftarrow d_{x + 1, j} - 1 \\\\\r
d_{x + 1, y + 1} &\\leftarrow d_{x + 1, y + 1} + 1\r
\\end{aligned}\r
$$\r
\r
También se admiten los delimitadores LaTeX estándar:\r
\r
- **En línea**: \`\\(...\\)\`, p. ej. \\(x^2 + y^2 = z^2\\).\r
- **En bloque**: \`\\[...\\]\`, p. ej.:\r
\r
\\[\r
\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}\r
\\]\r
\r
Puedes mezclar estilos en un mismo párrafo: el clásico $a + b = c$ y LaTeX \\(d + e = f\\).\r
\r
1. Fórmula en bloque dentro de una lista 1\r
\r
$$\r
\\chi^2 = \\sum \\frac{(O - E)^2}{E}\r
$$\r
\r
2. Fórmula en bloque dentro de una lista 2\r
\r
$$\r
\\chi^2 = \\sum \\frac{(|O - E| - 0.5)^2}{E}\r
$$\r
\r
¡Perfecto para matemáticas complejas!\r
\r
> [!TIP]\r
> Pulsa una fórmula LaTeX en la vista previa para abrir el editor de fórmulas, con una biblioteca integrada para editar rápido.\r
\r
### 2. Diagramas Mermaid: visualiza los flujos\r
\r
Mermaid te permite crear diagramas de flujo, de secuencia y más dentro de Markdown.\r
\r
\`\`\`mermaid\r
graph LR\r
  A[GraphCommand] --> B[update]\r
  A --> C[goto]\r
  A --> D[send]\r
\r
  B --> B1[Update state]\r
  C --> C1[Flow control]\r
  D --> D1[Send message]\r
\`\`\`\r
\r
\`\`\`mermaid\r
graph TD;\r
  A-->B;\r
  A-->C;\r
  B-->D;\r
  C-->D;\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title Key elements in Product X\r
  "Calcium" : 42.96\r
  "Potassium" : 50.05\r
  "Magnesium" : 10.01\r
  "Iron" : 5\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title Why stay home all day?\r
  "Love staying in" : 45\r
  "Too hot outside" : 70\r
  "Broke" : 500\r
  "No plans" : 95\r
\`\`\`\r
\r
Los diagramas dejan los procesos claros y los documentos más profesionales.\r
\r
> Más información: [Guía de uso de Mermaid](https://mermaid.js.org/intro/getting-started.html).\r
\r
### 3. Diagramas PlantUML: visualiza los flujos\r
\r
PlantUML es otra herramienta potente para diagramas de flujo, de secuencia y más en Markdown.\r
\r
\`\`\`plantuml\r
@startuml\r
participant Participant as Foo\r
actor       Actor       as Foo1\r
boundary    Boundary    as Foo2\r
control     Control     as Foo3\r
entity      Entity      as Foo4\r
database    Database    as Foo5\r
collections Collections as Foo6\r
queue       Queue       as Foo7\r
Foo -> Foo1 : To actor\r
Foo -> Foo2 : To boundary\r
Foo -> Foo3 : To control\r
Foo -> Foo4 : To entity\r
Foo -> Foo5 : To database\r
Foo -> Foo6 : To collections\r
Foo -> Foo7: To queue\r
@enduml\r
\`\`\`\r
\r
> Más información: [Página de PlantUML](https://plantuml.com/).\r
\r
### 4. Infografía: visualiza los datos\r
\r
¡Un motor de infografías de nueva generación que da vida al texto!\r
\r
\`\`\`infographic\r
infographic list-row-horizontal-icon-arrow\r
data\r
  title Customer growth engine\r
  desc Multi-channel reach and repurchase\r
  items\r
    - label Lead acquisition\r
      value 18.6\r
      desc Ads and content acquisition\r
      icon rocket-launch\r
    - label Conversion lift\r
      value 12.4\r
      desc Lead scoring and follow-ups\r
      icon progress-check\r
    - label Repurchase\r
      value 9.8\r
      desc Membership and benefits\r
      icon account-sync\r
    - label Word of mouth\r
      value 6.2\r
      desc Community incentives and referrals\r
      icon account-group\r
\`\`\`\r
\r
> Más información: [Galería de infografías de AntV](https://infographic.antv.vision/gallery).\r
\r
### 5. Anotaciones ruby: marcado fonético\r
\r
Se admiten dos formatos:\r
\r
\`\`\`md\r
1. [text]{reading}\r
2. [text]^(reading)\r
\`\`\`\r
\r
Ejemplos renderizados:\r
\r
[你好]{nǐ hǎo} [世界]{shì jiè}\r
\r
Separadores admitidos: \`・\` (punto medio), \`．\` (punto de ancho completo), \`。\` (punto CJK), \`-\` (guion)\r
\r
Ejemplos:\r
\r
\`\`\`md\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\`\`\`\r
\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\r
Si el número de sílabas y el de separadores no coinciden, se elige automáticamente el ajuste más cercano.\r
\r
\`\`\`md\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\`\`\`\r
\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\r
### 6. Avisos y entornos: destaca lo importante\r
\r
Usa \`> [!tipo]\` o \`::: tipo ... :::\` para crear avisos con estilo. Puedes añadir un **título personalizado** después del tipo; el cuerpo admite Markdown completo y matemáticas.\r
\r
Tipos de aviso habituales:\r
\r
> [!NOTE]\r
> Información que conviene notar aunque se lea por encima.\r
\r
> [!TIP]\r
> Consejos útiles que facilitan una tarea.\r
\r
> [!IMPORTANT] Léelo antes de publicar\r
> Un título personalizado después del tipo sustituye al predeterminado.\r
\r
> [!WARNING]\r
> Contenido crítico que necesita atención inmediata.\r
\r
La sintaxis de contenedor funciona igual:\r
\r
::: tip\r
Este consejo usa la sintaxis de contenedor.\r
:::\r
\r
Los entornos académicos integrados (teorema, lema, definición y más) también admiten fórmulas en el cuerpo:\r
\r
::: theorem teorema de Pitágoras\r
En un triángulo rectángulo, el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los otros dos lados: $a^2 + b^2 = c^2$.\r
:::\r
\r
::: definition\r
Si para todo $\\varepsilon > 0$ existe un $\\delta > 0$ tal que $0 < |x - a| < \\delta$ implica $|f(x) - L| < \\varepsilon$, entonces $\\lim_{x \\to a} f(x) = L$.\r
:::\r
\r
::: proof\r
Se sigue directamente de la definición anterior. C.Q.D.\r
:::\r
\r
El nombre del tipo puede ser **cualquier texto**. Los tipos no reconocidos usan un estilo predeterminado y el nombre como título:\r
\r
::: Corolario\r
Cualquier nombre se muestra como un recuadro con título.\r
:::\r
\r
## Cierre\r
\r
Markdown es un lenguaje de marcado simple, potente y fácil de aprender. Con lo básico y las funciones avanzadas de arriba, puedes crear contenido rápido y comunicarte con claridad, ya sea para documentación técnica, un blog personal o notas de un proyecto. Esperamos que esta guía te ayude a aprovechar el potencial de Markdown y a disfrutar más al escribir.\r
\r
Abre tu editor Markdown y empieza a crear. Explora Markdown: es más agradable de lo que imaginas.\r
\r
### Lecturas recomendadas\r
\r
- [Otro proyecto de código abierto de Alibaba supera las 20k estrellas: ¡felicidades, fastjson!](https://mp.weixin.qq.com/s/RNKDCK2KoyeuMeEs6GUrow)\r
- [Preguntas de entrevista sobre datos masivos de las grandes tecnológicas que eliminan al 90 % de los candidatos](https://mp.weixin.qq.com/s/rjGqxUvrEqJNlo09GrT1Dw)\r
- [Cómo ayudan de verdad los bloques de texto en Java 13](https://mp.weixin.qq.com/s/kalGv5T8AZGxTnLHr2wDsA)\r
- [Ranking de contribuciones de GitHub en 2019: Microsoft y Google lideran, y Alibaba queda entre los 12 primeros](https://mp.weixin.qq.com/s/_q812aGD1b9QvZ2WFI0Qgw)\r
\r
---\r
\r
<center>\r
    <img src="https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/1648303220922-7e14aefa-816e-44c1-8604-ade709ca1c69.png" alt="qr code" style="width: 100px;">\r
</center>\r
`,"fr-FR":`# Explorez le monde merveilleux de Markdown\r
\r
Bienvenue dans le monde merveilleux de Markdown ! Que tu sois auteur, développeur, blogueur, ou simplement quelqu'un qui veut noter quelques idées, Markdown peut devenir ton nouveau compagnon. Il rend l'écriture simple et claire, et transforme facilement du texte brut en belles pages web. Aujourd'hui, nous parcourons les bases et la syntaxe avancée de Markdown pour que tu prennes plaisir à écrire en chemin.\r
\r
Markdown est un langage de balisage léger pour mettre en forme du texte brut. Connu pour sa syntaxe simple et intuitive, il peut générer du HTML rapidement. Markdown est le mélange parfait de l'écriture et du code : simple, et pourtant puissant.\r
\r
## Les bases de Markdown\r
\r
### 1. Titres : structure ton contenu\r
\r
Crée des titres avec \`#\`. Le nombre de caractères \`#\` indique le niveau du titre.\r
\r
\`\`\`markdown\r
# Heading 1\r
\r
## Heading 2\r
\r
### Heading 3\r
\r
#### Heading 4\r
\`\`\`\r
\r
L'extrait ci-dessus produit une hiérarchie claire qui garde ton contenu organisé.\r
\r
### 2. Paragraphes et sauts de ligne : un flux naturel\r
\r
En Markdown, un paragraphe est une suite de lignes de texte. Pour commencer un nouveau paragraphe, laisse une ligne vide entre deux blocs de texte.\r
\r
### 3. Styles de texte : mets tes mots en valeur\r
\r
- **Gras** : entoure le texte de deux astérisques ou de deux traits de soulignement, p. ex. \`**gras**\` ou \`__gras__\`.\r
- _Italique_ : entoure le texte d'un astérisque ou d'un trait de soulignement, p. ex. \`*italique*\` ou \`_italique_\`.\r
- ~~Barré~~ : entoure le texte de deux tildes, p. ex. \`~~barré~~\`.\r
- ==Surligné== : entoure le texte de deux signes égal, p. ex. \`==surligné==\`.\r
- ++Souligné++ : entoure le texte de deux signes plus, p. ex. \`++souligné++\`.\r
- ~Soulignement ondulé~ : entoure le texte d'un tilde, p. ex. \`~ondulé~\`.\r
\r
Ces marques simples ajoutent de la hiérarchie et de l'emphase à ton écriture.\r
\r
### 4. Listes : nettes et ordonnées\r
\r
- **Liste non ordonnée** : commence une ligne par \`-\`, \`*\` ou \`+\`, suivi d'un espace.\r
- **Liste ordonnée** : commence une ligne par un nombre et un point (\`1.\`, \`2.\`).\r
\r
Besoin d'imbriquer du contenu ? Décale les lignes pour imbriquer les éléments.\r
\r
- Élément non ordonné 1\r
  1. Élément ordonné imbriqué 1\r
  2. Élément ordonné imbriqué 2\r
- Élément non ordonné 2\r
\r
1. Élément ordonné 1\r
2. Élément ordonné 2\r
\r
### 5. Liens et images : enrichis ton contenu\r
\r
- **Lien** : utilise des crochets et des parenthèses — \`[texte affiché](url)\`.\r
- **Image** : comme un lien, précédé de \`!\`, p. ex. \`![texte alternatif](url de l'image)\`.\r
\r
[Voir Doocs](https://github.com/doocs)\r
\r
![doocs](https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/logo-2.png)\r
\r
Des médias riches, en toute simplicité !\r
\r
> Les comptes officiels WeChat n'autorisent que les liens vers d'autres contenus de comptes officiels. Les liens externes peuvent ressembler à des liens, mais ne s'ouvrent pas.\r
\r
> Écris ces URL en texte brut, ou active **Format → Convertir les liens WeChat externes en notes** pour que les lecteurs voient les destinations en bas de page.\r
\r
Tu peux aussi créer un diaporama horizontal d'images avec \`<![alt](url),![alt](url)>\`, qui fonctionne sur les comptes officiels WeChat. Utilise des images de taille similaire pour un meilleur résultat.\r
\r
### 6. Citations : extraits et phrases qui font réfléchir\r
\r
Crée une citation avec \`>\`. Pour une citation imbriquée, ajoute un autre \`>\` au niveau suivant.\r
\r
> Ceci est une citation\r
>\r
> > Ceci est une citation imbriquée\r
\r
Les citations imbriquées donnent plus de profondeur à tes références.\r
\r
### 7. Blocs de code : montre ton code\r
\r
- **Code en ligne** : entoure avec des accents graves, p. ex. \`code\`.\r
- **Bloc de code** : entoure avec trois backticks et indique un langage, p. ex. :\r
\r
\`\`\`js\r
console.log(\`Hello, Doocs!\`)\r
\`\`\`\r
\r
La coloration syntaxique rend le code plus facile à lire.\r
\r
### 8. Filets horizontaux : sépare les sections\r
\r
Crée un filet avec trois caractères \`-\`, \`*\` ou \`_\` ou plus.\r
\r
---\r
\r
Ajoute une séparation visuelle à ton contenu.\r
\r
### 9. Tableaux : présente les données clairement\r
\r
Markdown prend en charge des tableaux simples avec \`|\` et \`-\` pour séparer les cellules et les en-têtes.\r
\r
| Contributeur                                | E-mail                 | ID WeChat    |\r
| ------------------------------------------- | ---------------------- | ------------ |\r
| [yanglbme](https://github.com/yanglbme)     | contact@yanglibin.info | YLB0109      |\r
| [YangFong](https://github.com/YangFong)     | yangfong2022@gmail.com | yq2419731931 |\r
\r
Les tableaux gardent les données nettes et lisibles !\r
\r
> Fatigué d'écrire le balisage des tableaux à la main ? Utilise **Édition → Insérer un tableau** dans le menu en haut à gauche pour une insertion rapide.\r
\r
### 10. Table des matières : une navigation générée automatiquement\r
\r
Place \`[TOC]\` sur sa propre ligne pour générer une table des matières hiérarchique à partir de tes titres.\r
\r
\`\`\`markdown\r
[TOC]\r
\`\`\`\r
\r
> Les titres de niveau 1 (\`#\`) sont exclus. Les liens d'ancrage sont générés à partir de la position de chaque titre dans le document.\r
\r
## Markdown avancé\r
\r
### 1. Formules LaTeX : les maths, comme il faut\r
\r
Markdown peut intégrer des maths en LaTeX :\r
\r
- **En ligne** : entoure avec \`$\`, p. ex. $E = mc^2$.\r
- **En bloc** : entoure avec \`$$\`, p. ex. :\r
\r
$$\r
\\begin{aligned}\r
d_{i, j} &\\leftarrow d_{i, j} + 1 \\\\\r
d_{i, y + 1} &\\leftarrow d_{i, y + 1} - 1 \\\\\r
d_{x + 1, j} &\\leftarrow d_{x + 1, j} - 1 \\\\\r
d_{x + 1, y + 1} &\\leftarrow d_{x + 1, y + 1} + 1\r
\\end{aligned}\r
$$\r
\r
Les délimiteurs LaTeX standard sont aussi pris en charge :\r
\r
- **En ligne** : \`\\(...\\)\`, p. ex. \\(x^2 + y^2 = z^2\\).\r
- **En bloc** : \`\\[...\\]\`, p. ex. :\r
\r
\\[\r
\\int\\_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}\r
\\]\r
\r
Tu peux mélanger les styles dans un même paragraphe : le classique $a + b = c$ et le LaTeX \\(d + e = f\\).\r
\r
1. Formule en bloc dans une liste 1\r
\r
$$\r
\\chi^2 = \\sum \\frac{(O - E)^2}{E}\r
$$\r
\r
2. Formule en bloc dans une liste 2\r
\r
$$\r
\\chi^2 = \\sum \\frac{(|O - E| - 0.5)^2}{E}\r
$$\r
\r
Parfait pour les maths complexes !\r
\r
> [!TIP]\r
> Clique sur une formule LaTeX dans l'aperçu pour ouvrir l'éditeur de formules, avec une bibliothèque de formules intégrée pour des modifications rapides.\r
\r
### 2. Diagrammes Mermaid : visualise les flux\r
\r
Mermaid te permet de créer des organigrammes, des diagrammes de séquence et plus encore dans Markdown.\r
\r
\`\`\`mermaid\r
graph LR\r
  A[GraphCommand] --> B[update]\r
  A --> C[goto]\r
  A --> D[send]\r
\r
  B --> B1[Update state]\r
  C --> C1[Flow control]\r
  D --> D1[Send message]\r
\`\`\`\r
\r
\`\`\`mermaid\r
graph TD;\r
  A-->B;\r
  A-->C;\r
  B-->D;\r
  C-->D;\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title Key elements in Product X\r
  "Calcium" : 42.96\r
  "Potassium" : 50.05\r
  "Magnesium" : 10.01\r
  "Iron" : 5\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title Why stay home all day?\r
  "Love staying in" : 45\r
  "Too hot outside" : 70\r
  "Broke" : 500\r
  "No plans" : 95\r
\`\`\`\r
\r
Les diagrammes rendent les processus clairs et les documents plus professionnels.\r
\r
> Pour aller plus loin : [Guide d'utilisation Mermaid](https://mermaid.js.org/intro/getting-started.html).\r
\r
### 3. Diagrammes PlantUML : visualise les flux\r
\r
PlantUML est un autre outil puissant pour les organigrammes, les diagrammes de séquence et plus encore dans Markdown.\r
\r
\`\`\`plantuml\r
@startuml\r
participant Participant as Foo\r
actor       Actor       as Foo1\r
boundary    Boundary    as Foo2\r
control     Control     as Foo3\r
entity      Entity      as Foo4\r
database    Database    as Foo5\r
collections Collections as Foo6\r
queue       Queue       as Foo7\r
Foo -> Foo1 : To actor\r
Foo -> Foo2 : To boundary\r
Foo -> Foo3 : To control\r
Foo -> Foo4 : To entity\r
Foo -> Foo5 : To database\r
Foo -> Foo6 : To collections\r
Foo -> Foo7: To queue\r
@enduml\r
\`\`\`\r
\r
> Pour aller plus loin : [Page d'accueil PlantUML](https://plantuml.com/).\r
\r
### 4. Infographic : visualise les données\r
\r
Un moteur d'infographies de nouvelle génération qui donne vie au texte !\r
\r
\`\`\`infographic\r
infographic list-row-horizontal-icon-arrow\r
data\r
  title Customer growth engine\r
  desc Multi-channel reach and repurchase\r
  items\r
    - label Lead acquisition\r
      value 18.6\r
      desc Ads and content acquisition\r
      icon rocket-launch\r
    - label Conversion lift\r
      value 12.4\r
      desc Lead scoring and follow-ups\r
      icon progress-check\r
    - label Repurchase\r
      value 9.8\r
      desc Membership and benefits\r
      icon account-sync\r
    - label Word of mouth\r
      value 6.2\r
      desc Community incentives and referrals\r
      icon account-group\r
\`\`\`\r
\r
> Pour aller plus loin : [Galerie AntV Infographic](https://infographic.antv.vision/gallery).\r
\r
### 5. Annotations ruby : balisage phonétique\r
\r
Deux formats sont pris en charge :\r
\r
\`\`\`md\r
1. [text]{reading}\r
2. [text]^(reading)\r
\`\`\`\r
\r
Exemples rendus :\r
\r
[你好]{nǐ hǎo} [世界]{shì jiè}\r
\r
Séparateurs pris en charge : \`・\` (point médian), \`．\` (point pleine chasse), \`。\` (point CJK), \`-\` (trait d'union)\r
\r
Exemples :\r
\r
\`\`\`md\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\`\`\`\r
\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\r
Quand le nombre de syllabes et de séparateurs ne correspond pas, l'ajustement le plus proche est choisi automatiquement.\r
\r
\`\`\`md\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\`\`\`\r
\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\r
### 6. Encadrés et environnements : mets en avant l'essentiel\r
\r
Utilise \`> [!type]\` ou \`::: type ... :::\` pour créer des encadrés stylés. Tu peux ajouter un **titre personnalisé** après le type ; le corps prend en charge tout le Markdown et les maths.\r
\r
Types d'encadrés courants :\r
\r
> [!NOTE]\r
> Une information que les lecteurs doivent remarquer, même en survolant.\r
\r
> [!TIP]\r
> Des conseils utiles qui facilitent une tâche.\r
\r
> [!IMPORTANT] À lire avant publication\r
> Un titre personnalisé après le type remplace le titre par défaut.\r
\r
> [!WARNING]\r
> Un contenu critique qui demande une attention immédiate.\r
\r
La syntaxe conteneur fonctionne de la même façon :\r
\r
::: tip\r
Cette astuce utilise la syntaxe conteneur.\r
:::\r
\r
Les environnements académiques intégrés (théorème, lemme, définition, et plus) acceptent aussi des formules dans le corps :\r
\r
::: theorem Théorème de Pythagore\r
Dans un triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés : $a^2 + b^2 = c^2$.\r
:::\r
\r
::: definition\r
Si pour tout $\\varepsilon > 0$ il existe $\\delta > 0$ tel que $0 < |x - a| < \\delta$ implique $|f(x) - L| < \\varepsilon$, alors $\\lim_{x \\to a} f(x) = L$.\r
:::\r
\r
::: proof\r
Découle directement de la définition ci-dessus. CQFD.\r
:::\r
\r
Le nom du type peut être **n'importe quel texte**. Les types non reconnus utilisent un style par défaut, avec le nom comme titre :\r
\r
::: Corollaire\r
N'importe quel nom s'affiche comme un encadré titré.\r
:::\r
\r
## Pour finir\r
\r
Markdown est un langage de balisage simple, puissant et facile à apprendre. Avec les bases et les fonctions avancées ci-dessus, tu peux créer du contenu rapidement et communiquer clairement, que ce soit pour une documentation technique, un blog personnel ou des notes de projet. Nous espérons que ce guide t'aide à révéler le potentiel de Markdown et à rendre l'écriture plus agréable.\r
\r
Ouvre ton éditeur Markdown et commence à créer. Explore Markdown : c'est plus plaisant que tu ne l'imagines !\r
\r
### Pour aller plus loin\r
\r
- [Un autre projet open source d'Alibaba dépasse les 20k étoiles — bravo, fastjson !](https://mp.weixin.qq.com/s/RNKDCK2KoyeuMeEs6GUrow)\r
- [Des questions d'entretien des grandes entreprises tech sur les données massives, qui éliminent 90 % des candidats](https://mp.weixin.qq.com/s/rjGqxUvrEqJNlo09GrT1Dw)\r
- [À quoi servent vraiment les blocs de texte de Java 13](https://mp.weixin.qq.com/s/kalGv5T8AZGxTnLHr2wDsA)\r
- [Classement 2019 des contributions GitHub — Microsoft et Google en tête, Alibaba parmi les 12 premiers](https://mp.weixin.qq.com/s/_q812aGD1b9QvZ2WFI0Qgw)\r
\r
---\r
\r
<center>\r
    <img src="https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/1648303220922-7e14aefa-816e-44c1-8604-ade709ca1c69.png" alt="qr code" style="width: 100px;">\r
</center>\r
`,"de-DE":`# Entdecke die wunderbare Welt von Markdown\r
\r
Willkommen in der wunderbaren Welt von Markdown! Egal, ob du schreibst, entwickelst, blogst oder einfach etwas notieren willst: Markdown kann dein neuer Begleiter sein. Es macht das Schreiben einfach und klar und verwandelt einfachen Text mühelos in schöne Webseiten. Heute gehen wir die Grundlagen und die fortgeschrittene Syntax von Markdown durch, damit du beim Schreiben Freude hast.\r
\r
Markdown ist eine leichtgewichtige Auszeichnungssprache, um einfachen Text zu formatieren. Bekannt für ihre schlichte, intuitive Syntax, kann sie schnell HTML erzeugen. Markdown verbindet Schreiben und Code — einfach und trotzdem leistungsstark.\r
\r
## Grundlagen von Markdown\r
\r
### 1. Überschriften: Gliedere deine Inhalte\r
\r
Erstelle Überschriften mit \`#\`. Die Anzahl der \`#\`-Zeichen gibt die Ebene an.\r
\r
\`\`\`markdown\r
# Heading 1\r
\r
## Heading 2\r
\r
### Heading 3\r
\r
#### Heading 4\r
\`\`\`\r
\r
Das Beispiel oben ergibt eine klare Hierarchie und hält deine Inhalte geordnet.\r
\r
### 2. Absätze und Zeilenumbrüche: Ein natürlicher Fluss\r
\r
In Markdown sind Absätze aufeinanderfolgende Textzeilen. Für einen neuen Absatz lässt du eine Leerzeile zwischen zwei Textblöcken.\r
\r
### 3. Textstile: Hebe deine Worte hervor\r
\r
- **Fett**: Umschließe den Text mit zwei Sternchen oder Unterstrichen, z. B. \`**fett**\` oder \`__fett__\`.\r
- _Kursiv_: Umschließe den Text mit einem Sternchen oder Unterstrich, z. B. \`*kursiv*\` oder \`_kursiv_\`.\r
- ~~Durchgestrichen~~: Umschließe den Text mit zwei Tilden, z. B. \`~~durchgestrichen~~\`.\r
- ==Hervorhebung==: Umschließe den Text mit zwei Gleichheitszeichen, z. B. \`==hervorhebung==\`.\r
- ++Unterstrichen++: Umschließe den Text mit zwei Pluszeichen, z. B. \`++unterstrichen++\`.\r
- ~Wellenlinie~: Umschließe den Text mit einer Tilde, z. B. \`~welle~\`.\r
\r
Diese einfachen Zeichen geben deinem Text Struktur und Betonung.\r
\r
### 4. Listen: Klar und geordnet\r
\r
- **Unsortierte Liste**: Beginne eine Zeile mit \`-\`, \`*\` oder \`+\` und einem Leerzeichen.\r
- **Nummerierte Liste**: Beginne eine Zeile mit einer Zahl und einem Punkt (\`1.\`, \`2.\`).\r
\r
Brauchst du verschachtelte Inhalte? Rücke ein, um Einträge zu verschachteln.\r
\r
- Unsortierter Eintrag 1\r
  1. Verschachtelter nummerierter Eintrag 1\r
  2. Verschachtelter nummerierter Eintrag 2\r
- Unsortierter Eintrag 2\r
\r
1. Nummerierter Eintrag 1\r
2. Nummerierter Eintrag 2\r
\r
### 5. Links und Bilder: Reichere deine Inhalte an\r
\r
- **Link**: Verwende eckige und runde Klammern — \`[Anzeigetext](url)\`.\r
- **Bild**: Wie ein Link, aber mit vorangestelltem \`!\`, z. B. \`![Alternativtext](Bild-URL)\`.\r
\r
[Doocs besuchen](https://github.com/doocs)\r
\r
![doocs](https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/logo-2.png)\r
\r
Reichhaltige Medien, ganz einfach!\r
\r
> WeChat-Offizialkonten erlauben nur Links zu anderen Inhalten von Offizialkonten. Externe Links können wie Links aussehen, lassen sich aber nicht öffnen.\r
\r
> Schreibe solche URLs als normalen Text oder aktiviere **Format → Link → Quellenangabe**, damit Leserinnen und Leser die Ziele unten sehen.\r
\r
Du kannst auch eine horizontale Bildstrecke mit \`<![alt](url),![alt](url)>\` anlegen. Das funktioniert in WeChat-Offizialkonten. Verwende ähnlich große Bilder für das beste Ergebnis.\r
\r
### 6. Zitate: Zitate und nachdenkliche Zeilen\r
\r
Erstelle ein Zitat mit \`>\`. Für verschachtelte Zitate setzt du auf der nächsten Ebene ein weiteres \`>\`.\r
\r
> Das ist ein Zitat\r
>\r
> > Das ist ein verschachteltes Zitat\r
\r
Verschachtelte Zitate geben deinen Belegen mehr Tiefe.\r
\r
### 7. Codeblöcke: Zeige deinen Code\r
\r
- **Inline-Code**: Mit Backticks umschließen, z. B. \`Code\`.\r
- **Codeblock**: Mit drei Backticks umschließen und eine Sprache angeben, z. B.:\r
\r
\`\`\`js\r
console.log(\`Hello, Doocs!\`)\r
\`\`\`\r
\r
Syntaxhervorhebung macht Code leichter lesbar.\r
\r
### 8. Trennlinien: Abschnitte trennen\r
\r
Erstelle eine Linie mit drei oder mehr Zeichen \`-\`, \`*\` oder \`_\`.\r
\r
---\r
\r
So setzt du visuelle Trennungen in deine Inhalte.\r
\r
### 9. Tabellen: Daten klar darstellen\r
\r
Markdown unterstützt einfache Tabellen mit \`|\` und \`-\`, um Zellen und Kopfzeilen zu trennen.\r
\r
| Mitwirkende                                 | E-Mail                 | WeChat-ID    |\r
| ------------------------------------------- | ---------------------- | ------------ |\r
| [yanglbme](https://github.com/yanglbme)     | contact@yanglibin.info | YLB0109      |\r
| [YangFong](https://github.com/YangFong)     | yangfong2022@gmail.com | yq2419731931 |\r
\r
Tabellen halten Daten übersichtlich und lesbar!\r
\r
> Keine Lust, Tabellenmarkup von Hand zu schreiben? Nutze **Bearbeiten → Tabelle einfügen** im Menü oben links für ein schnelles Einfügen.\r
\r
### 10. Inhaltsverzeichnis: Automatische Navigation\r
\r
Setze \`[TOC]\` in eine eigene Zeile, um aus deinen Überschriften ein hierarchisches Inhaltsverzeichnis zu erzeugen.\r
\r
\`\`\`markdown\r
[TOC]\r
\`\`\`\r
\r
> Überschriften der Ebene 1 (\`#\`) sind ausgenommen. Ankerlinks entstehen aus der Position jeder Überschrift im Dokument.\r
\r
## Fortgeschrittenes Markdown\r
\r
### 1. LaTeX-Formeln: Mathematik, die sitzt\r
\r
Markdown kann LaTeX-Mathematik einbetten:\r
\r
- **Inline**: Mit \`$\` umschließen, z. B. $E = mc^2$.\r
- **Block**: Mit \`$$\` umschließen, z. B.:\r
\r
$$\r
\\begin{aligned}\r
d_{i, j} &\\leftarrow d_{i, j} + 1 \\\\\r
d_{i, y + 1} &\\leftarrow d_{i, y + 1} - 1 \\\\\r
d_{x + 1, j} &\\leftarrow d_{x + 1, j} - 1 \\\\\r
d_{x + 1, y + 1} &\\leftarrow d_{x + 1, y + 1} + 1\r
\\end{aligned}\r
$$\r
\r
Standard-LaTeX-Begrenzer werden ebenfalls unterstützt:\r
\r
- **Inline**: \`\\(...\\)\`, z. B. \\(x^2 + y^2 = z^2\\).\r
- **Block**: \`\\[...\\]\`, z. B.:\r
\r
\\[\r
\\int\\_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}\r
\\]\r
\r
Du kannst Stile in einem Absatz mischen: klassisch $a + b = c$ und LaTeX \\(d + e = f\\).\r
\r
1. Blockformel in einer Liste 1\r
\r
$$\r
\\chi^2 = \\sum \\frac{(O - E)^2}{E}\r
$$\r
\r
2. Blockformel in einer Liste 2\r
\r
$$\r
\\chi^2 = \\sum \\frac{(|O - E| - 0.5)^2}{E}\r
$$\r
\r
Perfekt für komplexe Mathematik!\r
\r
> [!TIP]\r
> Klicke in der Vorschau auf eine LaTeX-Formel, um den Formeleditor zu öffnen, inklusive eingebauter Formelbibliothek für schnelle Änderungen.\r
\r
### 2. Mermaid-Diagramme: Abläufe sichtbar machen\r
\r
Mit Mermaid erstellst du Flussdiagramme, Sequenzdiagramme und mehr direkt in Markdown.\r
\r
\`\`\`mermaid\r
graph LR\r
  A[GraphCommand] --> B[update]\r
  A --> C[goto]\r
  A --> D[send]\r
\r
  B --> B1[Update state]\r
  C --> C1[Flow control]\r
  D --> D1[Send message]\r
\`\`\`\r
\r
\`\`\`mermaid\r
graph TD;\r
  A-->B;\r
  A-->C;\r
  B-->D;\r
  C-->D;\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title Key elements in Product X\r
  "Calcium" : 42.96\r
  "Potassium" : 50.05\r
  "Magnesium" : 10.01\r
  "Iron" : 5\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title Why stay home all day?\r
  "Love staying in" : 45\r
  "Too hot outside" : 70\r
  "Broke" : 500\r
  "No plans" : 95\r
\`\`\`\r
\r
Diagramme machen Abläufe klar und Dokumente professioneller.\r
\r
> Mehr dazu: [Mermaid-Benutzerhandbuch](https://mermaid.js.org/intro/getting-started.html).\r
\r
### 3. PlantUML-Diagramme: Abläufe sichtbar machen\r
\r
PlantUML ist ein weiteres starkes Werkzeug für Flussdiagramme, Sequenzdiagramme und mehr in Markdown.\r
\r
\`\`\`plantuml\r
@startuml\r
participant Participant as Foo\r
actor       Actor       as Foo1\r
boundary    Boundary    as Foo2\r
control     Control     as Foo3\r
entity      Entity      as Foo4\r
database    Database    as Foo5\r
collections Collections as Foo6\r
queue       Queue       as Foo7\r
Foo -> Foo1 : To actor\r
Foo -> Foo2 : To boundary\r
Foo -> Foo3 : To control\r
Foo -> Foo4 : To entity\r
Foo -> Foo5 : To database\r
Foo -> Foo6 : To collections\r
Foo -> Foo7: To queue\r
@enduml\r
\`\`\`\r
\r
> Mehr dazu: [PlantUML-Startseite](https://plantuml.com/).\r
\r
### 4. Infografik: Daten sichtbar machen\r
\r
Eine Infografik-Engine der nächsten Generation, die Text zum Leben erweckt!\r
\r
\`\`\`infographic\r
infographic list-row-horizontal-icon-arrow\r
data\r
  title Customer growth engine\r
  desc Multi-channel reach and repurchase\r
  items\r
    - label Lead acquisition\r
      value 18.6\r
      desc Ads and content acquisition\r
      icon rocket-launch\r
    - label Conversion lift\r
      value 12.4\r
      desc Lead scoring and follow-ups\r
      icon progress-check\r
    - label Repurchase\r
      value 9.8\r
      desc Membership and benefits\r
      icon account-sync\r
    - label Word of mouth\r
      value 6.2\r
      desc Community incentives and referrals\r
      icon account-group\r
\`\`\`\r
\r
> Mehr dazu: [AntV-Infografik-Galerie](https://infographic.antv.vision/gallery).\r
\r
### 5. Ruby-Annotationen: Lautschrift\r
\r
Zwei Formate werden unterstützt:\r
\r
\`\`\`md\r
1. [text]{reading}\r
2. [text]^(reading)\r
\`\`\`\r
\r
So sehen sie aus:\r
\r
[你好]{nǐ hǎo} [世界]{shì jiè}\r
\r
Unterstützte Trennzeichen: \`・\` (Mittelpunkt), \`．\` (Punkt in voller Breite), \`。\` (ideografischer Punkt), \`-\` (Bindestrich)\r
\r
Beispiele:\r
\r
\`\`\`md\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\`\`\`\r
\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\r
Wenn die Anzahl der Silben und Trennzeichen nicht zusammenpasst, wird automatisch die nächste passende Aufteilung gewählt.\r
\r
\`\`\`md\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\`\`\`\r
\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\r
### 6. Hinweise und Umgebungen: Wichtiges hervorheben\r
\r
Mit \`> [!type]\` oder \`::: type ... :::\` erzeugst du gestaltete Hinweise. Hinter dem Typ kannst du einen **eigenen Titel** setzen; der Inhalt unterstützt volles Markdown und Mathematik.\r
\r
Häufige Hinweistypen:\r
\r
> [!NOTE]\r
> Informationen, die auch beim Überfliegen auffallen sollen.\r
\r
> [!TIP]\r
> Hilfreiche Tipps, die eine Aufgabe leichter machen.\r
\r
> [!IMPORTANT] Vor der Veröffentlichung lesen\r
> Ein eigener Titel hinter dem Typ ersetzt den Standardtitel.\r
\r
> [!WARNING]\r
> Kritische Inhalte, die sofort Aufmerksamkeit brauchen.\r
\r
Die Container-Syntax funktioniert genauso:\r
\r
::: tip\r
Dieser Tipp nutzt die Container-Syntax.\r
:::\r
\r
Eingebaute akademische Umgebungen (Theorem, Lemma, Definition und weitere) nehmen im Inhalt auch Formeln an:\r
\r
::: theorem Satz des Pythagoras\r
In einem rechtwinkligen Dreieck ist das Quadrat der Hypotenuse gleich der Summe der Quadrate der beiden anderen Seiten: $a^2 + b^2 = c^2$.\r
:::\r
\r
::: definition\r
Wenn es zu jedem $\\varepsilon > 0$ ein $\\delta > 0$ gibt, sodass aus $0 < |x - a| < \\delta$ folgt, dass $|f(x) - L| < \\varepsilon$, dann gilt $\\lim_{x \\to a} f(x) = L$.\r
:::\r
\r
::: proof\r
Folgt unmittelbar aus der Definition oben. q. e. d.\r
:::\r
\r
Der Typname kann **beliebiger Text** sein. Unbekannte Typen nutzen einen Standardstil und den Namen als Titel:\r
\r
::: Folgerung\r
Jeder Name wird als Kasten mit Titel dargestellt.\r
:::\r
\r
## Schluss\r
\r
Markdown ist eine einfache, leistungsstarke und leicht zu lernende Auszeichnungssprache. Mit den Grundlagen und den fortgeschrittenen Möglichkeiten oben erstellst du Inhalte schnell und erklärst sie klar — ob für technische Dokumente, einen persönlichen Blog oder Projektnotizen. Dieser Leitfaden soll dir helfen, das Potenzial von Markdown zu nutzen und das Schreiben angenehmer zu machen.\r
\r
Öffne deinen Markdown-Editor und leg los. Entdecke Markdown — es macht mehr Freude, als du vielleicht erwartest!\r
\r
### Weiterlesen\r
\r
- [Noch ein Open-Source-Projekt von Alibaba knackt 20k+ Sterne — Glückwunsch, fastjson!](https://mp.weixin.qq.com/s/RNKDCK2KoyeuMeEs6GUrow)\r
- [Interviewfragen zu Massendaten der großen Internetkonzerne, an denen 90 % der Kandidaten scheitern](https://mp.weixin.qq.com/s/rjGqxUvrEqJNlo09GrT1Dw)\r
- [Wie Textblöcke in Java 13 wirklich helfen](https://mp.weixin.qq.com/s/kalGv5T8AZGxTnLHr2wDsA)\r
- [GitHub-Beitragsranking 2019 — Microsoft und Google vorn, Alibaba in den Top 12](https://mp.weixin.qq.com/s/_q812aGD1b9QvZ2WFI0Qgw)\r
\r
---\r
\r
<center>\r
    <img src="https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/1648303220922-7e14aefa-816e-44c1-8604-ade709ca1c69.png" alt="qr code" style="width: 100px;">\r
</center>\r
`,"ru-RU":`# Исследуйте удивительный мир Markdown\r
\r
Добро пожаловать в удивительный мир Markdown! Пишете ли вы, разрабатываете, ведёте блог или просто хотите набросать заметку — Markdown станет вашим новым спутником. Он делает письмо простым и ясным и легко превращает обычный текст в красивые веб-страницы. Сегодня мы разберём основы и расширенный синтаксис Markdown, чтобы по пути вам было приятно писать.\r
\r
Markdown — лёгкий язык разметки для оформления простого текста. Его ценят за простой и понятный синтаксис, с которым можно быстро получить HTML. Markdown удачно соединяет текст и код: он прост и при этом силён.\r
\r
## Основы Markdown\r
\r
### 1. Заголовки: структура текста\r
\r
Заголовки создаются символом \`#\`. Число символов \`#\` задаёт уровень заголовка.\r
\r
\`\`\`markdown\r
# Heading 1\r
\r
## Heading 2\r
\r
### Heading 3\r
\r
#### Heading 4\r
\`\`\`\r
\r
Фрагмент выше даёт ясную иерархию и помогает упорядочить текст.\r
\r
### 2. Абзацы и переносы строк: естественный ритм\r
\r
В Markdown абзац — это идущие подряд строки текста. Чтобы начать новый абзац, оставьте пустую строку между двумя блоками.\r
\r
### 3. Начертание: расставьте акценты\r
\r
- **Жирный**: заключите текст в две звёздочки или два подчёркивания, например \`**жирный**\` или \`__жирный__\`.\r
- _Курсив_: одна звёздочка или одно подчёркивание, например \`*курсив*\` или \`_курсив_\`.\r
- ~~Зачёркнутый~~: две тильды, например \`~~зачёркнутый~~\`.\r
- ==Выделение==: два знака равенства, например \`==выделение==\`.\r
- ++Подчёркнутый++: два плюса, например \`++подчёркнутый++\`.\r
- ~Волнистое подчёркивание~: одна тильда, например \`~волна~\`.\r
\r
Эти простые знаки добавляют тексту иерархию и акценты.\r
\r
### 4. Списки: порядок и ясность\r
\r
- **Маркированный список**: начните строку с \`-\`, \`*\` или \`+\` и пробела.\r
- **Нумерованный список**: начните строку с числа и точки (\`1.\`, \`2.\`).\r
\r
Нужна вложенность? Сделайте отступ.\r
\r
- Маркированный пункт 1\r
  1. Вложенный нумерованный пункт 1\r
  2. Вложенный нумерованный пункт 2\r
- Маркированный пункт 2\r
\r
1. Нумерованный пункт 1\r
2. Нумерованный пункт 2\r
\r
### 5. Ссылки и изображения: насыщенный текст\r
\r
- **Ссылка**: квадратные и круглые скобки — \`[текст ссылки](url)\`.\r
- **Изображение**: как ссылка, но с \`!\` в начале, например \`![альтернативный текст](url изображения)\`.\r
\r
[Перейти к Doocs](https://github.com/doocs)\r
\r
![doocs](https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/logo-2.png)\r
\r
Насыщенные материалы — без лишней сложности!\r
\r
> Официальные аккаунты WeChat разрешают ссылки только на материалы других официальных аккаунтов. Внешние ссылки могут выглядеть как ссылки, но открыть их нельзя.\r
\r
> Записывайте такие URL обычным текстом или включите **Формат → Преобразовать внешние ссылки WeChat в сноски**, чтобы читатели видели адреса внизу.\r
\r
Горизонтальную карусель изображений можно сделать так: \`<![alt](url),![alt](url)>\`. Она работает в официальных аккаунтах WeChat. Для лучшего вида берите изображения близкого размера.\r
\r
### 6. Цитаты: чужие слова и мысли\r
\r
Цитата начинается с \`>\`. Для вложенной цитаты добавьте ещё один \`>\` на следующем уровне.\r
\r
> Это цитата\r
>\r
> > Это вложенная цитата\r
\r
Вложенные цитаты придают ссылкам на источники больше глубины.\r
\r
### 7. Блоки кода: покажите код\r
\r
- **Встроенный код**: заключите в обратные кавычки, например \`код\`.\r
- **Блок кода**: три обратные кавычки и язык, например:\r
\r
\`\`\`js\r
console.log(\`Hello, Doocs!\`)\r
\`\`\`\r
\r
Подсветка синтаксиса делает код легче для чтения.\r
\r
### 8. Горизонтальные линии: разделите разделы\r
\r
Линия — это три или больше символов \`-\`, \`*\` или \`_\`.\r
\r
---\r
\r
Так вы визуально отделяете части текста.\r
\r
### 9. Таблицы: данные наглядно\r
\r
Markdown поддерживает простые таблицы: \`|\` и \`-\` разделяют ячейки и заголовок.\r
\r
| Участник                                    | Эл. почта              | ID WeChat    |\r
| ------------------------------------------- | ---------------------- | ------------ |\r
| [yanglbme](https://github.com/yanglbme)     | contact@yanglibin.info | YLB0109      |\r
| [YangFong](https://github.com/YangFong)     | yangfong2022@gmail.com | yq2419731931 |\r
\r
Таблицы делают данные аккуратными и читаемыми!\r
\r
> Устали набирать разметку таблицы вручную? Воспользуйтесь **Правка → Вставить таблицу** в меню слева сверху.\r
\r
### 10. Оглавление: автоматическая навигация\r
\r
Поставьте \`[TOC]\` на отдельной строке, чтобы собрать иерархическое оглавление по заголовкам.\r
\r
\`\`\`markdown\r
[TOC]\r
\`\`\`\r
\r
> Заголовки первого уровня (\`#\`) не включаются. Якорные ссылки строятся по положению каждого заголовка в документе.\r
\r
## Расширенный Markdown\r
\r
### 1. Формулы LaTeX: математика как надо\r
\r
В Markdown можно встраивать математику LaTeX:\r
\r
- **В строке**: оберните в \`$\`, например $E = mc^2$.\r
- **Блоком**: оберните в \`$$\`, например:\r
\r
$$\r
\\begin{aligned}\r
d_{i, j} &\\leftarrow d_{i, j} + 1 \\\\\r
d_{i, y + 1} &\\leftarrow d_{i, y + 1} - 1 \\\\\r
d_{x + 1, j} &\\leftarrow d_{x + 1, j} - 1 \\\\\r
d_{x + 1, y + 1} &\\leftarrow d_{x + 1, y + 1} + 1\r
\\end{aligned}\r
$$\r
\r
Также поддерживаются стандартные ограничители LaTeX:\r
\r
- **В строке**: \`\\(...\\)\`, например \\(x^2 + y^2 = z^2\\).\r
- **Блоком**: \`\\[...\\]\`, например:\r
\r
\\[\r
\\int\\_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}\r
\\]\r
\r
В одном абзаце можно смешивать стили: классический $a + b = c$ и LaTeX \\(d + e = f\\).\r
\r
1. Блочная формула внутри списка 1\r
\r
$$\r
\\chi^2 = \\sum \\frac{(O - E)^2}{E}\r
$$\r
\r
2. Блочная формула внутри списка 2\r
\r
$$\r
\\chi^2 = \\sum \\frac{(|O - E| - 0.5)^2}{E}\r
$$\r
\r
Для сложной математики — то, что нужно!\r
\r
> [!TIP]\r
> Нажмите на формулу LaTeX в предпросмотре, чтобы открыть редактор формул со встроенной библиотекой для быстрых правок.\r
\r
### 2. Диаграммы Mermaid: наглядные процессы\r
\r
Mermaid позволяет создавать блок-схемы, диаграммы последовательности и другое прямо в Markdown.\r
\r
\`\`\`mermaid\r
graph LR\r
  A[GraphCommand] --> B[update]\r
  A --> C[goto]\r
  A --> D[send]\r
\r
  B --> B1[Update state]\r
  C --> C1[Flow control]\r
  D --> D1[Send message]\r
\`\`\`\r
\r
\`\`\`mermaid\r
graph TD;\r
  A-->B;\r
  A-->C;\r
  B-->D;\r
  C-->D;\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title Key elements in Product X\r
  "Calcium" : 42.96\r
  "Potassium" : 50.05\r
  "Magnesium" : 10.01\r
  "Iron" : 5\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title Why stay home all day?\r
  "Love staying in" : 45\r
  "Too hot outside" : 70\r
  "Broke" : 500\r
  "No plans" : 95\r
\`\`\`\r
\r
Диаграммы делают процессы понятными, а документы — профессиональнее.\r
\r
> Подробнее: [Руководство пользователя Mermaid](https://mermaid.js.org/intro/getting-started.html).\r
\r
### 3. Диаграммы PlantUML: наглядные процессы\r
\r
PlantUML — ещё один мощный инструмент для блок-схем, диаграмм последовательности и другого в Markdown.\r
\r
\`\`\`plantuml\r
@startuml\r
participant Participant as Foo\r
actor       Actor       as Foo1\r
boundary    Boundary    as Foo2\r
control     Control     as Foo3\r
entity      Entity      as Foo4\r
database    Database    as Foo5\r
collections Collections as Foo6\r
queue       Queue       as Foo7\r
Foo -> Foo1 : To actor\r
Foo -> Foo2 : To boundary\r
Foo -> Foo3 : To control\r
Foo -> Foo4 : To entity\r
Foo -> Foo5 : To database\r
Foo -> Foo6 : To collections\r
Foo -> Foo7: To queue\r
@enduml\r
\`\`\`\r
\r
> Подробнее: [Сайт PlantUML](https://plantuml.com/).\r
\r
### 4. Инфографика: данные наглядно\r
\r
Движок инфографики нового поколения оживляет текст!\r
\r
\`\`\`infographic\r
infographic list-row-horizontal-icon-arrow\r
data\r
  title Customer growth engine\r
  desc Multi-channel reach and repurchase\r
  items\r
    - label Lead acquisition\r
      value 18.6\r
      desc Ads and content acquisition\r
      icon rocket-launch\r
    - label Conversion lift\r
      value 12.4\r
      desc Lead scoring and follow-ups\r
      icon progress-check\r
    - label Repurchase\r
      value 9.8\r
      desc Membership and benefits\r
      icon account-sync\r
    - label Word of mouth\r
      value 6.2\r
      desc Community incentives and referrals\r
      icon account-group\r
\`\`\`\r
\r
> Подробнее: [Галерея инфографики AntV](https://infographic.antv.vision/gallery).\r
\r
### 5. Фонетические аннотации: чтение над текстом\r
\r
Поддерживаются два формата:\r
\r
\`\`\`md\r
1. [text]{reading}\r
2. [text]^(reading)\r
\`\`\`\r
\r
Примеры отображения:\r
\r
[你好]{nǐ hǎo} [世界]{shì jiè}\r
\r
Поддерживаемые разделители: \`・\` (интерпункт), \`．\` (полноширинная точка), \`。\` (точка CJK), \`-\` (дефис)\r
\r
Примеры:\r
\r
\`\`\`md\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\`\`\`\r
\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\r
Если число слогов и разделителей не совпадает, автоматически выбирается ближайший подходящий вариант.\r
\r
\`\`\`md\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\`\`\`\r
\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\r
### 6. Выноски и окружения: выделите главное\r
\r
С помощью \`> [!тип]\` или \`::: тип ... :::\` создаются оформленные выноски. После типа можно указать **свой заголовок**; в теле доступны полный Markdown и формулы.\r
\r
Частые типы выносок:\r
\r
> [!NOTE]\r
> Сведения, которые стоит заметить даже при беглом чтении.\r
\r
> [!TIP]\r
> Полезные советы, которые упрощают задачу.\r
\r
> [!IMPORTANT] Прочитайте перед публикацией\r
> Свой заголовок после типа заменяет заголовок по умолчанию.\r
\r
> [!WARNING]\r
> Важное содержание, требующее немедленного внимания.\r
\r
Синтаксис контейнера работает так же:\r
\r
::: tip\r
Эта подсказка использует синтаксис контейнера.\r
:::\r
\r
Встроенные академические окружения (теорема, лемма, определение и другие) тоже принимают формулы в теле:\r
\r
::: theorem Теорема Пифагора\r
В прямоугольном треугольнике квадрат гипотенузы равен сумме квадратов двух других сторон: $a^2 + b^2 = c^2$.\r
:::\r
\r
::: definition\r
Если для всякого $\\varepsilon > 0$ существует $\\delta > 0$ такое, что из $0 < |x - a| < \\delta$ следует $|f(x) - L| < \\varepsilon$, то $\\lim_{x \\to a} f(x) = L$.\r
:::\r
\r
::: proof\r
Непосредственно следует из определения выше. Что и требовалось доказать.\r
:::\r
\r
Имя типа может быть **любым текстом**. Нераспознанные типы оформляются стилем по умолчанию, а имя становится заголовком:\r
\r
::: Следствие\r
Любое имя отображается как блок с заголовком.\r
:::\r
\r
## Заключение\r
\r
Markdown — простой, мощный и лёгкий для освоения язык разметки. С основами и расширенными возможностями выше вы быстро создадите материал и ясно донесёте мысль — будь то техническая документация, личный блог или заметки к проекту. Надеемся, это руководство поможет вам раскрыть возможности Markdown и сделает письмо приятнее.\r
\r
Откройте редактор Markdown и начните создавать. Исследуйте Markdown — он приятнее, чем может показаться!\r
\r
### Что почитать дальше\r
\r
- [Ещё один открытый проект Alibaba набрал 20k+ звёзд — поздравляем, fastjson!](https://mp.weixin.qq.com/s/RNKDCK2KoyeuMeEs6GUrow)\r
- [Вопросы с собеседований в крупных IT-компаниях по большим данным, которые отсеивают 90% кандидатов](https://mp.weixin.qq.com/s/rjGqxUvrEqJNlo09GrT1Dw)\r
- [Чем на самом деле полезны текстовые блоки в Java 13](https://mp.weixin.qq.com/s/kalGv5T8AZGxTnLHr2wDsA)\r
- [Рейтинг вклада на GitHub за 2019 год: Microsoft и Google лидируют, Alibaba в первой дюжине](https://mp.weixin.qq.com/s/_q812aGD1b9QvZ2WFI0Qgw)\r
\r
---\r
\r
<center>\r
    <img src="https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/1648303220922-7e14aefa-816e-44c1-8604-ade709ca1c69.png" alt="qr code" style="width: 100px;">\r
</center>\r
`,"pt-BR":`# Explore o maravilhoso mundo do Markdown\r
\r
Bem-vindo ao maravilhoso mundo do Markdown! Seja você escritor, desenvolvedor, blogueiro ou alguém que só quer anotar ideias, o Markdown pode ser seu novo companheiro. Ele torna a escrita simples e clara e transforma texto puro em páginas bonitas com facilidade. Hoje vamos percorrer a sintaxe básica e a avançada do Markdown para você aproveitar o caminho enquanto escreve.\r
\r
O Markdown é uma linguagem de marcação leve para formatar texto puro. Conhecido pela sintaxe simples e intuitiva, ele gera HTML rapidamente. O Markdown é a combinação perfeita de escrita e código: simples e poderoso.\r
\r
## Fundamentos do Markdown\r
\r
### 1. Títulos: estruture o conteúdo\r
\r
Crie títulos com \`#\`. A quantidade de caracteres \`#\` indica o nível do título.\r
\r
\`\`\`markdown\r
# Heading 1\r
\r
## Heading 2\r
\r
### Heading 3\r
\r
#### Heading 4\r
\`\`\`\r
\r
O trecho acima gera uma hierarquia clara que mantém o conteúdo organizado.\r
\r
### 2. Parágrafos e quebras de linha: fluxo natural\r
\r
No Markdown, parágrafos são linhas consecutivas de texto. Para começar um novo parágrafo, deixe uma linha em branco entre dois blocos de texto.\r
\r
### 3. Estilos de texto: dê ênfase às palavras\r
\r
- **Negrito**: envolva o texto com dois asteriscos ou sublinhados, ex.: \`**negrito**\` ou \`__negrito__\`.\r
- _Itálico_: envolva o texto com um asterisco ou sublinhado, ex.: \`*itálico*\` ou \`_itálico_\`.\r
- ~~Tachado~~: envolva o texto com dois tils, ex.: \`~~tachado~~\`.\r
- ==Destaque==: envolva o texto com dois sinais de igual, ex.: \`==destaque==\`.\r
- ++Sublinhado++: envolva o texto com dois sinais de mais, ex.: \`++sublinhado++\`.\r
- ~Sublinhado ondulado~: envolva o texto com um til, ex.: \`~ondulado~\`.\r
\r
Essas marcas simples dão hierarquia e ênfase à sua escrita.\r
\r
### 4. Listas: limpas e ordenadas\r
\r
- **Lista não ordenada**: comece a linha com \`-\`, \`*\` ou \`+\` seguido de um espaço.\r
- **Lista ordenada**: comece a linha com um número e um ponto (\`1.\`, \`2.\`).\r
\r
Precisa de conteúdo aninhado? Indente para aninhar os itens.\r
\r
- Item não ordenado 1\r
  1. Item ordenado aninhado 1\r
  2. Item ordenado aninhado 2\r
- Item não ordenado 2\r
\r
1. Item ordenado 1\r
2. Item ordenado 2\r
\r
### 5. Links e imagens: enriqueça o conteúdo\r
\r
- **Link**: use colchetes e parênteses — \`[texto de exibição](url)\`.\r
- **Imagem**: igual a um link, mas com \`!\` na frente, ex.: \`![texto alternativo](url da imagem)\`.\r
\r
[Visite o Doocs](https://github.com/doocs)\r
\r
![doocs](https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/logo-2.png)\r
\r
Mídia rica, de um jeito simples!\r
\r
> Contas oficiais do WeChat só permitem links para outros conteúdos de contas oficiais. Links externos podem parecer links, mas não abrem.\r
\r
> Escreva essas URLs como texto puro ou ative **Formato → Converter links externos do WeChat em notas de rodapé** para os leitores verem os destinos no final.\r
\r
Você também pode criar um carrossel horizontal de imagens com \`<![alt](url),![alt](url)>\`, que funciona em contas oficiais do WeChat. Use imagens de tamanho parecido para o melhor resultado.\r
\r
### 6. Citações: frases e reflexões\r
\r
Crie uma citação com \`>\`. Para citações aninhadas, acrescente outro \`>\` no nível seguinte.\r
\r
> Esta é uma citação\r
>\r
> > Esta é uma citação aninhada\r
\r
Citações aninhadas dão mais profundidade às suas referências.\r
\r
### 7. Blocos de código: mostre seu código\r
\r
- **Código inline**: envolva com crases, ex.: \`código\`.\r
- **Bloco de código**: envolva com três crases e indique a linguagem, ex.:\r
\r
\`\`\`js\r
console.log(\`Hello, Doocs!\`)\r
\`\`\`\r
\r
O realce de sintaxe deixa o código mais fácil de ler.\r
\r
### 8. Linhas horizontais: separe as seções\r
\r
Crie uma linha com três ou mais caracteres \`-\`, \`*\` ou \`_\`.\r
\r
---\r
\r
Dê uma separação visual ao conteúdo.\r
\r
### 9. Tabelas: apresente dados com clareza\r
\r
O Markdown aceita tabelas simples com \`|\` e \`-\` para separar células e cabeçalhos.\r
\r
| Colaborador                                 | E-mail                 | ID do WeChat |\r
| ------------------------------------------- | ---------------------- | ------------ |\r
| [yanglbme](https://github.com/yanglbme)     | contact@yanglibin.info | YLB0109      |\r
| [YangFong](https://github.com/YangFong)     | yangfong2022@gmail.com | yq2419731931 |\r
\r
Tabelas deixam os dados organizados e fáceis de ler!\r
\r
> Cansou de escrever a marcação da tabela à mão? Use **Editar → Inserir tabela** no menu superior esquerdo para inserir rápido.\r
\r
### 10. Sumário: navegação gerada automaticamente\r
\r
Coloque \`[TOC]\` em uma linha própria para gerar um sumário hierárquico a partir dos títulos.\r
\r
\`\`\`markdown\r
[TOC]\r
\`\`\`\r
\r
> Títulos de nível 1 (\`#\`) ficam de fora. Os links âncora são gerados a partir da posição de cada título no documento.\r
\r
## Markdown avançado\r
\r
### 1. Fórmulas LaTeX: matemática do jeito certo\r
\r
O Markdown pode incorporar matemática em LaTeX:\r
\r
- **Em linha**: envolva com \`$\`, ex.: $E = mc^2$.\r
- **Bloco**: envolva com \`$$\`, ex.:\r
\r
$$\r
\\begin{aligned}\r
d_{i, j} &\\leftarrow d_{i, j} + 1 \\\\\r
d_{i, y + 1} &\\leftarrow d_{i, y + 1} - 1 \\\\\r
d_{x + 1, j} &\\leftarrow d_{x + 1, j} - 1 \\\\\r
d_{x + 1, y + 1} &\\leftarrow d_{x + 1, y + 1} + 1\r
\\end{aligned}\r
$$\r
\r
Delimitadores LaTeX padrão também são aceitos:\r
\r
- **Em linha**: \`\\(...\\)\`, ex.: \\(x^2 + y^2 = z^2\\).\r
- **Bloco**: \`\\[...\\]\`, ex.:\r
\r
\\[\r
\\int\\_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}\r
\\]\r
\r
Você pode misturar os estilos no mesmo parágrafo: o clássico $a + b = c$ e o LaTeX \\(d + e = f\\).\r
\r
1. Fórmula em bloco dentro de uma lista 1\r
\r
$$\r
\\chi^2 = \\sum \\frac{(O - E)^2}{E}\r
$$\r
\r
2. Fórmula em bloco dentro de uma lista 2\r
\r
$$\r
\\chi^2 = \\sum \\frac{(|O - E| - 0.5)^2}{E}\r
$$\r
\r
Perfeito para matemática complexa!\r
\r
> [!TIP]\r
> Clique em uma fórmula LaTeX na prévia para abrir o editor de fórmulas, com uma biblioteca integrada para edições rápidas.\r
\r
### 2. Diagramas Mermaid: visualize fluxos\r
\r
O Mermaid permite criar fluxogramas, diagramas de sequência e muito mais dentro do Markdown.\r
\r
\`\`\`mermaid\r
graph LR\r
  A[GraphCommand] --> B[update]\r
  A --> C[goto]\r
  A --> D[send]\r
\r
  B --> B1[Update state]\r
  C --> C1[Flow control]\r
  D --> D1[Send message]\r
\`\`\`\r
\r
\`\`\`mermaid\r
graph TD;\r
  A-->B;\r
  A-->C;\r
  B-->D;\r
  C-->D;\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title Key elements in Product X\r
  "Calcium" : 42.96\r
  "Potassium" : 50.05\r
  "Magnesium" : 10.01\r
  "Iron" : 5\r
\`\`\`\r
\r
\`\`\`mermaid\r
pie\r
  title Why stay home all day?\r
  "Love staying in" : 45\r
  "Too hot outside" : 70\r
  "Broke" : 500\r
  "No plans" : 95\r
\`\`\`\r
\r
Diagramas deixam os processos claros e os documentos mais profissionais.\r
\r
> Saiba mais: [Guia do usuário do Mermaid](https://mermaid.js.org/intro/getting-started.html).\r
\r
### 3. Diagramas PlantUML: visualize fluxos\r
\r
O PlantUML é outra ferramenta poderosa para fluxogramas, diagramas de sequência e muito mais no Markdown.\r
\r
\`\`\`plantuml\r
@startuml\r
participant Participant as Foo\r
actor       Actor       as Foo1\r
boundary    Boundary    as Foo2\r
control     Control     as Foo3\r
entity      Entity      as Foo4\r
database    Database    as Foo5\r
collections Collections as Foo6\r
queue       Queue       as Foo7\r
Foo -> Foo1 : To actor\r
Foo -> Foo2 : To boundary\r
Foo -> Foo3 : To control\r
Foo -> Foo4 : To entity\r
Foo -> Foo5 : To database\r
Foo -> Foo6 : To collections\r
Foo -> Foo7: To queue\r
@enduml\r
\`\`\`\r
\r
> Saiba mais: [Página inicial do PlantUML](https://plantuml.com/).\r
\r
### 4. Infográfico: visualize dados\r
\r
Um motor de infográficos de nova geração que dá vida ao texto!\r
\r
\`\`\`infographic\r
infographic list-row-horizontal-icon-arrow\r
data\r
  title Customer growth engine\r
  desc Multi-channel reach and repurchase\r
  items\r
    - label Lead acquisition\r
      value 18.6\r
      desc Ads and content acquisition\r
      icon rocket-launch\r
    - label Conversion lift\r
      value 12.4\r
      desc Lead scoring and follow-ups\r
      icon progress-check\r
    - label Repurchase\r
      value 9.8\r
      desc Membership and benefits\r
      icon account-sync\r
    - label Word of mouth\r
      value 6.2\r
      desc Community incentives and referrals\r
      icon account-group\r
\`\`\`\r
\r
> Saiba mais: [Galeria de infográficos do AntV](https://infographic.antv.vision/gallery).\r
\r
### 5. Anotações ruby: marcação fonética\r
\r
Dois formatos são aceitos:\r
\r
\`\`\`md\r
1. [text]{reading}\r
2. [text]^(reading)\r
\`\`\`\r
\r
Exemplos renderizados:\r
\r
[你好]{nǐ hǎo} [世界]{shì jiè}\r
\r
Separadores aceitos: \`・\` (ponto médio), \`．\` (ponto de largura total), \`。\` (ponto CJK), \`-\` (hífen)\r
\r
Exemplos:\r
\r
\`\`\`md\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\`\`\`\r
\r
[你好世界]{nǐ・hǎo・shì・jiè}\r
[小夜時雨]^(さ・よ・しぐれ)\r
\r
Quando a quantidade de sílabas e separadores não coincide, o encaixe mais próximo é escolhido automaticamente.\r
\r
\`\`\`md\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\`\`\`\r
\r
[小夜時雨]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ}\r
[小夜]{さ・よ・しぐれ}\r
[小夜時雨]{さ・よ・しぐれ・extra}\r
\r
### 6. Destaques e ambientes: realce os pontos principais\r
\r
Use \`> [!tipo]\` ou \`::: tipo ... :::\` para criar destaques com estilo. Você pode acrescentar um **título personalizado** depois do tipo; o corpo aceita Markdown completo e matemática.\r
\r
Tipos comuns de destaque:\r
\r
> [!NOTE]\r
> Informação que o leitor deve notar mesmo numa leitura rápida.\r
\r
> [!TIP]\r
> Dicas úteis que facilitam uma tarefa.\r
\r
> [!IMPORTANT] Leia antes de publicar\r
> Um título personalizado depois do tipo substitui o padrão.\r
\r
> [!WARNING]\r
> Conteúdo crítico que precisa de atenção imediata.\r
\r
A sintaxe de contêiner funciona do mesmo jeito:\r
\r
::: tip\r
Esta dica usa a sintaxe de contêiner.\r
:::\r
\r
Ambientes acadêmicos integrados (teorema, lema, definição e outros) também aceitam fórmulas no corpo:\r
\r
::: theorem Teorema de Pitágoras\r
Em um triângulo retângulo, o quadrado da hipotenusa é igual à soma dos quadrados dos outros dois lados: $a^2 + b^2 = c^2$.\r
:::\r
\r
::: definition\r
Se para todo $\\varepsilon > 0$ existe $\\delta > 0$ tal que $0 < |x - a| < \\delta$ implica $|f(x) - L| < \\varepsilon$, então $\\lim_{x \\to a} f(x) = L$.\r
:::\r
\r
::: proof\r
Segue diretamente da definição acima. C.Q.D.\r
:::\r
\r
O nome do tipo pode ser **qualquer texto**. Tipos não reconhecidos usam um estilo padrão com o nome como título:\r
\r
::: Corolário\r
Qualquer nome é renderizado como uma caixa com título.\r
:::\r
\r
## Encerramento\r
\r
O Markdown é uma linguagem de marcação simples, poderosa e fácil de aprender. Com o básico e os recursos avançados acima, você cria conteúdo rápido e se comunica com clareza — em documentação técnica, um blog pessoal ou notas de projeto. Esperamos que este guia ajude você a descobrir o potencial do Markdown e tornar a escrita mais prazerosa.\r
\r
Abra seu editor Markdown e comece a criar. Explore o Markdown — ele é mais encantador do que você imagina!\r
\r
### Leitura adicional\r
\r
- [Mais um projeto open source da Alibaba passa de 20 mil estrelas — parabéns, fastjson!](https://mp.weixin.qq.com/s/RNKDCK2KoyeuMeEs6GUrow)\r
- [Perguntas de entrevista sobre dados em massa das big techs que eliminam 90% dos candidatos](https://mp.weixin.qq.com/s/rjGqxUvrEqJNlo09GrT1Dw)\r
- [Como os blocos de texto do Java 13 realmente ajudam](https://mp.weixin.qq.com/s/kalGv5T8AZGxTnLHr2wDsA)\r
- [Ranking de contribuições do GitHub em 2019 — Microsoft e Google na frente, Alibaba no top 12](https://mp.weixin.qq.com/s/_q812aGD1b9QvZ2WFI0Qgw)\r
\r
---\r
\r
<center>\r
    <img src="https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/1648303220922-7e14aefa-816e-44c1-8604-ade709ca1c69.png" alt="qr code" style="width: 100px;">\r
</center>\r
`};function H(e=u()){return V[e]??V[`zh-CN`]}function U(e,t){let n,r,i=((...i)=>{r=i,n&&clearTimeout(n),n=setTimeout(()=>{n=void 0;let t=r;r=void 0,t&&e(...t)},t)});return i.cancel=()=>{n&&clearTimeout(n),n=void 0,r=void 0},i.flush=()=>{if(!n)return;clearTimeout(n),n=void 0;let t=r;r=void 0,t&&e(...t)},i}function W(e){return`${e.id}:${e.title}:${e.content.length}:${e.updateDatetime.getTime()}:${e.parentId??``}:${e.history?.length??0}:${+!!e.collapsed}`}function G(e,t){return e&&t.some(t=>t.id===e)?e:t[0]?.id??``}var K=e({usePostStore:()=>Y});function q(){let e=H();return{id:a(),title:d(`store.post.defaultTitle`),content:e,history:[{datetime:r(),content:e}],createDatetime:new Date,updateDatetime:new Date}}function J(e){return e.map((e,t)=>{let n=Date.now();return{...e,id:e.id??a(),createDatetime:new Date(e.createDatetime??n+t),updateDatetime:new Date(e.updateDatetime??n+t),history:o(e.history)}})}var Y=_(`post`,()=>{let e=c(),o=h(e?.length?J(e):[q()]);v(()=>o.value.map(e=>e.id),e=>N(e));let u=i.reactive(s(`current_post_id`),``),d=i.reactive(s(`sort_mode`),`create-old-new`),g=!1,_=U(async e=>{await t.saveAll(e)},500),x=new Set,S=U(async()=>{let e=[...x];if(x.clear(),e.length!==0){if(e.length===1){let n=o.value.find(t=>t.id===e[0]);n&&await t.savePost(n)}else await t.saveAll([...o.value])}},500);async function C(){_.cancel(),S.cancel(),x.clear();let e=[...o.value],r=n(e);await t.saveAll(e),l(r)}v(()=>o.value.map(W),(e,t)=>{if(!g)return;if(!t||e.length!==t.length){_([...o.value]);return}let n=!1;for(let r=0;r<e.length;r++)e[r]!==t[r]&&(x.add(o.value[r].id),n=!0);n&&S()}),p(()=>{o.value=J(o.value),u.value=G(u.value,o.value),e?.length||t.saveAll(o.value),g=!0}),f(()=>{let e=b(),t=()=>{e.flushContentToPostStore(),_.flush(),S.flush(),C()},n=()=>{document.visibilityState===`hidden`&&t()};window.addEventListener(`pagehide`,t),window.addEventListener(`beforeunload`,t),document.addEventListener(`visibilitychange`,n),m(()=>{window.removeEventListener(`pagehide`,t),window.removeEventListener(`beforeunload`,t),document.removeEventListener(`visibilitychange`,n)})});function w(e){_.cancel(),S.cancel(),x.clear(),o.value=J(e),u.value=G(u.value,o.value),t.saveAll(o.value)}async function T(e){_.cancel(),S.cancel(),x.clear(),o.value=J(e),u.value=G(u.value,o.value),await t.saveAll(o.value)}let E=e=>o.value.findIndex(t=>t.id===e),D=y({get:()=>E(u.value),set:e=>{e>=0&&e<o.value.length&&(u.value=o.value[e].id)}}),O=e=>o.value.find(t=>t.id===e);return{posts:o,currentPostId:u,sortMode:d,currentPostIndex:D,currentPost:y(()=>O(u.value)),getPostById:O,findIndexById:E,addPost:(e,t=null)=>{let n={id:a(),title:e,content:`# ${e}`,history:[{datetime:r(),content:`# ${e}`}],createDatetime:new Date,updateDatetime:new Date,parentId:t};o.value.push(n),u.value=n.id},renamePost:(e,t)=>{let n=O(e);n&&(n.title=t,n.updateDatetime=new Date)},delPost:(e,t=!1)=>{let n=O(e);if(!n)return;if(t){let t=e=>o.value.filter(t=>t.parentId===e).reduce((e,n)=>e.concat(n.id,t(n.id)),[]);[e,...t(e)].forEach(e=>{let t=E(e);t!==-1&&o.value.splice(t,1)}),o.value.length===0&&o.value.push(q()),o.value.some(e=>e.id===u.value)||(u.value=o.value[Math.max(0,o.value.length-1)]?.id??``),C();return}let r=n.parentId??null;o.value.forEach(t=>{t.parentId===e&&(t.parentId=r,t.updateDatetime=new Date)});let i=E(e);i!==-1&&(o.value.splice(i,1),u.value=o.value[Math.min(i,o.value.length-1)]?.id??``,C())},updatePostParentId:(e,t)=>{let n=O(e);n&&(n.parentId=t,n.updateDatetime=new Date)},updatePostContent:(e,t)=>{let n=O(e);n&&(n.content=t,n.updateDatetime=new Date)},collapseAllPosts:()=>{o.value.forEach(e=>{e.collapsed=!0})},expandAllPosts:()=>{o.value.forEach(e=>{e.collapsed=!1})},replacePosts:w,replacePostsAndPersist:T,persistImmediately:C}});export{L as a,P as c,E as d,T as f,H as i,F as l,Y as n,B as o,W as r,I as s,K as t,D as u};