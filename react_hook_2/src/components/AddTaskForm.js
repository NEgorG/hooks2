import { useState } from 'react';
import { createTask } from '../api/tasksApi.js';

export function AddTaskForm({ onAdd }) {
    const [text, setText] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        const trimmed = text.trim();
        if (!trimmed) {
            setError('Введите текст задачи');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const task = await createTask({ text: trimmed, done: false });
            onAdd(task);
            setText('');
        } catch (err) {
            setError(err.message || 'Не удалось сохранить задачу');
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="new-task" className="sr">Новая задача</label>
            <input
                id="new-task"
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Новая задача"
                disabled={loading}
            />
            <button type="submit" disabled={loading}>
                {loading ? 'Сохраняем...' : 'Добавить'}
            </button>
            {error && <p className="error" role="alert">{error}</p>}
        </form>
    );
}