const youtubedl = require("youtube-dl-exec");

async function downloadClip() {
  try {
    const result = await youtubedl(
      "https://www.youtube.com/watch?v=fGId0ajFEJM", // <-- replace with actual URL
      {
        downloadSections: "*0:00-1:00",
        output: "clip_%(title)s.%(ext)s",
        format: "bestvideo[height<=1080]+bestaudio/best[height<=1080]",
        mergeOutputFormat: "mp4",
        noPlaylist: true,
        jsRuntimes: "node", // <-- Fixes the JavaScript runtime warning
      }
    );

    console.log("Download Successful!");
    console.log(result);
  } catch (err) {
    console.error("Failed to download clip:", err);
  }
}

downloadClip();