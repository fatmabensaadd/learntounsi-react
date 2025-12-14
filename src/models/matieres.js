// src/models/matieres.js
export default class MatiereClass {
  constructor(title = "", description = "", prix = 0, category = "", image = "", id = null) {
    this.id = id; // pour les matières existantes, sinon null
    this.title = title;
    this.prix = prix;
    this.description = description;
    this.category = category;
    this.image = image;
  }
}
