import { createAsyncThunk, createSlice, combineReducers } from "@reduxjs/toolkit";
import { fetchCourses, postCourse } from "../Components/Api";

export const fetchCoursesList = createAsyncThunk("coursesList/fetchCoursesList", async () => {
    return await fetchCourses();
})

export const createCourse = createAsyncThunk("course/createCourse", async (newCourse)=>{
    return await postCourse(newCourse)
})

const coursesSlise = createSlice(
    {
        name: 'courses',
        initialState: {
            coursesList: [],
            status: 'idle'
        },
        reducers: {
          setCompleted(state, action) {
        const lessonId = action.payload;

        // 1. Loop through all courses to find the course containing the lesson
        state.coursesList.forEach((course) => {
            if (course.lessons) {
                const lesson = course.lessons.find((l) => l.id === lessonId);
                
                if (lesson) {
                    // 2. Toggle or set the lesson as completed
                    lesson.isCompleted = true;

                    // 3. Recalculate course progress dynamically based on completed lessons
                    const completedCount = course.lessons.filter(l => l.isCompleted).length;
                    course.progress = Math.round((completedCount / course.lessons.length) * 100);
                    return course.progress
                }
            }
        });
    }
        },
        extraReducers(builder) {
            builder
                .addCase(fetchCoursesList.fulfilled, (state, action) => {
                    state.status = 'succeeded';
                    state.coursesList = action.payload.map((course) => ({
                        ...course,
                        id: course.id,
                        progress: course.progress || 0

                    }))
                })
                .addCase(fetchCoursesList.pending, (state) => {
                    state.status = 'pending';


                })
                .addCase(fetchCoursesList.rejected, (state) => {
                    state.status = 'rejected';


                })
        }
    },

)

const userSlise = createSlice({
    name: 'user',
    initialState: {
        user: {
            

        },
        isLoggined: false,
    },
    reducers: {
        addXP(state, action) {
            state.user.xp = (state.user.xp || 0) + action.payload
            console.log(state.user.xp);
        },
        setLog(state, action){
            state.isLoggined = action.payload
        },
        setUser(state, action){
            state.user = action.payload
        }
    }
})

export const { setCompleted } = coursesSlise.actions
export const { addXP, setLog, setUser } = userSlise.actions

export const rootReducer = combineReducers({
    courses: coursesSlise.reducer,
    user: userSlise.reducer,
})