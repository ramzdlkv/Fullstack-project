import React, { useState } from 'react'

export default function Authorization() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

  
  
    const handleAuth = async () => {
      if (!email || !password) {
        alert("Заполните все поля");
  
        return
  
      }
  
      const data = {email , password}
  
    try{
          const response = await fetch("http://localhost:8000/api/user/login" , {
              method: "POST",
              headers: {
                'Content-Type': "application/json"
              },
              body: JSON.stringify(data)
              },
        );
  
          const result = await response.json()
  
          if(!response.ok){
              throw new Error(data.message || "Ошибка при авторизации")
          }
  
          localStorage.setItem("token" , data.token)
  
  
    }catch(err){
      alert(err)
    };
  
    }





  return (
    <>
    <form>
        <label>Email</label><input type='text' placeholder='Введите email...'
          onChange={(event) => setEmail(event.target.value)} /><br />
        <label>password</label><input type='password' placeholder='Введите пароль...'
          onChange={(event) => setPassword(event.target.value)} /><br />
      <button onClick={()=> handleAuth()}></button>
    </form>
    </>
  )
}
