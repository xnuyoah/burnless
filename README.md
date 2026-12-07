# ezBookkeeping
[![License](https://img.shields.io/badge/license-MIT-green.svg)](https://github.com/mayswind/ezbookkeeping/blob/master/LICENSE)
[![Latest Release](https://img.shields.io/github/release/mayswind/ezbookkeeping.svg?style=flat)](https://github.com/mayswind/ezbookkeeping/releases)
[![Latest Build](https://img.shields.io/github/actions/workflow/status/mayswind/ezbookkeeping/build-snapshot.yml?branch=main)](https://github.com/mayswind/ezbookkeeping/actions)
[![Latest Docker Image Size](https://img.shields.io/docker/image-size/mayswind/ezbookkeeping.svg?style=flat)](https://hub.docker.com/r/mayswind/ezbookkeeping)
[![Docker Pulls](https://img.shields.io/docker/pulls/mayswind/ezbookkeeping)](https://hub.docker.com/r/mayswind/ezbookkeeping)
[![Ask DeepWiki](https://raw.githubusercontent.com/wiki/mayswind/ezbookkeeping/icon/deepwiki.svg)](https://deepwiki.com/mayswind/ezbookkeeping)

[![Recommend By HelloGitHub](https://api.hellogithub.com/v1/widgets/recommend.svg?rid=ded5af09da574ec1811ddb154f1b2093&claim_uid=LT7EZxeBukCnh0K)](https://hellogithub.com/en/repository/mayswind/ezbookkeeping)
[![Trending](https://trendshift.io/api/badge/repositories/12917)](https://trendshift.io/repositories/12917)

## 简介
ezBookkeeping 是一款开源、强大、易于使用的自托管个人记账应用。它可以帮你记录日常收支、从各种来源导入数据，并快速搜索和筛选账单。你可以使用内置图表分析历史数据，或按自定义维度进行查询，更好地了解消费习惯和财务趋势。ezBookkeeping 部署简单，一条 Docker 命令即可启动。它注重资源效率，可以在家庭服务器、NAS 和树莓派等设备上流畅运行。

ezBookkeeping 为移动端和桌面端提供了专门优化的界面，并支持 PWA（渐进式 Web 应用），你可以[将其添加到手机主屏幕](https://raw.githubusercontent.com/wiki/mayswind/ezbookkeeping/img/mobile/add_to_home_screen.gif)，像原生应用一样使用。

在线演示：[https://ezbookkeeping-demo.mayswind.net](https://ezbookkeeping-demo.mayswind.net)

## 功能特性
- **开源且自托管**
    - 为隐私和数据掌控而生
- **轻量快速**
    - 资源占用极低，适合家庭服务器、NAS 和树莓派
- **安装便捷**
    - 支持 Docker
    - 支持 SQLite
    - 跨平台（Windows、macOS、Linux、FreeBSD）
    - 支持 x86、amd64、ARM 架构
- **界面友好**
    - 移动端和桌面端双端优化的 UI
    - PWA 支持，移动端体验接近原生应用
    - 仪表盘布局可自定义
    - 深色模式
- **AI 驱动**
    - 文本和小票图片识别记账
    - AI 自定义图表生成
    - MCP（Model Context Protocol）AI 集成
    - Agent Skill 与 API 命令行脚本工具，方便 AI 集成
- **强大的记账能力**
    - 两级账户和分类体系
    - 交易图片附件
    - 地图位置记录
    - 定期/计划交易
    - 高级筛选、搜索、可视化与分析
- **本地化与国际化**
    - 支持英文和简体中文，多币种支持
    - 多种汇率数据源，自动更新
    - 多时区支持
    - 日期、数字和货币格式可自定义
- **安全性**
    - 两步验证（2FA）
    - OIDC 外部认证
    - 登录频率限制
    - 应用锁（PIN 码 / WebAuthn）
- **数据导入与导出**
    - 支持导入 CSV、Excel、OFX、QFX、QIF、IIF、Camt.052、Camt.053、MT940、GnuCash、Firefly III、Beancount 等格式
    - CSV / Excel 导入支持自定义列映射、规则和脚本

完整功能列表请参阅[功能特性文档](https://ezbookkeeping.mayswind.net/features/)。

## 截图
### 桌面版
[![ezBookkeeping](https://raw.githubusercontent.com/wiki/mayswind/ezbookkeeping/img/desktop/en.png)](https://raw.githubusercontent.com/wiki/mayswind/ezbookkeeping/img/desktop/en.png)

### 移动版
[![ezBookkeeping](https://raw.githubusercontent.com/wiki/mayswind/ezbookkeeping/img/mobile/en.png)](https://raw.githubusercontent.com/wiki/mayswind/ezbookkeeping/img/mobile/en.png)

## 安装
### 使用 Docker 运行
访问 [Docker Hub](https://hub.docker.com/r/mayswind/ezbookkeeping) 查看所有镜像和标签。

**最新正式版：**

    $ docker run -p8080:8080 mayswind/ezbookkeeping

**最新每日构建：**

    $ docker run -p8080:8080 mayswind/ezbookkeeping:latest-snapshot

生产环境使用时，需要在启动容器时挂载持久化卷以防止数据丢失。更多信息请参阅[文档](https://ezbookkeeping.mayswind.net/installation/installation-docker)。

### 二进制文件安装
下载最新版本：[https://github.com/mayswind/ezbookkeeping/releases](https://github.com/mayswind/ezbookkeeping/releases)

**Linux / macOS / FreeBSD**

    $ ./ezbookkeeping server run

**Windows**

    > .\ezbookkeeping.exe server run

ezBookkeeping 默认监听 8080 端口，然后访问 `http://{你的主机地址}:8080/` 即可。

### 源码构建
请确保已安装 [Golang](https://golang.org/)、[GCC](https://gcc.gnu.org/)、[Node.js](https://nodejs.org/) 和 [NPM](https://www.npmjs.com/)。然后下载源代码，按以下步骤操作：

**Linux / macOS / FreeBSD**

    $ ./build.sh package -o ezbookkeeping.tar.gz

所有文件将打包到 `ezbookkeeping.tar.gz` 中。

**Windows**

    > .\build.bat package -o ezbookkeeping.zip

或

    PS > .\build.ps1 package -Output ezbookkeeping.zip

所有文件将打包到 `ezbookkeeping.zip` 中。

你也可以构建 Docker 镜像。请确保已安装 [Docker](https://www.docker.com/)，然后按以下步骤操作：

**Linux**

    $ ./build.sh docker

## 参与贡献
我们欢迎各种形式的贡献。

如果你发现了 bug，请在 GitHub 上[提交 issue](https://github.com/mayswind/ezbookkeeping/issues)。

如果你想贡献代码，可以 fork 本仓库并发起 pull request。

文档改进、功能建议和其他反馈也同样欢迎。

你可以在[贡献者图谱](https://github.com/mayswind/ezbookkeeping/graphs/contributors)上查看现有贡献者。

## 翻译
帮助让 ezBookkeeping 服务于全球用户。我们欢迎改进现有翻译或添加新翻译。如果你想贡献翻译，请参阅[翻译指南](https://ezbookkeeping.mayswind.net/translating)。

当前可用翻译：

| 标签 | 语言 | 进度 | 贡献者 |
| --- | --- | --- | --- |
| en | English | [![Translation Progress](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fmayswind%2FezBookkeeping-i18n-badge%2Fmain%2Fbadges%2Fen.json)](https://github.com/mayswind/ezBookkeeping-i18n-badge/blob/main/untranslated/en.json) | / |
| zh-Hans | 中文 (简体) | [![Translation Progress](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fmayswind%2FezBookkeeping-i18n-badge%2Fmain%2Fbadges%2Fzh-Hans.json)](https://github.com/mayswind/ezBookkeeping-i18n-badge/blob/main/untranslated/zh-Hans.json) | / |

## 文档
1. [English](https://ezbookkeeping.mayswind.net)
1. [中文 (简体)](https://ezbookkeeping.mayswind.net/zh_Hans)

## 许可证
[MIT](https://github.com/mayswind/ezbookkeeping/blob/master/LICENSE)
