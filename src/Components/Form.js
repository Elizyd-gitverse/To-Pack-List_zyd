import { useState } from "react";

export default function Form({onAddItems}) {

  const [description, setDescription] = useState('') 
  const [quantity, setQuantity] = useState(1)
  
  function handleSubmit(e) { 
    e.preventDefault();
    if(!description) return;
    const newItem = { description, quantity, packed: false, id:  Date.now()}
    onAddItems(newItem)
    setDescription('') 
    setQuantity(1)
  }

  function descriptionChange(e) {
    setDescription(e.target.value)
  }

  function NumberQtyChange(e) { 
    setQuantity(+e.target.value)
  }
  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need for your 😍 Trip?</h3>
      <div className="inputs">
      <select value={quantity} onChange={NumberQtyChange}>
        {Array.from({length: 20}, (_, key) => key + 1).map((num) => <option value={num} key={num}>{num}</option>)} 
      </select>
      <input type='text' placeholder='Item...' value={description} onChange={descriptionChange}/>
   
      <button className="btn btnStyle">ADD</button>
      </div>
    </form>
  )
}