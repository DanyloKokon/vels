import { useEffect, useState } from 'react'
import { FcLike } from "react-icons/fc";
import { supabase } from "../../utils/supabase";
import Lesson from '../Components/Lesson';

function Home() {

    const [data, setData] = useState([])


    useEffect(() => {
        async function fetchPosts() {
            const { data, error } = await supabase
                .from('posts')
                .select('username, post_text, post_img, post_like_count, created_at, id, user_img')

            if (error) {
                console.error('Error fetching posts:', error)
                return
            }

            setData(data)
            console.log(data);
        }

        fetchPosts()
    }, [])

    async function likePost(post) {
        if (!post?.id) {
            console.error('Cannot like post without an id', post)
            return
        }

        const newCount = Number(post.post_like_count ?? 0) + 1

        const { data: updatedPost, error } = await supabase
            .from('posts')
            .update({ post_like_count: newCount })
            .eq('id', post.id)
            .select('post_like_count')
            .maybeSingle()

        if (error) {
            console.error('Error liking post:', error)
            return
        }

        if (!updatedPost) {
            console.error('No post was found to like with id:', post.id)
            return
        }

        setData((current) =>
            current.map((item) =>
                item.id === post.id
                    ? { ...item, post_like_count: updatedPost.post_like_count }
                    : item
            )
        )
    }

    return (<>
        <ul className='menu-list'>
            {data.map((it) => (
                <li className='menu-item' key={it.id}>
                    <div className='post-author'>
                        <div className='post-author-avatar'>
                            {it.user_img ? <img style={{borderRadius: '50%'}} src={it.user_img} /> : it.username.charAt(0).toUpperCase()}
                        </div>
                        <span className='post-author-name'>{it.username || 'Unknown'}</span>
                    </div>

                    {it.post_img && <img src={it.post_img} alt={it.username ? `${it.username}'s post image` : 'Post image'} />}
                    <p>{it.post_text}</p>
                    {/* <p>{it.post_like_count}</p> */}
                    {/* <FcLike style={{ cursor: 'pointer' }} onClick={() => likePost(it)} /> */}
                </li>
            ))}
        </ul>
    </>);
}

export default Home;