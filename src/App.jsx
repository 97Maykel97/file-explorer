import FileExplorer from './components/FileExplorer'
import { fileStructure } from './data/fileStructure'
import './App.css'

export default function App() {
  return <FileExplorer structure={fileStructure} />
}
