import { Link } from "react-router-dom";
import CourseCard from "./CourseCard";
import { courses } from "./courses";

function CourseCatalog() {
  return (
    <section className="content-page course-catalog-section">
      <div className="page-heading">
        <div>
          <p className="eyebrow">THE CATALOG</p>
          <h1>
            Courses to <span className="script">explore</span>
          </h1>
          <p>Five classes to help you build your next skill.</p>
        </div>
        <span className="course-count">{courses.length} COURSES</span>
      </div>
      <div className="catalog">
        {courses.map((course) => (
          <article
            className={`course-listing${
              course.id === 1 ? " course-listing-featured" : ""
            }`}
            key={course.id}
          >
            <CourseCard course={course} />
            <Link
              className="course-link"
              to={`/courses/${course.id}`}
              aria-label={`View ${course.title} details`}
            >
              View course <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CourseCatalog;
