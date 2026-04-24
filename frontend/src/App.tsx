import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type User = {
  id: number
  username: string
  email: string
  role: string
}

type Cv = {
  id: number
  name: string
  firstname: string
  job: string
}

type LoginResponse = {
  access_token: string
}

type CreateCvPayload = {
  name: string
  firstname: string
  age: number
  cin: string
  job: string
  path?: string
}

function App() {
  const [users, setUsers] = useState<User[]>([])
  const [cvs, setCvs] = useState<Cv[]>([])
  const [token, setToken] = useState(localStorage.getItem('token') ?? '')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [cvForm, setCvForm] = useState<CreateCvPayload>({
    name: '',
    firstname: '',
    age: 25,
    cin: '',
    job: '',
    path: '',
  })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const isAuthenticated = useMemo(() => token.length > 0, [token])

  const saveToken = (value: string) => {
    setToken(value)
    if (value) {
      localStorage.setItem('token', value)
    } else {
      localStorage.removeItem('token')
    }
  }

  const login = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setMessage('')

    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })

    if (!response.ok) {
      setError(`Login failed (${response.status})`)
      return
    }

    const data = (await response.json()) as LoginResponse
    saveToken(data.access_token)
    setMessage('Logged in successfully')
  }

  const logout = () => {
    saveToken('')
    setMessage('Logged out')
  }

  const getAuthHeaders = () => ({
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  })

  const loadUsers = async () => {
    setError('')
    setMessage('')
    const response = await fetch('/api/users')
    if (!response.ok) {
      setError(`Failed to load users (${response.status})`)
      return
    }
    const data = (await response.json()) as User[]
    setUsers(data)
  }

  const loadCvs = async () => {
    setError('')
    setMessage('')
    const response = await fetch('/api/cvs', {
      headers: isAuthenticated ? { Authorization: `Bearer ${token}` } : undefined,
    })
    if (!response.ok) {
      setError(`Failed to load cvs (${response.status})`)
      return
    }
    const data = (await response.json()) as Cv[]
    setCvs(data)
  }

  const createCv = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setMessage('')

    if (!isAuthenticated) {
      setError('Please login first to create a CV')
      return
    }

    const payload = {
      ...cvForm,
      path: cvForm.path || undefined,
    }

    const response = await fetch('/api/cvs', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      setError(`Create CV failed (${response.status})`)
      return
    }

    setMessage('CV created successfully')
    await loadCvs()
  }

  return (
    <main className="app-shell">
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />

      <section className="container">
      <header className="header">
        <h1>CV Manager</h1>
        <p>React frontend connected to your Nest API</p>
      </header>

      <div className="top-grid">
        <section className="card">
          <h2>Authentication</h2>
          <form className="grid" onSubmit={login}>
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Username"
              required
            />
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Password"
              required
            />
            <div className="row">
              <button type="submit">Login</button>
              <button type="button" className="secondary" onClick={logout}>
                Logout
              </button>
            </div>
          </form>
          <p className="token-status">
            Token status:{' '}
            <span className={`pill ${isAuthenticated ? 'ok' : 'neutral'}`}>
              {isAuthenticated ? 'Available' : 'Not set'}
            </span>
          </p>
        </section>

        <section className="card">
          <h2>Data Actions</h2>
          <p className="muted">Quickly check API connectivity and permissions.</p>
          <div className="row">
            <button type="button" onClick={loadUsers}>
              Load Users
            </button>
            <button type="button" onClick={loadCvs}>
              Load CVs
            </button>
          </div>
        </section>
      </div>

      <section className="card">
        <h2>Create CV</h2>
        <form className="grid two-col" onSubmit={createCv}>
          <input
            value={cvForm.firstname}
            onChange={(event) =>
              setCvForm((current) => ({ ...current, firstname: event.target.value }))
            }
            placeholder="Firstname"
            required
          />
          <input
            value={cvForm.name}
            onChange={(event) =>
              setCvForm((current) => ({ ...current, name: event.target.value }))
            }
            placeholder="Lastname"
            required
          />
          <input
            type="number"
            min={18}
            max={99}
            value={cvForm.age}
            onChange={(event) =>
              setCvForm((current) => ({ ...current, age: Number(event.target.value) }))
            }
            placeholder="Age"
            required
          />
          <input
            value={cvForm.cin}
            onChange={(event) =>
              setCvForm((current) => ({ ...current, cin: event.target.value }))
            }
            placeholder="CIN"
            required
          />
          <input
            value={cvForm.job}
            onChange={(event) =>
              setCvForm((current) => ({ ...current, job: event.target.value }))
            }
            placeholder="Job"
            required
          />
          <input
            value={cvForm.path}
            onChange={(event) =>
              setCvForm((current) => ({ ...current, path: event.target.value }))
            }
            placeholder="Image path (optional)"
          />
          <button className="full" type="submit">
            Create CV
          </button>
        </form>
      </section>

      {message ? <p className="message">{message}</p> : null}
      {error ? <p className="error">{error}</p> : null}

      <section className="card">
        <h2>Users ({users.length})</h2>
        <ul className="list">
          {users.map((user) => (
            <li key={user.id}>
              <span>#{user.id}</span>
              <span>{user.username}</span>
              <span>{user.email}</span>
              <span>{user.role}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2>CVs ({cvs.length})</h2>
        <ul className="list">
          {cvs.map((cv) => (
            <li key={cv.id}>
              <span>#{cv.id}</span>
              <span>
                {cv.firstname} {cv.name}
              </span>
              <span>{cv.job}</span>
            </li>
          ))}
        </ul>
      </section>
      </section>
    </main>
  )
}

export default App
