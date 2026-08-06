import { useEffect, useState } from 'react'
import { FcLike } from "react-icons/fc";
import { supabase } from "../../utils/supabase";

import { FiMoreHorizontal } from "react-icons/fi";
import { useSelector } from 'react-redux'
import { ToastContainer, toast } from 'react-toastify'

function Home() {

    const { user } = useSelector((state) => state.user.user)
    const [data, setData] = useState([])
    const [openMenuId, setOpenMenuId] = useState(null)

    const notify = () => toast.warn('You can delete only your own posts!', { position: 'bottom-right', theme: 'dark', pauseOnHover: false })


    async function deletePost(postId, userN) {

        if (userN !== user?.username) {
            notify()
            return
        }

        const { data, error } = await supabase
            .from('posts')
            .delete()
            .eq('id', postId);

        if (error) {
            console.error('Error deleting post:', error.message);
            return { success: false, error: error.message };
        }

        setData((current) => current.filter((item) => item.id !== postId))
        setOpenMenuId(null)

    }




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
        {data? <ul className='menu-list'>
            {data.map((it) => (
                <li className='menu-item' key={it.id}>
                    <div className='post-author' style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                        <div className='post-author-avatar'>
                            {it.user_img ? <img style={{ borderRadius: '50%' }} src={it.user_img} /> : it.username.charAt(0).toUpperCase()}
                        </div>
                        <span className='post-author-name'>{it.username || 'Unknown'}</span>
                        <div style={{ position: 'relative', marginLeft: 'auto' }}>
                            <FiMoreHorizontal
                                onClick={() => setOpenMenuId(openMenuId === it.id ? null : it.id)}
                                style={{ cursor: 'pointer', fontSize: '18px', color: '#475569' }}
                            />
                            {openMenuId === it.id && (
                                <div style={{ position: 'absolute', top: '24px', right: '0', minWidth: '140px', background: '#fff', border: '1px solid #e5e7eb', borderRadius: '10px', boxShadow: '0 6px 16px rgba(15, 23, 42, 0.12)', padding: '8px', zIndex: 20 }}>
                                    <button
                                        type='button'
                                        onClick={() => deletePost(it.id)}
                                        style={{ width: '100%', border: 'none', borderRadius: '8px', background: '#fef2f2', color: '#dc2626', cursor: 'pointer', fontWeight: '600', padding: '8px 10px', textAlign: 'left' }}
                                    >
                                        Delete post
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>


                    {it.post_img && <img src={it.post_img} alt={it.username ? `${it.username}'s post image` : 'Post image'} />}
                    <p>{it.post_text}</p>

                </li>
            ))}
            <ToastContainer />
        </ul>
         : <p>Loading...</p>}
    </>);
}

export default Home;