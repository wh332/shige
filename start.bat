@echo off
echo 正在启动诗歌鉴赏应用...
echo.

if not exist "node_modules" (
    echo 正在安装依赖...
    npm install
    echo.
)

echo 启动开发服务器...
npm run dev

pause