

import React ,{useEffect,useState} from "react";
import axios from "axios";

function App(){
  const [notes,setNotes]=useState([]);
  const [form,setForm]=useState({title:"",content:""});
  

  //fetch notes
  useEffect(()=>{
    axios.get("http://localhost:5000/notes")
    .then(res=>setNotes(res.data))
    .catch(err=> console.error(err));
  },[]);

  //handle form input
  const handleChange = (e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  };

  //add note
  const addNote=()=>{
    axios.post("http://localhost:5000/notes",form)
    .then(res=>{
      setNotes([...notes,res.data]);
      setForm({title:"",content:""});
    });
  };

  //delete notes

  const deleteNote = (id)=>{
    axios.delete(`http://localhost:5000/notes/${id}`)
    .then(()=>{
      setNotes(notes.filter(note => note._id!==id));
    });
  };

  return(
    <div className = "container mt-4">
      <h2 className="text-center mb-4">Notes App</h2>

        <div className="card p-3 mb-4 shadow-sm">
          <div className="mb-3">
      <input type="text" name="title"placeholder="Title" value={form.title} onChange={handleChange}/>
      </div>
       <div className="mb-3">
      <input type="text"  name="content" placeholder="Content" value={form.content} onChange={handleChange} />
      </div>

      <button onClick={addNote}>Add Note</button>
      
      </div>
      
      <ul className="list-group">
        {notes.map(note=>(
          <li key={note._id}className="list-group-item d-flex justify-content-between align-items-center">
            <div>
            <strong>{note.title}</strong>:{note.content}
            </div>
            <button className="btn btn-sm btn-danger" onClick={()=>deleteNote(note._id)}> Delete</button>
          </li>
        )

        )}
      </ul>
    </div>
  );
}
export default App;
 
