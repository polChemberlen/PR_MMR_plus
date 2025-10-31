const token = localStorage.getItem('token');
if (!token) {
    alert('Доступ запрещен. Пожалуйста, войдите в систему.');
    window.location.href = '/login.html';
} else {
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        if (payload.role !== 'ADMIN') {
            alert('У вас нет прав администратора.');
            window.location.href = '/';
        }
    } catch (e) {
        localStorage.removeItem('token');
        window.location.href = '/login.html';
    }
}

document.getElementById('logout-link').addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('token');
    window.location.href = '/';
});
