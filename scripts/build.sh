#!/bin/sh
echo "building with bash"
npm install
python main.py
php backend/frontend.php
echo done

