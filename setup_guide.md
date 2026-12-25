# 个人日记网站 — 从零启动操作清单

## 第一步：在 GitHub 上建立专属仓库（必须由你本人操作）
是的，你需要在 GitHub 上新建一个**空仓库**，用来存放网站代码并自动生成免费网址：

1. 登录你的 GitHub 账号，点击右上角的 **`+`** → **`New repository`**。
2. **Repository name（仓库名）** 必须严格填写为：
   `<你的GitHub用户名>.github.io`
   （例如你的用户名是 `xiaoming`，这里就填 `xiaoming.github.io`，全小写最稳妥。）
3. 权限选择 **`Public`（公开）**。
4. 下方的 README、`.gitignore`、License 先**全部保持默认不勾选**（留一个干净的空仓库，方便后面直接推送本地代码）。
5. 点击绿色按钮 **`Create repository`** 创建完成，先保留这个网页不要关（等会儿会用到页面上显示的那串 `https://github.com/...git` 仓库地址）。

---

## 第二步：准备好电脑本地文件夹
1. 在你电脑顺手的位置（例如桌面或 D 盘）新建一个空文件夹，命名为你刚才的仓库名（例如 `xiaoming.github.io`）。
2. 把刚生成的 **`decisions.md`** 和 **`AGENTS.md`** 这两个文件放进这个文件夹的根目录。
3. *顺手检查一下全局规则：* 打开 `C:\Users\你的用户名\.gemini\`，如果之前放的个人资料文件叫 `AGENTS.md`，请顺手重命名为 **`GEMINI.md`**（Antigravity 只认这个名字）。

---

## 第三步：在 Antigravity 或 DSH 里启动搭建
1. 打开 **Antigravity**（或 **DSH**），选择“打开文件夹”，选中你刚建好的 `xiaoming.github.io` 文件夹。
2. **发第一条测试指令（验证规则已生效）：**
   > 规则自检，并帮我总结你刚读到的 `decisions.md` 里第一版要做什么、明确不做什么。
3. 看到它准确复述出你的要求后，**发第二条开工指令（搭第一版骨架）：**
   > 请按照 `decisions.md` 和 `AGENTS.md` 的要求，先帮我搭建第一版可本地预览的 Astro 个人日记网站骨架：包含无印良品风格的「全屏淡雅背景 + 居中素色信纸框」布局、独立的 `src/data/site.json` 个人资料配置、2 篇带配图的示例日记（含 1 篇草稿测试）、年月归档页、标签筛选页，以及配套的 `.pages.yml` 后台配置文件。先用大白话告诉我你的搭建计划，再动手。

---

## 第四步：本地验收 → 推送上线 → 绑定网页后台
1. **本地看效果：** 等 AI 搭好后，让它启动本地预览并帮你检查桌面端和移动端显示；你在自己电脑浏览器里打开预览链接，不满意的地方直接对话微调，直到你觉得顺眼。
2. **推送到 GitHub 上线：** 满意后，把第一步复制的 GitHub 仓库地址发给 AI，对它说：“帮我配置 GitHub Actions 自动部署到 GitHub Pages，并把当前代码提交推送到我的这个仓库。”
3. **开启 Pages 服务：** 推送成功后，回到你的 GitHub 仓库网页 → 点顶部 **`Settings`** → 左侧 **`Pages`** → 在 `Build and deployment` 下的 `Source` 选 **`GitHub Actions`**。等约 1–2 分钟，访问 `https://<你的GitHub用户名>.github.io` 就能看到你的公网网站了。
4. **绑定 Pages CMS（网页写日记）：** 浏览器打开 [pagescms.org](https://pagescms.org/)，用你的 GitHub 账号登录授权，选中 `<你的GitHub用户名>.github.io` 仓库，以后就能直接在电脑或手机浏览器里写日记、切草稿、换头像和背景图了。