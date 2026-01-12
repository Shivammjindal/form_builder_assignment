let css = `
<style>
    form {
        max-width: 500px;
        min-width: 400px;
        margin: 2rem auto;
        padding: 1.5rem;
        background: #ffffff;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        font-family: Arial, sans-serif;
        }

        /* Row wrapper */
        form div {
        display: flex;
        flex-direction: column;
        margin-bottom: 1rem;
        }

        /* Label styling */
        form label {
        font-size: 0.9rem;
        font-weight: 600;
        color: #333;
        margin-bottom: 0.4rem;
        }

        /* Input fields */
        form input {
        padding: 0.9rem 0.9rem;
        font-size: 1rem;
        border: 1px solid #ccc;
        border-radius: 4px;
        transition: border-color 0.3s, box-shadow 0.3s;
        }

        /* Input focus effect */
        form input:focus {
        outline: none;
        border-color: #4f46e5;
        box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.2);
    }

</style>`




const creatingFinalShipment = (

    form_element

) => {

    const element = document.querySelector('.final_form_present')
    element.appendChild(form_element)

    const submit_button = document.createElement('button')
    submit_button.type = 'submit'
    submit_button.textContent = 'Submit'

    form_element.appendChild(submit_button)

    const finalForm = form_element.outerHTML

    const finalFormHtml = 
    `
    <!DOCTYPE html>
    <html lang="en">

    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
        ${css}
    </head>
    <body>
    <div>
        ${finalForm}
    </div>
    </body>
    <script src="./script.js"></script>
    </html>
    `

    console.log(finalFormHtml)

}

export { creatingFinalShipment }