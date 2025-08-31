import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";

export default function ArrayMethodsDemo() {
  
  const fruits = [ "Apple", "Banana", "Mango" ];
  const [ search, setSearch ] = useState( "" );
  const cart = [
    { id: 1, name: "Shoes", price: 2000 },
    { id: 2, name: "T-shirt", price: 500 }
  ];
  const users = [
    { id: 1, name: "Raj" },
    { id: 2, name: "Simran" }
  ];
  const roles = [ "user", "editor", "admin" ];
  const formValues = [ "John", "Doe", "john@example.com" ];

  // Array Methods Logic
  const fruitList = fruits.map( ( fruit, index ) => <li key={ index }>{ fruit }</li> );
  const filteredNames = fruits.filter( f =>
    f.toLowerCase().includes( search.toLowerCase() )
  );
  const totalPrice = cart.reduce( ( sum, item ) => sum + item.price, 0 );
  const user = users.find( u => u.id === 2 );
  const isAdmin = roles.some( r => r === "admin" );
  const allFilled = formValues.every( v => v.trim() !== "" );

  // Different background colors for each method
  const bgColors = [
    "#f2f2f2", // light grey
    "#e6e6e6", // slightly darker grey
    "#d9d9d9",
    "#cccccc",
    "#bfbfbf",
    "#b3b3b3"
  ];

  const sectionStyle = index => ( {
    border: "1px solid #ccc",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "15px",
    background: bgColors[ index ],
    color: "#222" // Dark text for visibility
  } );

  const titleStyle = { margin: "0 0 8px 0", color: "#2c3e50" };
  const defStyle = { fontSize: "14px", color: "#555" };

  return (
    <div style={ { padding: "20px", fontFamily: "sans-serif" } }>
      <h2>React Array Methods - Quick Guide</h2>

      <Row>
        <Col md={ 3 }>
          {/* map */ }
          <div style={ sectionStyle( 0 ) }>
            <h3 style={ titleStyle }>1. map()</h3>
            <p style={ defStyle }>Creates a new array by applying a function to each element.</p>
            <ul>{ fruitList }</ul>
          </div>
        </Col>
        <Col md={ 3 }>
          {/* filter */ }
          <div style={ sectionStyle( 1 ) }>
            <h3 style={ titleStyle }>2. filter()</h3>
            <p style={ defStyle }>Returns a new array containing only elements that pass a condition.</p>
            <input
              placeholder="Search fruit"
              value={ search }
              onChange={ e => setSearch( e.target.value ) }
            />
            <p>Filtered: { filteredNames.join( ", " ) || "No match" }</p>
          </div>
        </Col>
        <Col md={ 3 }>
          {/* reduce */ }
          <div style={ sectionStyle( 2 ) }>
            <h3 style={ titleStyle }>3. reduce()</h3>
            <p style={ defStyle }>Reduces an array to a single value (e.g., sum, average).</p>
            <p>Total Price: ₹{ totalPrice }</p>
          </div>

        </Col>
        <Col md={ 3 }>
          {/* find */ }
          <div style={ sectionStyle( 3 ) }>
            <h3 style={ titleStyle }>4. find()</h3>
            <p style={ defStyle }>Returns the first element that matches a condition.</p>
            <p>User with ID 2: { user ? user.name : "Not found" }</p>
          </div>

        </Col>
        <Col md={ 3 }>

          {/* some */ }
          <div style={ sectionStyle( 4 ) }>
            <h3 style={ titleStyle }>5. some()</h3>
            <p style={ defStyle }>Returns true if at least one element passes the condition.</p>
            <p>Is Admin Present? { isAdmin ? "✅ Yes" : "❌ No" }</p>
          </div>

        </Col>
        <Col md={ 3 }>

          {/* every */ }
          <div style={ sectionStyle( 5 ) }>
            <h3 style={ titleStyle }>6. every()</h3>
            <p style={ defStyle }>Returns true if all elements pass the condition.</p>
            <button disabled={ !allFilled }>
              { allFilled ? "✅ Submit Form" : "❌ Fill All Fields" }
            </button>
          </div>
        </Col>
      </Row>
    </div>
  );
}
