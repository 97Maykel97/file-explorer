import FileExplorer from './components/FileExplorer/FileExplorer'
import fileStructure from './data/fileStructure.json'

export default function App() {
  return <FileExplorer structure={fileStructure} />
}
