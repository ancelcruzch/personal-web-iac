import React, {useState, useEffect} from 'react';
import {Post} from "../../../../api";
import "./ListPost.scss";

const postController = new Post();

export function ListPost() {
    const [posts, setPosts] = useState(null);
    
    //console.log(posts);
    console.log(typeof posts);
    

    useEffect (()=>{
        (async () => {
            try{
                const response = await postController.getPosts();
                setPosts(response);
            } catch(error){
                console.error(error);
            }
        })();
    }, []);

    return (
    <div>
        <h2> Lista de posts... </h2>
    </div>
  )
}
