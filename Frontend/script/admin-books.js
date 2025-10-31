const token = localStorage.getItem('token');
if (!token) {
    alert('Доступ запрещен. Пожалуйста, войдите как администратор.');
    window.location.href = '/login.html';
}

class BookManager {
    constructor() {
        this.token = token;
        this.books = [];
        this.isEditing = false;
        this.currentImage = null;
        this.currentMimeType = null;

        this.form = document.getElementById('data-form');
        this.tableBody = document.getElementById('data-table');
        
        this.init();
    }

    async init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        document.getElementById('cancelBtn').addEventListener('click', () => this.resetForm());
        document.getElementById('bookPhoto').addEventListener('change', (e) => this.handleImage(e));

        this.tableBody.addEventListener('click', (event) => {
            const button = event.target.closest('button');
            if (!button) return;
            const action = button.dataset.action;
            const id = button.dataset.id;
            if (action === 'edit') this.startEdit(id);
            if (action === 'delete') this.startDelete(id);
        });

        await this.loadDependencies();
        await this.loadBooks();
    }
    
    async loadDependencies() {
        try {
            const [genresRes, authorsRes, publishersRes] = await Promise.all([
                this.fetchAPI('/api/genres'),
                this.fetchAPI('/api/authors'),
                this.fetchAPI('/api/publishing-houses')
            ]);
            
            const genres = await genresRes.json();
            const authors = await authorsRes.json();
            const publishers = await publishersRes.json();
            
            this.populateSelect('genreId', genres, 'id', 'name');
            this.populateSelect('publishingHouseId', publishers, 'id', 'name');
            
            const authorSelect = document.getElementById('authorId');
            authorSelect.innerHTML = authors.map(author => 
                `<option value="${author.id}">${author.surname} ${author.name}</option>`
            ).join('');

        } catch (error) {
            this.handleAuthError(error);
        }
    }
    
    populateSelect(selectId, data, valueField, textField) {
        const select = document.getElementById(selectId);
        select.innerHTML = data.map(item => `<option value="${item[valueField]}">${item[textField]}</option>`).join('');
    }

    handleImage(event) {
        const file = event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            this.currentImage = e.target.result.split(',')[1];
            this.currentMimeType = file.type;
            document.getElementById('photoPreview').innerHTML = `<img src="${e.target.result}" style="width:100px; margin-top: 10px;">`;
        };
        reader.readAsDataURL(file);
    }

    async loadBooks() {
        try {
            const response = await this.fetchAPI('/api/books');
            this.books = await response.json();
            this.renderTable();
        } catch (error) {
            this.handleAuthError(error);
        }
    }

    renderTable() {
        this.tableBody.innerHTML = this.books.map(book => `
            <tr>
                <td>${book.id}</td>
                <td>${book.bookPhoto ? `<img src="data:${book.bookPhotoMimeType};base64,${book.bookPhoto}" style="width:50px; height: auto;">` : 'Нет'}</td>
                <td>${book.name}</td>
                <td>${book.price}</td>
                <td>
                    <button type="button" data-action="edit" data-id="${book.id}">Изменить</button>
                    <button type="button" data-action="delete" data-id="${book.id}">Удалить</button>
                </td>
            </tr>
        `).join('');
    }

    async handleSubmit(e) {
        e.preventDefault();
        const bookData = {
            name: document.getElementById('name').value,
            price: document.getElementById('price').value,
            genreId: document.getElementById('genreId').value,
            authorId: document.getElementById('authorId').value,
            publishingHouseId: document.getElementById('publishingHouseId').value,
            bookPhoto: this.currentImage,
            bookPhotoMimeType: this.currentMimeType
        };

        const id = document.getElementById('data-id').value;
        const path = this.isEditing ? `/api/books/${id}` : '/api/books';
        const method = this.isEditing ? 'PUT' : 'POST';

        try {
            await this.fetchAPI(path, method, bookData);
            this.resetForm();
            await this.loadBooks();
        } catch(error) {
            alert('Ошибка: ' + error.message);
        }
    }
    
    startEdit(id) {
        const book = this.books.find(b => b.id == id);
        if (!book) return;

        this.isEditing = true;
        document.getElementById('data-id').value = book.id;
        document.getElementById('name').value = book.name;
        document.getElementById('price').value = book.price;
        document.getElementById('genreId').value = book.genreId;
        document.getElementById('authorId').value = book.authorId;
        document.getElementById('publishingHouseId').value = book.publishingHouseId;

        if (book.bookPhoto) {
            this.currentImage = book.bookPhoto;
            this.currentMimeType = book.bookPhotoMimeType;
            document.getElementById('photoPreview').innerHTML = `<img src="data:${book.bookPhotoMimeType};base64,${book.bookPhoto}" style="width:100px; margin-top: 10px;">`;
        }

        document.getElementById('formTitle').textContent = 'Изменить Книгу';
        document.getElementById('submitBtn').textContent = 'Обновить';
        document.getElementById('cancelBtn').classList.remove('hidden');
    }

    async startDelete(id) {
        if (!confirm('Вы уверены?')) return;
        try {
            await this.fetchAPI(`/api/books/${id}`, 'DELETE');
            await this.loadBooks();
        } catch (error) {
            alert('Ошибка: ' + error.message);
        }
    }

    resetForm() {
        this.isEditing = false;
        this.form.reset();
        this.currentImage = null;
        this.currentMimeType = null;
        document.getElementById('photoPreview').innerHTML = '';
        document.getElementById('formTitle').textContent = 'Добавить Книгу';
        document.getElementById('submitBtn').textContent = 'Добавить';
        document.getElementById('cancelBtn').classList.add('hidden');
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

        const response = await fetch(path, options);
        if (response.status >= 401) {
             localStorage.removeItem('token');
             throw new Error('Ошибка авторизации');
        }
        if (!response.ok && response.status !== 204) {
            const error = await response.json();
            throw new Error(error.message);
        }
        return response;
    }
    
    handleAuthError(error) {
        alert(error.message);
        if (error.message === 'Ошибка авторизации') {
            window.location.href = '/login.html';
        }
    }
}

new BookManager();
