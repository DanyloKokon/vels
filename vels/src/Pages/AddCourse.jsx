import { useState } from "react";
import { useDispatch } from 'react-redux';
import { nanoid } from 'nanoid'
import { createCourse } from "../redux/reducer";
import { useNavigate } from "react-router";

function AddCourse() {
    const [itemName, setItemName] = useState('');
    const [lessonName, setLN] = useState('')
    const [itemPrice, setItemPrice] = useState('');
    const navigate = useNavigate()
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (itemName && itemPrice && lessonName) {
            dispatch(createCourse({ title: itemName, progress: parseFloat(itemPrice), lessons: [{id: nanoid(), title: lessonName, isCompleted: false, xp: 10}] }));
            
            setItemName('');
            setItemPrice('');
            setLN('')
            localStorage.clear();
             navigate('/')
        }
    };

    return ( <div style={{width: "92vw"}}>
         <form onSubmit={handleSubmit}>
            <h2 style={{ marginTop: 0 }}>Add New Item</h2>
            <input 
                type="text" 
                name="itemName" 
                placeholder="Course Name" 
                value={itemName} 
                onChange={(e) => setItemName(e.target.value)} 
                required
            />
            <input 
                type="number" 
                name="itemPrice" 
                placeholder="Course Progress" 
                value={itemPrice} 
                onChange={(e) => setItemPrice(e.target.value)}
                step="0.01"
                min="0"
                required
            />
            <input 
                type="text" 
                name='Ammount' 
                placeholder='Lesson Name' 
                value={lessonName} 
                onChange={(e) => setLN(e.target.value)}
                min="1"
                required
            />
            <button type="submit">Add Item</button>
        </form>
    </div> );
}

export default AddCourse;