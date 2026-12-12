#!/usr/bin/sh

if curl -fsS http://127.0.0.1:8080/ >/dev/null 2>&1; then
  exit 0
fi

npm run dev > /tmp/faris-test.log 2>&1 &
exit 0
