const VideoManager = {
    renderGrid: (videos) => {
        const grid = document.getElementById('videoGrid');
        grid.innerHTML = '';

        if (videos.length === 0) {
            grid.innerHTML = '<p style="color: #666;">No videos found.</p>';
            return;
        }

        videos.forEach(video => {
            const card = document.createElement('div');
            card.className = 'video-card animate-card';
            
            // Thumbnail Logic
            const bgStyle = Utils.getRandomGradient();
            
            card.innerHTML = `
                <div class="thumbnail-box" style="background: ${bgStyle}; display: flex; justify-content: center; align-items: center;">
                    <i class="fa-solid fa-film" style="font-size: 3rem; opacity: 0.5;"></i>
                    <div class="thumbnail-overlay">
                        <i class="fa-solid fa-play play-icon-small"></i>
                    </div>
                </div>
                <div class="card-info">
                    <h3 class="card-title">${video.title}</h3>
                    <div class="card-meta">
                        <span>${video.timestamp ? new Date(video.timestamp).getFullYear() : '2024'}</span>
                        <span>Video</span>
                    </div>
                </div>
            `;

            card.onclick = () => VideoManager.openPlayer(video);
            grid.appendChild(card);
        });
    },

    openPlayer: (video) => {
        const processed = Utils.processVideoLink(video.link);
        const wrapper = document.getElementById('videoWrapper');
        
        // Reset Player
        wrapper.innerHTML = '';

        if (processed.type === 'iframe') {
            // Google Drive / YouTube
            const iframe = document.createElement('iframe');
            iframe.src = processed.src;
            iframe.allow = "autoplay; encrypted-media; fullscreen";
            iframe.allowFullscreen = true;
            wrapper.appendChild(iframe);
        } else {
            // Direct MP4
            const videoTag = document.createElement('video');
            videoTag.controls = true;
            videoTag.autoplay = true;
            videoTag.innerHTML = `<source src="${processed.src}" type="video/mp4">`;
            wrapper.appendChild(videoTag);
        }

        // Update Text
        document.getElementById('pTitle').textContent = video.title;
        document.getElementById('pDesc').textContent = video.description;

        // Navigate
        app.switchView('playerView');
    }
};