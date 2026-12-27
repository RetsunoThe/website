




function Testing()
{


    const number = 1;

    const list = [
        "Canada",
        "Tokyo",
        "Sweden",
        "France",
        "Buthan"
    ]

    return <>
    



        <p>fodase {number}</p>

        <p>{list.map((item) => <p>{item}</p>) } </p>
    
    </>
}



export default Testing;