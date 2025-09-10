import commonAPI from "./commonAPI";
import SERVER_URL from "./serverURL";

//register API 
export const registerAPI= async(reqBody)=>{
    return await commonAPI("POST",`${SERVER_URL}/register`,reqBody)
}

//login API 
export const loginAPI= async(reqBody)=>{
    return await commonAPI("POST",`${SERVER_URL}/login`,reqBody)
}

//addTodoAPI
export const addTodoAPI = async(reqBody,reqHeader)=>{
  return await commonAPI("POST",`${SERVER_URL}/addTodo`,reqBody,reqHeader)
}

//getTodoAPI
export const getAllTodoAPI = async ()=>{
  return await commonAPI("GET",`${SERVER_URL}/getallTodo`,{})
}

//editTodoAPI
export const updateTodoAPI = async (id,reqBody,reqHeader)=>{
  return await commonAPI("PUT",`${SERVER_URL}/updateTodo/${id}`,reqBody,reqHeader)
}

//deleteTodoAPI
export const DeleteTodoAPI = async (id,reqHeader)=>{
  return await commonAPI("DELETE",`${SERVER_URL}/deleteTodo/${id}`,{},reqHeader)
}
