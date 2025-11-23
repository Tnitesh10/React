import Product from"./Product.jsx";

function ProductTab(){
    let options=[<li>"hi-tech"</li>,<li>"durable"</li>,<li>"fast"</li>];
    return(
        <>
        <Product title="phone" price={30000} features={options}  />
        <Product title="laptop" price={60000}/>
        <Product title="cellphone"price={1000}/>
        
        </>
    );
}
export default ProductTab;