#!/bin/zsh
# Start Three Sixty Nine locally and open it in the browser.
# Double-click this file to run, or run: ./start-site.command

export PATH="$HOME/.nvm/versions/node/v24.16.0/bin:$PATH"

cd "$(dirname "$0")"

# Ensure dependencies are installed
if [ ! -d node_modules ]; then
  echo "Installing dependencies..."
  npm install
fi

# Start the dev server in the background
node_modules/.bin/astro dev --background > /tmp/threesixtynine-dev.log 2>&1 &

# Wait for the server to be ready
for i in $(seq 1 30); do
  if curl -s http://localhost:4321 > /dev/null 2>&1; then
    break
  fi
  sleep 1
done

# Open the website in the default browser
open http://localhost:4321

echo "Three Sixty Nine is running at http://localhost:4321"
echo "Stop the server with: astro dev stop"
