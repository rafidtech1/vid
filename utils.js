const Utils = {
    /**
     * Determines the video type and constructs the correct Embed URL
     * This fixes the issue with Google Drive links not playing.
     */
    processVideoLink: (url) => {
        // Case 1: Google Drive Link
        if (url.includes('drive.google.com')) {
            // Extract File ID
            const patterns = [
                /\/d\/([a-zA-Z0-9_-]+)/,       
                /id=([a-zA-Z0-9_-]+)/,
                /open\?id=([a-zA-Z0-9_-]+)/
            ];

            let fileId = null;
            for (let pattern of patterns) {
                const match = url.match(pattern);
                if (match && match[1]) fileId = match[1];
            }

            if (fileId) {
                // Return Embed URL (Preview mode) - Works without backend!
                return {
                    type: 'iframe',
                    src: `https://drive.google.com/file/d/${fileId}/preview`
                };
            }
        }

        // Case 2: YouTube Link (Bonus support)
        if (url.includes('youtube.com') || url.includes('youtu.be')) {
            const videoId = url.split('v=')[1] || url.split('/').pop();
            const cleanId = videoId.split('&')[0];
            return {
                type: 'iframe',
                src: `https://www.youtube.com/embed/${cleanId}?autoplay=1&rel=0`
            };
        }

        // Case 3: Direct MP4/Video Link
        return {
            type: 'video',
            src: url
        };
    },

    /**
     * Generate random color gradient for thumbnails if image missing
     */
    getRandomGradient: () => {
        const colors = ['#e50914', '#221f1f', '#831010', '#000000'];
        const c1 = colors[Math.floor(Math.random() * colors.length)];
        const c2 = '#000000';
        return `linear-gradient(45deg, ${c1}, ${c2})`;
    }
};