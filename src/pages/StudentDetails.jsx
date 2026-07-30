import { useParams } from "react-router"

const StudentDetails = (props) => {

    const { studentId } = useParams()
    
    const student = props.students.find((student) => {
        return student.id === Number(studentId)
    })

    if (props.isLoading) {
        return <p>Loading student...</p>
    }

    if (!student) {
        return <h2>Student not found.</h2>
    }

    return (
        <main>
            <h2>{student.name}</h2>
            <p>Fave Food: {student.favoriteFood}</p>
            <p>Fave Emoji: {student.favoriteEmoji}</p>
        </main>
    )
}

export default StudentDetails