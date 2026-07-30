import { useState } from "react"
import { useNavigate } from "react-router"

const StudentForm = (props) => {

    const navigate = useNavigate()

    const initialState = {
        name: '',
        favoriteFood: '',
        favoriteEmoji: '',
    }

    const [formData, setFormData] = useState(initialState)

    const handleChange = (event) => {
        setFormData({...formData, [event.target.name]: event.target.value })
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        await props.addStudent(formData)
        setFormData(initialState)
        navigate('/students')
    }

    return (
        <main>
            <h2>Add a Student</h2>
            <form onSubmit={handleSubmit}>
                Name:
                <input type="text" name="name" onChange={handleChange} value={formData.name} />
                Favorite food:
                <input type="text" name="favoriteFood" onChange={handleChange} value={formData.favoriteFood} />
                Favorite emoji:
                <input type="text" name="favoriteEmoji" onChange={handleChange} value={formData.favoriteEmoji} />
                <button type="submit">Add Student</button>
            </form>
        </main>
    )
}

export default StudentForm