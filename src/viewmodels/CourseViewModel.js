import { getCourse, getCourseByTitle } from "../services/firebase/firestoreService";

class CourseViewModel {
  
  async loadCourse(coursId) {
    return await getCourse(coursId);
  }

  
  async loadCourseByTitle(titre) {
    return await getCourseByTitle(titre);
  }
}

export default new CourseViewModel();
