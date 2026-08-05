const API_URL = "https://6a4d33b3e1cf82a4a17e3401.mockapi.io/velvet/training-portal/coursesList";

export const fetchCourses = async () => {
    const response = await fetch(API_URL);
    if(!response.ok){
        throw new Error('API error')
    }
    return await response.json()
}

export const postCourse = async (newCourse) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(newCourse)
    });
    if(!response.ok) {
        throw new Error(`Api error! Ststus: ${response.status}`)
    }
    return await response.json();
}