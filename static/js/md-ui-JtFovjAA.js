const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["static/js/md-dist-BJPd2-ZF.js","static/js/md-codemirror-DRQAwxoL.js","static/js/md-rolldown-runtime-9C0vUP4u.js","static/js/md-dist-P3aWtHVz.js","static/js/md-dist-BB6NeT2u.js","static/js/md-dist-DHIekykU.js","static/js/md-dist-C0svJsSW.js","static/js/md-dist-CCKgbXgv.js","static/js/md-dist-C4jUcUuq.js","static/js/md-dist-DS0dbwnD.js","static/js/md-dist-EE3yk0wM.js","static/js/md-dist-BDx9aXhq.js","static/js/md-formatDoc-BGqzUAvs.js","static/js/md-preload-helper-LDCThNJx.js","static/js/md-browser-KBTZAFNc.js","static/js/md-marketplace-1Lo3CcOg.js","static/js/md-extensions-Cx6-a0fy.js","static/js/md-highlight-CDNVHj5v.js","static/js/md-purify.es-CSQaqc1i.js","static/js/md-translate-mGUCN79p.js","static/js/md-vue-i18n-Bg5htZUp.js","static/js/md-vendor_vue-ZYaanVmS.js","static/js/md-auth-D38uks98.js","static/js/md-config-CLUP5RqB.js","static/js/md-oauth-CP0hBolP.js","static/js/md-storage-BysDfDso.js","static/js/md-configs-Dp-qSeXn.js","static/js/md-lib-BLMK9F1o.js","static/js/md-editor-BCD8JCWJ.js","static/js/md-renderer-B73oSkJu.js","static/js/md-decode-C0wyD0Kf.js","static/js/md-client-DjJv2NHj.js","static/js/md-postcss-CP0yn1wr.js","static/js/md-__vite-browser-external-BxAzacnl.js"])))=>i.map(i=>d[i]);
import{a as e,m as t,o as n}from"./md-configs-Dp-qSeXn.js";import{H as r,I as i,R as a,_t as o,ht as s,n as c,nt as l,pt as u,v as d,z as f}from"./md-vendor_vue-ZYaanVmS.js";import{t as p}from"./md-config-CLUP5RqB.js";import{f as m,h,m as g}from"./md-storage-BysDfDso.js";import{n as _,r as v}from"./md-translate-mGUCN79p.js";import{t as y}from"./md-preload-helper-LDCThNJx.js";import{n as b}from"./md-lib-BLMK9F1o.js";import{B as x,C as S,D as C,E as w,F as T,G as E,J as ee,L as te,O as ne,S as re,T as ie,U as ae,Y as oe,_ as se,a as ce,at as le,b as D,ct as ue,dt as de,ft as fe,g as pe,gt as me,ht as he,i as ge,it as _e,j as ve,k as ye,lt as be,mt as xe,n as Se,ot as Ce,pt as we,rt as O,st as Te,t as Ee,u as De,ut as k,v as Oe,w as ke,x as Ae,y as je}from"./md-codemirror-DRQAwxoL.js";import{f as A,n as Me}from"./md-vendor_vueuse-vY_Aa0oc.js";import{D as Ne,I as Pe,O as Fe,R as Ie,S as Le,_ as j,c as Re,g as ze,h as Be}from"./md-extensions-Cx6-a0fy.js";import{a as Ve,n as M,o as He,s as Ue}from"./md-post-Cfg0alWF.js";import{n as We}from"./md-editor-BCD8JCWJ.js";function Ge(e){let t=new Map;for(let n of e.matchAll(/--([\w-]+)\s*:\s*([^;}\n]+)/g))t.set(`--${n[1]}`,n[2].trim());return t}function Ke(e){let t=Ge(e),n=/var\(\s*(--[\w-]+)\s*(?:,([^()]*(?:\([^()]*\)[^()]*)*))?\)/g,r=e,i=``,a=0;for(;r!==i&&a<10;)i=r,r=r.replace(n,(e,n,r)=>{let i=t.get(n);return i===void 0?r?r.trim():`var(${n})`:i}),a++;let o=/calc\(([^()]+)\)/g;for(i=``,a=0;r!==i&&a<10;)i=r,r=r.replace(o,(e,t)=>Ye(t.trim())),a++;return r}var qe=`px|em|rem|vw|vh|vmin|vmax|%|pt|pc|cm|mm|in|ex|ch`,Je=`(-?[\\d.]+)`,N=`(-?[\\d.]+)(${qe})?`;function Ye(e){let t=e.match(RegExp(`^${N}\\s*\\*\\s*${N}$`));if(t){let[,e,n,r,i]=t;if(!n!=!i){let t=n||i;return`${Xe(Number.parseFloat(e)*Number.parseFloat(r))}${t}`}}let n=e.match(RegExp(`^${N}\\s*/\\s*${Je}$`));if(n){let[,e,t,,r]=n;return`${Xe(Number.parseFloat(e)/Number.parseFloat(r))}${t??``}`}let r=e.match(RegExp(`^${N}\\s*([+-])\\s*${N}$`));if(r){let[,e,t,n,i,a]=r;if(t===a)return`${Xe(n===`+`?Number.parseFloat(e)+Number.parseFloat(i):Number.parseFloat(e)-Number.parseFloat(i))}${t??``}`}return`calc(${e})`}function Xe(e){return Math.round(e*1e4)/1e4}var P={blockquote_note:`markdown-alert-note`,blockquote_tip:`markdown-alert-tip`,blockquote_info:`markdown-alert-info`,blockquote_important:`markdown-alert-important`,blockquote_warning:`markdown-alert-warning`,blockquote_caution:`markdown-alert-caution`,blockquote_abstract:`markdown-alert-abstract`,blockquote_summary:`markdown-alert-summary`,blockquote_tldr:`markdown-alert-tldr`,blockquote_todo:`markdown-alert-todo`,blockquote_success:`markdown-alert-success`,blockquote_done:`markdown-alert-done`,blockquote_question:`markdown-alert-question`,blockquote_help:`markdown-alert-help`,blockquote_faq:`markdown-alert-faq`,blockquote_failure:`markdown-alert-failure`,blockquote_fail:`markdown-alert-fail`,blockquote_missing:`markdown-alert-missing`,blockquote_danger:`markdown-alert-danger`,blockquote_error:`markdown-alert-error`,blockquote_bug:`markdown-alert-bug`,blockquote_example:`markdown-alert-example`,blockquote_quote:`markdown-alert-quote`,blockquote_cite:`markdown-alert-cite`,blockquote_title:`alert-title`,blockquote_title_note:`alert-title-note`,blockquote_title_tip:`alert-title-tip`,blockquote_title_info:`alert-title-info`,blockquote_title_important:`alert-title-important`,blockquote_title_warning:`alert-title-warning`,blockquote_title_caution:`alert-title-caution`,blockquote_title_abstract:`alert-title-abstract`,blockquote_title_summary:`alert-title-summary`,blockquote_title_tldr:`alert-title-tldr`,blockquote_title_todo:`alert-title-todo`,blockquote_title_success:`alert-title-success`,blockquote_title_done:`alert-title-done`,blockquote_title_question:`alert-title-question`,blockquote_title_help:`alert-title-help`,blockquote_title_faq:`alert-title-faq`,blockquote_title_failure:`alert-title-failure`,blockquote_title_fail:`alert-title-fail`,blockquote_title_missing:`alert-title-missing`,blockquote_title_danger:`alert-title-danger`,blockquote_title_error:`alert-title-error`,blockquote_title_bug:`alert-title-bug`,blockquote_title_example:`alert-title-example`,blockquote_title_quote:`alert-title-quote`,blockquote_title_cite:`alert-title-cite`,blockquote_p:`alert-content`,blockquote_p_note:`alert-content-note`,blockquote_p_tip:`alert-content-tip`,blockquote_p_info:`alert-content-info`,blockquote_p_important:`alert-content-important`,blockquote_p_warning:`alert-content-warning`,blockquote_p_caution:`alert-content-caution`,blockquote_p_abstract:`alert-content-abstract`,blockquote_p_summary:`alert-content-summary`,blockquote_p_tldr:`alert-content-tldr`,blockquote_p_todo:`alert-content-todo`,blockquote_p_success:`alert-content-success`,blockquote_p_done:`alert-content-done`,blockquote_p_question:`alert-content-question`,blockquote_p_help:`alert-content-help`,blockquote_p_faq:`alert-content-faq`,blockquote_p_failure:`alert-content-failure`,blockquote_p_fail:`alert-content-fail`,blockquote_p_missing:`alert-content-missing`,blockquote_p_danger:`alert-content-danger`,blockquote_p_error:`alert-content-error`,blockquote_p_bug:`alert-content-bug`,blockquote_p_example:`alert-content-example`,blockquote_p_quote:`alert-content-quote`,blockquote_p_cite:`alert-content-cite`,code_pre:`code-block`,codespan:`code-inline`,inline_katex:`katex-inline`,block_katex:`katex-block`,markup_highlight:`markup-highlight`,markup_underline:`markup-underline`,markup_wavyline:`markup-wavyline`,markup_superscript:`markup-superscript`,listitem:`listitem`};function F(e,t=`#output`){return e.replace(/([^{}]+)\{([^}]*)\}/g,(e,n,r)=>{let i=n.trim();return i.startsWith(`@`)||i.startsWith(`:root`)?e:`${n.split(`,`).map(e=>{let n=e.trim();if(n.startsWith(t)||!n)return n;n=n.replace(/\.md-container\b/g,`.container`);let r=n.split(/[\s>+~:[]/,1)[0].trim();return r&&P[r]&&(n=n.replace(r,`.${P[r]}`)),n.match(/^(h[1-6])(\s|$|::|[:[])/)?`${t} section ${n}`:`${t} ${n}`}).filter(Boolean).join(`,
`)} {${r}}`})}var Ze=`1.75`,Qe=`1`,$e=`#576b95`,et=`default`;function tt(e){let t=e.blockquoteBackground&&e.blockquoteBackground!==et?`\n  --md-blockquote-background: ${e.blockquoteBackground};`:``;return`
:root {
  /* Theme config */
  --md-primary-color: ${e.primaryColor};
  --md-font-family: ${e.fontFamily};
  --md-font-size: ${e.fontSize};
  --md-line-height: ${e.lineHeight||Ze};
  --md-block-spacing: ${e.blockSpacing||Qe};
  --md-link-color: ${e.linkColor||$e};${t}
}

/* Paragraph indent & justify */
#output p {
  ${e.isUseIndent?`text-indent: 2em;`:``}
  ${e.isUseJustify?`text-align: justify;`:``}
}
  `.trim()}function nt(e){return rt(e.headingStyles)}function rt(e){if(!e)return``;let t=[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`],n=[];for(let r of t){let t=e[r];t&&t!=="default"&&t!==`custom`&&n.push(it(r,t))}return n.join(`

`)}function it(e,t){let n=`
  display: block;
  text-align: left;
  background: transparent;`;switch(t){case`color-only`:return`#output ${e} {
  color: var(--md-primary-color);
  background: transparent;
}`;case`border-bottom`:return`#output ${e} {${n}
  padding-bottom: 0.3em;
  border-bottom: 2px solid var(--md-primary-color);
  color: var(--md-primary-color);
}`;case`border-left`:return`#output ${e} {${n}
  margin-left: 0;
  padding-left: 10px;
  border-left: 4px solid var(--md-primary-color);
  color: var(--md-primary-color);
}`;default:return``}}var at=`/**\r
 * MD base theme styles\r
 * Base element styles and CSS variable definitions\r
 */\r
\r
/* ==================== Container ==================== */\r
section,\r
#output .container {\r
  font-family: var(--md-font-family);\r
  font-size: var(--md-font-size);\r
  line-height: var(--md-line-height);\r
  text-align: left;\r
}\r
\r
#output {\r
  font-family: var(--md-font-family);\r
  font-size: var(--md-font-size);\r
  line-height: var(--md-line-height);\r
  text-align: left;\r
}\r
\r
#output section > :first-child {\r
  margin-top: 0 !important;\r
}\r
\r
/*\r
 * Reset for exported HTML / share pages / VSCode preview (no Tailwind preflight).\r
 * Browser defaults leak in (e.g. blockquote 40px side margins, table border-collapse: separate).\r
 * Reset horizontal (and top) margins so export matches in-app preview.\r
 * Vertical spacing comes from theme blockquote { margin-bottom }; do not zero all margins here.\r
 * section selector covers VSCode preview (no #output; content in section.container).\r
 */\r
#output blockquote,\r
section blockquote {\r
  margin-left: 0;\r
  margin-right: 0;\r
  margin-top: 0;\r
}\r
\r
#output table,\r
section table {\r
  border-collapse: collapse;\r
  min-width: 100%;\r
}\r
\r
.mermaid-diagram .nodeLabel p {\r
  color: unset !important;\r
  letter-spacing: unset !important;\r
}\r
\r
/* ==================== Inline emoji ====================\r
 * \`<img class="md-emoji">\` comes from \`<Emoji id="…">\` (and legacy\r
 * \`{{emoji:id}}\`). Native pixel sizing makes the image dwarf the surrounding\r
 * text; constrain to the line box so it reads as an inline character.\r
 */\r
#output img.md-emoji,\r
section img.md-emoji {\r
  max-height: 1.4em;\r
  width: auto;\r
  vertical-align: text-bottom;\r
  margin: 0 0.1em;\r
  display: inline;\r
}\r
\r
/*\r
 * Original-size stickers (\`width="N%"\`) use a separate class so the line-box\r
 * cap above does not shrink them. Keep aspect ratio and stay inside the article.\r
 */\r
#output img.md-asset-img,\r
section img.md-asset-img {\r
  height: auto;\r
  max-width: 100%;\r
  vertical-align: text-bottom;\r
  display: inline;\r
}\r
`,ot=`/**\r
 * MD default theme (classic).\r
 * Format with Alt/Option + Shift + F.\r
 * Use var(--md-primary-color) for theme color instead of hard-coded values.\r
 * Vertical block margins are scaled by var(--md-block-spacing) so the theme's\r
 * own rhythm is preserved while the user tightens or loosens the whole page.\r
 */\r
\r
/* ==================== H1 ==================== */\r
h1 {\r
  display: table;\r
  padding: 0 1em;\r
  border-bottom: 2px solid var(--md-primary-color);\r
  margin: calc(2em * var(--md-block-spacing)) auto calc(1em * var(--md-block-spacing));\r
  color: hsl(var(--foreground));\r
  font-size: calc(var(--md-font-size) * 1.2);\r
  font-weight: bold;\r
  text-align: center;\r
}\r
\r
/* ==================== H2 ==================== */\r
h2 {\r
  display: table;\r
  padding: 0 0.2em;\r
  margin: calc(4em * var(--md-block-spacing)) auto calc(2em * var(--md-block-spacing));\r
  color: #fff;\r
  background: var(--md-primary-color);\r
  font-size: calc(var(--md-font-size) * 1.2);\r
  font-weight: bold;\r
  text-align: center;\r
}\r
\r
/* ==================== H3 ==================== */\r
h3 {\r
  padding-left: 8px;\r
  border-left: 3px solid var(--md-primary-color);\r
  margin: calc(2em * var(--md-block-spacing)) 8px calc(0.75em * var(--md-block-spacing)) 0;\r
  color: hsl(var(--foreground));\r
  font-size: calc(var(--md-font-size) * 1.1);\r
  font-weight: bold;\r
  line-height: 1.2;\r
}\r
\r
/* ==================== H4 ==================== */\r
h4 {\r
  margin: calc(2em * var(--md-block-spacing)) 8px calc(0.5em * var(--md-block-spacing));\r
  color: var(--md-primary-color);\r
  font-size: calc(var(--md-font-size) * 1);\r
  font-weight: bold;\r
}\r
\r
/* ==================== H5 ==================== */\r
h5 {\r
  margin: calc(1.5em * var(--md-block-spacing)) 8px calc(0.5em * var(--md-block-spacing));\r
  color: var(--md-primary-color);\r
  font-size: calc(var(--md-font-size) * 1);\r
  font-weight: bold;\r
}\r
\r
/* ==================== H6 ==================== */\r
h6 {\r
  margin: calc(1.5em * var(--md-block-spacing)) 8px calc(0.5em * var(--md-block-spacing));\r
  font-size: calc(var(--md-font-size) * 1);\r
  color: var(--md-primary-color);\r
}\r
\r
/* ==================== Paragraph ==================== */\r
p {\r
  margin: calc(1.5em * var(--md-block-spacing)) 8px;\r
  letter-spacing: 0.1em;\r
  color: hsl(var(--foreground));\r
}\r
\r
/* ==================== Blockquote ==================== */\r
blockquote {\r
  font-style: normal;\r
  padding: 1em;\r
  border-left: 4px solid var(--md-primary-color);\r
  border-radius: 6px;\r
  color: hsl(var(--foreground));\r
  background: var(--md-blockquote-background, var(--blockquote-background));\r
  margin-bottom: calc(1em * var(--md-block-spacing));\r
}\r
\r
blockquote > p {\r
  display: block;\r
  font-size: 1em;\r
  letter-spacing: 0.1em;\r
  color: hsl(var(--foreground));\r
  margin: 0;\r
}\r
\r
/* ==================== GFM alerts ==================== */\r
.alert-title-note,\r
.alert-title-tip,\r
.alert-title-info,\r
.alert-title-important,\r
.alert-title-warning,\r
.alert-title-caution,\r
.alert-title-abstract,\r
.alert-title-summary,\r
.alert-title-tldr,\r
.alert-title-todo,\r
.alert-title-success,\r
.alert-title-done,\r
.alert-title-question,\r
.alert-title-help,\r
.alert-title-faq,\r
.alert-title-failure,\r
.alert-title-fail,\r
.alert-title-missing,\r
.alert-title-danger,\r
.alert-title-error,\r
.alert-title-bug,\r
.alert-title-example,\r
.alert-title-quote,\r
.alert-title-cite,\r
.alert-title-theorem,\r
.alert-title-lemma,\r
.alert-title-corollary,\r
.alert-title-proposition,\r
.alert-title-definition,\r
.alert-title-axiom,\r
.alert-title-postulate,\r
.alert-title-assumption,\r
.alert-title-proof,\r
.alert-title-remark,\r
.alert-title-custom {\r
  display: flex;\r
  align-items: center;\r
  gap: 0.5em;\r
  margin-bottom: 0.5em;\r
}\r
\r
.alert-title-note {\r
  color: #478be6;\r
}\r
\r
.alert-title-tip {\r
  color: #57ab5a;\r
}\r
\r
.alert-title-info {\r
  color: #93c5fd;\r
}\r
\r
.alert-title-important {\r
  color: #986ee2;\r
}\r
\r
.alert-title-warning {\r
  color: #c69026;\r
}\r
\r
.alert-title-caution {\r
  color: #e5534b;\r
}\r
\r
/* Obsidian-style callout colors */\r
.alert-title-abstract,\r
.alert-title-summary,\r
.alert-title-tldr {\r
  color: #00bfff;\r
}\r
\r
.alert-title-todo {\r
  color: #478be6;\r
}\r
\r
.alert-title-success,\r
.alert-title-done {\r
  color: #57ab5a;\r
}\r
\r
.alert-title-question,\r
.alert-title-help,\r
.alert-title-faq {\r
  color: #c69026;\r
}\r
\r
.alert-title-failure,\r
.alert-title-fail,\r
.alert-title-missing {\r
  color: #e5534b;\r
}\r
\r
.alert-title-danger,\r
.alert-title-error {\r
  color: #e5534b;\r
}\r
\r
.alert-title-bug {\r
  color: #e5534b;\r
}\r
\r
.alert-title-example {\r
  color: #986ee2;\r
}\r
\r
.alert-title-quote,\r
.alert-title-cite {\r
  color: #9ca3af;\r
}\r
\r
/* GFM alert SVG icon colors */\r
.alert-icon-note {\r
  fill: #478be6;\r
}\r
\r
.alert-icon-tip {\r
  fill: #57ab5a;\r
}\r
\r
.alert-icon-info {\r
  fill: #93c5fd;\r
}\r
\r
.alert-icon-important {\r
  fill: #986ee2;\r
}\r
\r
.alert-icon-warning {\r
  fill: #c69026;\r
}\r
\r
.alert-icon-caution {\r
  fill: #e5534b;\r
}\r
\r
/* Obsidian-style callout icon colors */\r
.alert-icon-abstract,\r
.alert-icon-summary,\r
.alert-icon-tldr {\r
  fill: #00bfff;\r
}\r
\r
.alert-icon-todo {\r
  fill: #478be6;\r
}\r
\r
.alert-icon-success,\r
.alert-icon-done {\r
  fill: #57ab5a;\r
}\r
\r
.alert-icon-question,\r
.alert-icon-help,\r
.alert-icon-faq {\r
  fill: #c69026;\r
}\r
\r
.alert-icon-failure,\r
.alert-icon-fail,\r
.alert-icon-missing {\r
  fill: #e5534b;\r
}\r
\r
.alert-icon-danger,\r
.alert-icon-error {\r
  fill: #e5534b;\r
}\r
\r
.alert-icon-bug {\r
  fill: #e5534b;\r
}\r
\r
.alert-icon-example {\r
  fill: #986ee2;\r
}\r
\r
.alert-icon-quote,\r
.alert-icon-cite {\r
  fill: #9ca3af;\r
}\r
\r
/* ==================== Academic environments (theorem, lemma, definition, …) ==================== */\r
/* Title colors */\r
.alert-title-theorem,\r
.alert-title-lemma,\r
.alert-title-corollary,\r
.alert-title-proposition {\r
  color: #986ee2;\r
}\r
\r
.alert-title-definition {\r
  color: #57ab5a;\r
}\r
\r
.alert-title-axiom,\r
.alert-title-postulate,\r
.alert-title-assumption {\r
  color: #478be6;\r
}\r
\r
.alert-title-proof {\r
  color: #9ca3af;\r
}\r
\r
.alert-title-remark {\r
  color: #c69026;\r
}\r
\r
/* Icon colors */\r
.alert-icon-theorem,\r
.alert-icon-lemma,\r
.alert-icon-corollary,\r
.alert-icon-proposition {\r
  fill: #986ee2;\r
}\r
\r
.alert-icon-definition {\r
  fill: #57ab5a;\r
}\r
\r
.alert-icon-axiom,\r
.alert-icon-postulate,\r
.alert-icon-assumption {\r
  fill: #478be6;\r
}\r
\r
.alert-icon-proof {\r
  fill: #9ca3af;\r
}\r
\r
.alert-icon-remark {\r
  fill: #c69026;\r
}\r
\r
/* Full border on academic boxes (theorem-style appearance) */\r
.markdown-alert-theorem,\r
.markdown-alert-lemma,\r
.markdown-alert-corollary,\r
.markdown-alert-proposition {\r
  border: 1px solid rgba(152, 110, 226, 0.35);\r
  border-left: 4px solid #986ee2;\r
}\r
\r
.markdown-alert-definition {\r
  border: 1px solid rgba(87, 171, 90, 0.35);\r
  border-left: 4px solid #57ab5a;\r
}\r
\r
.markdown-alert-axiom,\r
.markdown-alert-postulate,\r
.markdown-alert-assumption {\r
  border: 1px solid rgba(71, 139, 230, 0.35);\r
  border-left: 4px solid #478be6;\r
}\r
\r
.markdown-alert-proof {\r
  border: 1px solid rgba(156, 163, 175, 0.35);\r
  border-left: 4px solid #9ca3af;\r
}\r
\r
.markdown-alert-remark {\r
  border: 1px solid rgba(198, 144, 38, 0.35);\r
  border-left: 4px solid #c69026;\r
}\r
\r
/* Fallback for custom/unknown names: no icon, theme primary color */\r
.alert-title-custom {\r
  color: var(--md-primary-color);\r
}\r
\r
.markdown-alert-custom {\r
  border-left: 4px solid var(--md-primary-color);\r
}\r
\r
/* Italic body text in academic environments (math convention) */\r
.markdown-alert-theorem > :not(.markdown-alert-title),\r
.markdown-alert-lemma > :not(.markdown-alert-title),\r
.markdown-alert-corollary > :not(.markdown-alert-title),\r
.markdown-alert-proposition > :not(.markdown-alert-title),\r
.markdown-alert-definition > :not(.markdown-alert-title),\r
.markdown-alert-axiom > :not(.markdown-alert-title),\r
.markdown-alert-postulate > :not(.markdown-alert-title),\r
.markdown-alert-assumption > :not(.markdown-alert-title) {\r
  font-style: italic;\r
}\r
\r
/* ==================== Code blocks ==================== */\r
pre.code__pre,\r
.hljs.code__pre {\r
  font-size: 90%;\r
  overflow-x: auto;\r
  border-radius: 8px;\r
  padding: 0 !important;\r
  line-height: 1.5;\r
  margin: calc(10px * var(--md-block-spacing)) 8px;\r
}\r
\r
/* ==================== Images ==================== */\r
img {\r
  display: block;\r
  max-width: 100%;\r
  margin: calc(0.1em * var(--md-block-spacing)) auto calc(0.5em * var(--md-block-spacing));\r
  border-radius: 4px;\r
}\r
\r
/* ==================== Lists ==================== */\r
ol {\r
  padding-left: 1em;\r
  margin-left: 0;\r
  color: hsl(var(--foreground));\r
}\r
\r
ul {\r
  list-style: circle;\r
  padding-left: 1em;\r
  margin-left: 0;\r
  color: hsl(var(--foreground));\r
}\r
\r
li {\r
  display: block;\r
  margin: calc(0.2em * var(--md-block-spacing)) 8px;\r
  color: hsl(var(--foreground));\r
}\r
\r
/* Footnotes */\r
/* footnotes rendered as <p> in buildFootnotes() */\r
p.footnotes {\r
  margin: calc(0.5em * var(--md-block-spacing)) 8px;\r
  font-size: 80%;\r
  color: hsl(var(--foreground));\r
}\r
\r
/* Diagrams */\r
figure {\r
  margin: calc(1.5em * var(--md-block-spacing)) 8px;\r
  color: hsl(var(--foreground));\r
}\r
\r
figcaption,\r
.md-figcaption {\r
  text-align: center;\r
  color: color-mix(in srgb, hsl(var(--foreground)) 50%, transparent);\r
  font-size: 0.8em;\r
}\r
\r
/* ==================== Horizontal rules ==================== */\r
hr {\r
  border-style: solid;\r
  border-width: 2px 0 0;\r
  border-color: rgba(0, 0, 0, 0.1);\r
  -webkit-transform-origin: 0 0;\r
  -webkit-transform: scale(1, 0.5);\r
  transform-origin: 0 0;\r
  transform: scale(1, 0.5);\r
  height: 0.4em;\r
  margin: calc(1.5em * var(--md-block-spacing)) 0;\r
}\r
\r
/* Inline code */\r
.codespan {\r
  font-size: 90%;\r
  color: var(--md-primary-color);\r
  background: color-mix(in srgb, var(--md-primary-color) 8%, transparent);\r
  padding: 3px 5px;\r
  border-radius: 4px;\r
  border: 1px solid color-mix(in srgb, var(--md-primary-color) 20%, transparent);\r
}\r
\r
/* code inside pre (override inline code) */\r
pre.code__pre > code,\r
.hljs.code__pre > code {\r
  display: -webkit-box;\r
  padding: 0.5em 1em 1em;\r
  overflow-x: auto;\r
  text-indent: 0;\r
  color: inherit;\r
  background: none;\r
  white-space: nowrap;\r
  margin: 0;\r
}\r
\r
/* Emphasis */\r
em {\r
  font-style: italic;\r
  font-size: inherit;\r
}\r
\r
/* ==================== Links ==================== */\r
a {\r
  color: var(--md-link-color);\r
  text-decoration: none;\r
}\r
\r
/* ==================== Bold ==================== */\r
strong {\r
  color: var(--md-primary-color);\r
  font-weight: bold;\r
  font-size: inherit;\r
}\r
\r
/* ==================== Strikethrough ==================== */\r
.del {\r
  color: color-mix(in srgb, hsl(var(--foreground)) 55%, transparent);\r
  text-decoration: line-through;\r
}\r
\r
/* ==================== Tables ==================== */\r
table {\r
  color: hsl(var(--foreground));\r
}\r
\r
thead {\r
  font-weight: bold;\r
  color: hsl(var(--foreground));\r
}\r
\r
th {\r
  border: 1px solid color-mix(in srgb, hsl(var(--foreground)) 15%, transparent);\r
  padding: 0.25em 0.5em;\r
  color: hsl(var(--foreground));\r
  word-break: keep-all;\r
  background: color-mix(in srgb, hsl(var(--foreground)) 5%, transparent);\r
}\r
\r
td {\r
  border: 1px solid color-mix(in srgb, hsl(var(--foreground)) 15%, transparent);\r
  padding: 0.25em 0.5em;\r
  color: hsl(var(--foreground));\r
  word-break: keep-all;\r
}\r
\r
/* ==================== KaTeX ==================== */\r
.katex-inline {\r
  max-width: 100%;\r
  overflow-x: auto;\r
  cursor: pointer;\r
}\r
\r
.katex-block {\r
  max-width: 100%;\r
  overflow-x: auto;\r
  -webkit-overflow-scrolling: touch;\r
  cursor: pointer;\r
  padding: 0.5em 0;\r
  text-align: center;\r
}\r
\r
.katex-pending {\r
  color: hsl(var(--muted-foreground, 0 0% 45%));\r
  font-size: 0.875em;\r
}\r
\r
.katex-block.katex-pending {\r
  padding: 0.75em 0;\r
}\r
\r
.katex-inline.katex-pending {\r
  opacity: 0.75;\r
}\r
\r
/* ==================== Markup highlight ==================== */\r
.markup-highlight {\r
  background-color: var(--md-primary-color);\r
  padding: 2px 4px;\r
  border-radius: 2px;\r
  color: #fff;\r
}\r
\r
.markup-underline {\r
  text-decoration: underline;\r
  text-decoration-color: var(--md-primary-color);\r
}\r
\r
.markup-wavyline {\r
  text-decoration: underline wavy;\r
  text-decoration-color: var(--md-primary-color);\r
  text-decoration-thickness: 2px;\r
}\r
\r
/* line-height: 1 stays above WeChat's overlap threshold; 0 is flagged as stacked text */\r
.markup-superscript {\r
  font-size: 0.75em;\r
  line-height: 1;\r
  vertical-align: super;\r
}\r
`,st=`/**\r
 * MD grace theme (@brzhang) — refinements on default\r
 */\r
\r
/* Headings */\r
h1 {\r
  padding: 0.5em 1em;\r
  border-bottom: 2px solid var(--md-primary-color);\r
  font-size: calc(var(--md-font-size) * 1.4);\r
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);\r
}\r
\r
h2 {\r
  padding: 0.3em 1em;\r
  border-radius: 8px;\r
  font-size: calc(var(--md-font-size) * 1.3);\r
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\r
}\r
\r
h3 {\r
  padding-left: 12px;\r
  font-size: calc(var(--md-font-size) * 1.2);\r
  border-left: 4px solid var(--md-primary-color);\r
  border-bottom: 1px dashed var(--md-primary-color);\r
}\r
\r
h4 {\r
  font-size: calc(var(--md-font-size) * 1.1);\r
}\r
\r
h5 {\r
  font-size: var(--md-font-size);\r
}\r
\r
h6 {\r
  font-size: var(--md-font-size);\r
}\r
\r
/* Blockquote */\r
blockquote {\r
  font-style: italic;\r
  padding: 1em 1em 1em 2em;\r
  border-left: 4px solid var(--md-primary-color);\r
  border-radius: 6px;\r
  color: rgba(0, 0, 0, 0.6);\r
  background: var(--md-blockquote-background, transparent);\r
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);\r
  margin-bottom: calc(1em * var(--md-block-spacing));\r
}\r
\r
.markdown-alert {\r
  font-style: italic;\r
}\r
\r
/* Inline code */\r
.codespan {\r
  font-family: 'Fira Code', Menlo, Operator Mono, Consolas, Monaco, monospace;\r
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);\r
}\r
\r
/* Code blocks */\r
pre.code__pre,\r
.hljs.code__pre {\r
  box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.05);\r
}\r
\r
pre.code__pre > code,\r
.hljs.code__pre > code {\r
  font-family: 'Fira Code', Menlo, Operator Mono, Consolas, Monaco, monospace;\r
}\r
\r
/* Images */\r
img {\r
  border-radius: 8px;\r
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);\r
}\r
\r
figcaption,\r
.md-figcaption {\r
  text-align: center;\r
  color: #888;\r
  font-size: 0.8em;\r
}\r
\r
/* Lists */\r
ol {\r
  list-style: none;\r
  padding-left: 1.5em;\r
}\r
\r
ul {\r
  list-style: none;\r
  padding-left: 1.5em;\r
}\r
\r
li {\r
  margin: calc(0.5em * var(--md-block-spacing)) 8px;\r
}\r
\r
/* Horizontal rules */\r
hr {\r
  height: 1px;\r
  border: none;\r
  margin: calc(2em * var(--md-block-spacing)) 0;\r
  background: linear-gradient(to right, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0));\r
}\r
\r
/* Tables */\r
table {\r
  border-collapse: separate;\r
  border-spacing: 0;\r
  border-radius: 8px;\r
  margin: calc(1em * var(--md-block-spacing)) 8px;\r
  color: hsl(var(--foreground));\r
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\r
  overflow: hidden;\r
}\r
\r
thead {\r
  color: #fff;\r
}\r
\r
td {\r
  padding: 0.5em 1em;\r
}\r
\r
/* Emphasis */\r
em {\r
  font-style: italic;\r
  font-size: inherit;\r
}\r
\r
/* Links */\r
a {\r
  color: var(--md-link-color);\r
  text-decoration: none;\r
}\r
`,ct=`/**\r
 * MD simple theme (@okooo5km) — minimal modern layout\r
 */\r
\r
/* Headings */\r
h1 {\r
  padding: 0.5em 1em;\r
  font-size: calc(var(--md-font-size) * 1.4);\r
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.05);\r
}\r
\r
h2 {\r
  padding: 0.3em 1.2em;\r
  font-size: calc(var(--md-font-size) * 1.3);\r
  border-radius: 8px 24px 8px 24px;\r
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);\r
}\r
\r
h3 {\r
  padding-left: 12px;\r
  font-size: calc(var(--md-font-size) * 1.2);\r
  border-radius: 6px;\r
  line-height: 2.4em;\r
  border-left: 4px solid var(--md-primary-color);\r
  border-right: 1px solid color-mix(in srgb, var(--md-primary-color) 10%, transparent);\r
  border-bottom: 1px solid color-mix(in srgb, var(--md-primary-color) 10%, transparent);\r
  border-top: 1px solid color-mix(in srgb, var(--md-primary-color) 10%, transparent);\r
  background: color-mix(in srgb, var(--md-primary-color) 8%, transparent);\r
}\r
\r
h4 {\r
  font-size: calc(var(--md-font-size) * 1.1);\r
  border-radius: 6px;\r
}\r
\r
h5 {\r
  font-size: var(--md-font-size);\r
  border-radius: 6px;\r
}\r
\r
h6 {\r
  font-size: var(--md-font-size);\r
  border-radius: 6px;\r
}\r
\r
/* Blockquote */\r
blockquote {\r
  font-style: italic;\r
  padding: 1em 1em 1em 2em;\r
  color: rgba(0, 0, 0, 0.6);\r
  background: var(--md-blockquote-background, transparent);\r
  border-bottom: 0.2px solid rgba(0, 0, 0, 0.04);\r
  border-top: 0.2px solid rgba(0, 0, 0, 0.04);\r
  border-right: 0.2px solid rgba(0, 0, 0, 0.04);\r
}\r
\r
/* GFM alert overrides */\r
.markdown-alert-note,\r
.markdown-alert-tip,\r
.markdown-alert-info,\r
.markdown-alert-important,\r
.markdown-alert-warning,\r
.markdown-alert-caution {\r
  font-style: italic;\r
}\r
\r
/* Inline code */\r
.codespan {\r
  font-family: 'Fira Code', Menlo, Operator Mono, Consolas, Monaco, monospace;\r
  border-radius: 6px;\r
  border: 1px solid color-mix(in srgb, var(--md-primary-color) 15%, transparent);\r
}\r
\r
/* Code blocks */\r
pre.code__pre,\r
.hljs.code__pre {\r
  border: 1px solid rgba(0, 0, 0, 0.04);\r
}\r
\r
pre.code__pre > code,\r
.hljs.code__pre > code {\r
  font-family: 'Fira Code', Menlo, Operator Mono, Consolas, Monaco, monospace;\r
}\r
\r
/* Images */\r
img {\r
  border-radius: 8px;\r
  border: 1px solid rgba(0, 0, 0, 0.04);\r
}\r
\r
figcaption,\r
.md-figcaption {\r
  text-align: center;\r
  color: #888;\r
  font-size: 0.8em;\r
}\r
\r
/* Lists */\r
ol {\r
  list-style: none;\r
  padding-left: 1.5em;\r
}\r
\r
ul {\r
  list-style: none;\r
  padding-left: 1.5em;\r
}\r
\r
li {\r
  margin: calc(0.5em * var(--md-block-spacing)) 8px;\r
}\r
\r
/* Horizontal rules */\r
hr {\r
  height: 1px;\r
  border: none;\r
  margin: calc(2em * var(--md-block-spacing)) 0;\r
  background: linear-gradient(to right, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0));\r
}\r
\r
/* Emphasis */\r
em {\r
  font-style: italic;\r
  font-size: inherit;\r
}\r
\r
/* Links */\r
a {\r
  color: var(--md-link-color);\r
  text-decoration: none;\r
}\r
`,lt=at,I={default:ot,grace:st,simple:ct};function ut(e){return Object.keys(I).includes(e)}var dt=class{styleElement=null;styleId=`md-theme`;inject(e){this.styleElement||(this.styleElement=document.createElement(`style`),this.styleElement.id=this.styleId,document.head.appendChild(this.styleElement)),this.styleElement.textContent=e}remove(){this.styleElement&&=(this.styleElement.remove(),null)}isInjected(){return this.styleElement!==null}},ft=null;function pt(){return ft||=new dt}function mt(e,t){if(t!=null&&t.trim())return`${I.default}\n\n${t}`;let n=I.default;if(e!=="default"&&ut(e)){let t=I[e];t&&(n=`${n}\n\n${t}`)}return n}async function ht(e){let t=[tt(e.variables),lt,F(mt(e.themeName,e.themeCSS),`#output`),nt(e.variables),e.customCSS?F(e.customCSS,`#output`):``].filter(Boolean).join(`

`);t=Ke(t),pt().inject(t)}function L(e){let t=/[\\/:*?"<>|]/g;if(!t.test(e)&&e.length<=100)return e.trim()||`untitled`;let n=e.replace(t,`_`).trim();return(n.length>100?n.slice(0,100):n)||`untitled`}function gt(e){let t=e.split(`
`),n=t.filter(e=>e.trim()).map(e=>e.match(/(^\s+)?/)[0].length).sort((e,t)=>e-t)[0];return t.map(e=>e.slice(n)).join(`
`)}function R(e,t,n=`text/plain`){if(typeof document>`u`)throw TypeError(`downloadFile can only be used in browser environment`);let r=document.createElement(`a`);r.download=t,r.style.display=`none`;let i=null;if(e.startsWith(`data:`)||e.startsWith(`blob:`))r.href=e;else if(n===`text/html`)r.href=`data:text/html;charset=utf-8,${encodeURIComponent(e)}`;else{let t=new Blob([e],{type:n});i=URL.createObjectURL(t),r.href=i}document.body.appendChild(r),r.click(),document.body.removeChild(r),i&&URL.revokeObjectURL(i)}function _t(e){return new Promise((t,n)=>{let r=new FileReader;r.readAsDataURL(e),r.onload=()=>t(r.result.split(`,`).pop()),r.onerror=e=>n(e)})}function vt(e){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(r.result),r.onerror=()=>n(r.error),r.readAsDataURL(e)})}var yt=new Map;function bt(e){return yt.get(e)??(p?`${p}/emojis/assets/${encodeURIComponent(e)}`:`about:blank`)}async function xt(e){let t=bt(e);return t===`about:blank`?null:t}function St(e){for(let t of e)t.url&&yt.set(t.id,t.url)}function Ct(e){for(let t of e)yt.delete(t)}function wt(e){return e&&/^asset:\/*([^\s/]+)\/*$/.exec(e)?.[1]||null}async function Tt(e,t){let n=e.getAttribute(`src`),r=[n&&!n.startsWith(`asset:`)&&n!==`about:blank`?n:null,bt(t)].filter(e=>!!(e&&e!==`about:blank`));for(let e of[...new Set(r)])try{let t=await fetch(e);if(!t.ok)continue;let n=await t.blob();if(n.size>0)return n}catch{}return null}async function Et(e){let t=Array.from(e.querySelectorAll(`img[src^="asset:"]`)),n=Array.from(e.querySelectorAll(`img.md-emoji[data-emoji-id]`)),r=Array.from(e.querySelectorAll(`img.md-asset-img[data-asset-id]`));await Promise.all([...t.map(async e=>{let t=wt(e.getAttribute(`src`));if(!t)return;let n=await Tt(e,t);n&&(e.src=await vt(n))}),...n.map(async e=>{let t=e.getAttribute(`data-emoji-id`);if(!t)return;let n=await Tt(e,t);n&&(e.src=await vt(n))}),...r.map(async e=>{let t=e.getAttribute(`data-asset-id`);if(!t)return;let n=await Tt(e,t);n&&(e.src=await vt(n))})])}function Dt(e){return new Promise(t=>window.setTimeout(t,e))}var Ot=2e4,kt=250,At=`.mermaid-diagram, .plantuml-diagram, .infographic-diagram`;function jt(e){return e?.themeMode?{themeMode:e.themeMode}:void 0}function Mt(e){for(let t of e.querySelectorAll(At))if(Ie(t))return!0;return!1}function Nt(e){if(e.querySelector(`.katex-fallback`))return!0;for(let t of e.querySelectorAll(`.katex-block, .katex-inline`))if(!t.querySelector(`svg, mjx-container`))return!0;return!1}async function z(e=Ot,t){await i(),await i();let n=document.getElementById(`output`);if(!n)return!1;let r=jt(t),a=Date.now()+e;for(;Date.now()<a;){if(Re(n,r),!Mt(n)&&!Nt(n))return!0;await Dt(kt)}return Re(n,r),!Mt(n)&&!Nt(n)}function Pt(e){e.querySelectorAll(At).forEach(e=>{e.querySelector(`svg, img`)||e.getAttribute(`data-md-diagram-state`)===Pe.loading&&e.remove()}),e.querySelectorAll(`.katex-pending`).forEach(e=>{e.querySelector(`svg, mjx-container`)||e.remove()})}function Ft(e){let t={};for(let n of e.matchAll(/(\w[\w-]*)=(?:"([^"]*)"|'([^']*)')/g))t[n[1]]=n[2]===void 0?n[3]??``:n[2];return t}function It(e){let t=new Set;for(let n of e.matchAll(/(\w[\w-]*)=(?:"[^"]*"|'[^']*')/g))t.add(n[1]);let n=e.match(/(?:^|\s)([A-Z_][\w-]*)\s*=\s*(?:"[^"]*|'[^']*)?$/i);return n&&t.add(n[1]),t}function Lt(e){return e.default!==void 0&&e.default!==``?e.default:e.type===`array`?`[]`:e.type===`boolean`?`true`:e.type===`number`?`0`:e.name}function Rt(e,t){return t.includes(`"`)&&!t.includes(`'`)?`${e}='${t}'`:t.includes(`"`)&&t.includes(`'`)?`${e}="${t.replace(/"/g,`'`)}"`:`${e}="${t}"`}function zt(e){let t={};for(let n of e.props)n.required&&(n.default===void 0||n.default===``)?t[n.name]=``:t[n.name]=Lt(n);if(e.example){let n=Ft(e.example);Object.assign(t,n)}return t}function Bt(e,t){return e.props.filter(e=>e.required&&!(t[e.name]??``).trim()).map(e=>e.name)}function Vt(e,t){if(t){let n=[];for(let r of e.props){let e=t[r.name],i=e===void 0?``:e;(i!==``||r.required)&&n.push(Rt(r.name,i===``?Lt(r):i))}return`<${e.name}${n.length?` ${n.join(` `)}`:``} />`}if(e.example)return e.example;let n=e.props.map(e=>Rt(e.name,Lt(e))).join(` `);return`<${e.name}${n?` ${n}`:``} />`}var Ht=c(`customComponent`,()=>{let e=m.reactive(g(`custom_components`),[]),t=d(()=>Be),n=d(()=>{let t=new Map(Be.map(e=>[e.name,e]));for(let n of e.value)j(n.name)||t.set(n.name,n);return[...t.values()]}),r=d(()=>{let t=ze();for(let n of e.value)j(n.name)||(t[n.name]=n);return t});function i(t){if(j(t.name)){b.error(v(`component.nameReserved`,{name:t.name}));return}let n=Date.now(),r={id:h(),name:t.name,description:t.description,template:t.template,props:t.props,createdAt:n,updatedAt:n};return e.value.push(r),b.success(v(`store.component.created`,{name:t.name})),r}function a(t,n){let r=e.value.findIndex(e=>e.id===t);return r===-1?(b.error(v(`store.component.notFound`)),!1):n.name&&j(n.name)?(b.error(v(`component.nameReserved`,{name:n.name})),!1):(e.value[r]={...e.value[r],...n,updatedAt:Date.now()},b.success(v(`store.component.updated`)),!0)}function o(t){let n=e.value.findIndex(e=>e.id===t);if(n===-1)return b.error(v(`store.component.notFound`)),!1;let r=e.value[n].name;return e.value.splice(n,1),b.success(v(`store.component.deleted`,{name:r})),!0}function s(t){return e.value.find(e=>e.id===t)}function c(e,t){return Vt(e,t)}return{userComponents:e,builtInComponents:t,allComponents:n,registry:r,createComponent:i,updateComponent:a,deleteComponent:o,getComponentById:s,buildSnippet:c}});function Ut(e){return`mp:${e}`}function Wt(e){return e.startsWith(`mp:`)&&e.length>3}var B=`/* Global variables */\r
:root {\r
}\r
\r
/* Root container */\r
.container {\r
}\r
\r
/* Headings */\r
h1 {\r
}\r
\r
h2 {\r
}\r
\r
h3 {\r
}\r
\r
h4 {\r
}\r
\r
h5 {\r
}\r
\r
h6 {\r
}\r
\r
/* Paragraphs and text */\r
p {\r
}\r
\r
strong {\r
}\r
\r
em {\r
}\r
\r
/* Blockquote */\r
blockquote {\r
}\r
\r
blockquote > p {\r
}\r
\r
/* Code */\r
/* Inline code */\r
.codespan {\r
}\r
\r
/* Code block container */\r
pre.code__pre,\r
.hljs.code__pre {\r
}\r
\r
/* Code inside code block */\r
pre.code__pre > code,\r
.hljs.code__pre > code {\r
}\r
\r
/* Lists */\r
ol {\r
}\r
\r
ul {\r
}\r
\r
li {\r
}\r
\r
/* Tables */\r
table {\r
}\r
\r
thead {\r
}\r
\r
th {\r
}\r
\r
td {\r
}\r
\r
/* Other elements */\r
img {\r
}\r
\r
hr {\r
}\r
\r
/* Horizontal rule variant: --- */\r
hr.hr-dash {\r
}\r
\r
/* Horizontal rule variant: *** */\r
hr.hr-star {\r
}\r
\r
/* Horizontal rule variant: ___ */\r
hr.hr-underscore {\r
}\r
\r
figure {\r
}\r
\r
figcaption {\r
}\r
\r
/* KaTeX */\r
.katex-inline {\r
}\r
\r
.katex-block {\r
}\r
\r
/* Markup */\r
/* Highlight ==text== */\r
.markup-highlight {\r
}\r
\r
/* Underline ++text++ */\r
.markup-underline {\r
}\r
\r
/* Wavy underline ~text~ */\r
.markup-wavyline {\r
}\r
\r
/* GFM Alert */\r
/* Alert titles */\r
.alert-title-note {\r
}\r
\r
.alert-title-tip {\r
}\r
\r
.alert-title-info {\r
}\r
\r
.alert-title-important {\r
}\r
\r
.alert-title-warning {\r
}\r
\r
.alert-title-caution {\r
}\r
\r
.alert-title-abstract {\r
}\r
\r
.alert-title-summary {\r
}\r
\r
.alert-title-tldr {\r
}\r
\r
.alert-title-todo {\r
}\r
\r
.alert-title-success {\r
}\r
\r
.alert-title-done {\r
}\r
\r
.alert-title-question {\r
}\r
\r
.alert-title-help {\r
}\r
\r
.alert-title-faq {\r
}\r
\r
.alert-title-failure {\r
}\r
\r
.alert-title-fail {\r
}\r
\r
.alert-title-missing {\r
}\r
\r
.alert-title-danger {\r
}\r
\r
.alert-title-error {\r
}\r
\r
.alert-title-bug {\r
}\r
\r
.alert-title-example {\r
}\r
\r
.alert-title-quote {\r
}\r
\r
.alert-title-cite {\r
}\r
\r
/* Alert SVG icons */\r
.alert-icon-note {\r
}\r
\r
.alert-icon-tip {\r
}\r
\r
.alert-icon-info {\r
}\r
\r
.alert-icon-important {\r
}\r
\r
.alert-icon-warning {\r
}\r
\r
.alert-icon-caution {\r
}\r
\r
/* Obsidian-style Callout SVG icons */\r
.alert-icon-abstract {\r
}\r
\r
.alert-icon-summary {\r
}\r
\r
.alert-icon-tldr {\r
}\r
\r
.alert-icon-todo {\r
}\r
\r
.alert-icon-success {\r
}\r
\r
.alert-icon-done {\r
}\r
\r
.alert-icon-question {\r
}\r
\r
.alert-icon-help {\r
}\r
\r
.alert-icon-faq {\r
}\r
\r
.alert-icon-failure {\r
}\r
\r
.alert-icon-fail {\r
}\r
\r
.alert-icon-missing {\r
}\r
\r
.alert-icon-danger {\r
}\r
\r
.alert-icon-error {\r
}\r
\r
.alert-icon-bug {\r
}\r
\r
.alert-icon-example {\r
}\r
\r
.alert-icon-quote {\r
}\r
\r
.alert-icon-cite {\r
}\r
`,Gt={"zh-CN":`/* 全局变量 */\r
:root {\r
}\r
\r
/* 根容器 */\r
.container {\r
}\r
\r
/* 标题 */\r
h1 {\r
}\r
\r
h2 {\r
}\r
\r
h3 {\r
}\r
\r
h4 {\r
}\r
\r
h5 {\r
}\r
\r
h6 {\r
}\r
\r
/* 段落和文本 */\r
p {\r
}\r
\r
strong {\r
}\r
\r
em {\r
}\r
\r
/* 引用块 */\r
blockquote {\r
}\r
\r
blockquote > p {\r
}\r
\r
/* 代码 */\r
/* 行内代码 */\r
.codespan {\r
}\r
\r
/* 代码块容器 */\r
pre.code__pre,\r
.hljs.code__pre {\r
}\r
\r
/* 代码块内的 code */\r
pre.code__pre > code,\r
.hljs.code__pre > code {\r
}\r
\r
/* 列表 */\r
ol {\r
}\r
\r
ul {\r
}\r
\r
li {\r
}\r
\r
/* 表格 */\r
table {\r
}\r
\r
thead {\r
}\r
\r
th {\r
}\r
\r
td {\r
}\r
\r
/* 其他元素 */\r
img {\r
}\r
\r
hr {\r
}\r
\r
/* 分隔线变体：--- */\r
hr.hr-dash {\r
}\r
\r
/* 分隔线变体：*** */\r
hr.hr-star {\r
}\r
\r
/* 分隔线变体：___ */\r
hr.hr-underscore {\r
}\r
\r
figure {\r
}\r
\r
figcaption {\r
}\r
\r
/* KaTeX 公式 */\r
.katex-inline {\r
}\r
\r
.katex-block {\r
}\r
\r
/* Markup 标记 */\r
/* 高亮 ==文本== */\r
.markup-highlight {\r
}\r
\r
/* 下划线 ++文本++ */\r
.markup-underline {\r
}\r
\r
/* 波浪线 ~文本~ */\r
.markup-wavyline {\r
}\r
\r
/* GFM Alert 警告块 */\r
/* Alert 标题 */\r
.alert-title-note {\r
}\r
\r
.alert-title-tip {\r
}\r
\r
.alert-title-info {\r
}\r
\r
.alert-title-important {\r
}\r
\r
.alert-title-warning {\r
}\r
\r
.alert-title-caution {\r
}\r
\r
.alert-title-abstract {\r
}\r
\r
.alert-title-summary {\r
}\r
\r
.alert-title-tldr {\r
}\r
\r
.alert-title-todo {\r
}\r
\r
.alert-title-success {\r
}\r
\r
.alert-title-done {\r
}\r
\r
.alert-title-question {\r
}\r
\r
.alert-title-help {\r
}\r
\r
.alert-title-faq {\r
}\r
\r
.alert-title-failure {\r
}\r
\r
.alert-title-fail {\r
}\r
\r
.alert-title-missing {\r
}\r
\r
.alert-title-danger {\r
}\r
\r
.alert-title-error {\r
}\r
\r
.alert-title-bug {\r
}\r
\r
.alert-title-example {\r
}\r
\r
.alert-title-quote {\r
}\r
\r
.alert-title-cite {\r
}\r
\r
/* Alert SVG 图标 */\r
.alert-icon-note {\r
}\r
\r
.alert-icon-tip {\r
}\r
\r
.alert-icon-info {\r
}\r
\r
.alert-icon-important {\r
}\r
\r
.alert-icon-warning {\r
}\r
\r
.alert-icon-caution {\r
}\r
\r
/* Obsidian-style Callout SVG 图标 */\r
.alert-icon-abstract {\r
}\r
\r
.alert-icon-summary {\r
}\r
\r
.alert-icon-tldr {\r
}\r
\r
.alert-icon-todo {\r
}\r
\r
.alert-icon-success {\r
}\r
\r
.alert-icon-done {\r
}\r
\r
.alert-icon-question {\r
}\r
\r
.alert-icon-help {\r
}\r
\r
.alert-icon-faq {\r
}\r
\r
.alert-icon-failure {\r
}\r
\r
.alert-icon-fail {\r
}\r
\r
.alert-icon-missing {\r
}\r
\r
.alert-icon-danger {\r
}\r
\r
.alert-icon-error {\r
}\r
\r
.alert-icon-bug {\r
}\r
\r
.alert-icon-example {\r
}\r
\r
.alert-icon-quote {\r
}\r
\r
.alert-icon-cite {\r
}\r
`,"zh-TW":`/* 全域變數 */\r
:root {\r
}\r
\r
/* 根容器 */\r
.container {\r
}\r
\r
/* 標題 */\r
h1 {\r
}\r
\r
h2 {\r
}\r
\r
h3 {\r
}\r
\r
h4 {\r
}\r
\r
h5 {\r
}\r
\r
h6 {\r
}\r
\r
/* 段落和文字 */\r
p {\r
}\r
\r
strong {\r
}\r
\r
em {\r
}\r
\r
/* 引用塊 */\r
blockquote {\r
}\r
\r
blockquote > p {\r
}\r
\r
/* 程式碼 */\r
/* 行內程式碼 */\r
.codespan {\r
}\r
\r
/* 程式碼塊容器 */\r
pre.code__pre,\r
.hljs.code__pre {\r
}\r
\r
/* 程式碼塊內的 code */\r
pre.code__pre > code,\r
.hljs.code__pre > code {\r
}\r
\r
/* 清單 */\r
ol {\r
}\r
\r
ul {\r
}\r
\r
li {\r
}\r
\r
/* 表格 */\r
table {\r
}\r
\r
thead {\r
}\r
\r
th {\r
}\r
\r
td {\r
}\r
\r
/* 其他元素 */\r
img {\r
}\r
\r
hr {\r
}\r
\r
/* 分隔線變體：--- */\r
hr.hr-dash {\r
}\r
\r
/* 分隔線變體：*** */\r
hr.hr-star {\r
}\r
\r
/* 分隔線變體：___ */\r
hr.hr-underscore {\r
}\r
\r
figure {\r
}\r
\r
figcaption {\r
}\r
\r
/* KaTeX 公式 */\r
.katex-inline {\r
}\r
\r
.katex-block {\r
}\r
\r
/* Markup 標記 */\r
/* 高亮 ==文字== */\r
.markup-highlight {\r
}\r
\r
/* 底線 ++文字++ */\r
.markup-underline {\r
}\r
\r
/* 波浪線 ~文字~ */\r
.markup-wavyline {\r
}\r
\r
/* GFM Alert 警告塊 */\r
/* Alert 標題 */\r
.alert-title-note {\r
}\r
\r
.alert-title-tip {\r
}\r
\r
.alert-title-info {\r
}\r
\r
.alert-title-important {\r
}\r
\r
.alert-title-warning {\r
}\r
\r
.alert-title-caution {\r
}\r
\r
.alert-title-abstract {\r
}\r
\r
.alert-title-summary {\r
}\r
\r
.alert-title-tldr {\r
}\r
\r
.alert-title-todo {\r
}\r
\r
.alert-title-success {\r
}\r
\r
.alert-title-done {\r
}\r
\r
.alert-title-question {\r
}\r
\r
.alert-title-help {\r
}\r
\r
.alert-title-faq {\r
}\r
\r
.alert-title-failure {\r
}\r
\r
.alert-title-fail {\r
}\r
\r
.alert-title-missing {\r
}\r
\r
.alert-title-danger {\r
}\r
\r
.alert-title-error {\r
}\r
\r
.alert-title-bug {\r
}\r
\r
.alert-title-example {\r
}\r
\r
.alert-title-quote {\r
}\r
\r
.alert-title-cite {\r
}\r
\r
/* Alert SVG 圖示 */\r
.alert-icon-note {\r
}\r
\r
.alert-icon-tip {\r
}\r
\r
.alert-icon-info {\r
}\r
\r
.alert-icon-important {\r
}\r
\r
.alert-icon-warning {\r
}\r
\r
.alert-icon-caution {\r
}\r
\r
/* Obsidian-style Callout SVG 圖示 */\r
.alert-icon-abstract {\r
}\r
\r
.alert-icon-summary {\r
}\r
\r
.alert-icon-tldr {\r
}\r
\r
.alert-icon-todo {\r
}\r
\r
.alert-icon-success {\r
}\r
\r
.alert-icon-done {\r
}\r
\r
.alert-icon-question {\r
}\r
\r
.alert-icon-help {\r
}\r
\r
.alert-icon-faq {\r
}\r
\r
.alert-icon-failure {\r
}\r
\r
.alert-icon-fail {\r
}\r
\r
.alert-icon-missing {\r
}\r
\r
.alert-icon-danger {\r
}\r
\r
.alert-icon-error {\r
}\r
\r
.alert-icon-bug {\r
}\r
\r
.alert-icon-example {\r
}\r
\r
.alert-icon-quote {\r
}\r
\r
.alert-icon-cite {\r
}\r
`,"en-US":B,"ja-JP":`/* グローバル変数 */\r
:root {\r
}\r
\r
/* ルートコンテナ */\r
.container {\r
}\r
\r
/* 見出し */\r
h1 {\r
}\r
\r
h2 {\r
}\r
\r
h3 {\r
}\r
\r
h4 {\r
}\r
\r
h5 {\r
}\r
\r
h6 {\r
}\r
\r
/* 段落とテキスト */\r
p {\r
}\r
\r
strong {\r
}\r
\r
em {\r
}\r
\r
/* 引用 */\r
blockquote {\r
}\r
\r
blockquote > p {\r
}\r
\r
/* コード */\r
/* インラインコード */\r
.codespan {\r
}\r
\r
/* コードブロックコンテナ */\r
pre.code__pre,\r
.hljs.code__pre {\r
}\r
\r
/* コードブロック内の code */\r
pre.code__pre > code,\r
.hljs.code__pre > code {\r
}\r
\r
/* リスト */\r
ol {\r
}\r
\r
ul {\r
}\r
\r
li {\r
}\r
\r
/* テーブル */\r
table {\r
}\r
\r
thead {\r
}\r
\r
th {\r
}\r
\r
td {\r
}\r
\r
/* その他の要素 */\r
img {\r
}\r
\r
hr {\r
}\r
\r
/* 区切り線バリアント：--- */\r
hr.hr-dash {\r
}\r
\r
/* 区切り線バリアント：*** */\r
hr.hr-star {\r
}\r
\r
/* 区切り線バリアント：___ */\r
hr.hr-underscore {\r
}\r
\r
figure {\r
}\r
\r
figcaption {\r
}\r
\r
/* KaTeX 数式 */\r
.katex-inline {\r
}\r
\r
.katex-block {\r
}\r
\r
/* Markup */\r
/* ハイライト ==text== */\r
.markup-highlight {\r
}\r
\r
/* 下線 ++text++ */\r
.markup-underline {\r
}\r
\r
/* 波線 ~text~ */\r
.markup-wavyline {\r
}\r
\r
/* GFM Alert */\r
/* Alert タイトル */\r
.alert-title-note {\r
}\r
\r
.alert-title-tip {\r
}\r
\r
.alert-title-info {\r
}\r
\r
.alert-title-important {\r
}\r
\r
.alert-title-warning {\r
}\r
\r
.alert-title-caution {\r
}\r
\r
.alert-title-abstract {\r
}\r
\r
.alert-title-summary {\r
}\r
\r
.alert-title-tldr {\r
}\r
\r
.alert-title-todo {\r
}\r
\r
.alert-title-success {\r
}\r
\r
.alert-title-done {\r
}\r
\r
.alert-title-question {\r
}\r
\r
.alert-title-help {\r
}\r
\r
.alert-title-faq {\r
}\r
\r
.alert-title-failure {\r
}\r
\r
.alert-title-fail {\r
}\r
\r
.alert-title-missing {\r
}\r
\r
.alert-title-danger {\r
}\r
\r
.alert-title-error {\r
}\r
\r
.alert-title-bug {\r
}\r
\r
.alert-title-example {\r
}\r
\r
.alert-title-quote {\r
}\r
\r
.alert-title-cite {\r
}\r
\r
/* Alert SVG アイコン */\r
.alert-icon-note {\r
}\r
\r
.alert-icon-tip {\r
}\r
\r
.alert-icon-info {\r
}\r
\r
.alert-icon-important {\r
}\r
\r
.alert-icon-warning {\r
}\r
\r
.alert-icon-caution {\r
}\r
\r
/* Obsidian-style Callout SVG アイコン */\r
.alert-icon-abstract {\r
}\r
\r
.alert-icon-summary {\r
}\r
\r
.alert-icon-tldr {\r
}\r
\r
.alert-icon-todo {\r
}\r
\r
.alert-icon-success {\r
}\r
\r
.alert-icon-done {\r
}\r
\r
.alert-icon-question {\r
}\r
\r
.alert-icon-help {\r
}\r
\r
.alert-icon-faq {\r
}\r
\r
.alert-icon-failure {\r
}\r
\r
.alert-icon-fail {\r
}\r
\r
.alert-icon-missing {\r
}\r
\r
.alert-icon-danger {\r
}\r
\r
.alert-icon-error {\r
}\r
\r
.alert-icon-bug {\r
}\r
\r
.alert-icon-example {\r
}\r
\r
.alert-icon-quote {\r
}\r
\r
.alert-icon-cite {\r
}\r
`,"es-ES":B,"fr-FR":B,"de-DE":B,"ru-RU":B,"pt-BR":B};function Kt(e=`zh-CN`){return Gt[e]??Gt[`zh-CN`]}var qt=[ue(),be(),Ae(),ae(),le(),Ce(),he.allowMultipleSelections.of(!0),ee(),oe(x,{fallback:!0}),te(),ne(),C(),fe(),_e(),Te(),se(),pe(),k.of([...ye,...D,...Oe,...re,...E,...ve,...je,{key:`Tab`,run:w},S])];function V(e,{prefix:t,suffix:n,check:r,afterInsertCursorOffset:i=0}){let a=e.state.selection.main,o=e.state.doc.sliceString(a.from,a.to),s=r?.(o)??!1,c;if(s)c=o.slice(t.length,o.length-n.length),e.dispatch(e.state.replaceSelection(c));else if(c=`${t}${o}${n}`,e.dispatch(e.state.replaceSelection(c)),i!==0){let t=e.state.selection.main.head+i;e.dispatch({selection:{anchor:t}})}}function H(e,t){let n=e.state.selection.ranges,r=[],i=`${`#`.repeat(t)} `;if(n.forEach(t=>{let n=e.state.doc.lineAt(t.from),a=e.state.doc.lineAt(t.to);for(let t=n.number;t<=a.number;t++){let n=e.state.doc.line(t),a=e.state.doc.sliceString(n.from,n.to).replace(/^#{1,6}\s+/,``).trimStart(),o=i+a;r.push({from:n.from,to:n.to,insert:o})}}),r.length>0){let t=e.state.doc.lineAt(n[0].from).from+i.length;e.dispatch({changes:r,selection:{anchor:t}})}}function Jt(e){V(e,{prefix:`**`,suffix:`**`,check:e=>e.startsWith(`**`)&&e.endsWith(`**`),afterInsertCursorOffset:-2})}function Yt(e){V(e,{prefix:`*`,suffix:`*`,check:e=>e.startsWith(`*`)&&e.endsWith(`*`),afterInsertCursorOffset:-1})}function Xt(e){V(e,{prefix:`~~`,suffix:`~~`,check:e=>e.startsWith(`~~`)&&e.endsWith(`~~`),afterInsertCursorOffset:-2})}function Zt(e){V(e,{prefix:`[`,suffix:`]()`,check:e=>e.startsWith(`[`)&&e.endsWith(`]()`),afterInsertCursorOffset:-1})}function Qt(e){V(e,{prefix:"`",suffix:"`",check:e=>e.startsWith("`")&&e.endsWith("`"),afterInsertCursorOffset:-1})}function $t(e,t){let n=e.state.selection.main,r=e.state.doc.sliceString(n.from,n.to),i=r.match(/^\s*<span\s+style="color:\s*([^"\s][^"]*)"\s*>([\s\S]*)<\/span>\s*$/i);if(i){let r=`<span style="color: ${t}">${i[2]}</span>`;e.dispatch({changes:{from:n.from,to:n.to,insert:r},selection:{anchor:n.from,head:n.from+r.length}})}else{let i=`<span style="color: ${t}">${r}</span>`;e.dispatch({changes:{from:n.from,to:n.to,insert:i},selection:{anchor:n.from,head:n.from+i.length}})}}function en(e){let t=e.state.selection.main,n=e.state.doc.sliceString(t.from,t.to).split(`
`),r=n.every(e=>e.trim().startsWith(`- `))?n.map(e=>e.replace(/^- +/,``)).join(`
`):n.map(e=>`- ${e}`).join(`
`);e.dispatch(e.state.replaceSelection(r))}function tn(e){let t=e.state.selection.main,n=e.state.doc.sliceString(t.from,t.to).split(`
`),r=n.every(e=>/^\d+\.\s/.test(e.trim()))?n.map(e=>e.replace(/^\d+\.\s+/,``)).join(`
`):n.map((e,t)=>`${t+1}. ${e}`).join(`
`);e.dispatch(e.state.replaceSelection(r))}function nn(e){return ie(e)}function rn(e){return ke(e)}var an=[T.of({name:`C`,extensions:[`c`,`h`],load:()=>y(()=>import(`./md-dist-BJPd2-ZF.js`).then(e=>e.cpp()),__vite__mapDeps([0,1,2]))}),T.of({name:`C++`,alias:[`cpp`],extensions:[`cpp`,`cc`,`cxx`,`hpp`,`hh`],load:()=>y(()=>import(`./md-dist-BJPd2-ZF.js`).then(e=>e.cpp()),__vite__mapDeps([0,1,2]))}),T.of({name:`CSS`,extensions:[`css`],load:()=>y(()=>import(`./md-codemirror-DRQAwxoL.js`).then(e=>e.d).then(e=>e.css()),__vite__mapDeps([1,2]))}),T.of({name:`Go`,extensions:[`go`],load:()=>y(()=>import(`./md-dist-P3aWtHVz.js`).then(e=>e.go()),__vite__mapDeps([3,1,2]))}),T.of({name:`HTML`,alias:[`xhtml`],extensions:[`html`,`htm`],load:()=>y(()=>import(`./md-codemirror-DRQAwxoL.js`).then(e=>e.o).then(e=>e.html()),__vite__mapDeps([1,2]))}),T.of({name:`Java`,extensions:[`java`],load:()=>y(()=>import(`./md-dist-BB6NeT2u.js`).then(e=>e.java()),__vite__mapDeps([4,1,2]))}),T.of({name:`JavaScript`,alias:[`js`,`javascript`,`nodejs`],extensions:[`js`,`mjs`,`cjs`],load:()=>y(()=>import(`./md-codemirror-DRQAwxoL.js`).then(e=>e.c).then(e=>e.javascript()),__vite__mapDeps([1,2]))}),T.of({name:`JSON`,alias:[`json5`],extensions:[`json`],load:()=>y(()=>import(`./md-dist-DHIekykU.js`).then(e=>e.json()),__vite__mapDeps([5,1,2]))}),T.of({name:`JSX`,extensions:[`jsx`],load:()=>y(()=>import(`./md-codemirror-DRQAwxoL.js`).then(e=>e.c).then(e=>e.javascript({jsx:!0})),__vite__mapDeps([1,2]))}),T.of({name:`Markdown`,alias:[`md`],extensions:[`md`,`markdown`],load:()=>y(()=>import(`./md-codemirror-DRQAwxoL.js`).then(e=>e.r).then(e=>e.markdown()),__vite__mapDeps([1,2]))}),T.of({name:`PHP`,extensions:[`php`,`php3`,`php4`,`php5`,`php7`,`phtml`],load:()=>y(()=>import(`./md-dist-C0svJsSW.js`).then(e=>e.php()),__vite__mapDeps([6,1,2]))}),T.of({name:`Python`,alias:[`py`],extensions:[`py`,`pyw`],load:()=>y(()=>import(`./md-dist-CCKgbXgv.js`).then(e=>e.python()),__vite__mapDeps([7,1,2]))}),T.of({name:`Rust`,alias:[`rs`],extensions:[`rs`],load:()=>y(()=>import(`./md-dist-C4jUcUuq.js`).then(e=>e.rust()),__vite__mapDeps([8,1,2]))}),T.of({name:`SQL`,extensions:[`sql`],load:()=>y(()=>import(`./md-dist-DS0dbwnD.js`).then(e=>e.sql()),__vite__mapDeps([9,1,2]))}),T.of({name:`TSX`,extensions:[`tsx`],load:()=>y(()=>import(`./md-codemirror-DRQAwxoL.js`).then(e=>e.c).then(e=>e.javascript({jsx:!0,typescript:!0})),__vite__mapDeps([1,2]))}),T.of({name:`TypeScript`,alias:[`ts`],extensions:[`ts`,`mts`,`cts`],load:()=>y(()=>import(`./md-codemirror-DRQAwxoL.js`).then(e=>e.c).then(e=>e.javascript({typescript:!0})),__vite__mapDeps([1,2]))}),T.of({name:`XML`,alias:[`rss`,`wsdl`,`xsd`],extensions:[`xml`,`xsl`,`xsd`],load:()=>y(()=>import(`./md-dist-EE3yk0wM.js`).then(e=>e.xml()),__vite__mapDeps([10,1,2]))}),T.of({name:`YAML`,alias:[`yml`],extensions:[`yaml`,`yml`],load:()=>y(()=>import(`./md-dist-BDx9aXhq.js`).then(e=>e.yaml()),__vite__mapDeps([11,1,2]))})];async function on(e){let t=e.state.doc.toString(),{formatDoc:n}=await y(async()=>{let{formatDoc:e}=await import(`./md-formatDoc-BGqzUAvs.js`);return{formatDoc:e}},__vite__mapDeps([12,2,13])),r=await n(t,`markdown`);e.dispatch({changes:{from:0,to:e.state.doc.length,insert:r}})}function sn(e){let t=e.state.changeByRange(e=>({changes:{from:e.from,to:e.to,insert:`  `},range:xe.range(e.from+2,e.from+2)}));return e.dispatch(t),!0}function cn(e){let{onSearch:t,onReplace:n,onGoToLine:r}=e||{};return k.of([{key:`Tab`,run:sn},{key:`Mod-z`,run:nn},{key:`Mod-y`,run:rn},{key:`Mod-b`,run:e=>(Jt(e),!0)},{key:`Mod-i`,run:e=>(Yt(e),!0)},{key:`Mod-d`,run:e=>(Xt(e),!0)},{key:`Mod-k`,run:e=>(Zt(e),!0)},{key:`Mod-e`,run:e=>(Qt(e),!0)},{key:`Mod-1`,run:e=>(H(e,1),!0)},{key:`Mod-2`,run:e=>(H(e,2),!0)},{key:`Mod-3`,run:e=>(H(e,3),!0)},{key:`Mod-4`,run:e=>(H(e,4),!0)},{key:`Mod-5`,run:e=>(H(e,5),!0)},{key:`Mod-6`,run:e=>(H(e,6),!0)},{key:`Mod-u`,run:e=>(en(e),!0)},{key:`Mod-o`,run:e=>(tn(e),!0)},...t?[{key:`Mod-f`,run:e=>(t(e),!0)}]:[],...n?[{key:`Mod-h`,run:e=>(n(e),!0)}]:[],{key:`Shift-Alt-f`,run:e=>(on(e),!0)},...r?[{key:`Mod-g`,run:e=>(r(e),!0)}]:[{key:`Mod-g`,run:()=>!0}]])}function ln(e){let{placeholder:t,withoutHistory:n}=e||{};return[...n?[]:[Ae()],se(),ne(),pe(),ge({base:ce,codeLanguages:an,addKeymap:!0}),me.high(cn(e)),ae(),k.of([...D,...re,...ye,...E]),O.lineWrapping,he.allowMultipleSelections.of(!0),...t?[de(t)]:[]]}var un=O.theme({".cm-gutterElement":{display:`flex`,justifyContent:`right`,alignItems:`center`},"&.cm-editor .cm-gutters":{backgroundColor:`transparent !important`,borderRight:`none !important`,padding:`0 !important`},".cm-foldGutter":{width:`10px !important`,overflow:`hidden`},".cm-foldGutter .cm-gutterElement":{padding:`0 !important`,width:`10px !important`,minWidth:`unset !important`},".cm-foldGutter .cm-gutterElement span":{opacity:`0`,transition:`opacity 0.15s ease`},"&.cm-editor .cm-gutters:hover .cm-foldGutter .cm-gutterElement span":{opacity:`1`}});function dn(){return[Ee,un]}function fn(){return[Se,un]}function pn(e){return e?fn():dn()}async function mn(e){let t=e.state.doc.toString(),{formatDoc:n}=await y(async()=>{let{formatDoc:e}=await import(`./md-formatDoc-BGqzUAvs.js`);return{formatDoc:e}},__vite__mapDeps([12,2,13])),r=await n(t,`css`);e.dispatch({changes:{from:0,to:e.state.doc.length,insert:r}})}function hn(){return[qt,De(),O.lineWrapping,k.of([{key:`Shift-Alt-f`,run:e=>(mn(e),!0)}])]}function gn(){return Kt(_())}var _n=c(`cssEditor`,()=>{let e=Me(),t=o(null),n=o(null),r=m.reactive(g(`css_content_config`),{active:``,tabs:[]});a(()=>{let e=new Date;if(r.value.tabs.length===0){let t=h();r.value.tabs=[{id:t,title:v(`store.cssEditor.schemeDefault`),name:v(`store.cssEditor.schemeDefault`),content:gn(),createDatetime:e,updateDatetime:e}],r.value.active=t}else if(r.value.tabs=r.value.tabs.map((t,n)=>({...t,id:t.id??h(),createDatetime:t.createDatetime??new Date(e.getTime()+n),updateDatetime:t.updateDatetime??new Date(e.getTime()+n)})),!r.value.tabs.find(e=>e.id===r.value.active)){let e=r.value.tabs.find(e=>e.name===r.value.active);r.value.active=e?.id??r.value.tabs[0].id}});let i=()=>{let e=r.value.tabs.find(e=>e.id===r.value.active);if(!e){if(r.value.tabs.length===0){let e=h(),t=new Date;return r.value.tabs=[{id:e,title:v(`store.cssEditor.schemeDefault`),name:v(`store.cssEditor.schemeDefault`),content:gn(),createDatetime:t,updateDatetime:t}],r.value.active=e,r.value.tabs[0]}return r.value.active=r.value.tabs[0].id,r.value.tabs[0]}return e},s=()=>i().content,c=e=>{t.value&&t.value.dispatch({changes:{from:0,to:t.value.state.doc.length,insert:e}})},f=null;return l(e,()=>{t.value&&n.value&&t.value.dispatch({effects:n.value.reconfigure(pn(e.value))})}),{cssEditor:t,cssContentConfig:r,isSelectMode:d(()=>r.value.isSelectMode??!1),selectedIds:d(()=>r.value.selectedIds??[]),getCurrentTab:i,getCurrentTabContent:s,setCssEditorValue:c,setOnTabChangedCallback:e=>{f=e},tabChanged:e=>{r.value.active=e;let t=r.value.tabs.find(t=>t.id===e);t&&(c(t.content),f&&f(t.content))},renameTab:e=>{let t=i();t.title=e,t.name=e},addCssContentTab:(e,t)=>{let n=t??gn(),i=new Date;r.value.tabs.push({id:h(),name:e,title:e,content:n,createDatetime:i,updateDatetime:i});let a=r.value.tabs[r.value.tabs.length-1];r.value.active=a.id,c(n),f&&f(n)},resetCssConfig:()=>{let e=gn(),n=h();r.value={active:n,tabs:[{id:n,title:v(`store.cssEditor.schemeDefaultSpaced`),name:v(`store.cssEditor.schemeDefaultSpaced`),content:e,createDatetime:new Date,updateDatetime:new Date}]},t.value&&t.value.dispatch({changes:{from:0,to:t.value.state.doc.length,insert:e}})},initCssEditor:r=>{let a=document.querySelector(`#cssEditor`);if(!a)return;a.value=i().content;let o=document.createElement(`div`);o.className=`w-full h-full`,a.parentNode?.replaceChild(o,a),n.value=new we;let s=he.create({doc:i().content,extensions:[hn(),n.value.of(pn(e.value)),O.updateListener.of(e=>{if(e.docChanged){let t=e.state.doc.toString(),n=i();n.content=t,n.updateDatetime=new Date,r(t)}})]});t.value=u(new O({state:s,parent:o}))},scrollToHeading:e=>{if(!t.value)return;let n=t.value.state.doc.toString(),r=RegExp(`^${e}\\s*\\{`,`m`),i=n.match(r);if(i&&i.index!==void 0){let e=i.index,r=0,a=e,o=!1;for(let t=e;t<n.length;t++)if(n[t]===`{`)r++,o=!0;else if(n[t]===`}`&&(r--,o&&r===0)){a=t+1;break}t.value.dispatch({selection:{anchor:e,head:a},scrollIntoView:!0}),t.value.focus()}},toggleSelectMode:()=>{r.value.isSelectMode=!(r.value.isSelectMode??!1),r.value.isSelectMode||(r.value.selectedIds=[])},toggleSelectTab:e=>{let t=r.value.selectedIds??[];t.indexOf(e)===-1?r.value.selectedIds=[...t,e]:r.value.selectedIds=t.filter(t=>t!==e)},selectAllTabs:()=>{r.value.selectedIds=r.value.tabs.map(e=>e.id)},clearSelection:()=>{r.value.selectedIds=[]},batchDeleteTabs:()=>{let e=r.value.selectedIds??[];if(e.length===0)return;if(e.length>=r.value.tabs.length){b.warning(v(`store.cssEditor.keepAtLeastOne`));return}let t=r.value.tabs.filter(t=>!e.includes(t.id));e.includes(r.value.active)&&(r.value.active=t[0].id,c(t[0].content),f&&f(t[0].content)),r.value.tabs=t,r.value.selectedIds=[],r.value.isSelectMode=!1,b.success(v(`store.cssEditor.batchDeleted`,{count:e.length}))},batchExportTabs:async()=>{let e=r.value.selectedIds??[];if(e.length!==0){if(e.length===1){let t=r.value.tabs.find(t=>t.id===e[0]);t&&R(`data:text/css;charset=utf-8,${encodeURIComponent(t.content)}`,`${L(t.title)}.css`)}else{let{strToU8:t,zip:n}=await y(async()=>{let{strToU8:e,zip:t}=await import(`./md-browser-KBTZAFNc.js`).then(e=>e.t);return{strToU8:e,zip:t}},__vite__mapDeps([14,2])),i={};e.forEach(e=>{let n=r.value.tabs.find(t=>t.id===e);n&&(i[`${L(n.title)}.css`]=t(n.content))});let a=await new Promise((e,t)=>n(i,(n,r)=>n?t(n):e(r))),o=URL.createObjectURL(new Blob([a],{type:`application/zip`}));R(o,`css-schemes.zip`),URL.revokeObjectURL(o)}r.value.selectedIds=[],r.value.isSelectMode=!1,b.success(v(`store.cssEditor.batchExported`,{count:e.length}))}},exportSingleTab:e=>{let t=r.value.tabs.find(t=>t.id===e);t&&(R(`data:text/css;charset=utf-8,${encodeURIComponent(t.content)}`,`${L(t.title)}.css`),b.success(v(`store.cssEditor.singleExported`,{name:t.title})))}}}),vn=c(`theme`,()=>{let r=m.reactive(g(`theme`),n.theme),i=m.reactive(g(`themeSettings`),{}),a=d(()=>i.value[r.value]??e()),o=d({get:()=>a.value.primaryColor,set:e=>{x(`primaryColor`,e)}}),s=d({get:()=>a.value.fontFamily,set:e=>{x(`fontFamily`,e)}}),c=d({get:()=>a.value.fontSize,set:e=>{x(`fontSize`,e)}}),l=d({get:()=>a.value.lineHeight??n.lineHeight,set:e=>{x(`lineHeight`,e)}}),u=d({get:()=>a.value.blockSpacing??n.blockSpacing,set:e=>{x(`blockSpacing`,e)}}),f=d({get:()=>a.value.linkColor??n.linkColor,set:e=>{x(`linkColor`,e)}}),p=d({get:()=>a.value.blockquoteBackground??n.blockquoteBackground,set:e=>{x(`blockquoteBackground`,e)}}),h=d({get:()=>a.value.codeBlockTheme,set:e=>{x(`codeBlockTheme`,e)}}),_=d({get:()=>a.value.headingStyles,set:e=>{x(`headingStyles`,e)}}),v=d({get:()=>a.value.isShowLineNumber,set:e=>{x(`isShowLineNumber`,e)}}),b=d({get:()=>a.value.isMacCodeBlock,set:e=>{x(`isMacCodeBlock`,e)}});function x(t,n){let a=r.value,o=i.value[a]??e();i.value={...i.value,[a]:{...o,[t]:n}}}let S=m.reactive(`isCiteStatus`,n.isCiteStatus),C=m.reactive(`isCountStatus`,n.isCountStatus),w=m.reactive(g(`use_indent`),!1),T=m.reactive(g(`use_justify`),!1),E=m.reactive(`legend`,n.legend),ee=m.reactive(`previewWidth`,t[0].value);return{theme:r,themeSettings:i,fontFamily:s,fontSize:c,fontSizeNumber:d(()=>Number(c.value.replace(`px`,``))),lineHeight:l,blockSpacing:u,linkColor:f,blockquoteBackground:p,primaryColor:o,codeBlockTheme:h,legend:E,isMacCodeBlock:b,isShowLineNumber:v,isCiteStatus:S,isCountStatus:C,isUseIndent:w,isUseJustify:T,previewWidth:ee,headingStyles:_,toggleMacCodeBlock:A(b),toggleShowLineNumber:A(v),toggleCiteStatus:A(S),toggleCountStatus:A(C),toggleUseIndent:A(w),toggleUseJustify:A(T),resetStyle:()=>{i.value={...i.value,[r.value]:e()},S.value=n.isCiteStatus,C.value=n.isCountStatus,E.value=n.legend,w.value=!1,T.value=!1},updateCodeTheme:()=>{let e=h.value,t=document.querySelector(`#hljs`);if(t){if(t.getAttribute(`href`)===e)return;t.setAttribute(`href`,e)}else{let t=document.createElement(`link`);t.setAttribute(`type`,`text/css`),t.setAttribute(`rel`,`stylesheet`),t.setAttribute(`href`,e),t.setAttribute(`id`,`hljs`),document.head.appendChild(t)}},applyCurrentTheme:async()=>{try{let e=_n().getCurrentTabContent(),t;if(Wt(r.value)){let{useMarketplaceStore:e}=await y(async()=>{let{useMarketplaceStore:e}=await import(`./md-marketplace-1Lo3CcOg.js`).then(e=>e.t);return{useMarketplaceStore:e}},__vite__mapDeps([15,2,16,13,17,18,14,19,20,21,22,23,24,25,26,27,28]));t=e().getInstalledThemeCss(r.value)}await ht({themeName:r.value,themeCSS:t,customCSS:e,variables:{primaryColor:o.value,fontFamily:s.value,fontSize:c.value,lineHeight:l.value,blockSpacing:u.value,linkColor:f.value,blockquoteBackground:p.value,isUseIndent:w.value,isUseJustify:T.value,headingStyles:_.value}})}catch(e){console.error(`[applyCurrentTheme] 主题应用失败:`,e)}},setHeadingStyle:(e,t)=>{let n=_.value;_.value={...n,[e]:t==="default"?void 0:t}},getHeadingStyle:e=>_.value[e]||`default`}}),yn=c(`render`,()=>{let e=o(``),t=o(null),n=``,r=s({chars:0,words:0,minutes:0}),i=o([]),a=null,c=``,l=``,u=null,d=null,f=()=>a,p=()=>({mermaidLoading:v(`store.diagram.mermaidLoading`),mermaidError:v(`store.diagram.mermaidError`),plantumlLoading:v(`store.diagram.plantumlLoading`),plantumlError:v(`store.diagram.plantumlError`),infographicLoading:v(`store.diagram.infographicLoading`),infographicError:v(`store.diagram.infographicError`)}),m=()=>({summary:v(`store.count.summary`,{words:`{words}`,minutes:`{minutes}`})}),h=()=>({footnoteTitle:v(`store.render.footnoteTitle`),unknownComponent:v(`store.render.unknownComponent`),katexLoading:v(`store.render.katexLoading`)});function g(e){return Object.keys(e.registry).sort().map(t=>{let n=e.registry[t];return[t,n.updatedAt??0,n.template,JSON.stringify(n.props??[])].join(``)}).join(``)}function _(e,t,n){return[e,t.isCiteStatus?`1`:`0`,t.legend,t.isCountStatus?`1`:`0`,t.isMacCodeBlock?`1`:`0`,t.isShowLineNumber?`1`:`0`,g(n),v(`store.count.summary`,{words:`{words}`,minutes:`{minutes}`}),v(`store.render.footnoteTitle`),v(`store.render.unknownComponent`),v(`store.render.katexLoading`),v(`store.diagram.mermaidLoading`)].join(``)}let b=e=>{let t=a.getHeadings();i.value=t.map((e,t)=>({url:`#${t}`,title:e.text,level:e.level}));let n=0;return e.replace(/data-heading="true"/g,()=>`data-heading="true" id="${n++}"`)},x=(i,o)=>{if(!a)return d={content:i,options:o},e.value;let s=vn(),u=ca(),f=Ht(),g=o?.themeMode??(u.isDark?`dark`:`light`),v=_(g,s,f),y=M().currentPostId,x=Ue(y),S=x?`${y}:${x}`:``;if(!o?.force&&i===l&&v===c&&S===n)return e.value;a.reset({citeStatus:s.isCiteStatus,legend:s.legend,countStatus:s.isCountStatus,isMacCodeBlock:s.isMacCodeBlock,isShowLineNumber:s.isShowLineNumber,themeMode:g,components:f.registry,diagramMessages:p(),countMessages:m(),renderMessages:h(),assetResolver:bt});let{html:C,readingTime:w}=Fe(i,a);r.chars=i.length,r.words=w.words,r.minutes=Math.ceil(w.minutes);let T=Ve(b(Ne(C,w,a)),y);return e.value=T.html,t.value=T.report,n=S,l=i,c=v,e.value};function S(){if(!d||!a)return;let e=d;d=null,x(e.content,e.options)}return{output:e,localImageReport:t,readingTime:r,titleList:i,initRendererInstance:async e=>(u??=y(async()=>{let{initRenderer:e}=await import(`./md-renderer-B73oSkJu.js`).then(e=>e.t);return{initRenderer:e}},__vite__mapDeps([29,2,30,17,16,13,18,14])).then(({initRenderer:t})=>(a=t(e||{}),c=``,l=``,a)).catch(e=>{throw u=null,e}),await u,S(),a),getRenderer:f,render:x}}),bn=/^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-sans-serif|ui-serif|ui-monospace|ui-rounded|inherit|initial|unset|revert|revert-layer)$/i;function xn(e){let t=e.replace(/\s*!important$/i,``).trim();return!t||/^undefined$/i.test(t)||/\bundefined\b/i.test(t)}function Sn(e){let t=e.replace(/["']/g,``).trim();return!t||/^var\(/i.test(e)?e:bn.test(t)?t:/\s/.test(t)||t.split(``).some(e=>e.charCodeAt(0)>127)?`'${t}'`:t}function Cn(e){return e.split(/,(?=(?:[^'"]|'[^']*'|"[^"]*")*$)/).map(e=>Sn(e.trim())).filter(Boolean).join(`, `)}function wn(e){return e.replace(/font-family\s*:\s*([^;}{]+)/gi,(e,t)=>`font-family: ${Cn(t)}`).replace(/(?<!['"])\bOpen Sans\b(?!['"])/gi,`sans-serif`)}function Tn(e){return e.replace(/&quot;/g,`"`).replace(/&#34;/g,`"`).replace(/&apos;|&#39;/g,`'`).replace(/&amp;/g,`&`)}function En(e,t){let n=e.replace(/&/g,`&amp;`);return n=t===`"`?n.replace(/"/g,`&quot;`):n.replace(/'/g,`&#39;`)}function Dn(e){return wn(e.split(`;`).map(e=>e.trim()).filter(e=>{if(!e||/^undefined$/i.test(e))return!1;let t=e.indexOf(`:`);return t!==-1&&!xn(e.slice(t+1))}).join(`; `))}function On(e){return wn(e.replace(/([a-z_-]+)\s*:\s*undefined\b\s*;?/gi,``))}function kn(e){e.querySelectorAll(`[style]`).forEach(e=>{let t=e.getAttribute(`style`);if(t==null)return;let n=Dn(t);n?e.setAttribute(`style`,n):e.removeAttribute(`style`)}),e.querySelectorAll(`style`).forEach(e=>{let t=e.textContent;t&&(/\bundefined\b/i.test(t)||/font-family\s*:/i.test(t)||/\bOpen Sans\b/i.test(t))&&(e.textContent=On(t))})}function An(e){return e.replace(/\sstyle\s*=\s*(["'])([\s\S]*?)\1/gi,(e,t,n)=>` style=${t}${En(Dn(Tn(n)),t)}${t}`).replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi,(e,t,n,r)=>`${t}${On(n)}${r}`).replace(/\sfont-family\s*=\s*(["'])([\s\S]*?)\1/gi,(e,t,n)=>` font-family=${t}${En(Cn(Tn(n)),t)}${t}`).replace(/(?<!['"])\bOpen Sans\b(?!['"])/gi,`sans-serif`)}function jn(e){return e.replace(/font-family\s*:[^;}{]+;?/gi,``).replace(/\sfont-family\s*=\s*(["'])[\s\S]*?\1/gi,``).replace(/(?<!['"])\bOpen Sans\b(?!['"])/gi,`sans-serif`)}function Mn(e){let t=e??document.getElementById(`output`);if(!t)return;let n=t.getElementsByTagName(`img`);Array.from(n).forEach(e=>{let t=e.getAttribute(`width`),n=e.getAttribute(`height`);t&&(e.removeAttribute(`width`),e.style.width=/^\d+$/.test(t)?`${t}px`:t),n&&(e.removeAttribute(`height`),e.style.height=/^\d+$/.test(n)?`${n}px`:n)})}function Nn(e){let t=document.createElement(`div`);return t.innerHTML=e,t.querySelectorAll(`li > ul, li > ol`).forEach(e=>{e.parentElement?.insertAdjacentElement(`afterend`,e)}),t.innerHTML}var Pn=/^0(?:px)?$/i;function Fn(e){return(e.textContent??``).replace(/[\s\u200B]/g,``).length>0}function In(e){let t=e.style.overflowX||e.style.overflow;return t===`auto`||t===`scroll`}function Ln(e){e.querySelectorAll(`blockquote`).forEach(e=>{let t=document.createElement(`section`);for(let n of[...e.attributes])t.setAttribute(n.name,n.value);t.append(...e.childNodes),e.replaceWith(t)})}function Rn(e){e.querySelectorAll(`h1, h2`).forEach(e=>{let t=e.style.display;(t===`table`||t===`inline-table`)&&(e.style.display=`block`,e.style.width=`fit-content`,e.style.maxWidth=`100%`,e.style.boxSizing=`border-box`,e.style.marginLeft=`auto`,e.style.marginRight=`auto`,e.style.whiteSpace=`normal`,e.style.wordBreak=`break-word`)}),e.querySelectorAll(`table`).forEach(e=>{e.setAttribute(`data-ignore-width`,``);let t=e.parentElement;t?.tagName===`SECTION`&&t.setAttribute(`data-ignore-width`,``)}),e.querySelectorAll(`pre, .code-scroll`).forEach(e=>{e.setAttribute(`data-ignore-width`,``),e.tagName===`PRE`&&e.style.width.trim()===`100%`&&(e.style.width=`auto`),In(e)||(e.style.overflowX=`auto`)}),Ln(e),e.querySelectorAll(`[style*="line-height"]`).forEach(e=>{Pn.test(e.style.lineHeight.trim())&&Fn(e)&&(e.closest(`.katex, .katex-block, .katex-inline, mjx-container`)||(e.style.lineHeight=`normal`,Pn.test(e.style.fontSize.trim())&&(e.style.fontSize=``)))})}function zn(){let e=document.createElement(`p`);return e.style.fontSize=`0`,e.style.lineHeight=`0`,e.style.margin=`0`,e.innerHTML=`&nbsp;`,e}function Bn(e){e.querySelector(`.mermaid-diagram foreignObject`)&&e.querySelectorAll(`foreignObject`).forEach(e=>{if(!e.closest(`.mermaid-diagram`))return;let t=e.querySelector(`:scope > div, :scope > span, :scope > section`);if(!t||t.localName===`section`)return;let n=document.createElement(`section`);n.setAttribute(`xmlns`,t.getAttribute(`xmlns`)||`http://www.w3.org/1999/xhtml`);let r=t.getAttribute(`style`)||``;r&&n.setAttribute(`style`,r),n.innerHTML=t.innerHTML,e.replaceChildren(n)})}var Vn=`:root {
  --foreground: 0 0% 3.9%;
  --blockquote-background: #f7f7f7;
}`;async function Hn(){let e=document.querySelector(`#hljs`);if(!e)return``;try{return`<style>${await(await fetch(e.href)).text()}</style>`}catch(e){return console.warn(`Failed to fetch highlight.js styles:`,e),``}}function Un(e,t){let n=e;return n=n.replace(/#output\s*\{/g,`${t} {`),n=n.replace(/#output\s+/g,`${t} `),n=n.replace(/^#output\s*/gm,`${t} `)}function Wn(e){let t=e;return t=t.replace(/#output\s*\{/g,`body {`),t=t.replace(/#output\s+/g,``),t=t.replace(/^#output\s*/gm,``)}function Gn(){let e=document.querySelector(`#md-theme`);return!e||!e.textContent?(console.warn(`[getThemeStyles] theme styles not found`),``):`<style>${Wn(e.textContent)}</style>`}async function Kn(){let e=document.querySelector(`#md-theme`);if(!e?.textContent)return console.warn(`[getShareExportStyles] theme styles not found`),``;let t=[`<style>${Vn}</style>`,`<style>${Un(e.textContent,`.share-content`)}</style>`],n=await Hn();return n&&t.push(n),t.join(``)}async function qn(){return[Gn(),await Hn()].filter(Boolean).join(``)}var U=`http://www.w3.org/2000/svg`;function Jn(e){return e?e.match(/#([^)'"]+)/)?.[1]??null:null}function Yn(e){let t=new Map;return Array.from(e.querySelectorAll(`*`)).forEach(e=>{if(e.localName!==`marker`)return;let n=e.getAttribute(`id`);if(!n)return;let r=Array.from(e.querySelectorAll(`*`)).filter(e=>[`path`,`polygon`,`polyline`,`line`].includes(e.localName));r.length!==0&&t.set(n,{paths:r,refX:Number.parseFloat(e.getAttribute(`refX`)??`0`),refY:Number.parseFloat(e.getAttribute(`refY`)??`0`),orient:e.getAttribute(`orient`)??`auto`,markerUnits:e.getAttribute(`markerUnits`)??`strokeWidth`,markerWidth:Number.parseFloat(e.getAttribute(`markerWidth`)??`3`),markerHeight:Number.parseFloat(e.getAttribute(`markerHeight`)??`3`)})}),t}function Xn(e){return e.paths.map(e=>e.cloneNode(!0))}function Zn(e,t){if(e===`auto`||e===`auto-start-reverse`)return e===`auto-start-reverse`?t+Math.PI:t;let n=Number.parseFloat(e);return Number.isFinite(n)?n*Math.PI/180:t}function Qn(e){let t=e.getAttribute(`stroke-width`);if(t)return Number.parseFloat(t)||1.5;let n=(e.getAttribute(`style`)??``).match(/stroke-width:\s*([\d.]+)/);return n?Number.parseFloat(n[1]):1.5}function $n(e){return e.getAttribute(`stroke`)??e.getAttribute(`fill`)??`currentColor`}function er(e,t,n,r,i){let a=Math.max(6,i*4),o=t.x,s=t.y,c=o-a*Math.cos(n-Math.PI/6),l=s-a*Math.sin(n-Math.PI/6),u=o-a*Math.cos(n+Math.PI/6),d=s-a*Math.sin(n+Math.PI/6),f=document.createElementNS(U,`polygon`);f.setAttribute(`points`,`${o},${s} ${c},${l} ${u},${d}`),f.setAttribute(`fill`,r),f.setAttribute(`stroke`,`none`),e.parentElement?.insertBefore(f,e.nextSibling)}function tr(e,t,n,r,i,a){let o=Zn(t.orient,r),s=t.markerUnits===`userSpaceOnUse`?1:Math.max(i,1),c=document.createElementNS(U,`g`);c.setAttribute(`transform`,`translate(${n.x}, ${n.y}) rotate(${o*180/Math.PI}) scale(${s}) translate(${-t.refX}, ${-t.refY})`);let l=Xn(t);l.length===0?er(e,n,r,a,i):(l.forEach(e=>{e.getAttribute(`fill`)&&e.getAttribute(`fill`)!==`context-fill`||e.setAttribute(`fill`,a),e.getAttribute(`stroke`)&&e.getAttribute(`stroke`)!==`context-stroke`||e.setAttribute(`stroke`,a),c.appendChild(e)}),e.appendChild(c))}function nr(e,t){let n=e.getAttribute(`x1`),r=e.getAttribute(`y1`),i=e.getAttribute(`x2`),a=e.getAttribute(`y2`);if(n==null||r==null||i==null||a==null)return null;let o=Number.parseFloat(n),s=Number.parseFloat(r),c=Number.parseFloat(i),l=Number.parseFloat(a),u={x:t?o:c,y:t?s:l},d=Math.atan2(l-s,c-o);return{point:u,angle:t?d+Math.PI:d}}function rr(e,t){let n=e;if(typeof n.getTotalLength!=`function`)return null;let r=n.getTotalLength();if(r<=0)return null;let i=Math.min(5,r/2),a=t?n.getPointAtLength(0):n.getPointAtLength(r),o=t?n.getPointAtLength(Math.min(r,i)):n.getPointAtLength(Math.max(0,r-i)),s={x:a.x,y:a.y},c=Math.atan2(s.y-o.y,s.x-o.x);return{point:s,angle:t?c+Math.PI:c}}function ir(e,t){return e.localName===`path`?rr(e,t):e.localName===`line`?nr(e,t):null}function ar(e,t,n){let r=Jn(t.getAttribute(`marker-end`)??t.getAttribute(`markerEnd`)),i=Jn(t.getAttribute(`marker-start`)??t.getAttribute(`markerStart`));if(!r&&!i)return;let a=Qn(t),o=$n(t),s=(r,i)=>{if(!r)return;let s=ir(t,i);if(!s)return;let c=n.get(r);c?tr(e,c,s.point,s.angle,a,o):er(t,s.point,s.angle,o,a)};s(i,!0),s(r,!1),t.removeAttribute(`marker-end`),t.removeAttribute(`marker-start`),t.removeAttribute(`markerEnd`),t.removeAttribute(`markerStart`),t.removeAttribute(`marker-mid`),t.removeAttribute(`markerMid`)}function or(e){let t=e.querySelector(`defs`),n=t?Yn(t):new Map;e.querySelectorAll(`path, line, polyline`).forEach(t=>{ar(e,t,n)})}function sr(e,t){let n=typeof e.getElementById==`function`?e.getElementById(t):null;if(n)return n;try{return e.querySelector(`#${CSS.escape(t)}`)}catch{return null}}function cr(e){return e.getAttribute(`stop-color`)||e.getAttribute(`style`)?.match(/stop-color:\s*([^;]+)/i)?.[1]?.trim()||null}function lr(e,t){let n=Sr(e),r=Sr(t);return n?r?`rgb(${Math.round((n[0]+r[0])/2)}, ${Math.round((n[1]+r[1])/2)}, ${Math.round((n[2]+r[2])/2)})`:e:r?t:null}function ur(e,t){let n=Jn(t);if(!n)return null;let r=sr(e,n);if(!r||r.localName!==`linearGradient`&&r.localName!==`radialGradient`)return null;let i=Array.from(r.querySelectorAll(`stop`)).map(cr).filter(e=>!!e);return i.length===0?null:i.length===1?i[0]:lr(i[0],i[i.length-1])??i[0]}function dr(e){let t=(t,n)=>{let r=t.getAttribute(n);if(!r?.includes(`url(`))return;let i=ur(e,r);i&&t.setAttribute(n,i)};e.querySelectorAll(`*`).forEach(n=>{t(n,`fill`),t(n,`stroke`);let r=n.getAttribute(`style`);if(!r?.includes(`url(`))return;let i=r.replace(/(fill|stroke)\s*:\s*([^;]+)/gi,(t,n,r)=>{if(!r.includes(`url(`))return t;let i=ur(e,r.trim());return i?`${n}: ${i}`:t});i!==r&&n.setAttribute(`style`,i)})}function fr(e){Array.from(e.querySelectorAll(`use`)).forEach(t=>{let n=Jn(t.getAttribute(`href`)||t.getAttribute(`xlink:href`));if(!n){t.remove();return}let r=sr(e,n);if(!r){t.remove();return}let i=document.createElementNS(U,`g`),a=Number.parseFloat(t.getAttribute(`x`)??`0`)||0,o=Number.parseFloat(t.getAttribute(`y`)??`0`)||0,s=[];(a||o)&&s.push(`translate(${a}, ${o})`);let c=t.getAttribute(`transform`);if(c&&s.push(c),s.length&&i.setAttribute(`transform`,s.join(` `)),r.localName===`symbol`||r.localName===`svg`||r.localName===`g`)Array.from(r.childNodes).forEach(e=>{(e.nodeType!==Node.ELEMENT_NODE||e.localName!==`defs`)&&i.appendChild(e.cloneNode(!0))});else{let e=r.cloneNode(!0);e.removeAttribute(`id`),i.appendChild(e)}for(let e of[`fill`,`stroke`,`stroke-width`,`opacity`]){let n=t.getAttribute(e);n&&i.setAttribute(e,n)}t.parentNode?.replaceChild(i,t)})}var pr=`path, line, polyline, polygon, rect, circle, ellipse, text, tspan`;function W(e){return!!e&&e.trim().toLowerCase()===`none`}function G(e){if(!e)return!1;let t=e.trim().toLowerCase();return t!==``&&t!==`none`&&!t.includes(`url(`)}function K(e,t){let n=e.getAttribute(`style`);if(!n)return;let r=new Set(t.map(e=>e.toLowerCase())),i=n.split(`;`).map(e=>e.trim()).filter(Boolean).filter(e=>{let t=e.split(`:`)[0]?.trim().toLowerCase();return!!t&&!r.has(t)}).join(`; `);i?e.setAttribute(`style`,i):e.removeAttribute(`style`)}function q(e,t){let n=e.getAttribute(`style`);return n&&n.match(RegExp(`(?:^|;)\\s*${t}\\s*:\\s*([^;]+)`,`i`))?.[1]?.trim()||null}function mr(e,t,n){let r=e.getAttribute(t),i=q(e,t);W(r)||W(i)?(e.setAttribute(t,`none`),K(e,[t])):G(r)?K(e,[t]):G(i)?(e.setAttribute(t,i),K(e,[t])):W(n)?e.setAttribute(t,`none`):G(n)&&e.setAttribute(t,n)}function hr(e){let t=e.getAttribute(`style`);return t&&t.match(/(?:^|;)\s*color\s*:\s*([^;]+)/i)?.[1]?.trim()||null}function gr(e){let t=e.getAttribute(`fill`),n=q(e,`fill`),r=hr(e);if(W(t)||W(n)){e.setAttribute(`fill`,`none`),K(e,[`fill`]);return}if(G(t)){K(e,[`fill`]);return}if(G(n)){e.setAttribute(`fill`,n),K(e,[`fill`]);return}if(G(r)){e.setAttribute(`fill`,r);return}let i=window.getComputedStyle(e).color;G(i)&&e.setAttribute(`fill`,i)}function _r(e){e.querySelectorAll(`foreignObject section, foreignObject span, foreignObject div, foreignObject p`).forEach(e=>{let t=e.getAttribute(`style`)??``;if(/(?:^|;)\s*color\s*:/i.test(t))return;let n=window.getComputedStyle(e).color;G(n)&&e.setAttribute(`style`,`${t}${t?`; `:``}color: ${n}`)})}function vr(e){e.querySelectorAll(pr).forEach(e=>{if(!(e instanceof SVGElement))return;let t=window.getComputedStyle(e),n=e.localName===`text`||e.localName===`tspan`;n?gr(e):mr(e,`fill`,t.fill),n?!e.getAttribute(`stroke`)&&!q(e,`stroke`)&&e.setAttribute(`stroke`,`none`):mr(e,`stroke`,t.stroke),t.strokeWidth&&!e.hasAttribute(`stroke-width`)&&e.setAttribute(`stroke-width`,t.strokeWidth),t.fontSize&&n&&!e.hasAttribute(`font-size`)&&e.setAttribute(`font-size`,t.fontSize),t.opacity&&t.opacity!==`1`&&!e.hasAttribute(`opacity`)&&e.setAttribute(`opacity`,t.opacity);let r=t.getPropertyValue(`stroke-opacity`)||t.strokeOpacity,i=e.getAttribute(`stroke`);r&&r!==`1`&&!e.hasAttribute(`stroke-opacity`)&&i&&i!==`none`&&e.setAttribute(`stroke-opacity`,r)}),e.querySelectorAll(`g`).forEach(e=>{K(e,[`fill`,`stroke`]),e.removeAttribute(`fill`),e.removeAttribute(`stroke`)})}function yr(e){if(!e)return null;let t=e.trim().split(/[\s,]+/).map(Number);return t.length!==4||t.some(e=>!Number.isFinite(e))?null:{x:t[0],y:t[1],width:t[2],height:t[3]}}function J(e){if(!e||e.endsWith(`%`))return null;let t=Number.parseFloat(e);return Number.isFinite(t)&&t>0?t:null}function br(e){return e.closest(`.plantuml-diagram`)!=null||e.hasAttribute(`data-diagram-type`)}function xr(e){return e.closest(`.katex-inline, .katex-block, mjx-container`)!=null}function Sr(e){let t=e.trim().toLowerCase();if(!t||t===`none`||t===`currentcolor`||t===`transparent`||t.startsWith(`url(`))return null;if(t===`black`)return[0,0,0];if(t===`white`)return[255,255,255];let n=t.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(n){let e=n[1];return e.length===3?[Number.parseInt(e[0]+e[0],16),Number.parseInt(e[1]+e[1],16),Number.parseInt(e[2]+e[2],16)]:[Number.parseInt(e.slice(0,2),16),Number.parseInt(e.slice(2,4),16),Number.parseInt(e.slice(4,6),16)]}let r=t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/);return r?[Math.min(255,Number.parseFloat(r[1])),Math.min(255,Number.parseFloat(r[2])),Math.min(255,Number.parseFloat(r[3]))]:null}function Cr([e,t,n]){let r=e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4};return .2126*r(e)+.7152*r(t)+.0722*r(n)}function wr([e,t,n]){return Math.max(e,t,n)-Math.min(e,t,n)<=24}function Tr(e){let t=Sr(e);return!t||!wr(t)?!1:Cr(t)<.35}function Er(e){return e&&(e.trim().toLowerCase()===`currentcolor`||Tr(e))?`currentColor`:null}function Dr(e){for(let t of[`fill`,`stroke`]){let n=Er(e.getAttribute(t));n&&e.setAttribute(t,n)}let t=e.getAttribute(`style`);if(!t)return;let n=!1,r=t.split(`;`).map(e=>e.trim()).filter(Boolean).map(e=>{let t=e.indexOf(`:`);if(t===-1)return e;let r=e.slice(0,t).trim().toLowerCase();if(r!==`fill`&&r!==`stroke`)return e;let i=Er(e.slice(t+1).trim());return i?(n=!0,`${r}: ${i}`):e}).join(`; `);n&&e.setAttribute(`style`,`${r};`)}function Or(e){e.querySelectorAll(`.katex-inline, .katex-block`).forEach(e=>{e.style.removeProperty(`color`)}),e.querySelectorAll(`.katex-inline svg, .katex-block svg, mjx-container svg`).forEach(e=>{e.style.removeProperty(`color`);let t=e.getAttribute(`fill`);(!t||t===`currentColor`||Tr(t))&&e.setAttribute(`fill`,`currentColor`),e.querySelectorAll(`path, rect, use, g`).forEach(Dr)})}function kr(e){return e.localName===`text`||e.localName===`tspan`||e.closest(`foreignObject`)!=null}function Ar(e){kr(e)||Dr(e),e.querySelectorAll(`*`).forEach(e=>{kr(e)||Dr(e)})}function jr(e){let t=e.getAttribute(`fill-opacity`);if(t!==null&&Number.parseFloat(t)===0)return!0;let n=e.getAttribute(`opacity`);return n!==null&&Number.parseFloat(n)===0}function Mr(e){if(typeof SVGGraphicsElement>`u`)return!1;let t=1/0,n=1/0,r=-1/0,i=-1/0,a=!1;if(e.querySelectorAll(`path, line, rect, circle, ellipse, polygon, polyline, text, image, use`).forEach(e=>{if(e instanceof SVGGraphicsElement&&!jr(e))try{let o=e.getBBox();if(o.width<=0&&o.height<=0)return;a=!0,t=Math.min(t,o.x),n=Math.min(n,o.y),r=Math.max(r,o.x+o.width),i=Math.max(i,o.y+o.height)}catch{}}),!a)try{let o=e.getBBox();o.width>0&&o.height>0&&(t=o.x,n=o.y,r=o.x+o.width,i=o.y+o.height,a=!0)}catch{}if(!a)return!1;t-=2,n-=2;let o=Math.max(1,r+2-t),s=Math.max(1,i+2-n);return e.setAttribute(`viewBox`,`${t} ${n} ${o} ${s}`),!0}function Nr(e,t){let n=new Set(t.map(e=>e.split(`:`)[0]?.trim()).filter(Boolean)),r=(e.getAttribute(`style`)??``).split(`;`).map(e=>e.trim()).filter(Boolean).filter(e=>{let t=e.split(`:`)[0]?.trim();return t&&!n.has(t)});e.setAttribute(`style`,`${[...r,...t].join(`; `)};`)}function Pr(e,t,n,r=`inline`){r===`scroll`?Nr(e,[`display: block`,`vertical-align: top`,`width: 100%`,`height: ${n}px`,`max-width: none`]):Nr(e,[`display: block`,`vertical-align: top`,`width: 100%`,`max-width: ${t}px`,`height: auto`])}function Fr(e){let t=yr(e.getAttribute(`viewBox`));if(t&&t.width>0&&t.height>0)return{width:Math.max(1,Math.round(t.width)),height:Math.max(1,Math.round(t.height))};let n=J(e.getAttribute(`width`)),r=J(e.getAttribute(`height`));if(n&&r)return{width:n,height:r};let i=e.getBoundingClientRect(),a=n??t?.width??(i.width>0?i.width:677),o=r??t?.height??(i.height>0?i.height:a*.75);if(t&&t.width>0&&t.height>0){let e=t.height/t.width;Math.abs(o/a-e)>.01&&(o=a*e)}return{width:Math.max(1,Math.round(a)),height:Math.max(1,Math.round(o))}}function Ir(e){let{width:t,height:n}=Fr(e);return e.hasAttribute(`xmlns`)||e.setAttribute(`xmlns`,U),e.setAttribute(`width`,String(t)),e.setAttribute(`height`,String(n)),e.setAttribute(`preserveAspectRatio`,`xMidYMid meet`),{width:t,height:n}}function Lr(e){e.setAttribute(`style`,`box-sizing: border-box; width: 100%; margin: 0; padding: 0;`)}function Rr(e){let t=Number.parseFloat(e.getAttribute(`width`)??`0`),n=Number.parseFloat(e.getAttribute(`height`)??`0`);if(t<=677)return;let r=e.parentNode;if(!r)return;let i=document.createElement(`section`);i.setAttribute(`data-ignore-width`,``),i.setAttribute(`style`,`box-sizing: border-box; width: 100%; margin: 0; padding: 0;`);let a=document.createElement(`section`);a.setAttribute(`data-ignore-width`,``),a.setAttribute(`style`,`overflow-x: scroll; overflow-y: hidden; -webkit-overflow-scrolling: touch; white-space: nowrap; width: 100%;${n>0?` height: ${n}px;`:``}`);let o=document.createElement(`section`);o.setAttribute(`data-ignore-width`,``),o.setAttribute(`style`,`display: inline-block; width: ${t}px;${n>0?` height: ${n}px;`:``} vertical-align: top;`);let s=document.createElement(`p`);s.setAttribute(`style`,`font-size: 14px; color: #999; text-align: center; margin-top: 5px; margin-bottom: 0; white-space: normal;`),s.textContent=`<<< 左右滑动看更多 >>>`,Pr(e,t,n,`scroll`),r.insertBefore(i,e),o.appendChild(e),a.appendChild(o),i.appendChild(a),i.appendChild(s)}function zr(e){let t=(e.getAttribute(`style`)??``).match(/max-width:\s*([\d.]+)px/i);if(!t)return null;let n=Number.parseFloat(t[1]);return Number.isFinite(n)&&n>0?n:null}function Br(e){let t=yr(e.getAttribute(`viewBox`)),n=zr(e),r=J(e.getAttribute(`width`)),i=n??t?.width??r??677,a=t&&t.width>0?i*(t.height/t.width):J(e.getAttribute(`height`))??i*.75;return i>677&&(a=677/i*a,i=677),{width:Math.max(1,Math.round(i)),height:Math.max(1,Math.round(a))}}function Vr(e){let t=Br(e);return e.hasAttribute(`xmlns`)||e.setAttribute(`xmlns`,U),e.setAttribute(`width`,String(t.width)),e.setAttribute(`height`,String(t.height)),e.setAttribute(`preserveAspectRatio`,`xMidYMid meet`),t}function Hr(e){let t=e.getBoundingClientRect(),n=yr(e.getAttribute(`viewBox`)),r=J(e.getAttribute(`width`)),i=J(e.getAttribute(`height`)),a=t.width>0?t.width:r??n?.width??677,o=t.height>0?t.height:i??n?.height??a*.75;if(n&&n.width>0&&n.height>0){let e=n.height/n.width;t.width<=0&&!r?(a=n.width,o=n.height):Math.abs(o/a-e)>.01&&(o=a*e)}return a>677&&(o=677/a*o,a=677),{width:Math.max(1,Math.round(a)),height:Math.max(1,Math.round(o))}}function Ur(e){let{width:t,height:n}=Hr(e);e.hasAttribute(`xmlns`)||e.setAttribute(`xmlns`,U),e.setAttribute(`width`,String(t)),e.setAttribute(`height`,String(n))}var Wr=9,Gr={alphabetic:``,central:`0.35em`,middle:`0.35em`,hanging:`-0.55em`,ideographic:`0.18em`,"text-before-edge":`-0.85em`,"text-after-edge":`0.15em`};function Kr(e){e.querySelectorAll(`text, tspan`).forEach(e=>{let t=e.getAttribute(`dominant-baseline`);if(!t)return;e.removeAttribute(`dominant-baseline`);let n=Gr[t];if(!n||e.getAttribute(`dy`))return;let r=Y(e.getAttribute(`font-size`)||window.getComputedStyle(e).fontSize||`16`)?.n??16,i=Number.parseFloat(n);Number.isFinite(i)&&e.setAttribute(`dy`,String(Math.round(r*i*10)/10))})}function qr(e,t=!1){return t||e.closest(`.mermaid-diagram`)!=null}function Y(e){let t=e.trim().match(/^(-?[\d.]+)(px|pt|em|rem|%)?$/i);if(!t)return null;let n=Number.parseFloat(t[1]);return!Number.isFinite(n)||n<=0?null:{n,unit:(t[2]||``).toLowerCase()}}function Jr(e){let t=Y(e);if(!t||t.unit===`%`||t.unit===`em`||t.unit===`rem`)return null;let n=Math.max(Wr,Math.round(t.n*10)/10);return t.unit?`${n}${t.unit}`:String(n)}function Yr(e){return e.replace(/(^|;)\s*font-size\s*:\s*([^;]*)/gi,(e,t,n)=>{let r=Jr(n);return r?`${t} font-size: ${r}`:e})}function Xr(e){let t=document.createRange();if(typeof t.getClientRects!=`function`)return null;let n=[],r=!1,i=!1,a=(e,t)=>{let r=n[n.length-1];i||!r||Math.abs(r.top-t)>4?(n.push({top:t,text:e}),i=!1):r.text+=e},o=e=>{if(e.nodeType===Node.TEXT_NODE){let i=e.textContent??``;for(let o=0;o<i.length;o++){t.setStart(e,o),t.setEnd(e,o+1);let s=t.getClientRects()[0];s&&s.height>0?(r=!0,a(i[o],s.top)):a(i[o],n[n.length-1]?.top??0)}}else if(e.nodeType===Node.ELEMENT_NODE){if(e.localName===`br`)i=!0;else for(let t of e.childNodes)o(t)}};try{o(e)}catch{return null}if(!r)return null;let s=n.map(e=>e.text.replace(/\u00A0/g,` `).trim()).filter(Boolean);return s.length>0?s:null}function Zr(e){let t=Xr(e);if(t)return t;let n=e.innerHTML;if(/<br\s*\/?>/i.test(n))return n.split(/<br\s*\/?>/i).map(e=>e.replace(/<[^>]+>/g,``).replace(/&nbsp;/gi,` `).trim()).filter(Boolean);let r=(e.textContent||``).replace(/\u00A0/g,` `),i=r.split(/\n/).map(e=>e.trim()).filter(Boolean);if(i.length)return i;let a=r.replace(/\s+/g,` `).trim();return a?[a]:[]}function Qr(e,t){let n=Y(window.getComputedStyle(e).lineHeight);return n?.unit===`px`?n.n:t*1.2}function $r(e){if(!e)return{x:0,y:0};let t=e.match(/translate\(\s*([-\d.eE]+)(?:[\s,]+([-\d.eE]+))?\s*\)/);return t?{x:Number.parseFloat(t[1])||0,y:Number.parseFloat(t[2]||`0`)||0}:null}function ei(e,t){let n=0;for(let r of e)n+=/[\u1100-\uD7FF\uF900-\uFAFF]/.test(r)?t:t*.55;return n}function ti(e){if(!e)return!0;let t=e.trim().toLowerCase();return t===``||t===`transparent`||t===`none`||/^rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\s*\)$/.test(t)}function ni(e){let t=(e.getAttribute(`style`)??``).match(/(?:^|;)\s*background(?:-color)?\s*:\s*([^;]+)/i)?.[1]?.trim();if(t&&!ti(t)&&G(t))return t;try{let t=window.getComputedStyle(e).backgroundColor;if(t&&!ti(t)&&G(t))return t}catch{}return`#e8e8e8`}function ri(e){let t=Array.from(e.querySelectorAll(`g.edgeLabel`));if(t.length<2)return;let n=t.map(e=>{let t=$r(e.getAttribute(`transform`))??{x:0,y:0},n=e.querySelector(`text`),r=Y(n?.getAttribute(`font-size`)||`16`)?.n??16,i=e.querySelector(`rect`),a=Number.parseFloat(i?.getAttribute(`width`)??`0`)||0,o=(n?.textContent??``).replace(/\s+/g,` `).trim(),s=a>0?a:Math.max(16,ei(o,r));return{el:e,x:t.x,y:t.y,halfW:s/2}});for(let e=0;e<n.length;e++)for(let t=e+1;t<n.length;t++){let r=n[e],i=n[t],a=i.x-r.x,o=i.y-r.y,s=Math.hypot(a,o),c=r.halfW+i.halfW+8;if(s>=c)continue;let l=1,u=0;s>=1&&(Math.abs(a)>=Math.abs(o)?(l=a/s,u=0):(l=0,u=o/s));let d=(c-s)/2;ii(r,-l*d,-u*d),ii(i,l*d,u*d)}}function ii(e,t,n){e.x+=t,e.y+=n;let r=e.el.getAttribute(`transform`)??``;/translate\(/.test(r)?e.el.setAttribute(`transform`,r.replace(/translate\(\s*([-\d.eE]+)(?:[\s,]+([-\d.eE]+))?\s*\)/,`translate(${X(e.x)}, ${X(e.y)})`)):e.el.setAttribute(`transform`,`translate(${X(e.x)}, ${X(e.y)})${r?` ${r}`:``}`)}function X(e){return Math.round(e*10)/10}function ai(e,t=!1){qr(e,t)&&(e.querySelectorAll(`foreignObject`).forEach(e=>{let t=Zr(e);if(t.length===0){e.remove();return}let n=Number.parseFloat(e.getAttribute(`x`)??`0`)||0,r=Number.parseFloat(e.getAttribute(`y`)??`0`)||0,i=Number.parseFloat(e.getAttribute(`width`)??`0`)||0,a=Number.parseFloat(e.getAttribute(`height`)??`0`)||0,o=e.querySelector(`[style], section, div, span, p`)??e,s=hr(o)||q(o,`fill`)||window.getComputedStyle(o).color||`#333333`,c=Y(q(o,`font-size`)||window.getComputedStyle(o).fontSize||`16`)?.n??16,l=`${o.getAttribute(`style`)??``} ${window.getComputedStyle(o).textAlign}`,u=/center/i.test(l)&&i>0,d=e.closest(`.edgeLabel`)!=null,f=e.getAttribute(`transform`),p=document.createElementNS(U,`text`),m=u?n+i/2:n,h=r+(a>0?Math.min(c,a*.8):c*.8);if(p.setAttribute(`x`,String(m)),p.setAttribute(`y`,String(h)),p.setAttribute(`fill`,G(s)?s:`#333333`),p.setAttribute(`stroke`,`none`),p.setAttribute(`font-size`,String(c)),p.setAttribute(`text-anchor`,u?`middle`:`start`),t.length===1)p.textContent=t[0];else{let e=X(Qr(o,c));t.forEach((t,n)=>{let r=document.createElementNS(U,`tspan`);r.setAttribute(`x`,String(m)),r.setAttribute(`dy`,n===0?`0`:String(e)),r.setAttribute(`fill`,G(s)?s:`#333333`),r.textContent=t,p.appendChild(r)})}let g=e.parentNode;if(!g){e.remove();return}let _=d&&i>0&&a>0;if(!f&&!_){g.replaceChild(p,e);return}let v=document.createElementNS(U,`g`);if(f&&v.setAttribute(`transform`,f),_){let e=document.createElementNS(U,`rect`);e.setAttribute(`x`,String(n)),e.setAttribute(`y`,String(r)),e.setAttribute(`width`,String(i)),e.setAttribute(`height`,String(a)),e.setAttribute(`fill`,ni(o)),e.setAttribute(`stroke`,`none`),v.appendChild(e)}v.appendChild(p),g.replaceChild(v,e)}),ri(e))}function oi(e,t=!1){qr(e,t)&&e.querySelectorAll(`text, tspan`).forEach(e=>{let t=e.getAttribute(`font-size`);if(t){let n=Jr(t);n&&e.setAttribute(`font-size`,n);return}let n=e.getAttribute(`style`);n&&/font-size/i.test(n)&&e.setAttribute(`style`,Yr(n))})}function si(e){e.querySelectorAll(`[clip-path], [clipPath]`).forEach(e=>{e.removeAttribute(`clip-path`),e.removeAttribute(`clipPath`)}),e.querySelectorAll(`style`).forEach(e=>e.remove()),e.querySelectorAll(`defs`).forEach(e=>e.remove()),e.querySelectorAll(`linearGradient, radialGradient, filter, clipPath, mask, pattern, symbol`).forEach(e=>e.remove()),e.querySelectorAll(`*`).forEach(e=>{e.removeAttribute(`id`),e.removeAttribute(`class`)}),e.removeAttribute(`id`),e.removeAttribute(`class`)}function ci(e,t){let n=Array.from(e.querySelectorAll(`svg`));if(n.length===0)return;let r=document.createElement(`div`);r.style.cssText=`position:fixed;left:-99999px;top:0;visibility:hidden;pointer-events:none;width:677px;`,document.body.appendChild(r);try{for(let e of n){if(xr(e))continue;let n=e.parentElement,i=e.nextSibling,a=qr(e),o=br(e);r.appendChild(e),t(e,{mermaid:a,plantuml:o}),n&&n.insertBefore(e,i)}}finally{r.remove()}}function li(e){ci(e,(e,{mermaid:t})=>{fr(e),dr(e),_r(e),ai(e,t),Kr(e)})}function ui(e,t){let n=t?.plantuml??br(e),r=t?.mermaid??qr(e);if(or(e),fr(e),dr(e),_r(e),ai(e,r),vr(e),Ar(e),Kr(e),e.setAttribute(`overflow`,`visible`),e.querySelectorAll(`[style]`).forEach(e=>{let t=e.getAttribute(`style`);t&&/overflow\s*:\s*hidden/i.test(t)&&e.setAttribute(`style`,t.replace(/overflow\s*:\s*hidden/gi,`overflow: visible`))}),n){Mr(e);let t=Ir(e);t.width<=677&&Pr(e,t.width,t.height)}else r?(Vr(e),oi(e,!0)):Ur(e);si(e)}function di(e){let t=[];ci(e,(e,{mermaid:n,plantuml:r})=>{ui(e,{plantuml:r,mermaid:n}),r&&t.push(e)});for(let e of t){let t=e.closest(`.plantuml-diagram`);t&&Lr(t),Rr(e)}}var fi={inlinePseudoElements:!0,preserveImportant:!0,resolveCSSVariables:!1};async function pi(e){let{default:t}=await y(async()=>{let{default:e}=await import(`./md-client-DjJv2NHj.js`);return{default:e}},__vite__mapDeps([31,2,32,33,30])),n=An(e),r=[()=>t(n,fi),()=>t(n,{...fi,inlinePseudoElements:!1}),()=>t(jn(n),{...fi,inlinePseudoElements:!1})];for(let e of r)try{return e()}catch(e){console.warn(`WeChat copy: juice failed, trying fallback`,e)}return n}async function mi(e){let t=document.getElementById(`output`);if(!t)return{html:``,plainText:``,hasPendingAsyncContent:!1};let n=yn(),r=We(),i=vn(),a=ca(),o=r.getContent(),s=M().currentPostId,c=`light`,l=a.isDark;l&&n.render(o,{themeMode:c,force:!0});let u=await z(void 0,{themeMode:c});try{if(M().currentPostId!==s)throw Error(`复制期间文章已切换，请重试`);let r=n.localImageReport?.missing??[];if(r.length)throw Error(`存在未匹配的本地图片：${r.slice(0,5).join(`、`)}，请补齐素材后再复制`);let a=t.cloneNode(!0);Pt(a),li(a),await Et(a);let o=await qn();o&&(a.innerHTML=o+a.innerHTML),kn(a),a.innerHTML=Nn(await pi(a.innerHTML)),a.querySelectorAll(`a[href^="#"]`).forEach(e=>e.removeAttribute(`href`)),a.innerHTML=a.innerHTML.replace(/([^-])top:(.*?)em/g,`$1transform: translateY($2em)`).replace(/hsl\(var\(--foreground\)\)/g,`#3f3f3f`).replace(/var\(--blockquote-background\)/g,`#f7f7f7`).replace(/var\(--md-primary-color\)/g,e).replace(/var\(--md-font-family\)/g,i.fontFamily).replace(/var\(--md-font-size\)/g,i.fontSize).replace(/var\(--md-line-height\)/g,i.lineHeight).replace(/var\(--md-block-spacing\)/g,i.blockSpacing).replace(/--md-primary-color:.+?;/g,``).replace(/--md-font-family:.+?;/g,``).replace(/--md-font-size:.+?;/g,``).replace(/--md-line-height:.+?;/g,``).replace(/--md-block-spacing:.+?;/g,``).replace(/--md-link-color:.+?;/g,``).replace(/--md-blockquote-background:.+?;/g,``).replace(/<span class="nodeLabel"([^>]*)><p[^>]*>(.*?)<\/p><\/span>/g,`<span class="nodeLabel"$1>$2</span>`).replace(/<span class="edgeLabel"([^>]*)><p[^>]*>(.*?)<\/p><\/span>/g,`<span class="edgeLabel"$1>$2</span>`),Mn(a);let c=zn(),l=zn();if(a.insertBefore(c,a.firstChild),a.appendChild(l),Bn(a),di(a),Or(a),Rn(a),await He(a,s)&&b.info(`已自动压缩复制用的大图，原文件保持不变`),M().currentPostId!==s)throw Error(`复制期间文章已切换，请重试`);return{html:a.innerHTML,plainText:a.textContent||``,hasPendingAsyncContent:!u}}finally{l&&n.render(o,{themeMode:`dark`,force:!0})}}var Z=`[data-png-export-host]`,hi=`png-export-root`;function Q(e,t){for(let[n,r]of Object.entries(t))e.style.setProperty(n,r,`important`)}function gi(e){let t=e.getAttribute(`style`)??``;return/overflow(?:-x)?:\s*(?:auto|scroll)/.test(t)}function _i(e){Q(e,{width:`100%`,maxWidth:`100%`,tableLayout:`fixed`}),e.querySelectorAll(`th, td`).forEach(e=>{Q(e,{wordBreak:`break-word`,whiteSpace:`normal`,overflowWrap:`anywhere`})})}function vi(e){e.querySelectorAll(`.code-scroll`).forEach(e=>{Q(e,{overflow:`visible`}),e.querySelectorAll(`div`).forEach(e=>{Q(e,{whiteSpace:`pre-wrap`,wordBreak:`break-all`,minWidth:`auto`,maxWidth:`100%`})})}),e.querySelectorAll(`pre.code__pre, .hljs.code__pre`).forEach(e=>{Q(e,{overflow:`visible`})}),e.querySelectorAll(`pre.code__pre > code, .hljs.code__pre > code`).forEach(e=>{Q(e,{overflow:`visible`,whiteSpace:`pre-wrap`,wordBreak:`break-all`,minWidth:`auto`,maxWidth:`100%`})}),e.querySelectorAll(`pre section, code section`).forEach(e=>{Q(e,{overflow:`visible`})})}function yi(e){e.querySelectorAll(`table.preview-table`).forEach(e=>{let t=e.parentElement;t?.tagName===`SECTION`&&Q(t,{overflow:`visible`,maxWidth:`100%`}),_i(e)}),e.querySelectorAll(`section`).forEach(e=>{gi(e)&&e.querySelector(`table`)&&(Q(e,{overflow:`visible`}),e.querySelectorAll(`table`).forEach(_i))}),vi(e)}function bi(e,t){return e.split(`
`).map(e=>{let n=e.trimStart();if(!n||n.startsWith(`/*`))return e;let r=n.match(/^([^{]+)\{/);if(!r)return e;let i=r[1].trim(),a=i.split(`,`).map(e=>`${t} ${e.trim()}`).join(`, `);return e.replace(i,a)}).join(`
`)}function xi(e){let t=`${Z} .${hi}`,n=e;return n=n.replace(/#output\s*\{/g,`${t} {`),n=n.replace(/#output\s+/g,`${t} `),n=n.replace(/^#output\s*/gm,`${t} `)}var Si=`
  section:has(> table.preview-table) { overflow: visible !important; }
  table.preview-table { width: 100% !important; max-width: 100% !important; table-layout: fixed !important; }
  table.preview-table th, table.preview-table td { word-break: break-word !important; white-space: normal !important; overflow-wrap: anywhere !important; }
  section[style*="overflow-x: auto"], section[style*="overflow: auto"] { overflow: visible !important; }
  section[style*="overflow-x: auto"] table, section[style*="overflow: auto"] table { width: 100% !important; max-width: 100% !important; table-layout: fixed !important; }
  section[style*="overflow-x: auto"] th, section[style*="overflow-x: auto"] td, section[style*="overflow: auto"] th, section[style*="overflow: auto"] td { word-break: break-word !important; white-space: normal !important; overflow-wrap: anywhere !important; }
  pre.code__pre, .hljs.code__pre, pre.code__pre > code, .hljs.code__pre > code, .code-scroll, pre section, code section { overflow: visible !important; }
  pre.code__pre > code, .code-scroll, .code-scroll > div { white-space: pre-wrap !important; word-break: break-all !important; min-width: auto !important; max-width: 100% !important; }
`,Ci=Si.trim();function wi(e){return bi(Si,e).trim()}function Ti(){return document.documentElement.classList.contains(`dark`)&&document.getElementById(`output-wrapper`)?.classList.contains(`output_night`)?`#191919`:`#fff`}var Ei=`
  ${Z} .preview {
    position: relative;
    margin: 0 auto;
    padding: 20px;
    font-size: 14px;
    box-sizing: border-box;
    word-wrap: break-word;
  }

  ${Z} .preview table {
    margin-bottom: 10px;
    border-collapse: collapse;
    display: table;
    min-width: 100%;
  }
`;async function Di(){let e=document.querySelector(`#md-theme`);if(!e?.textContent)return``;let t=document.documentElement.classList.contains(`dark`),n=[`<style>${t?`${Z} { --foreground: 0 0% 98%; --blockquote-background: #212121; }`:`${Z} { --foreground: 0 0% 3.9%; --blockquote-background: #f7f7f7; }`}</style>`,`<style>${Ei}</style>`,`<style>${xi(e.textContent)}</style>`,`<style>${wi(Z)}</style>`],r=document.querySelector(`#hljs`);if(r)try{let e=await(await fetch(r.href)).text();n.push(`<style>@scope (${Z}) { ${e} }</style>`)}catch{}return t&&document.getElementById(`output-wrapper`)?.classList.contains(`output_night`)&&n.push(`<style>${Z} .output_night .preview { background-color: #191919; }</style>`),n.join(``)}function Oi(e){let t=document.querySelector(`#output`);if(!t)return``;let n=t.cloneNode(!0);return n.querySelectorAll(`.diagram-download-bar`).forEach(e=>e.remove()),Re(n,e?.themeMode?{themeMode:e.themeMode}:void 0),e?.staticLayout&&yi(n),n.innerHTML}async function ki(e=`untitled`){await z();let t=Oi({staticLayout:!0}),n=await qn();R(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${L(e)}</title>
  <style>${Vn}</style>
  ${n}
  <style>${Ci}</style>
</head>
<body>
  <div style="width: 750px; margin: auto; padding: 20px;">
    ${t}
  </div>
</body>
</html>`,`${L(e)}.html`,`text/html`)}async function Ai(e,t=`untitled`){let n=L(t);R(await Le(e),`${n}.html`,`text/html`)}var $={showPageNumbers:!0,pageNumberFormat:`nOfM`,pageNumberPosition:`bottomRight`,showTitleHeader:!0,showSiteFooter:!0,margins:`default`},ji=new Set([`nOfM`,`n`]),Mi=new Set([`bottomLeft`,`bottomCenter`,`bottomRight`]),Ni=new Set([`compact`,`default`,`comfortable`]),Pi={compact:`1cm`,default:`1.5cm 1cm 2cm 1cm`,comfortable:`2cm 1.5cm 2.5cm 1.5cm`},Fi=`0.5cm`,Ii=`https://md.doocs.org`;function Li(e=window.location){return e.protocol===`http:`||e.protocol===`https:`?e.origin:Ii}function Ri(e){return e.replace(/\\/g,`\\\\`).replace(/"/g,`\\"`)}var zi={bottomLeft:`@bottom-left`,bottomCenter:`@bottom-center`,bottomRight:`@bottom-right`},Bi=[`@bottom-left`,`@bottom-center`,`@bottom-right`],Vi=[`@top-left-corner`,`@top-left`,`@top-center`,`@top-right`,`@top-right-corner`,`@bottom-left-corner`,`@bottom-left`,`@bottom-center`,`@bottom-right`,`@bottom-right-corner`,`@left-top`,`@left-middle`,`@left-bottom`,`@right-top`,`@right-middle`,`@right-bottom`];function Hi(e){let t=Pi[e].trim().split(/\s+/);return t.length===1?{top:t[0],right:t[0],bottom:t[0],left:t[0]}:t.length===2?{top:t[0],right:t[1],bottom:t[0],left:t[1]}:t.length===3?{top:t[0],right:t[1],bottom:t[2],left:t[1]}:{top:t[0],right:t[1],bottom:t[2],left:t[3]}}function Ui({top:e,right:t,bottom:n,left:r}){return e===t&&t===n&&n===r?e:e===n&&t===r?`${e} ${t}`:`${e} ${t} ${n} ${r}`}function Wi(e,t,n=``){return`
      ${e} {
        content: ${t};${n}
      }`}function Gi(e,t){return Wi(e,`""`,t?`
        width: 0;
        max-width: 0;
        padding: 0;
        margin: 0;
        overflow: hidden;`:``)}function Ki(e){for(let t of Bi)if(t!==e)return t;return null}function qi(e){let t=e??{};return{showPageNumbers:typeof t.showPageNumbers==`boolean`?t.showPageNumbers:$.showPageNumbers,pageNumberFormat:ji.has(t.pageNumberFormat)?t.pageNumberFormat:$.pageNumberFormat,pageNumberPosition:Mi.has(t.pageNumberPosition)?t.pageNumberPosition:$.pageNumberPosition,showTitleHeader:typeof t.showTitleHeader==`boolean`?t.showTitleHeader:$.showTitleHeader,showSiteFooter:typeof t.showSiteFooter==`boolean`?t.showSiteFooter:$.showSiteFooter,margins:Ni.has(t.margins)?t.margins:$.margins}}function Ji(e,t,n=Li()){let r=qi(e),i=L(t),a=Ri(n),o=Hi(r.margins),s=r.showPageNumbers?zi[r.pageNumberPosition]:null,c=r.showSiteFooter?Ki(s):null,l=r.showTitleHeader,u=!!(s||c),d=o.left,f={top:l?o.top:d,right:o.right,bottom:u?o.bottom:d,left:o.left},p=new Map;if(r.showTitleHeader&&p.set(`@top-center`,Wi(`@top-center`,`"${i}"`,`
        font-size: 12px;
        color: #666;
        vertical-align: bottom;
        padding-bottom: ${Fi};`)),c&&p.set(c,Wi(c,`"${a}"`,`
        font-size: 10px;
        color: #999;
        vertical-align: top;
        padding-top: ${Fi};
        white-space: nowrap;`)),r.showPageNumbers&&s){let e=r.pageNumberFormat===`n`?v(`store.pdf.pageFooterN`):v(`store.pdf.pageFooter`);p.set(s,Wi(s,`"${e}"`,`
        font-size: 10px;
        color: #999;
        vertical-align: top;
        padding-top: ${Fi};
        white-space: nowrap;`))}let m=Vi.map(e=>p.get(e)||Gi(e,Bi.includes(e)&&!!(c||s)));return`
    @page {
      margin: ${Ui(f)};${m.join(``)}
    }

    html, body {
      margin: 0;
    }`}async function Yi(e=`untitled`,t){await z();let n=Oi({staticLayout:!0}),r=await qn(),i=`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${L(e)}</title>
  <style>${Vn}</style>
  ${r}
  <style>${Ci}</style>
  <style>
    * {
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      color-adjust: exact !important;
    }

    ${Ji(qi(t),e,Li())}
  </style>
</head>
<body>
  <div style="width: 100%; max-width: 750px; margin: auto;">
    ${n}
  </div>
</body>
</html>`,a=new Blob([i],{type:`text/html`}),o=URL.createObjectURL(a),s=document.createElement(`iframe`);s.style.cssText=`position:fixed;width:0;height:0;top:-9999px;left:-9999px;border:none;`,s.src=o,document.body.appendChild(s);let c=()=>{URL.revokeObjectURL(o),s.parentNode&&document.body.removeChild(s)};s.onload=()=>{s.contentWindow?.focus(),s.contentWindow?.print(),setTimeout(c,500)},s.onerror=()=>{c()},setTimeout(c,5e3)}async function Xi(e){let t=document.getElementById(`output`);if(!t)return null;let n=document.documentElement.classList.contains(`dark`)&&document.getElementById(`output-wrapper`)?.classList.contains(`output_night`),r=e===`mobile`?`375px`:`750px`,i=document.createElement(`div`);i.setAttribute(`data-png-export-host`,``),i.style.cssText=`position:fixed;left:-99999px;top:0;z-index:-1;visibility:visible;pointer-events:none;`,i.innerHTML=await Di();let a=document.createElement(`div`);a.className=n?`output_night`:``,a.style.width=r;let o=document.createElement(`div`);o.className=`preview border-x shadow-xl mx-auto`,o.style.width=r,o.style.margin=`0`;let s=t.cloneNode(!0);return s.removeAttribute(`id`),s.classList.add(hi),s.style.width=`100%`,s.querySelectorAll(`.diagram-download-bar`).forEach(e=>e.remove()),Pt(s),yi(s),o.appendChild(s),a.appendChild(o),i.appendChild(a),document.body.appendChild(i),{el:o,content:s,cleanup:()=>i.remove()}}function Zi(){return{backgroundColor:Ti(),skipFonts:!0,pixelRatio:Math.max(window.devicePixelRatio||1,2),style:{margin:`0`}}}async function Qi(e=`untitled`,t){await z();let n=await Xi(t.previewDevice);if(n)try{await Dt(100);let{toPng:t}=await y(async()=>{let{toPng:e}=await import(`./md-es-7WHHeYuI.js`);return{toPng:e}},[]);R(await t(n.el,Zi()),`${L(e)}.png`,`image/png`)}finally{n.cleanup()}}var $i=[2e3,4e3,6e3,8e3],ea=4e3;function ta(e,t){if(e.length===0)return[];let n=[],r=[],i=e[0].top;for(let a=0;a<e.length;a++)e[a].bottom-i>t&&r.length>0&&(n.push(r),r=[],i=e[a].top),r.push(a);return r.length>0&&n.push(r),n}function na(e){return e.map(e=>{let t=e.getBoundingClientRect();return{top:t.top,bottom:t.bottom}})}function ra(e){let t=e;for(;t.children.length===1;){let e=t.firstElementChild;if(e.tagName!==`SECTION`&&e.tagName!==`DIV`)break;t=e}return t}function ia(e){return Array.from(e.children).filter(e=>{let t=e.getBoundingClientRect();return t.width>0||t.height>0})}async function aa(e,t){let{zip:n}=await y(async()=>{let{zip:e}=await import(`./md-browser-KBTZAFNc.js`).then(e=>e.t);return{zip:e}},__vite__mapDeps([14,2])),r={},i=String(e.length).length;for(let n=0;n<e.length;n++){let a=String(n+1).padStart(i,`0`);r[`${t}-${a}.png`]=new Uint8Array(await e[n].arrayBuffer())}let a=await new Promise((e,t)=>n(r,(n,r)=>n?t(n):e(r))),o=URL.createObjectURL(new Blob([a],{type:`application/zip`}));try{R(o,`${t}.zip`,`application/zip`)}finally{URL.revokeObjectURL(o)}}function oa(e,t){let n=URL.createObjectURL(e);try{R(n,`${t}.png`,`image/png`)}finally{URL.revokeObjectURL(n)}}async function sa(e=`untitled`,t){await z();let n=await Xi(t.previewDevice);if(!n)return 0;try{await Dt(100);let r=ia(ra(n.content));if(r.length===0)return 0;let i=ta(na(r),t.maxSegmentHeight),a=Zi(),{toBlob:o}=await y(async()=>{let{toBlob:e}=await import(`./md-es-7WHHeYuI.js`);return{toBlob:e}},[]),s=r.map(e=>e.style.display),c=[];try{for(let e=0;e<i.length;e++){let l=new Set(i[e]);r.forEach((e,t)=>{e.style.display=l.has(t)?s[t]:`none`});let u=await o(n.el,a);u&&c.push(u),t.onProgress?.(e+1,i.length)}}finally{r.forEach((e,t)=>{e.style.display=s[t]})}if(c.length===0)return 0;let l=L(e);return c.length===1?oa(c[0],l):await aa(c,l),c.length}finally{n.cleanup()}}var ca=c(`ui`,()=>{let e=Me(),t=A(e),n=m.reactive(`showAIToolbox`,!0),i=A(n),a=m.reactive(`hasShownAIToolboxHint`,!1),s=m.reactive(g(`is_open_right_slider`),!1),c=m.reactive(g(`is_open_post_slider`),!1),l=m.reactive(g(`is_open_folder_panel`),!1),u=m.reactive(g(`is_open_emoji_manager`),!1),d=A(u),p=m.reactive(`isMobile`,!1),h=m.reactive(`viewMode`,`split`);function _(e){h.value=e}let v=m.reactive(`previewDevice`,`mobile`);function y(e){v.value=e}function b(){v.value=v.value===`desktop`?`mobile`:`desktop`}let x=m.reactive(g(`enableImageReupload`),!1),S=A(x),C=m.reactive(g(`enableScrollSync`),!0),w=A(C),T=m.reactive(g(`copyMode`),`txt`),E=o(0),ee=o(`txt`);function te(e){ee.value=e,E.value+=1}let ne=m.reactive(`isShowCssEditor`,!1),re=A(ne),ie=o(!1);function ae(){ie.value=!0}function oe(){ie.value=!1}let se=o(!1),ce=A(se),le=o(!1),D=o(``),ue=o(!0),de=o(null);function fe(e={}){D.value=e.value??``,ue.value=e.displayMode??!0,de.value=e.sourceRaw??null,le.value=!0}function pe(){le.value=!1,D.value=``,ue.value=!0,de.value=null}let me=o(!1),he=A(me),ge=o(!1),_e=o(null),ve=o(!1),ye=A(ve),be=o(null),xe=o(!1),Se=A(xe),Ce=o(!1),we=A(Ce),O=o(!1),Te=o(`theme`),Ee=o(`discover`);function De(e){e?.tab,Te.value=`theme`,Ee.value=e?.view??`discover`,O.value=!0}let k=o(!1),Oe=A(k),ke=o(!1),Ae=A(ke),je=o(!1),Ne=o(`create`);function Pe(e){Ne.value=e?.tab??`create`,je.value=!0}let Fe=o(!1),Ie=m.reactive(`pdfExportOptions`,{...$});function Le(){Ie.value=qi(Ie.value),Fe.value=!0}let j=o(!1),Re=A(j),ze=o(!1),Be=A(ze),Ve=o(!1),M=A(Ve),He=o(!1),Ue=A(He),We=o(!1),Ge=A(We),Ke=o(!1),qe=A(Ke),Je=o(!1),N=A(Je),Ye=o(null);function Xe(e){Ye.value=e,Ce.value=!0}let P=o(!1),F=o(!1);function Ze(e){let t=e??!P.value;P.value=t,t&&(F.value=!1)}function Qe(e){let t=e??!F.value;F.value=t,t&&(P.value=!1)}function $e(){P.value=!1,F.value=!1}let et=o(null);function tt(e=``,t=!1,n=!1){et.value={word:e,showReplace:t,findInSelection:n}}function nt(){et.value=null}let rt=o(0);function it(){rt.value++}let at=!1;function ot(){let e=p.value;p.value=window.innerWidth<=768,!e&&p.value&&h.value===`split`?(h.value=`edit`,at=!0):e&&!p.value&&at&&(h.value=`split`,at=!1)}return r(()=>{ot(),window.addEventListener(`resize`,ot)}),f(()=>{window.removeEventListener(`resize`,ot)}),{isDark:e,showAIToolbox:n,hasShownAIToolboxHint:a,isOpenRightSlider:s,isOpenPostSlider:c,isMobile:p,viewMode:h,previewDevice:v,isOpenFolderPanel:l,isOpenEmojiManager:u,enableImageReupload:x,enableScrollSync:C,copyMode:T,copyRequest:E,copyRequestMode:ee,requestCopy:te,isShowCssEditor:ne,toggleShowCssEditor:re,isShowTableEditDialog:ie,openTableEditDialog:ae,closeTableEditDialog:oe,isShowUploadImgDialog:se,toggleShowUploadImgDialog:ce,isShowFormulaEditorDialog:le,formulaEditorValue:D,formulaEditorDisplayMode:ue,formulaEditorSourceRaw:de,openFormulaEditor:fe,closeFormulaEditor:pe,isShowImportMdDialog:me,toggleShowImportMdDialog:he,importLocalFolder:ge,importMdOpenUrl:_e,isShowLocalImageUpload:ve,toggleShowLocalImageUpload:ye,localImageUploadData:be,isShowTemplateDialog:xe,toggleShowTemplateDialog:Se,isShowComponentDialog:Ce,toggleShowComponentDialog:we,isShowMarketplaceDialog:O,marketplaceDialogTab:Te,marketplaceDialogView:Ee,openMarketplaceDialog:De,isShowSyncDialog:k,toggleShowSyncDialog:Oe,isShowAccountDialog:ke,toggleShowAccountDialog:Ae,isShowShareDialog:je,shareDialogInitialTab:Ne,openShareDialog:Pe,isShowPdfExportDialog:Fe,openPdfExportDialog:Le,pdfExportOptions:Ie,isShowAboutDialog:j,toggleShowAboutDialog:Re,isShowFundDialog:ze,toggleShowFundDialog:Be,isShowMarkdownHelpDialog:Ve,toggleShowMarkdownHelpDialog:M,isShowEditorStateDialog:He,toggleShowEditorStateDialog:Ue,isShowPreferencesDialog:We,toggleShowPreferencesDialog:Ge,isShowKeyboardShortcutsDialog:Ke,toggleShowKeyboardShortcutsDialog:qe,isShowCommandPalette:Je,toggleShowCommandPalette:N,componentDialogTarget:Ye,openComponentDialogWithTarget:Xe,aiDialogVisible:P,toggleAIDialog:Ze,aiImageDialogVisible:F,toggleAIImageDialog:Qe,closeAIPanel:$e,searchTabRequest:et,openSearchTab:tt,clearSearchTabRequest:nt,goToLineRequest:rt,requestGoToLine:it,toggleDark:t,toggleAIToolbox:i,toggleImageReupload:S,toggleScrollSync:w,toggleShowEmojiManager:d,setViewMode:_,setPreviewDevice:y,togglePreviewDevice:b}});export{tt as $,nn as A,Pt as B,$t as C,Xt as D,tn as E,Ht as F,bt as G,Dt as H,It as I,_t as J,Ct as K,Vt as L,Kt as M,Wt as N,en as O,Ut as P,I as Q,zt as R,Qt as S,Zt as T,xt as U,z as V,St as W,L as X,gt as Y,ut as Z,_n as _,Qi as a,H as b,Li as c,Oi as d,F as et,mi as f,vn as g,yn as h,sa as i,qt as j,rn as k,ki as l,Un as m,ea as n,Yi as o,Kn as p,R as q,$i as r,qi as s,ca as t,Ai as u,pn as v,Yt as w,Jt as x,ln as y,Bt as z};