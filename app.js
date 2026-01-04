class App {
    constructor() {
        this.videos = [
            // Dummy Data to start with
            {
                id: 1,
                title: "Nature's Fury (Demo)",
                description: "A breathtaking documentary about the power of nature.",
                link: "https://www.w3schools.com/html/mov_bbb.mp4", // Direct MP4 example
                timestamp: new Date()
            },
            {
                id: 2,
                title: "Space Exploration",
                description: "Humanity's journey into the stars.",
                link: "https://drive.google.com/file/d/123_FAKE_ID_JUST_FOR_DEMO/view?usp=sharing", // Drive Example (Will fail if ID invalid, but logic works)
                timestamp: new Date()
            }
        ];
        
        this.init();
    }

    init() {
        // Remove Loader
        setTimeout(() => {
            document.getElementById('loader').style.opacity = '0';
            setTimeout(() => document.getElementById('loader').style.display = 'none', 500);
        }, 1500);

        // Init Upload Logic
        UploadManager.init(this);

        // Initial Render
        VideoManager.renderGrid(this.videos);

        // Search Listener
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });
    }

    addVideo(video) {
        this.videos.unshift(video);
        VideoManager.renderGrid(this.videos);
    }

    handleSearch(query) {
        if (!query) {
            VideoManager.renderGrid(this.videos);
            return;
        }
        const filtered = this.videos.filter(v => 
            v.title.toLowerCase().includes(query.toLowerCase())
        );
        VideoManager.renderGrid(filtered);
    }

    navigate(viewName) {
        // Close player specifically if leaving
        if (viewName !== 'player') {
            const wrapper = document.getElementById('videoWrapper');
            wrapper.innerHTML = ''; // Stop video
        }

        // Active View logic
        if (viewName === 'home') this.switchView('homeView');
        if (viewName === 'upload') this.switchView('uploadView');
        // Other views can be implemented similarly
        
        // Update Sidebar
        document.querySelectorAll('.nav-links li').forEach(li => li.classList.remove('active'));
        // (Simple active state logic matching is simplified here)
    }

    closePlayer() {
        this.navigate('home');
    }

    switchView(viewId) {
        document.querySelectorAll('.view-section').forEach(el => {
            el.classList.add('hidden');
            el.classList.remove('active');
        });
        const target = document.getElementById(viewId);
        target.classList.remove('hidden');
        
        // Small delay for fade in animation
        setTimeout(() => target.classList.add('active'), 10);
    }
}

// Start App
const app = new App();