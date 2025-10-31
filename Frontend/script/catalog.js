document.addEventListener('DOMContentLoaded', async () => {
    const bookContainer = document.getElementById('book-container');

    try {
        const response = await fetch('/api/books');
        if (!response.ok) {
            throw new Error('Не удалось загрузить каталог');
        }
        const books = await response.json();

        if (books.length === 0) {
            bookContainer.innerHTML = '<p>В каталоге пока нет книг.</p>';
            return;
        }

        bookContainer.innerHTML = books.map(book => `
            <div class="book-card">
                <img src="${book.bookPhoto ? `data:${book.bookPhotoMimeType};base64,${book.bookPhoto}` : '/img/placeholder.png'}" alt="${book.name}">
                <h3>${book.name}</h3>
                <p class="price">${book.price} руб.</p>
                <p><strong>Жанр:</strong> ${book.Genre ? book.Genre.name : 'Не указан'}</p>
                <p><strong>Автор:</strong> ${book.Author ? `${book.Author.surname} ${book.Author.name}` : 'Не указан'}</p>
            </div>
        `).join('');

    } catch (error) {
        bookContainer.innerHTML = `<p>Ошибка загрузки каталога: ${error.message}</p>`;
        console.error(error);
    }
});
