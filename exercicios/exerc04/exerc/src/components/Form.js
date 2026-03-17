const Form = (props) => {
    return (
        <div>
            <h2>add a new</h2>
            <form onSubmit={props.submit}>
                <label htmlFor='nome'>Nome: <input type="text" name="newName" value={props.valueName} onChange={props.onChange} id='nome' /></label>
                <label htmlFor="telefone">Telefone: <input typeof="tel" name='newTelefone' value={props.valueTelefone} onChange={props.onChange} id="telefone" /> </label>
                <button type='submit'>Save</button>
            </form>
        </div>
    );
}

export default Form;