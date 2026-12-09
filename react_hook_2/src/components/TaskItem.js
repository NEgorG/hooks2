import { Link } from 'react-router-dom';

export function TaskItem({ task, onToggle, onRemove }) {
    return (
        <li className={(task.done ? 'done ' : '') + (task.pending ? 'pending' : '')}>
            <span>
                <Link to={'/tasks/' + task.id}>{task.text}</Link>
            </span>
            <input
                type="checkbox"
                checked={task.done}
                disabled={task.pending}
                onChange={() => onToggle(task)}
            />
            <button onClick={() => onRemove(task.id)}>Удалить</button>
        </li>
    );
}