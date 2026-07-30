import { Link } from "react-router"

const StudentList = (props) => {

    return (
        <main>
            {props.students.map((student) => (
                <div key={student.id}>
                <h3>
                    <Link to={`/students/${student.id}`}>
                        {student.name}
                    </Link>
                </h3>
                <p>Fave Food: {student.favoriteFood}</p>
                <p>Fave Emoji: {student.favoriteEmoji}</p>
                </div>
            ))}
        </main>
    )
}

export default StudentList