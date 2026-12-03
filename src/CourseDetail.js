import { Link } from "react-router-dom";

function CourseDetail({ course }) {
  return (
    <article className="content-page course-detail">
      <Link className="back-link" to="/courses">
        ← All courses
      </Link>
      <p className="eyebrow">{course.category}</p>
      <h1>{course.title}</h1>
      <p className="detail-description">{course.description}</p>
      <dl className="detail-facts">
        <div>
          <dt>Instructor</dt>
          <dd>{course.instructor}</dd>
        </div>
        <div>
          <dt>Credits</dt>
          <dd>{course.credits}</dd>
        </div>
        <div>
          <dt>Level</dt>
          <dd>{course.level}</dd>
        </div>
        <div>
          <dt>Course type</dt>
          <dd>{course.required ? "Required" : "Elective"}</dd>
        </div>
      </dl>
      <Link className="button button-primary" to="/courses">
        Explore more courses
      </Link>
    </article>
  );
}

export default CourseDetail;
