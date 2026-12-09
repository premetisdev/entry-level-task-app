import './App.css'
import TaskList from "./components/TaskList.tsx";
import 'bootstrap/dist/css/bootstrap.min.css';

export const url = 'http://localhost:8080'

function App() {
  return (
      <TaskList/>
  )
}

export default App
