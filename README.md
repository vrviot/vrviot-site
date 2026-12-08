# 华新智控 VRVIOT · 楼宇自控产品官网

纯静态站点（HTML + CSS + 原生 JS），无构建步骤、无后端依赖，可直接部署到任意静态托管或 Nginx。

## 目录结构

```
vrviot-site/
├── index.html            # 单页站点全部内容
├── 404.html              # 自定义 404 页（EdgeOne/Nginx 均可直接生效）
├── styles.css            # 样式（含响应式断点）
├── script.js             # 首屏轮播、架构图切换、产品筛选、滚动动效
├── robots.txt
├── sitemap.xml
└── assets/
    ├── logo-*.png        # 品牌标（横版 / 图形 / 反白 / favicon）
    ├── ddc/              # 网关型 DDC 产品图（800×800）
    ├── iom/              # I 系列 IO 模块图（760×760 白底）
    ├── conv/             # 协议转换器图（600×600）
    ├── hero-*.jpg        # 首屏轮播大图
    ├── contact-qrcode.png
    ├── topology*.png     # 系统架构图
    └── docs/             # 选型资料 PDF（3 份）
```

## 本地预览

双击 `index.html` 即可，或起一个本地服务：

```bash
python -m http.server 8080
```

## 日常更新

| 想改什么 | 改哪里 |
| --- | --- |
| 首屏标题、口号 | `index.html` 中 `.hero-pre`、`h1` |
| 首屏轮播三张图 | `index.html` 中 `.hero-track` 里的 `.hero-slide`（顺序即展示顺序） |
| 产品卡片文案 | `index.html` 中对应 `.product` 区块 |
| 配色 | `styles.css` 顶部 `:root` 变量（品牌蓝 `#0054A4`、橙 `#F68B18`） |
| 联系方式 | `index.html` 联系区 `.contact-*` 与页脚 |
| 资料下载 | 把 PDF 放进 `assets/docs/`，改 `index.html` 中 `.doc-card` 的链接 |

## 部署

- 托管平台：腾讯云 EdgeOne Pages（免费版），从 GitHub 仓库导入，输出目录填 `.`、构建命令留空。
- 自有域名：`www.huaxine.com`，在 EdgeOne 域名管理添加后按提示配置 CNAME。
- 大陆加速节点要求域名已完成 ICP 备案。

## 联系

业务咨询：孔工 13570899824 · sales@vrviot.com
