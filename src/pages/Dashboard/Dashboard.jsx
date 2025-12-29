import useDashboard from "./Dashboard.hooks";
import CoursesList from "../../components/lists/CoursesList";
import LoadingBox from "../../features/LoadingBox/LoadingBox";

const Dashboard = () => {
  const { courses } = useDashboard();
  
  const isLoading = courses.length <= 0;

  return (
    <section className="section__dashboard">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h1>Kurzusaim</h1>
            <LoadingBox loading={isLoading} wrapperClass="loader__wrapper">
              <CoursesList courses={courses} />
            </LoadingBox>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
