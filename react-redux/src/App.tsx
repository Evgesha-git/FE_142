import { useDispatch } from 'react-redux'
import './App.css'
import { useTypeSelector } from './hooks/useTypeSelector'
import { CashActionType } from './store/reducers/cashReducer'
import { useAction } from './hooks/useAction'


function App() {
  const { cash } = useTypeSelector(state => state.cash)
  const { error, loading, users } = useTypeSelector(state => state.users)
  const dispatch = useDispatch()
  const { addCash, getCash, getUsers } = useAction()

  const setCash = (cash: number) => {
    if (isNaN(cash)) return
    dispatch({ type: CashActionType.ADD_CASH, payload: cash })
  }

  return (
    <div>
      <button onClick={addCash}>Add cash</button>
      <button onClick={getCash}>get cash</button>
      <input value={cash} onChange={(e) => setCash(+e.target.value)} />
      <button onClick={getUsers}>GetUsers</button>
      {loading && <p>Идет загрузка</p>}
      {Boolean(error) && <p>{error}</p>}
      {Boolean(users.length) && users.map(item => <p key={item.id.toString()}>{item.name}</p>)}
    </div>
  )
}

export default App

/**
 * ToDo лист:
 * Редактирование
 * Отметка о выполнении
 * При создании указывать время, до которого задачяа должна быть выполнена
 * Статус просроченности
 * Удаление отдельной задачи
 * Отчистка всего листа задач
 * Таймер до завершения каждой задачи
 * 
 * И все это на react и redux (rtk)
 * (Для UI моно использовать готовые билиотеки)
 */