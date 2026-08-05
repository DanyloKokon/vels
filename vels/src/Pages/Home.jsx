import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCoursesList } from '../redux/reducer'
import Lesson from '../Components/Lesson';

function Home() {
    const dispatch = useDispatch()
    const { coursesList, status } = useSelector((state) => state.courses)

    

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchCoursesList())
        }
    }, [dispatch, status])

    return (<>
        <div className='menu-list'>
            {coursesList && coursesList.map((couse) => {
                return   <li className='menu-item'>
                    <h3>{couse.title}</h3>
                    <input className='range' type="range" name="" value={couse.progress} readOnly />
                    <p>Progress: {couse.progress}%</p>
                    <div>
                        <Lesson pr={couse.progress} course={couse.lessons} />
                    </div>
                </li >
            })}
        </div >
    </>);
}

export default Home;