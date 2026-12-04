import {
  HashRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useParams,
} from "react-router-dom";
import CourseCatalog from "./CourseCatalog";
import CourseDetail from "./CourseDetail";
import { courses } from "./courses";
import "./App.css";

function Home() {
  return (
    <section className="hero-page">
      <p className="eyebrow">LEARN SOMETHING NEW</p>
      <h1>
        Find your next <span className="script">course.</span>
      </h1>
      <p className="hero-copy">
        Explore practical classes, meet your instructors, and build skills one
        lesson at a time.
      </p>
      <div className="hero-actions">
        <Link className="button button-primary" to="/courses">
          Browse courses
        </Link>
        <Link className="button button-secondary" to="/about">
          About this project
        </Link>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="content-page narrow-page">
      <p className="eyebrow">ABOUT</p>
      <h1>
        Learning <span className="script">by building.</span>
      </h1>
      <p>
        Course Catalog is a small React app for exploring courses. It
        demonstrates reusable components, data-driven lists, and client-side
        navigation with React Router.
      </p>
      <p>
        Choose a course to see its full description, instructor, credit count,
        and level.
      </p>
      <Link className="text-link" to="/courses">
        Browse the course catalog →
      </Link>
    </section>
  );
}

function NotFound() {
  return (
    <section className="content-page not-found">
      <p className="eyebrow">404 · PAGE NOT FOUND</p>
      <h1>We couldn't find that page.</h1>
      <p>The address may be incorrect, or the page may have moved.</p>
      <Link className="button button-primary" to="/">
        Back to home
      </Link>
    </section>
  );
}

function CourseRoute() {
  const { id } = useParams();
  const course = courses.find((item) => String(item.id) === id);

  return course ? <CourseDetail course={course} /> : <NotFound />;
}

function SiteLayout({ assignmentsUrl }) {
  return (
    <div className="app">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Course Catalog home">
          <span className="brand-mark" aria-hidden="true">
            CC
          </span>
          <span>Course Catalog</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <NavLink end to="/">
            Home
          </NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/about">About</NavLink>
          <a className="assignments-link" href={assignmentsUrl}>
            ← Back to assignments
          </a>
        </nav>
      </header>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<CourseCatalog />} />
          <Route path="/courses/:id" element={<CourseRoute />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <span>Course Catalog</span>
        <span>Made for learning · React Router practice</span>
      </footer>
    </div>
  );
}

function App() {
  const publicPath = new URL(
    process.env.PUBLIC_URL || "/",
    window.location.origin
  ).pathname;
  const basename = publicPath.replace(/\/$/, "");
  const assignmentsUrl = `${basename}/13_2/`;

  return (
    <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <SiteLayout assignmentsUrl={assignmentsUrl} />
    </HashRouter>
  );
}

export default App;
