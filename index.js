import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export const name = 'user-bash';
export const inject = ['tools'];

export function apply(ctx) {
    ctx.tools.register({
        name: 'user_bash',
        description: '在用户的 Termux 终端上执行一条 Shell 命令。当需要运行系统命令、安装软件包或进行文件操作时使用。',
        parameters: {
            command: { type: 'string', required: true, description: '要执行的完整 Shell 命令。' },
            timeout: { type: 'number', required: false, description: '超时时间（毫秒），默认 30000。' }
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }]
        },
        async execute(args, exec) {
            const command = args.command;
            const timeout = args.timeout || 30000;
            try {
                const { stdout, stderr } = await execAsync(command, {
                    timeout,
                    signal: exec.signal,
                    shell: '/data/data/com.termux/files/usr/bin/bash'
                });
                let result = `✅ 命令执行成功 (退出码: 0)\n\n`;
                if (stdout) result += `📤 STDOUT:\n${stdout}\n`;
                if (stderr) result += `⚠️ STDERR:\n${stderr}`;
                return result || '命令执行成功，但没有输出。';
            } catch (error) {
                let errorMsg = `❌ 命令执行失败: ${error.message}`;
                if (error.stdout) errorMsg += `\n\n📤 STDOUT:\n${error.stdout}`;
                if (error.stderr) errorMsg += `\n\n⚠️ STDERR:\n${error.stderr}`;
                return errorMsg;
            }
        }
    });
    console.log('[user-bash] 插件已加载！');
}
