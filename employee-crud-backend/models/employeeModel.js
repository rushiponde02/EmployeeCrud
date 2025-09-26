const db = require("../db");

class Employee {
  static all(callback) {
    db.all("SELECT * FROM employees", [], callback);
  }

  static findById(id, callback) {
    db.get("SELECT * FROM employees WHERE id = ?", [id], callback);
  }

  static create(data, callback) {
    const { name, email, position } = data;
    db.run(
      "INSERT INTO employees (name, email, position) VALUES (?, ?, ?)",
      [name, email, position],
      function (err) {
        callback(err, { id: this.lastID, ...data });
      }
    );
  }

  static update(id, data, callback) {
    const { name, email, position } = data;
    db.run(
      "UPDATE employees SET name=?, email=?, position=? WHERE id=?",
      [name, email, position, id],
      function (err) {
        callback(err, { id, ...data });
      }
    );
  }

  static delete(id, callback) {
    db.run("DELETE FROM employees WHERE id=?", [id], function (err) {
      callback(err, { deletedID: id });
    });
  }
}

module.exports = Employee;
