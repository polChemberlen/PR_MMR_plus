const token = localStorage.getItem('token');
if (!token) {
    alert('Доступ запрещен. Пожалуйста, войдите как администратор.');
    window.location.href = '/login.html';
}

class UserManager {
    constructor() {
        this.token = token;
        this.users = [];
        this.isEditing = false;
        this.currentPhoto = null;
        this.currentMimeType = null;

        if (document.getElementById('userForm')) {
            this.init();
        }
    }

    init() {
        document.getElementById('userForm').addEventListener('submit', (e) => this.handleSubmit(e));
        document.getElementById('cancelBtn').addEventListener('click', () => this.resetForm());
        document.getElementById('photoInput').addEventListener('change', (e) => this.handlePhoto(e));
        document.getElementById('removePhoto').addEventListener('click', () => this.removePhoto());
        
        document.getElementById('usersTable').addEventListener('click', (event) => {
            const button = event.target.closest('button');
            if (!button) return;

            const action = button.dataset.action;
            const id = button.dataset.id;

            if (action === 'edit') {
                this.startEdit(id);
            }
            if (action === 'delete') {
                this.startDelete(id);
            }
        });

        this.loadUsers();
    }

    async fetchAPI(path, method = 'GET', body = null) {
        const options = {
            method,
            headers: {
                'Authorization': `Bearer ${this.token}`,
                'Content-Type': 'application/json'
            }
        };
        if (body) options.body = JSON.stringify(body);

        const response = await fetch(`/api/users${path}`, options);
        if (response.status >= 401) {
             localStorage.removeItem('token');
             throw new Error('Ошибка авторизации');
        }
        return response;
    }

    async loadUsers() {
        try {
            const response = await this.fetchAPI('');
            if (!response.ok) throw new Error('Ошибка сети');
            this.users = await response.json();
            this.renderUsers();
        } catch (error) {
            alert(error.message);
            if (error.message === 'Ошибка авторизации') window.location.href = '/login.html';
        }
    }

    renderUsers() {
        const tbody = document.getElementById('usersTable');
        tbody.innerHTML = this.users.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.login}</td>
                <td>${user.name}</td>
                <td>${user.profilePhoto ? `<img src="data:${user.photoMimeType};base64,${user.profilePhoto}" style="width:50px; height:50px; object-fit:cover;">` : 'Нет фото'}</td>
                <td>
                    <button type="button" data-action="edit" data-id="${user.id}">Изменить</button>
                    <button type="button" data-action="delete" data-id="${user.id}">Удалить</button>
                </td>
            </tr>
        `).join('');
    }
    
    
    handlePhoto(event) {
        const file = event.target.files[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            alert('Пожалуйста, выберите файл изображения.');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            this.currentPhoto = e.target.result.split(',')[1];
            this.currentMimeType = file.type;
            document.getElementById('photoPreview').innerHTML = `<img src="${e.target.result}" style="width:100px;">`;
            document.getElementById('removePhoto').classList.remove('hidden');
        };
        reader.readAsDataURL(file);
    }

    removePhoto() {
        this.currentPhoto = null;
        this.currentMimeType = null;
        document.getElementById('photoInput').value = '';
        document.getElementById('photoPreview').innerHTML = '';
        document.getElementById('removePhoto').classList.add('hidden');
    }

    async handleSubmit(e) {
        e.preventDefault();
        const userData = {
            login: document.getElementById('login').value,
            password: document.getElementById('password').value,
            name: document.getElementById('name').value,
            profilePhoto: this.currentPhoto,
            photoMimeType: this.currentMimeType
        };
        
        if (this.isEditing && !userData.password) delete userData.password;

        const url = this.isEditing ? `/${document.getElementById('userId').value}` : '/registration';
        const method = this.isEditing ? 'PUT' : 'POST';

        try {
            const response = await this.fetchAPI(url, method, userData);
            if (!response.ok) {
                 const error = await response.json();
                 throw new Error(error.message);
            }
            this.resetForm();
            await this.loadUsers();
            alert(`Пользователь успешно ${this.isEditing ? 'обновлен' : 'добавлен'}!`);
        } catch (error) {
            alert('Ошибка: ' + error.message);
        }
    }

    startEdit(id) {
        const user = this.users.find(u => u.id == id);
        if (!user) return;

        document.getElementById('userId').value = user.id;
        document.getElementById('login').value = user.login;
        document.getElementById('name').value = user.name;
        document.getElementById('password').value = '';
        
        if (user.profilePhoto) {
            this.currentPhoto = user.profilePhoto;
            this.currentMimeType = user.photoMimeType;
            document.getElementById('photoPreview').innerHTML = `<img src="data:${user.photoMimeType};base64,${user.profilePhoto}" style="width:100px;">`;
            document.getElementById('removePhoto').classList.remove('hidden');
        } else {
            this.removePhoto();
        }

        document.getElementById('formTitle').textContent = 'Изменить пользователя';
        document.getElementById('submitBtn').textContent = 'Обновить';
        document.getElementById('cancelBtn').classList.remove('hidden');
        this.isEditing = true;
    }

    async startDelete(id) {
        if (!confirm('Вы уверены?')) return;
        try {
            const response = await this.fetchAPI(`/${id}`, 'DELETE');
            if (!response.ok && response.status !== 204) throw new Error('Ошибка удаления');
            await this.loadUsers();
            alert('Пользователь удален!');
        } catch (error) {
            alert('Ошибка: ' + error.message);
        }
    }

    resetForm() {
        document.getElementById('userForm').reset();
        this.removePhoto();
        document.getElementById('userId').value = '';
        document.getElementById('formTitle').textContent = 'Добавить пользователя';
        document.getElementById('submitBtn').textContent = 'Добавить';
        document.getElementById('cancelBtn').classList.add('hidden');
        this.isEditing = false;
    }
}

if (document.getElementById('userForm')) {
    new UserManager();
}
