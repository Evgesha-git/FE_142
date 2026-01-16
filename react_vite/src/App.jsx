import { Route, Routes } from "react-router"
import TodoContainer from "./components/TodoContainer"
import Catalog from "./components/Catalog"
import IndexPage from "./components/IndexPage"
import Bags from "./components/Bags"
import Bag from "./components/Bag"

function App() {


  return (
    <>
      <Routes>
        <Route path="/" element={<IndexPage />} />
        <Route path="todos" element={<TodoContainer />} />
        <Route path="cataog" element={<Catalog />}>
          <Route index element={<p>test 0</p>} />
          <Route path="bags" element={<Bags />} >
            <Route path=":idBag" element={<Bag />} />
          </Route>
          <Route path="shoes" element={<p>test 2</p>} />
        </Route>
      </Routes>
    </>
  )
}

export default App
