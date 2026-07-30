const BASE_URL = 'https://student-names-api.onrender.com/students'

const index = async () => {

    const res = await fetch(BASE_URL)

    const data = await res.json()

    if (!res.ok) {
        throw new Error (`${res.status}: ${data.message}`)
    }

    return data
}

// index()

const show = async (id) => {

    const res = await fetch(`${BASE_URL}/${id}`)

    const data = await res.json()

    if (!res.ok) {
        throw new Error (`${res.status}: ${data.message}`)
    }

    console.log(data)
}

let newStudent = {
    name: 'Marwa',
    favoriteFood: 'Mango',
    favoriteEmoji: '💗',
}

const create = async (newStudent) => {
    const res = await fetch(BASE_URL, {
        method: 'POST', 
        headers: {
            'Content-Type': 'application/json', 
        },
        body: JSON.stringify(newStudent)
    })
    const data = await res.json()
    console.log(data)
}

// create()

const deleteStudent = async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
        method: 'DELETE',
    })
    const data = await res.json()
    console.log(data)
}
// deleteStudent(16)

let formData = {
    favoriteEmoji: '💗'
}

const update = async (id, updatedStudent) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
        method: 'PUT',
        // because there is a body and we need to specifcy what content it is
        headers:  { 
            'Content-Type': 'application/json', 
        },
        body: JSON.stringify(updatedStudent)
    })
    const data = await res.json()
    console.log(data)
}
// update(16, formData)

export {
    index, show, create, deleteStudent, update,
}