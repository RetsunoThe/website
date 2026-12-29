
import icon from "../assets/icon.jpg";


interface props {
    onSendData: (data: number) => void;
}

function Header({onSendData}: props)
{
    

    return <>
    

        <div className="warning">
            <div className="textDefault">This website is under construction!</div>
        </div>


        <img src={icon} id="icon"></img>
        <h1 id="header">Retsuno</h1>

        <div className="headerContainer container">
            <div className="headerBox row">
                <div className="headerButton col" onClick={() => onSendData(0)}>bio</div>

                <div className="headerButton col" onClick={() => onSendData(1)}>comission</div>

                <div className="headerButton col" onClick={() => onSendData(2)}>projects</div>

                <div className="headerButton col" onClick={() => onSendData(3)}>language</div>
            </div>

        
        </div>

    </>
}



export default Header;