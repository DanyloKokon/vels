import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCoursesList } from '../redux/reducer'
import { supabase } from "../../utils/supabase";
import Lesson from '../Components/Lesson';

function Home() {
    
  const [data, setData] = useState(null)

    
    
    useEffect(() => {
        async function fetchPosts() {
            const { data, error } = await supabase
                .from('posts')
                .select('username, post_text, post_img, post_like_count, created_at')

            if (error) {
                console.error('Error fetching posts:', error)
                return
            }

            setData(data)
        }

        fetchPosts()
    }, [])

 

    return (<>
        <div className='menu-list'>
            {data && data.map((it) => {
                return   <li className='menu-item'>
                    <p>{it.post_text}</p>
                </li >
            })}
        </div >
    </>);
}

export default Home;