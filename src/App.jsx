import { useState } from 'react'
import WelcomeTask from './components/WelcomeTask.jsx'
import ControlledInputTask from './components/ControlledInputTask.jsx'
import RegisterTask from './components/RegisterTask.jsx'
import CounterButton from './components/CounterButton.jsx'
import UserCardTask from './components/UserCardTask.jsx'
import TodoListTask from './components/TodoListTask.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const increase = () => setCount((count) => count + 1)

  return (
    <main className="lab">
      <h1>React Lab 9</h1>

      <section className="task">
        <WelcomeTask />
      </section>

      <section className="task">
        <ControlledInputTask />
      </section>

      <section className="task">
        <RegisterTask />
      </section>

      <section className="task">
        <h2>Task 4 — Passing Functions (Child → Parent)</h2>
        <p>Parent count: {count}</p>
        <CounterButton increase={increase} />
      </section>

      <section className="task">
        <UserCardTask />
      </section>

      <section className="task">
        <TodoListTask />
      </section>
    </main>
  )
}

export default App
