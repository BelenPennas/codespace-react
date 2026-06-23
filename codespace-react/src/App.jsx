import './App.css'
import MostrarOcultar from './components/MostrarOcultar'
import GenreSelect from './components/GenreSelect'

const genreOptions = [
  'Acción',
  'Aventura',
  'Comedia',
  'Ciencia ficción',
  'Drama',
  'Fantasia',
  'Horror',
  'Misterio',
  'Romance',
  'Suspenso',
  'Animación',
  'Documental'
]

function App() {
  return (
    <>
      <h1>Pagina principal</h1>
      <GenreSelect options={genreOptions} />
      <MostrarOcultar />
    </>
  )
}

export default App
