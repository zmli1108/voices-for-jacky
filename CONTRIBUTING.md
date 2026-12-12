# 维护声援名录 / Updating the archive

[浏览网站 / Live site](https://zmli1108.github.io/voices-for-jacky/) · [补充或纠错 / Submit a source](https://github.com/zmli1108/voices-for-jacky/issues/new)

## 资料核对

每条记录需有可公开访问的声明、活动公告或有署名的媒体报道。个人行为不代表该人士所属的品牌、公司或组合。请勿根据捐款列表中的同名账户判断捐款人身份。报道中的金额未由本站独立审计。请勿提交私人资料。

## 更新步骤

1. 在 [records.js](records.js) 的 `references` 中添加来源。填写中英文名称、原始链接及来源发布或更新日期。日期使用 YYYY-MM-DD。没有日期的补充材料只用作次要来源。
2. 在 `records` 中添加或更正记录。每个对象只保留一项，补充多个来源时将主要来源放在第一位。列表顺序由文件顺序决定，与捐款金额无关。
3. 复核后更新 `lastReviewed`。提交到 `main` 后 GitHub Pages 会自动重新部署。网站不自动抓取新闻。
4. 浏览中英文页面，确认搜索、筛选、详情和来源链接有效。

| Key | Meaning |
| --- | --- |
| type | p = public figure, b = brand or organization |
| name, summary | Two strings in order, Simplified Chinese and English |
| mark | Short monogram, independent of any official logo |
| tags | speak = statement, share = repost, donate = reported donation, pledge = pledge, benefit = fundraiser, aid = direct support |
| sources | Reference keys. The first one supplies the card’s source and date. |
| search | Additional public names, aliases and keywords |

The archive is independent. It does not accept money. Publish only verifiable public information. A missing name says nothing about that person’s or organization’s actions.

## Local development

The site runs as plain HTML, CSS and JavaScript. There are no build dependencies or tracking scripts. Serve the repository root with `python3 -m http.server 8000` and open <http://localhost:8000/>. The East River illustration is drawn by [brooklyn.js](brooklyn.js).
