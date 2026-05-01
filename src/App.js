
import './App.css';
import All from './components/All.js';
import Header from './components/Header.js';
import Achieved from './components/Achieved.js';
import NotAchieved from './components/NotAchieved.js';
import { useReducer} from "react";
import { BrowserRouter,Routes, Route } from 'react-router-dom';
import ContextToDo from './components/context/ContextToDo.js';
import { useEffect } from 'react';
import toDosReducer from './reducers/Todos.js'
import Home from './components/Home.js';
import SnackBar from './components/SnackBar.js';
import { createTheme,ThemeProvider } from '@mui/material/styles';
import { SnackContext } from './components/context/SnackbarContext';

const theme = createTheme({
  typography: {
    fontFamily: ['a','A'],

  },
});


function App() {

//reducer
const [tasks, dispatch] = useReducer(toDosReducer, [], () => {
  const saved = localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : [];
});
   useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

  return (
    
    <>
   <ContextToDo.Provider value={{ tasks, dispatch}}>
  
 <SnackContext>
  <ThemeProvider theme={theme}>
    <BrowserRouter>
      <Header />
      <Home />
      <SnackBar />

      <Routes>
        <Route path="/home" element={<All />} />
        <Route path="/achieved" element={<Achieved />} />
        <Route path="/not-achieved" element={<NotAchieved />} />
      </Routes>
    </BrowserRouter>
  </ThemeProvider>
</SnackContext>
  
</ContextToDo.Provider>

    </>
  );
}
export default App;