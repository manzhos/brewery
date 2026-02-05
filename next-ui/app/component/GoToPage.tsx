import { useState } from 'react'

const GoToPage = () => {

    const [page, setPage] = useState('')

    return (
        <div style={{ display:'flex', flexDirection:'row', justifyContent:'center' }}>
            <button>Prev</button>
            <input value={page} onChange={e => {
                setPage(e.target.value)
                onChange(e.target.value)
            }}/>
            <button>Next</button>
        </div>
    )
}
export default GoToPage;