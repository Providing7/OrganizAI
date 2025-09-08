// importações de bibliotecas e hooks
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState, type FormEvent } from 'react';

// importações de estilos e API
import { api } from '../lib/api';

// definição do tipo Task
type Task = {
  id: number;
  title: string;
  description: string;
  color?: string;
  favorite: boolean;
};

// função para buscar as tasks da API
async function fetchTasks(): Promise<Task[]> {
  const { data } = await api.get<Task[]>('/tasks');
  return data;
}

// componente principal do aplicativo de notas
export function CoreNotesApp() {
  const queryClient = useQueryClient();
  const { data: tasks, isLoading } = useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
  });

  // estados para gerenciar o formulário e a edição de tasks
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('#ffcc00');
  const [favorite, setFavorite] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // mutações para criar, atualizar, deletar e favoritar tasks
  const createTask = useMutation({
    mutationFn: async () => {
      const { data } = await api.post<Task>('/tasks', {
        title,
        description,
        color,
        favorite,
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      setTitle('');
      setDescription('');
      setFavorite(false);
    },
  });

  // Atualiza uma task existente
  const updateTask = useMutation({
    mutationFn: async (taskData: Partial<Task>) => {
      const { data } = await api.put<Task>(
        `/tasks/${editingTask?.id}`,
        taskData
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      setEditingTask(null);
      setTitle('');
      setDescription('');
      setFavorite(false);
    },
  });

  // Deleta uma task existente
  const deleteTask = useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/tasks/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  // Alterna o status de favorito de uma task
  const toggleFavorite = useMutation({
    mutationFn: async (task: Task) => {
      const { data } = await api.put<Task>(`/tasks/${task.id}`, {
        ...task,
        favorite: !task.favorite,
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  // Funções para lidar com edição e submissão do formulário
  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description);
    setColor(task.color || '#ffcc00');
    setFavorite(task.favorite);
  };

  // Cancela a edição
  const handleCancelEdit = () => {
    setEditingTask(null);
    setTitle('');
    setDescription('');
    setFavorite(false);
  };

  // Submete o formulário para criar ou atualizar uma task
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingTask) {
      updateTask.mutate({ title, description, color, favorite });
    } else {
      createTask.mutate();
    }
  };

  // Filtrar tasks por busca
  const filteredTasks = tasks?.filter(task => 
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.description.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  // Separar favoritos e outros
  const favoriteTasks = filteredTasks.filter(task => task.favorite);
  const otherTasks = filteredTasks.filter(task => !task.favorite);

  // renderização condicional para loading
  if (isLoading) {
    return (
      <div className="app">
        <div className="loading">
          <h1>Carregando notas...</h1>
        </div>
      </div>
    );
  }

  // renderização principal do componente
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <div className="logo">
            <div className="logo-icon">IA</div>
          </div>
        </div>
        
        <div className="header-center">
          <h1 className="app-title">Core Notes Application</h1>
        </div>
        
        <div className="header-right">
          <button className="help-btn">?</button>
          <button className="btn-primary">Crie sua conta com um e-mail</button>
          <button className="btn-google">
            <span className="google-icon">G</span>
            Continuar com o Google
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-header">
          <h1 className="main-title">Core Notes</h1>
          <div className="search-container">
            <div className="search-icon">🔍</div>
            <input
              type="text"
              placeholder="Search notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {/* Note Input */}
        <div className="note-input-container">
          <form onSubmit={handleSubmit} className="note-form">
            <textarea
              placeholder="Take a note..."
              value={editingTask ? `${title}\n\n${description}` : description}
              onChange={(e) => {
                if (editingTask) {
                  const lines = e.target.value.split('\n\n');
                  setTitle(lines[0] || '');
                  setDescription(lines.slice(1).join('\n\n') || '');
                } else {
                  setDescription(e.target.value);
                }
              }}
              className="note-textarea"
              rows={3}
            />
            
            {editingTask && (
              <div className="edit-controls">
                <input
                  placeholder="Título"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="title-input"
                />
                <div className="note-options">
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="color-picker"
                  />
                  <label className="favorite-checkbox">
                    <input
                      type="checkbox"
                      checked={favorite}
                      onChange={(e) => setFavorite(e.target.checked)}
                    />
                    ⭐ Favorito
                  </label>
                  <div className="edit-actions">
                    <button type="submit" className="btn-save">Salvar</button>
                    <button type="button" onClick={handleCancelEdit} className="btn-cancel">Cancelar</button>
                  </div>
                </div>
              </div>
            )}
                
            {!editingTask && (
              <div className="note-options">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="color-picker"
                />
                <label className="favorite-checkbox">
                  <input
                    type="checkbox"
                    checked={favorite}
                    onChange={(e) => setFavorite(e.target.checked)}
                  />
                  ⭐ Favorito
                </label>
                <button type="submit" className="btn-save">Salvar</button>
              </div>
            )}
          </form>
        </div>

        {/* Favorites Section */}
        {favoriteTasks.length > 0 && (
          <section className="notes-section">
            <h2 className="section-title">Favorites</h2>
            <div className="notes-grid">
              {favoriteTasks.map(task => (
                <div key={task.id} className="note-card favorite" style={{ backgroundColor: task.color }}>
                  <div className="note-card-header">
                    <h3 className="note-title">{task.title}</h3>
                    <button
                      onClick={() => toggleFavorite.mutate(task)}
                      className="favorite-btn active"
                    >
                      ⭐
                    </button>
                  </div>
                  <div className="note-content">
                    {task.description.split('\n').map((line, index) => (
                      <p key={index}>{line}</p>
                    ))}
                  </div>
                  <div className="note-actions">
                    <button onClick={() => handleEdit(task)} className="btn-edit">Editar</button>
                    <button onClick={() => deleteTask.mutate(task.id)} className="btn-delete">Excluir</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Others Section */}
        {otherTasks.length > 0 && (
          <section className="notes-section">
            <h2 className="section-title">Others</h2>
            <div className="notes-grid">
              {otherTasks.map(task => (
                <div key={task.id} className="note-card" style={{ backgroundColor: task.color }}>
                  <div className="note-card-header">
                    <h3 className="note-title">{task.title}</h3>
                    <button
                      onClick={() => toggleFavorite.mutate(task)}
                      className="favorite-btn"
                    >
                      ☆
                    </button>
                  </div>
                  <div className="note-content">
                    {task.description.split('\n').map((line, index) => (
                      <p key={index}>{line}</p>
                    ))}
                  </div>
                  <div className="note-actions">
                    <button onClick={() => handleEdit(task)} className="btn-edit">Editar</button>
                    <button onClick={() => deleteTask.mutate(task.id)} className="btn-delete">Excluir</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Empty State */}
        {filteredTasks.length === 0 && (
          <div className="empty-state">
            <p>{tasks?.length === 0 ? 'Nenhuma nota criada ainda' : 'Nenhuma nota encontrada'}</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>Gerenciar cookies ou desativar</p>
      </footer>
    </div>
  );
}
