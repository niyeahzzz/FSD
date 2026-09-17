document.addEventListener('DOMContentLoaded', () => {
    // Auto-dismiss alerts after 5 seconds
    const alerts = document.querySelectorAll('.alert-dismissible');
    alerts.forEach(alert => {
        setTimeout(() => {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }, 5000);
    });

    // Star rating widget
    const stars = document.querySelectorAll('.rating-star');
    const ratingInput = document.getElementById('ratingValue');
    if (stars.length && ratingInput) {
        stars.forEach(star => {
            star.addEventListener('click', () => {
                const val = parseInt(star.getAttribute('data-value'), 10);
                ratingInput.value = val;
                stars.forEach((s, idx) => {
                    if (idx < val) {
                        s.classList.add('text-warning');
                        s.classList.remove('text-secondary');
                    } else {
                        s.classList.remove('text-warning');
                        s.classList.add('text-secondary');
                    }
                });
            });
        });
    }
});
