const inputGenerator = (
    type,
    placeholder,
    title,
    name,
    isrequired
) => {

    const labelElement = document.createElement('label')
    const inputElement = document.createElement('input')

    inputElement.type = type
    inputElement.className = type
    inputElement.placeholder = placeholder ? placeholder : null
    inputElement.name = name
    inputElement.id = name
    inputElement.required = isrequired === 'yes' ? true : false

    labelElement.setAttribute('for',name)
    labelElement.textContent = title
    
    let box = document.createElement('div')
    box.appendChild(labelElement)
    box.appendChild(inputElement)

    return box
}

export {
    inputGenerator
}