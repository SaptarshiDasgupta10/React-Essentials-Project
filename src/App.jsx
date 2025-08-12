import CoreConcepts from "./component/CoreConcepts";
import Header from "./component/Header";
import { CORE_CONCEPTS } from "./data";
import TabButton from "./component/TabButton";
import { useState } from "react";
import { EXAMPLES } from "./data";
import Tabs from "./component/Tabs";


function App() {
  const [selectedTopic , setSelectedTopic] = useState('');
  function clickHandler(argument){
    setSelectedTopic(argument);
    console.log(selectedTopic);
   }
   console.log("App Component Executing");
  return (
    <div>
      <Header />
      <main>
        <section id="core-concepts">
          <h2>Core Concepts</h2>
          {/* <ul>
            <CoreConcepts title={CORE_CONCEPTS[0].title}
            description={CORE_CONCEPTS[0].description}
            image={CORE_CONCEPTS[0].image} />
            <CoreConcepts title={CORE_CONCEPTS[1].title}
              description={CORE_CONCEPTS[1].description}
              image={CORE_CONCEPTS[1].image} />
            <CoreConcepts title={CORE_CONCEPTS[2].title}
              description={CORE_CONCEPTS[2].description}
              image={CORE_CONCEPTS[2].image} />
            <CoreConcepts {...CORE_CONCEPTS[3]} />
          </ul> */}
          <ul>{CORE_CONCEPTS.map((props,i)=>(
            <CoreConcepts key={props.title} {...props}/>))}
</ul>
</section>
       <section id="examples">
        <h2>Examples</h2>
        
         <Tabs buttons =
         {<> <TabButton isSelected={selectedTopic === 'components'} onSelect = {() => clickHandler('components')}>Components</TabButton>
           <TabButton isSelected={selectedTopic === 'jsx'} onSelect = {() => clickHandler('jsx')}  >JSX</TabButton>
            <TabButton isSelected={selectedTopic === 'props'} onSelect = {() => clickHandler('props')}>Props</TabButton>
             <TabButton isSelected={selectedTopic === 'state'} onSelect = {() => clickHandler('state')}>State</TabButton></>
         }>
               {selectedTopic ?  <div id="tab-content">
        <h3>{EXAMPLES[selectedTopic].title}</h3>
        <p>{EXAMPLES[selectedTopic].description}</p>
        <pre>
          <code>
       {EXAMPLES[selectedTopic].code}
          </code>
        </pre>
       </div>: <p>Please click a button ...</p> }
             </Tabs>

        
      
      
       </section>
      </main>
    </div>
  );
}

export default App;
