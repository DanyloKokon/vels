import { useState } from "react";
import { supabase } from "../../utils/supabase";

function AddCourse() {
    const [postText, setPostText] = useState('')
    const [postImg, setPostImg] = useState('')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')

    const handleCreatePost = async (e) => {
        e.preventDefault()
        setLoading(true)
        setMessage('')

        try {
            // 1. Get the currently logged-in user session
            const { data: { user }, error: userError } = await supabase.auth.getUser()

            if (userError || !user) {
                throw new Error('You must be logged in to create a post.')
            }

            // 2. Fetch the user's username from your profiles table
            const { data: profile, error: profileError } = await supabase
                .from('profiles')
                .select('username, avatar_url')
                .eq('id', user.id)
                .single()

            if (profileError || !profile) {
                throw new Error('Could not find user profile username.')
            }

            // 3. Insert the new post into the posts table
            const { error: insertError } = await supabase
                .from('posts')
                .insert([
                    {
                        user_img: user.avatar_url,
                        user_id: user.id,
                        username: profile.username,
                        post_text: postText,
                        post_img: postImg ? postImg : null, // If empty string, save as null
                        post_like_count: 0 // Starts at 0 by default
                    }
                ])

            if (insertError) throw insertError

            // Success! Clear form
            setMessage('Post created successfully!')
            setPostText('')
            setPostImg('')

        } catch (error) {
            console.error('Error creating post:', error.message)
            setMessage(`Error: ${error.message}`)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="course-page">
            <div className="course-card">
                <h2>Create a New Post</h2>

                <form onSubmit={handleCreatePost} className="course-form">
                    <div>
                        <label>Post Text:</label>
                        <textarea
                            value={postText}
                            onChange={(e) => setPostText(e.target.value)}
                            placeholder="What's on your mind?"
                            required
                            rows="5"
                        />
                    </div>

                    <div>
                        <label>Image URL (Optional):</label>
                        <input
                            type="url"
                            value={postImg}
                            onChange={(e) => setPostImg(e.target.value)}
                            placeholder="https://example.com/image.jpg"
                        />
                    </div>

                    <button type="submit" disabled={loading} className="submit-btn">
                        {loading ? 'Posting...' : 'Publish Post'}
                    </button>
                </form>

                {message && (
                    <p className={`message-text ${message.includes('Error') ? 'error' : 'success'}`}>
                        {message}
                    </p>
                )}
            </div>
        </div>
    )};


export default AddCourse;
