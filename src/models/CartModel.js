class CartModel {
    items = [];
  
    add(item) {
      if (!this.items.find(i => i.id === item.id)) {
        this.items.push(item);
      }
    }
  
    remove(id) {
      this.items = this.items.filter(i => i.id !== id);
    }
  
    getAll() {
      return this.items;
    }
  
    count() {
      return this.items.length;
    }
  
    total() {
      return this.items.reduce(
        (sum, item) => sum + Number(item.prix),
        0
      );
    }
  }
  
  export default new CartModel();
  