class CrudManager {
    constructor(config) {
        this.endpoint = config.endpoint;
        this.tableColumns = config.tableColumns;
        this.formFields = config.formFields;

        this.token = localStorage.getItem('token');
        if (!this.token) {
            alert('Доступ запрещен. Пожалуйста, войдите в систему.');
            window.location.href = '/login.html';
            return;
        }

        this.data = [];
        this.isEditing = false;
        
        this.form = document.getElementById('data-form');
        this.tableBody = document.getElementById('data-table');
        this.formTitle = document.getElementById('formTitle');
        this.submitBtn = document.getElementById('submitBtn');
        this.cancelBtn = document.getElementById('cancelBtn');
        this.idField = document.getElementById('data-id');

        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.cancelBtn.addEventListener('click', () => this.resetForm());

        this.tableBody.addEventListener('click', (event) => {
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

        this.loadData();
    }

    async loadData() {
        try {
            const response = await this.fetchAPI('');
            this.data = await response.json();
            this.renderTable();
        } catch (error) {
            this.handleAuthError(error);
        }
    }

    renderTable() {
        this.tableBody.innerHTML = this.data.map(item => `
            <tr>
                ${this.tableColumns.map(col => `<td>${this.getProperty(item, col)}</td>`).join('')}
                <td>
                    <button type="button" data-action="edit" data-id="${item.id}">Изменить</button>
                    <button type="button" data-action="delete" data-id="${item.id}">Удалить</button>
                </td>
            </tr>
        `).join('');
    }

    async handleSubmit(e) {
        e.preventDefault();
        const formData = {};
        this.formFields.forEach(field => {
            formData[field] = document.getElementById(field).value;
        });
        
        const url = this.isEditing ? `/${this.idField.value}` : '';
        const method = this.isEditing ? 'PUT' : 'POST';

        try {
            await this.fetchAPI(url, method, formData);
            this.resetForm();
            await this.loadData();
            alert(`Данные успешно ${this.isEditing ? 'обновлены' : 'добавлены'}!`);
        } catch (error) {
            alert(`Ошибка: ${error.message}`);
        }
    }

    startEdit(id) {
        const item = this.data.find(d => d.id == id);
        if (!item) return;

        this.idField.value = item.id;
        this.formFields.forEach(field => {
            if(document.getElementById(field)) {
                document.getElementById(field).value = this.getProperty(item, field);
            }
        });

        this.formTitle.textContent = 'Изменить запись';
        this.submitBtn.textContent = 'Обновить';
        this.cancelBtn.classList.remove('hidden');
        this.isEditing = true;
    }

    async startDelete(id) {
        if (!confirm('Вы уверены?')) return;
        try {
            await this.fetchAPI(`/${id}`, 'DELETE');
            await this.loadData();
            alert('Запись удалена!');
        } catch (error) {
            alert(`Ошибка: ${error.message}`);
        }
    }

    resetForm() {
        this.form.reset();
        this.idField.value = '';
        this.formTitle.textContent = 'Добавить запись';
        this.submitBtn.textContent = 'Добавить';
        this.cancelBtn.classList.add('hidden');
        this.isEditing = false;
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

        const response = await fetch(`/api/${this.endpoint}${path}`, options);
        if (response.status === 401 || response.status === 403) throw new Error('Ошибка авторизации');
        if (!response.ok && response.status !== 204) {
             const errorData = await response.json();
             throw new Error(errorData.message || 'Ошибка сервера');
        }
        return response;
    }

    handleAuthError(error) {
        alert(error.message);
        if (error.message === 'Ошибка авторизации') {
            localStorage.removeItem('token');
            window.location.href = '/login.html';
        }
    }
    
    getProperty(obj, path) {
        return path.split('.').reduce((o, i) => (o ? o[i] : ''), obj);
    }
}
