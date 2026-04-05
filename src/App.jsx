import { useState } from 'react'
import { BsMoonStars, BsSun } from 'react-icons/bs'
import { FaPencil } from 'react-icons/fa6'
import { FiTrash2, FiPlus, FiCheck } from 'react-icons/fi'
import './App.css'

function App() {
  const [text, setText] = useState("")
  const [plan, setPlan] = useState([
    { id: 1, title: "Buy groceries", done: false },
    { id: 2, title: "Read a book", done: false },
    { id: 3, title: "Go for a walk", done: true },
  ])
  const [dark, setDark] = useState(false)
  const [filter, setFilter] = useState("ALL")
  const [modalOpen, setModalOpen] = useState(false)
  const [editId, setEditId] = useState(null)
  const [modalText, setModalText] = useState("")

  const add = () => {
    if (!text.trim()) return
    const obj = {
      id: Math.floor(Math.random() * 99999),
      title: text.trim(),
      done: false
    }
    setPlan([...plan, obj])
    setText("")
  }

  const remove = (id) => {
    setPlan(plan.filter(item => item.id !== id))
  }

  const toggleDone = (id) => {
    setPlan(plan.map(item => item.id === id ? { ...item, done: !item.done } : item))
  }

  const openEdit = (item) => {
    setEditId(item.id)
    setModalText(item.title)
    setModalOpen(true)
  }

  const applyEdit = () => {
    if (!modalText.trim()) return
    setPlan(plan.map(item => item.id === editId ? { ...item, title: modalText.trim() } : item))
    setModalOpen(false)
    setEditId(null)
    setModalText("")
  }

  const cancelEdit = () => {
    setModalOpen(false)
    setEditId(null)
    setModalText("")
  }

  const filtered = plan.filter(item => {
    if (filter === "ACTIVE") return !item.done
    if (filter === "DONE") return item.done
    return true
  })

  const doneCount = plan.filter(i => i.done).length

  return (
    <main className={dark ? "active" : ""}>
      {/* Modal */}
      <div
        className={`common ${modalOpen ? "active" : ""}`}
        onClick={(e) => e.target === e.currentTarget && cancelEdit()}
      >
        <div className="modal">
          <h2>Edit Note</h2>
          <input
            type="text"
            placeholder="Edit your note..."
            value={modalText}
            onChange={(e) => setModalText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && applyEdit()}
            autoFocus={modalOpen}
          />
          <div className="btns">
            <button className="btn-cancel" onClick={cancelEdit}>Cancel</button>
            <button className="btn-apply" onClick={applyEdit}>
              <FiCheck /> Apply
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="main">
          <div className="header">
            <h1>TODO LIST</h1>
            <p className="subtitle">{doneCount} of {plan.length} tasks completed</p>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: plan.length ? `${(doneCount / plan.length) * 100}%` : "0%" }}
            />
          </div>

          <div className="qwerty">
            <form onSubmit={(e) => { e.preventDefault(); add() }}>
              <div className="input-wrap">
                <input
                  type="text"
                  placeholder="Add a new task..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <button type="submit" className="add-btn" disabled={!text.trim()}>
                  <FiPlus />
                </button>
              </div>
            </form>

            <div className="search">
              <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="ALL">All</option>
                <option value="ACTIVE">Active</option>
                <option value="DONE">Done</option>
              </select>
              <button className="theme-btn" onClick={() => setDark(!dark)}>
                {dark ? <BsSun /> : <BsMoonStars />}
              </button>
            </div>
          </div>

          <ul className="task-list">
            {filtered.length === 0 && (
              <li className="empty-state">
                <span>🎉 No tasks here!</span>
              </li>
            )}
            {filtered.map((item) => (
              <li key={item.id} className={`list ${item.done ? "done" : ""}`}>
                <button className="checkbox" onClick={() => toggleDone(item.id)}>
                  {item.done && <FiCheck />}
                </button>
                <span className="task-title">{item.title}</span>
                <div className="icons">
                  <button className="izmenit" onClick={() => openEdit(item)} title="Edit">
                    <FaPencil />
                  </button>
                  <button className="udalit" onClick={() => remove(item.id)} title="Delete">
                    <FiTrash2 />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {plan.length > 0 && doneCount > 0 && (
            <button className="clear-btn" onClick={() => setPlan(plan.filter(i => !i.done))}>
              Clear completed ({doneCount})
            </button>
          )}
        </div>
      </div>
    </main>
  )
}

export default App
