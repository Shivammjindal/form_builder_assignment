import { inputGenerator } from './general_generator.js'
import { creatingFinalShipment } from './finalShipment.js'
import { checkBox_radio_OptionsGenerator } from './checkbox_radio_script.js'
import { check_radio_BoxStarter } from './checkbox_radio_script.js'
import { selectOptionsGenerator, selectStarter } from './select_scripts.js'

let array = []

const generatedForm = document.createElement('form')
generatedForm.className = ('new-form')

const typeHandler = () => {

    const type = document.querySelector('.type')
    const placeholder = document.querySelector('.placeholder_div')

    if(type.value === 'checkbox' || type.value === 'select' || type.value === 'radio'){
        removeFieldCreator()
        placeholder.style.display = "none"
        fieldCreator()
    }
    else if(type.value === 'date'){
        placeholder.style.display = "none"
        removeFieldCreator()
    }
    else{
        placeholder.style.display = "block"
        removeFieldCreator()
    }
}

const removeFieldCreator = () => {

    const element = document.querySelector('.option_value')
    console.log('Removing element : ',element)
    if(element){
        element.remove()
    }

}

const fieldCreator = () => {

    const main_div = document.createElement('div')
    main_div.className='option_value'

    const element = document.querySelector('.options')
    const inputValue = document.createElement('input')
    const inputContent = document.createElement('input')
    const type = document.querySelector('.type')

    inputContent.type='text'
    inputContent.required = true 
    inputContent.placeholder = 'Content of field'
    inputContent.style="padding: 6px; margin: 4px"

    inputValue.type='text'
    inputValue.required = true 
    inputValue.placeholder = 'Enter value'
    inputValue.style="padding: 6px; margin: 4px"

    const button = document.createElement('button')
    button.type='button'
    button.textContent='Add'
    button.style="padding: 2px; margin: 4px"

    button.onclick=() => {

        let obj = {}

        obj.content = inputContent.value
        obj.value = inputValue.value
        obj.type = type.value
        
        inputContent.value = ''
        inputValue.value = ''

        array.push(obj)

        console.log(array)
    }

    main_div.appendChild(inputContent)
    main_div.appendChild(inputValue)
    main_div.appendChild(button)

    element.appendChild(main_div)

}

const addingInputToForm = () => {

    const form_table = document.querySelector('.form_table')

    const type = document.querySelector('.type')
    const placeholder = document.querySelector('.placeholder')
    const title = document.querySelector('.title')
    const name = document.querySelector('.name')
    const required = document.querySelector('.required')

    const table_row = document.createElement('tr')
    const table_col_title = document.createElement('td')
    const table_col_name = document.createElement('td')
    const table_col_input_type = document.createElement('td')
    const table_col_input_choices = document.createElement('td')
    const table_col_input_isrequired = document.createElement('td')
    const table_col_placeholder = document.createElement('td')

    table_col_title.textContent = title.value
    table_col_name.textContent = name.value
    table_col_input_type.textContent = type.value
    table_col_input_choices.textContent = '-'
    table_col_input_isrequired.textContent = required.value === 'yes' ? 'Yes' : 'No'
    table_col_placeholder.textContent = '-'

    if(type.value === 'checkbox' || type.value === 'radio'){

        const element = check_radio_BoxStarter(title.value)

        let choice_list = []

        for(let i = 0; i < array.length; i++){
            choice_list.push(array[i].content)
            const child = checkBox_radio_OptionsGenerator(array[i].content, array[i].value, array[i].type, name.value)
            element.appendChild(child)
        }

        table_col_input_choices.textContent = choice_list.join(',')

        array = []

        generatedForm.appendChild(element)
        
    }
    else if(type.value === 'select'){

        const label_element = document.createElement('label')

        label_element.textContent = title.value
        label_element.htmlFor = name.value

        const element = selectStarter(name)
        let choice_list = [] 

        for(let i = 0; i < array.length; i++){
            choice_list.push(array[i].content)
            const child = selectOptionsGenerator(array[i].value, array[i].content)
            element.appendChild(child)

        }

        const final_select_div = document.createElement('div')
        final_select_div.appendChild(label_element)
        final_select_div.appendChild(element)

        table_col_input_choices.textContent = choice_list.join(',')

        array = []

        generatedForm.appendChild(final_select_div)

    }
    else{   

        table_col_placeholder.textContent = placeholder.value
        const element = inputGenerator(type.value, placeholder.value, title.value, name.value, required.value)
        generatedForm.appendChild(element)

    }

    table_row.appendChild(table_col_title)
    table_row.appendChild(table_col_name)
    table_row.appendChild(table_col_input_type)
    table_row.appendChild(table_col_input_isrequired)
    table_row.appendChild(table_col_input_choices)
    table_row.appendChild(table_col_placeholder)

    form_table.appendChild(table_row)

    alert('Field Added Successfully')

}

const finalFormBuilder = () => {
    creatingFinalShipment(generatedForm)
    alert('Form Created Successfully')
}

const submit_button = document.querySelector('.submit_button')
const handleType = document.querySelector('.type')
const final_submit = document.querySelector('.final_submit')

final_submit.addEventListener('click', finalFormBuilder)
submit_button.addEventListener('click', addingInputToForm)
handleType.addEventListener('change', typeHandler)