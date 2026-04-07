#!/bin/bash
# Downloads sample B-roll from Pexels (free, no API key needed for direct links)
# Replace these with your own B-roll or use Pexels/Storyblocks API in production

mkdir -p public

echo "Downloading sample B-roll footage..."

# Technology/automation themed B-roll (vertical format)
curl -L "https://videos.pexels.com/video-files/5475838/5475838-uhd_1440_2560_30fps.mp4" -o public/broll-1.mp4 2>/dev/null &
curl -L "https://videos.pexels.com/video-files/6963744/6963744-uhd_1440_2560_25fps.mp4" -o public/broll-2.mp4 2>/dev/null &

wait
echo "B-roll downloaded!"
echo ""
echo "Files:"
ls -lh public/broll-*.mp4 2>/dev/null
