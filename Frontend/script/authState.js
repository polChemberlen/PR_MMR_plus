document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    const authLinks = document.querySelectorAll('.auth-link');
    const profileLink = document.getElementById('profile-link');
    const adminLink = document.getElementById('admin-link');
    const logoutLink = document.getElementById('logout-link');

    if (token) {
        authLinks.forEach(link => link.style.display = 'none');
        logoutLink.style.display = 'inline';
        profileLink.style.display = 'inline';

        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            if (payload.role === 'ADMIN') {
                adminLink.style.display = 'inline';
            }
        } catch (e) {
            localStorage.removeItem('token');
            window.location.reload();
        }

        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('token');
            window.location.href = '/';
        });

    } else {
        authLinks.forEach(link => link.style.display = 'inline');
        logoutLink.style.display = 'none';
        adminLink.style.display = 'none';
        profileLink.style.display = 'none';
    }
});
