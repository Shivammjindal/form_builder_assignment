const selectOptionsGenerator = (

    value,
    content

) => {

    const element = document.createElement('option')
    element.value = value
    element.textContent = content

    return element

}

const selectStarter = (
    name
) => {

    const element = document.createElement('select')

    element.name = name.value,
    element.id = name.value,
    element.className = 'select'

    

    return element
}

export {
    selectOptionsGenerator,
    selectStarter
}