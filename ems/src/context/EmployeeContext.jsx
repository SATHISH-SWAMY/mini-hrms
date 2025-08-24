import { createContext, useEffect, useState } from "react";
import employeedData from '../data/employees.json';



export const EmployeeContext = createContext();

export const EmployeeProvider = ({ children }) => {

    const [employees, setEmployees] = useState(() => {
        const saved = localStorage.getItem("employees");
        return saved ? JSON.parse(saved) : employeedData;
    });
    console.log("employees", employees);

    const [currentView, setCurrentView] = useState('list');
    const [selectedEmployee, setSelectedEmployee] = useState(null);


    useEffect(() => {
        localStorage.setItem("employees", JSON.stringify(employees));
    }, [employees]);

    const addEmployee = (employee) => {
        setEmployees([...employees, { id: employees.length + 1, ...employee }])
    }

    const updateEmployee = (id, updatedEmployee) => {
        console.log("updateEmployee", id, updatedEmployee);

        setEmployees(
            employees.map((emp) => (emp.id === id ? { ...emp, ...updatedEmployee } : emp))
        )
    }

    const handleViewEmployee = (employee) => {
        setSelectedEmployee(employee);
        setCurrentView('detail');
    }
    const handleDeleteEmployee = (id) => {
        setEmployees((prev)=> prev.filter(emp => emp.id !== id));
    };


    return (
        <EmployeeContext.Provider value={{
            employees,
            addEmployee,
            updateEmployee,
            handleViewEmployee,
            handleDeleteEmployee
        }} >
            {children}
        </EmployeeContext.Provider>
    )
}