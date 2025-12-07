import { getCourse, getCourseByTitle } from "../services/firebase/firestoreService";

class CourseViewModel {
  // Charger un cours par son ID (ancienne méthode)
  async loadCourse(coursId) {
    return await getCourse(coursId);
  }

  // 🔥 Charger un cours par SON TITRE (nouvelle méthode)
  async loadCourseByTitle(titre) {
    return await getCourseByTitle(titre);
  }
}

export default new CourseViewModel();
