import React from 'react';
import TextBox from './TextBox.jsx';
import Button from './Button.jsx';
import '../style/style.css'

const Login = () => {
    return (
        <div className='screen'>
                    <div className='loginBox'>
            <h1>Login no sistema</h1>
        <div className='sectionLogin'>
            <TextBox 
                className='inputLogin'
                htmlFor='login'
                title='Login'
                nameInput='login'
                placeholder='Digite o usuario'
            />

            <TextBox 
                htmlFor='senha'
                title='Senha'
                nameInput='senha'
                placeholder='Digite sua senha'
            />

            <Button
                title='Fazer Login'
            />
        </div> 
        </div>
        </div>
    )
}

export default Login;