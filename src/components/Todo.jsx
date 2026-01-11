import React, { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook } from '@fortawesome/free-solid-svg-icons'
import Todo_items from './Todo_items'

const Todo = () => {
    const [todoList, setTodoList] = useState(localStorage.getItem("todoList") ? JSON.parse(localStorage.getItem("todoList")) : []);
    const inputRef = useRef();

    const add = () => {
        const inputText = inputRef.current.value.trim();

        if (inputText === "")
            return null;
        // console.log(inputText);
        const newTodo = {
            id: Date.now(),
            text: inputText,
            isComplete: false
        }
        setTodoList((prev) => [...prev, newTodo]);
        inputRef.current.value = '';
    }

    const deleteTodo = (id) => {
        setTodoList((prevTodos) => {
            return prevTodos.filter((todo) => todo.id !== id)
        })
    }

    const toggle = (id) => {
        setTodoList((prevTodos) => {
            return prevTodos.map((todo) => {
                if (todo.id === id)
                    return { ...todo, isComplete: !todo.isComplete };

                return todo;
            })
        })
    }

    useEffect(() => { localStorage.setItem("todoList", JSON.stringify(todoList)) }, [todoList])

    return (
        <div className="bg-white w-250 max-w-md flex flex-col p-7 h-125 rounded-xl place-self-center">
            {/* header */}
            <div className="flex items-center mt-4 gap-2">
                <FontAwesomeIcon icon={faBook} className="text-2xl text-indigo-600" />
                <h1 className="text-3xl font-semibold">To-Do List</h1>
            </div>

            {/* input */}
            <div className="flex items-center my-7 bg-gray-200 rounded-full">
                <input
                    ref={inputRef}
                    placeholder="Add Your task"
                    className="bg-transparent flex-1 h-14 pl-6 pr-2 outline-none"
                />
                <button
                    onClick={add}
                    className="bg-indigo-600 rounded-full w-32 h-14 text-white text-lg"
                >
                    Add +
                </button>
            </div>

            {/* scrollable list */}
            <div className="flex-1 overflow-y-auto pr-2">
                {todoList.map(item => (
                    <Todo_items
                        key={item.id}
                        {...item}
                        deleteTodo={deleteTodo}
                        toggle={toggle}
                    />
                ))}
            </div>
        </div>


    )
}

export default Todo