import React , {useEffect, useState} from "react";
import api from "../service/api";

function NotesPage(){
    const[notes,setNotes] = useState([]);

    useEffect(() =>{
        api.get("/notes")
        .then((res)=> setNotes(res.data))
        .catch((err)=>console.error(err))
    },[]);

    return (
        <div>
            <h2> MY Notes</h2>
            <ul>
               {notes.map(note => (
              <li key={note.id}>
                  <strong>{note.title}</strong>: {note.content}
              </li>
            ))}
            </ul>
        </div>
    );
}
export default NotesPage;