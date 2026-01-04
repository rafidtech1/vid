const UploadManager = {
    init: (appInstance) => {
        const form = document.getElementById('uploadForm');

        form.onsubmit = (e) => {
            e.preventDefault();

            const title = document.getElementById('uTitle').value;
            const desc = document.getElementById('uDesc').value;
            const link = document.getElementById('uLink').value;

            // Validation
            if (!link) {
                alert('Please provide a link.');
                return;
            }

            const newVideo = {
                id: Date.now(),
                title: title,
                description: desc,
                link: link,
                timestamp: new Date()
            };

            // Add to App Data
            appInstance.addVideo(newVideo);

            // Success Animation
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Uploaded Successfully!';
            btn.style.background = '#46d369';

            setTimeout(() => {
                form.reset();
                btn.innerText = originalText;
                btn.style.background = '';
                app.navigate('home');
            }, 1500);
        };
    }
};