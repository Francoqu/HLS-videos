const video = document.getElementById("player");

if (video.canPlayType("application/vnd.apple.mpegurl")) {
    // Soporte nativo (Safari, iOS)
    video.src = "hls/master.m3u8";
} else if (Hls.isSupported()) {
    // Fallback para Chrome / Firefox / Edge
    const hls = new Hls();
    hls.loadSource("hls/master.m3u8");
    hls.attachMedia(video);
} else {
    console.log("HLS no soportado en este navegador.");
}
