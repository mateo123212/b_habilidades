#!/bin/bash

cd /workspaces/b_habilidades/backend

if ! lsof -i :3000 >/dev/null 2>&1; then
    nohup npm run dev > /tmp/backend.log 2>&1 &
fi

cd /workspaces/b_habilidades/frontend

if ! lsof -i :5500 >/dev/null 2>&1; then
    nohup python3 -m http.server 5500 --bind 0.0.0.0 > /tmp/frontend.log 2>&1 &
fi
