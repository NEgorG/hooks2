import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTasks } from '../TasksContext.js';


export default function TaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();
const { tasks, removeTask, toggleTask } = useTasks();
  const task = tasks.find((t) => String(t.id) === id);
  

  if (!task) {
    return (
      <section>
        <p>Задача не найдена.</p>
        <Link to="/">← К списку</Link>
      </section>
    );
  }

  async function handleRemove(){
      await removeTask(task.id);
      navigate('/');
  }

  return (
    <section>
      <h2>{task.text}</h2>
      <p>Статус: {task.done ? 'выполнена' : 'не выполнена'}</p>
      <button onClick={() => toggleTask(task)}>
        {task.done ? 'Вернуть в работу' : 'Отметить выполненной'}
      </button> {' '}
      <button onClick={handleRemove}>Удалить</button>
      <button onClick={() => navigate(-1)}>Назад</button>
    </section>
  );
}
