#!/bin/bash
cd /home/kavia/workspace/code-generation/tic-tac-toe-web-application-335631-335645/react_frontend
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

