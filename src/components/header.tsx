
import icon from "../assets/icon.jpg";


function Header()
{


    return <>
    

        <div className="warning">
            <div className="textDefault">This website is under construction!</div>
        </div>


        <img src={icon} id="icon"></img>
        <h1 id="header">Retsuno</h1>

        <div className="headerContainer container">
            <div className="headerBox row">
                <div className="headerButton col">bio</div>

                <div className="headerButton col">comission</div>

                <div className="headerButton col">projects</div>
            </div>

        
        </div>

    </>
}



export default Header;