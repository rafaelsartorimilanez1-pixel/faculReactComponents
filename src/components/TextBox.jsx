import React from 'react'

const TextBox = (props) => {
    return(
        <>
            <label htmlFor={props.htmlFor}>{props.title}</label>
            <input name={props.nameInput} placeholder={props.placeholder}></input>
        </>
    )
}

export default TextBox