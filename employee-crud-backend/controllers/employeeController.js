const Employee = require("../models/employeeModel");

exports.getAllEmployees = (req, res) => {
  Employee.all((err, rows) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(rows);
  });
};

exports.getEmployeeById = (req, res) => {
  Employee.findById(req.params.id, (err, row) => {
    if (err) res.status(500).json({ error: err.message });
    else if (!row) res.status(404).json({ error: "Employee not found" });
    else res.json(row);
  });
};

exports.createEmployee = (req, res) => {
  Employee.create(req.body, (err, employee) => {
    if (err) res.status(500).json({ error: err.message });
    else res.status(201).json(employee);
  });
};

exports.updateEmployee = (req, res) => {
  Employee.update(req.params.id, req.body, (err, employee) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(employee);
  });
};

exports.deleteEmployee = (req, res) => {
  Employee.delete(req.params.id, (err, result) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(result);
  });
};
