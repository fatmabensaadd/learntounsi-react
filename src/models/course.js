export default class Course {
  constructor(id, title, matiere, description, image,pdf_gratuit,pdf_payant) {
    this.id = id;
    this.title = title;
    this.matiere = matiere;
    this.description = description;
    this.image = image;
    this.pdf_gratuit=pdf_gratuit
    this.pdf_payant=pdf_payant

  }
}
