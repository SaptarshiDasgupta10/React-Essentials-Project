
function Header(){
  const reactDesc = ['Fundamental','Core','Crucial'];
  function getRandomInt(max){
    return Math.floor(Math.random()*(max+1));
  }
    return(<>
     <header>
        <img src="src/assets/react-core-concepts.png" alt="Stylized atom" />
        <h1>React Essentials</h1>
        <p>
          {reactDesc[getRandomInt(2)]} React concepts you will need for almost any app you are
          going to build!
        </p>
      </header>
    
    </>);

}
export default Header;