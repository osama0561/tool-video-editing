#!/bin/bash
# Run this ONCE on your VPS to set up the entire video pipeline
set -e

echo "=== Setting up Video B-Roll Pipeline ==="

# Install Chrome dependencies for Remotion rendering
apt-get update -qq
apt-get install -y -qq chromium-browser fonts-noto-color-emoji fonts-arabeyes > /dev/null 2>&1
echo "✓ Chrome + Arabic fonts installed"

# Clone and setup
cd /opt
rm -rf video-pipeline
git clone https://github.com/osama0561/tool-video-editing.git video-pipeline
cd video-pipeline

# Install dependencies
npm install --production=false
echo "✓ Dependencies installed"

# Create public dir and copy the test short
mkdir -p public out
cp /tmp/test-short.mp4 public/input-short.mp4
echo "✓ Test short copied"

# Download sample B-roll
bash setup-broll.sh
echo "✓ B-roll downloaded"

# Test render
echo ""
echo "=== Starting test render ==="
echo "This may take 2-5 minutes on a 2 vCPU VPS..."
npx remotion render KineticText out/kinetic-test.mp4 --codec h264
echo ""
echo "=== DONE ==="
echo "Output: /opt/video-pipeline/out/kinetic-test.mp4"
echo "To download: scp root@YOUR_VPS_IP:/opt/video-pipeline/out/kinetic-test.mp4 ~/Downloads/"
