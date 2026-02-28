import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './componet/header.jsx'
import {Home} from './componet/Home.jsx'
import {Form} from './componet/Form.jsx'
import {Context} from './componet/Context.jsx'
function App() {
  const theme ="dark";

  return (
    <Context.Provider value={theme}>
    <Header/>
    <Home/>
    <Form/>
    </Context.Provider>
  )
}

export default App
