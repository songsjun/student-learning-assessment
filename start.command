#!/bin/zsh
set -u

ASSESSMENT_DIR=${0:A:h}
ASSESSMENT_PORT=8765

cd "$ASSESSMENT_DIR" || exit 1

echo "学习潜力诊断学生端正在本机启动……"
echo "答案只保存在浏览器，不会发送到这个静态服务器。"
echo "答题期间请保持此窗口打开；结束后按 Control-C 停止。"

(sleep 0.8; open "http://127.0.0.1:${ASSESSMENT_PORT}/") &
exec python3 -m http.server "$ASSESSMENT_PORT" --bind 127.0.0.1 --directory "$ASSESSMENT_DIR"
