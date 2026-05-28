document.addEventListener('DOMContentLoaded', () => {
    const nightBtn = document.getElementById('night-toggle');
    
    if (localStorage.getItem('nightMode') === 'enabled') {
        document.body.classList.add('night-mode');
        if (nightBtn) nightBtn.textContent = "Switch to day";
    }

    if (nightBtn) {
        nightBtn.addEventListener('click', () => {
            document.body.classList.toggle('night-mode');
            
            if (document.body.classList.contains('night-mode')) {
                nightBtn.textContent = "Switch to day";
                localStorage.setItem('nightMode', 'enabled');
            } else {
                nightBtn.textContent = "Switch to night";
                localStorage.setItem('nightMode', 'disabled');
            }
        });
    }
});