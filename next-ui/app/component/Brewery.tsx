// import { useState, useEffect } from "react"

const Brewery = () => {
    // const [breweryList, setBreweryList] = useState([])

    // async function getBreweryList(){
    //     try{
    //         const result = await fetch('/api/breweries')
    //         if (!result.ok) throw new Error('unsuccessfull fetch')

    //         const data = await result.json()
    //         console.log(data)
    //         setBreweryList(data);
    //     } catch(e) {
    //         console.error(e)
    //     }
    // }

    // useEffect(()=>{getBreweryList()}, [])

    return(
        <>
            <h1>MAN</h1>
            {/* <ul>
                {breweryList?.map(brew => (
                    <li>{brew.name} - {brew.brewery_type}</li>
                ))}
            </ul> */}
        </>

    )
}

export default Brewery