import CardGeneral from "../../components/cards/CardGeneral";

export default function CoursesList({ courses }) {
    if (courses.length === 0) return null; 
    return (
      <div className="courses-list__wrapper">
        {courses.map((course) => {
          const button = {
            link: `kurzus/${course.id}/learn`,
            title: "KURZUS MEGTEKINTÉSE",
          };
  
          return (
            <CardGeneral
              key={course.id} 
              image={`${import.meta.env.VITE_BASE_URL}/storage/${course.thumbnail}`}
              title={course.title}
              description={course.excerpt}
              button={button}
            />
          );
        })}
      </div>
    );
  }
  