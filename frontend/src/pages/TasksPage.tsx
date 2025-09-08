// importações de hooks e bibliotecas necessárias
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent, type ChangeEvent } from 'react'

import { api } from '../lib/api'

// definição do tipo Task
type Task = {
  id: number
  title: string
  description: string
  color?: string
  favorite: boolean
}

// função para buscar as tasks da API
async function fetchTasks(): Promise<Task[]> {
  const { data } = await api.get<Task[]>('/tasks')
  return data
}

// componente principal da página de tasks
export function TasksPage() {
  const queryClient = useQueryClient()
  const { data: tasks } = useQuery({ queryKey: ['tasks'], queryFn: fetchTasks })

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [color, setColor] = useState('#ffcc00')
  const [favorite, setFavorite] = useState(false)

  // mutação para criar uma nova task
  const createTask = useMutation({
    mutationFn: async () => {
      const { data } = await api.post<Task>('/tasks', { title, description, color, favorite })
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
      setTitle('')
      setDescription('')
      setFavorite(false)
    },
  })

  // renderização do componente
  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: 24 }}>
      <h1>Tasks</h1>

      <form
        onSubmit={(e: FormEvent<HTMLFormElement>) => {
          e.preventDefault()
          createTask.mutate()
        }}
        style={{ display: 'grid', gap: 12, marginBottom: 24 }}
      >
        <input
          placeholder="Título"
          value={title}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Descrição"
          value={description}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
        />
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <label>Cor</label>
          <input
            type="color"
            value={color}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setColor(e.target.value)}
          />
          <label>
            <input
              type="checkbox"
              checked={favorite}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setFavorite(e.target.checked)}
            />
            Favorito
          </label>
        </div>
        <button type="submit">Adicionar</button>
      </form>
      {/* lista de tasks */}
      <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 12 }}>
        {tasks?.map((t) => (
          <li
            key={t.id}
            style={{
              border: '1px solid #333',
              borderLeft: `6px solid ${t.color ?? '#999'}`,
              padding: 12,
              borderRadius: 8,
              background: '#111',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <strong>{t.title}</strong>
              {t.favorite ? '★' : '☆'}
            </div>
            <p style={{ margin: '6px 0 0 0' }}>{t.description}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
