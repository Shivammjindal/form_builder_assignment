const checkBox_radio_OptionsGenerator = (

    content,
    value,
    type,
    name,

) => {

    const labelElement = document.createElement('label')
    const inputElement = document.createElement('input')

    inputElement.type = 'checkbox'
    inputElement.className = type
    inputElement.name = type === 'radio' ? name : value
    inputElement.id = value
    inputElement.value = value
    inputElement.type = type

    labelElement.htmlFor = value
    labelElement.textContent = content
    
    let box = document.createElement('div')
    box.className = type
    box.appendChild(labelElement)
    box.appendChild(inputElement)

    return box
}

const check_radio_BoxStarter = (
    title
) => {
    const element = document.createElement('div')
    element.textContent = title;
    return element
}

export {
    checkBox_radio_OptionsGenerator,
    check_radio_BoxStarter
}