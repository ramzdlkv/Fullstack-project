import React, { useState } from 'react'

export default function Registration() {



  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  console.log(lastName);


  const handleRegister = async () => {
    if (!firstName || !lastName || !email || !password) {
      alert("Заполните все поля");

      return

    }

    const data = {firstName , lastName, email , password}

  try{
        const response = await fetch("http://localhost:8000/api/user/registration" , {
            method: "POST",
            headers: {
              'Content-Type': "application/json"
            },
            body: JSON.stringify(data)
            },
      );

        const result = await response.json()

        if(!response.ok){
            throw new Error(data.message || "Ошибка при регистрации")
        }

        localStorage.setItem("token" , data.token)


  }catch(err){
    alert(err)
  };

  }

  
  return (
    <>
      <form>
        <label>firstname</label><input type='text' placeholder='Введите Фамилию...'
          onChange={(event) => setFirstName(event.target.value)}
        /><br />
        <label>lastname</label><input type='text' placeholder='Введите имя...'
          onChange={(event) => setLastName(event.target.value)} /><br />
        <label>Email</label><input type='text' placeholder='Введите email...'
          onChange={(event) => setEmail(event.target.value)} /><br />
        <label>password</label><input type='password' placeholder='Введите пароль...'
          onChange={(event) => setPassword(event.target.value)} /><br />
      <button onClick={()=> handleRegister()}></button>
      </form>
    </>
  )
}