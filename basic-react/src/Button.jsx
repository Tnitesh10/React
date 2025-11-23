function printHello(){
    console.log("Hello!");
}
function handleMouseOver(){
    console.log("bye!");

}

function handleDblClick(){
    console.log("you double clicked");
}

export default function Button(){
    return(
        <div>
            <button onClick={printHello}>Click me!</button>
            <p onMouseOver={handleMouseOver}>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Asper
                natur reiciendis, eos adipisci odio doloremque minima fugiat
                 beatae minus earum molestias dolore? Natus cumque unde quod, 
                 exercitationem explicabo corrupti voluptatibus architecto?

            </p>
            <button onDoubleClick={handleDblClick}>double click me!</button>
            </div>
    );

}