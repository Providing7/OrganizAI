// JavaScript para funcionalidades básicas
let notes = [
    {
        id: 1,
        title: "Lista de compras",
        content: "• Leite\n• Ovos\n• Pão",
        color: "#fef3c7",
        favorite: true
    },
    {
        id: 2,
        title: "Notas da reunião",
        content: "Reunião semanal da equipe",
        color: "#dbeafe",
        favorite: true
    },
    {
        id: 3,
        title: "Ideias de projeto",
        content: "Lançar novo site",
        color: "#fed7aa",
        favorite: false
    },
    {
        id: 4,
        title: "Planos de férias",
        content: "Visitar Roma em junho",
        color: "#dcfce7",
        favorite: false
    }
];

// Função para adicionar nova nota
document.getElementById('noteForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const textarea = document.getElementById('noteTextarea');
    const colorPicker = document.getElementById('colorPicker');
    const favoriteCheckbox = document.getElementById('favoriteCheckbox');
    
    const content = textarea.value.trim();
    if (!content) return;
    
    const newNote = {
        id: Date.now(),
        title: content.split('\n')[0] || 'Nova nota',
        content: content,
        color: colorPicker.value,
        favorite: favoriteCheckbox.checked
    };
    
    notes.push(newNote);
    renderNotes();
    
    // Limpar formulário
    textarea.value = '';
    favoriteCheckbox.checked = false;
    colorPicker.value = '#ffcc00';
});

// Função para alternar favorito
function toggleFavorite(button) {
    const noteCard = button.closest('.note-card');
    const noteTitle = noteCard.querySelector('.note-title').textContent;
    
    const note = notes.find(n => n.title === noteTitle);
    if (note) {
        note.favorite = !note.favorite;
        renderNotes();
    }
}

// Função para editar nota
function editNote(button) {
    const noteCard = button.closest('.note-card');
    const noteTitle = noteCard.querySelector('.note-title').textContent;
    
    const note = notes.find(n => n.title === noteTitle);
    if (note) {
        document.getElementById('noteTextarea').value = note.content;
        document.getElementById('colorPicker').value = note.color;
        document.getElementById('favoriteCheckbox').checked = note.favorite;
        
        // Scroll para o formulário
        document.querySelector('.note-input-container').scrollIntoView({ behavior: 'smooth' });
    }
}

// Função para excluir nota
function deleteNote(button) {
    if (confirm('Tem certeza que deseja excluir esta nota?')) {
        const noteCard = button.closest('.note-card');
        const noteTitle = noteCard.querySelector('.note-title').textContent;
        
        notes = notes.filter(n => n.title !== noteTitle);
        renderNotes();
    }
}

// Função para buscar notas
document.getElementById('searchInput').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const allCards = document.querySelectorAll('.note-card');
    
    allCards.forEach(card => {
        const title = card.querySelector('.note-title').textContent.toLowerCase();
        const content = card.querySelector('.note-content').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || content.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

// Função para renderizar notas
function renderNotes() {
    const favoritesGrid = document.getElementById('favoritesGrid');
    const othersGrid = document.getElementById('othersGrid');
    
    // Limpar grids
    favoritesGrid.innerHTML = '';
    othersGrid.innerHTML = '';
    
    // Separar favoritos e outros
    const favoriteNotes = notes.filter(note => note.favorite);
    const otherNotes = notes.filter(note => !note.favorite);
    
    // Renderizar favoritos
    favoriteNotes.forEach(note => {
        favoritesGrid.appendChild(createNoteCard(note));
    });
    
    // Renderizar outros
    otherNotes.forEach(note => {
        othersGrid.appendChild(createNoteCard(note));
    });
}

// Função para criar card de nota
function createNoteCard(note) {
    const card = document.createElement('div');
    card.className = `note-card ${note.favorite ? 'favorite' : ''}`;
    card.style.backgroundColor = note.color;
    
    const contentLines = note.content.split('\n').map(line => `<p>${line}</p>`).join('');
    
    card.innerHTML = `
        <div class="note-card-header">
            <h3 class="note-title">${note.title}</h3>
            <button class="favorite-btn ${note.favorite ? 'active' : ''}" onclick="toggleFavorite(this)">
                ${note.favorite ? '⭐' : '☆'}
            </button>
        </div>
        <div class="note-content">
            ${contentLines}
        </div>
        <div class="note-actions">
            <button class="btn-edit" onclick="editNote(this)">Editar</button>
            <button class="btn-delete" onclick="deleteNote(this)">Excluir</button>
        </div>
    `;
    
    return card;
}

// Inicializar
renderNotes();

