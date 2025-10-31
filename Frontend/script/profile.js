document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    const profileContainer = document.getElementById('profile-container');
    const logoutLink = document.getElementById('logout-link');

    if (!token) {
        window.location.href = '/login.html';
        return;
    }

    if (logoutLink) {
        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('token');
            window.location.href = '/login.html';
        });
    }

    try {
        const response = await fetch('/api/users/auth', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error('Ошибка авторизации');
        }

        const data = await response.json();
        const user = data.user; 

        if (user) {
            localStorage.setItem('token', data.token);

            profileContainer.innerHTML = `
                <div class="profile-card">
                    <h2>Добро пожаловать, ${user.name || user.login}!</h2>
                    <p><strong>ID:</strong> ${user.id}</p>
                    <p><strong>Логин:</strong> ${user.login}</p>
                    <p><strong>Роль:</strong> ${user.role}</p>
                </div>
            `;
        } else {
            throw new Error('Не удалось получить данные пользователя');
        }

    } catch (error) {
        console.error('Ошибка при загрузке профиля:', error);
        localStorage.removeItem('token');
        window.location.href = '/login.html';
    }
});
