const Course = ({ courses }) => {



    return (
        <div>

            {courses.map((course) => {                                                      //extrai cada curso separadamente do array
                return (
                    <div key={course.id}>
                        <h2>{course.name}</h2>
                        {course.parts.map((part) => {                                       //extrai a parts de cada curso

                            return (                                                        //imprimir os nomes do parts e a quantidades de exercises
                                <div key={part.id}>
                                    <p>{part.name} {part.exercises}</p>                     
                                </div>
                            )

                        })}
                        <b>
                            total of {
                                course.parts.map((part) => part.exercises).reduce((acumulador, exercise) => {
                                    return acumulador + exercise;
                                })
                            } exercises
                        </b>

                    </div>

                )
            })}





        </div>
    )
};

export default Course;