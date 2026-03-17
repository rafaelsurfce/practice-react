const filter = (props) =>{
    return(
        <div>
            <label htmlFor="filter">filter: <input id="filter" type="text" value={props.pesquise} onChange={props.onChange}/></label>
        </div>
    )
}

export default filter;