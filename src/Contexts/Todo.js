import { createContext, useContext } from "react";
export const todoContext = createContext({
    todos: [
        {
            id: 1,
            name: "Learn React",
            completed: false
        }
    ],
    addtodo: (todo) => { },
    removedtodo: (id) => { },
    updatetodo: (id,todo) => { },
    togglecompleted: (id) => { }

});

export const  TodoProvider = todoContext.Provider

export const usecontexttodo = () => {
    return useContext(todoContext)
}