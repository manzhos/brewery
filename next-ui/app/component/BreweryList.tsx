const BreweryList = ({ breweryList }) => {

    return(
        <>
            <h1>Brewery List</h1>
            <ul>
                {breweryList?.map(brew => (
                    <li key={brew.id}>{brew.name} - {brew.brewery_type}</li>
                ))}
            </ul>
        </>

    )
}

export default BreweryList