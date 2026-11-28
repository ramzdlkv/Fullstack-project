import {createSlice, createAsuncThunk} from "@reduxjs/toolkit"

export default registerUser = createAsuncThunk("api/user/registration" , async (FormData , error)=>{
    try{
        const response = await fetch("http://localhost:8000/api/user/registration" , {
            method: "POST",
            body: FormData
        })

        const data = await response.json()

        if(!response.ok){
            throw new Error(data.message || "Ошибка при регистрации")
        }

        localStorage.setItem("token" , data.token)

        return data
        
    }catch(err){
        return error(error.message)
    }
})