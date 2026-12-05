#!/bin/bash
# Nhấp đúp để chạy Academia de Español trên máy (macOS)
cd "$(dirname "$0")" || exit 1
python3 server.py --open
