function createModal(header, text) {
    const parent = document.querySelector('#main');

    const overlay = document.createElement('div');
    overlay.classList.add('modal');
    overlay.addEventListener('click', () => removeModal());

    const inner = document.createElement('div');
    inner.classList.add('modal-inner');
    inner.innerHTML = `<h2>${header}</h2><p>${text}</p>`;

    overlay.append(inner);
    parent.append(overlay);
}

function removeModal() {
    const modal = document.querySelector('.modal');
    if (modal) modal.remove();
}
