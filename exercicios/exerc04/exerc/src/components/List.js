
const List = ({contacts, actionDelete}) => {
    return (
        <div>
            <h1>Numbers</h1>
            <ul>
                {
                    contacts.map((contact) => <li key={contact.id}>{contact.name} {contact.telefone} <button onClick={()=>actionDelete(contact.id, contact.name)}>Delete</button></li>)
                }
            </ul>
        </div>
    );
}

export default List;