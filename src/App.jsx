import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setShowFinished] = useState(false)

  // Load todos from localStorage on first render
  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(todoString)
      setTodos(todos)
    }
  }, [])

  // Save todos to localStorage
  const saveTOLS = (newTodos) => {
    localStorage.setItem("todos", JSON.stringify(newTodos))
  }

  // Add new todo
  const handleAdd = () => {
    let newTodos = [...todos, { id: uuidv4(), todo, isCompleted: false }]
    setTodos(newTodos)
    setTodo("")
    saveTOLS(newTodos)
  }

  // Delete todo
  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => item.id !== id)
    setTodos(newTodos)
    saveTOLS(newTodos)
  }

  // Edit todo
  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)

    let newTodos = todos.filter(item => item.id !== id)
    setTodos(newTodos)
    saveTOLS(newTodos)
  }

  // Checkbox toggle (completed/uncompleted)
  const handleCheckbox = (e) => {
    let id = e.target.name
    let index = todos.findIndex(item => item.id === id)

    let newTodos = [...todos]
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
    saveTOLS(newTodos)
  }

  // Toggle show finished
  const toggleFinished = () => {
    setShowFinished(!showFinished)
  }

  // Input change
  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  return (
    <>
      <Navbar />
      <div className="md:container bg-violet-200 p-4 my-8 mx-auto min-h-[80vh] rounded-xl py-5 md:w-1/2">
        <h1 className='font-bold text-xl text-center'>iTask - Manage Your todos at one place</h1>
        
        {/* Add Todo Section */}
        <div className="addtodo my-5 flex flex-col gap-4">
          <h2 className='text-xl font-bold'>Add Todo</h2>
          <input
            onChange={handleChange}
            value={todo}
            type="text"
            className='bg-white w-full rounded-xl px-2 py-1'
          />
          <button
            onClick={handleAdd}
            disabled={todo.length <= 3}
            className='bg-violet-800 hover:bg-violet-950 px-2 text-white text-sm font-bold disabled:bg-violet-600 py-1 rounded-md'
          >
            Save
          </button>
        </div>

      <label className="flex items-center gap-2 cursor-pointer mt-2">
  <input
    onChange={toggleFinished}
    type="checkbox"
    checked={showFinished}
  />
  <span>Show Finished</span>
</label>


        {/* Todo List */}
        <h2 className='text-xl font-bold mt-4'>Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div className='m-3'>No todos to display</div>}
          {todos.map(item => {
            return (showFinished || !item.isCompleted) && (
              <div key={item.id} className="my-3 todo flex justify-between bg-white p-2 rounded-md shadow-sm">
                <div className='flex gap-3 items-center w-full'>
                  <input
                    onChange={handleCheckbox}
                    type="checkbox"
                    checked={item.isCompleted}
                    name={item.id}
                  />
                  <div
                    className={`${item.isCompleted ? "line-through" : ""} break-words max-w-xs`}
                  >
                    {item.todo}
                  </div>
                </div>
                <div className="buttons flex h-full">
                  <button
                    onClick={(e) => { handleEdit(e, item.id) }}
                    className='bg-violet-800 hover:bg-violet-950 px-2 text-white text-sm font-bold mx-1 py-1 rounded-md'
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={(e) => { handleDelete(e, item.id) }}
                    className='bg-violet-800 hover:bg-violet-950 px-2 text-white text-sm font-bold mx-1 py-1 rounded-md'
                  >
                    <AiFillDelete />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

export default App
