import { useState } from 'react'
import { BrowserRouter as Router  , Routes , Route } from 'react-router-dom';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { EmployeeProvider } from './context/EmployeeContext'
import EmployeeList from './pages/EmployeeList';
import EmployeeForm from './component/EmployeeForm';
import EmployeeDetail from './pages/EmployeeDetail';

function App() {

  return (
   <EmployeeProvider>
    <Router>
      <Routes>
        <Route path='/' element={<EmployeeList/>} />
        <Route path='/add-employee' element={<EmployeeForm/>} />
        <Route path='/edit/:id' element={<EmployeeForm/>} />
        <Route path='/employee-detail/:id' element={<EmployeeDetail/>} />
      </Routes>
    </Router>
   </EmployeeProvider>
  )
}

export default App
