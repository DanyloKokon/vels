import { useDispatch } from 'react-redux'
import { setCompleted, addXP } from '../redux/reducer'

function Lesson({course, }) {

    const dispatch = useDispatch()
    

    const handelChange = (l, xp) => {
        
        dispatch(setCompleted(l.id))
        dispatch(addXP(xp))
    }



    return ( <div>
        {course.map((lesson)=>{
         return <div >
              <p>Lesson title: {lesson.title}</p>
              <form >
                <label htmlFor="">Is Complted: {lesson.isCompleted? <p>yes</p> : <p>no</p>}</label>
                <button type='button'  onClick={()=>handelChange(lesson, lesson.xp)}>Complete</button>
              </form>
         </div>
            
        })}
    </div> );
}

export default Lesson
