# 🧠 脑力守护者 (Brain Guardian)

专为中国长辈设计的**认知健康管理伴侣**  
通过科学的认知训练与生活干预，帮助中老年人预防阿尔茨海默病，增强家庭代际互动。

<p align="center">
  <!-- 可以在这里替换为您的应用截图 -->
  <!-- <img src="https://via.placeholder.com/800x450.png?text=Brain+Guardian+App+截图" alt="应用截图" width="800"/> -->
</p>

## ✨ 核心功能

1. **生活干预清单** (Lifestyle Intervention)  
   - 基于 **MIND饮食法** 与 **认知储备理论** 设计的每日任务  
   - 包含：朗读、适量运动、社交互动等  
   - 极简打卡交互，适合中老年用户

2. **认知训练游戏** (Cognitive Training)

   - 🧮 **快速心算**  
     锻炼前额叶执行功能  
     - 针对长辈优化：自动调整减法顺序（大数减小数），避免负数困扰  
     - 难度范围：50以内加减法，30秒限时挑战

   - 🧩 **翻牌记忆**  
     锻炼海马体与短时记忆  
     - 超大图标 + 清晰规则引导  
     - 视觉友好，操作简单

3. **亲情交互** (Family Connection)

   - 一键生成「今日战报」  
     （包含今日得分、任务完成度等）  
     一键复制 → 可直接发送到微信家庭群  
   - 双角色模式：  
     「我是父母」 → 正常使用  
     「我是子女」 → 只查看数据统计

4. **可视化健康数据**

   - 直观柱状图展示近5次脑力波动趋势  
   - 今日**脑力指数**综合评分（一目了然）

## 🛠️ 技术栈

- 框架：React + Vite  
- 样式：Tailwind CSS v3.4  
- 图标：Lucide React  
- 部署推荐：Vercel

## 🚀 本地运行指南

```bash
# 1. 确保已安装 Node.js（建议使用 LTS 版本）

# 2. 克隆项目 & 进入目录
git clone <你的仓库地址>
cd brain-guardian

# 3. 安装依赖
npm install

# 如果遇到 tailwind 版本问题，可强制指定版本：
npm install -D tailwindcss@3.4.17 postcss autoprefixer

# 4. 启动开发服务器
npm run dev

# 5. 浏览器访问终端显示的地址（通常是 http://localhost:5173）
