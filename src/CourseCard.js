function CourseCard({ course }) {
  const { title, instructor, credits, required, category, level } = course;

  return (
    <div className="course-card">
      <div className="course-card-topline">
        <span className="course-category">{category}</span>
        <span className={`badge ${required ? "required" : "optional"}`}>
          {required ? "Required" : "Elective"}
        </span>
      </div>
      {course.id === 1 && (
        <p className="featured-note">A good place to start</p>
      )}
      <h2>{title}</h2>
      <p className="instructor">{instructor}</p>
      <div className="course-meta">
        <span>{credits} credits</span>
        <span>{level}</span>
      </div>
    </div>
  );
}

export default CourseCard;
