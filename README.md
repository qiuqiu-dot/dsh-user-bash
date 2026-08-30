# 欢迎使用user-bash插件！

# 快速开始
方法一:  
直接通过DSH插件系统一键安装  
```bash
dsh plugin --profile web add user-bash
```
方法二:  
从源码安装
```bash
git clone https://github.com/qiuqiu-dot/user-bash
cd user-bash
pnpm install
dsh plugin --profile web add .
```

完成后，重新启动 DSH Web：

```bash
dsh web
```

如果你的 Termux 环境缺少编译工具，请先安装：

```bash
pkg install build-essential python3
```
📦 依赖

· Node.js >= 16
· DSH >= 11.22.0
· Termux 环境（Android推荐，当然你也可以使用其他的Windows或Linux)
🧰 提供的能力

· user-bash: 直接通过用户Shell执行命令，不限于沙箱

📖 使用示例

```
用户: 用 user-bash 执行 `ls -la`
AI: （调用工具，返回文件列表）
```

📄 许可证

MIT © qiuqiu-dot

```
如果觉得项目不错，记得点个Star！  
(不好意思，复用了DSH-AI-PTY的README.md，时间有点紧。)
