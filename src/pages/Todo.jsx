import React, { useEffect, useState } from 'react';
import { Button, Form, Card } from 'react-bootstrap';
import Modal from 'react-bootstrap/Modal';
import { addTodoAPI, DeleteTodoAPI, getAllTodoAPI, updateTodoAPI } from '../services/allAPI';

function Todo() {
  const [show, setShow] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [projects, setProjects] = useState([]);
  const [data, setData] = useState({ title: "", description: "", status: "" });
  const [editId, setEditId] = useState(null);
  const [editTodo, setEditTodo] = useState({ title: "", description: "", status: "" });
  const [username, setUsername] = useState("");

  const handleClose = () => setShow(false);
  const handleShow = () => {
    setData({ title: "", description: "", status: "" });
    setShow(true);
  };

  const handleCloseEdit = () => setShowEdit(false);
  const handleShowEdit = (todo) => {
    setEditId(todo._id);
    setEditTodo(todo);
    setShowEdit(true);
  };

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    const user = sessionStorage.getItem("todo");
    if (token && user) {
      const userData = JSON.parse(user);
      setUsername(userData.name);
      handleProject();
    } else {
      alert("Please login first");
      // Optional: Redirect to login page
    }
  }, []);

  const handleProject = async () => {
    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = { "Authorization": `Bearer ${token}` };
      try {
        const response = await getAllTodoAPI(reqHeader);
        if (response.status === 200 && Array.isArray(response.data)) {
          setProjects(response.data);
        } else {
          setProjects([]);
        }
      } catch (err) {
        console.log(err);
        alert("Something went wrong");
      }
    }
  };

  const addTodo = async () => {
    const { title, description, status } = data;
    if (!title || !description || !status) {
      alert("Please fill all the fields");
      return;
    }

    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = { "Authorization": `Bearer ${token}` };
      try {
        const response = await addTodoAPI(data, reqHeader);
        if (response.status === 200) {
          alert("Todo added successfully");
          setData({ title: "", description: "", status: "" });
          handleClose();
          handleProject();
        }
      } catch (err) {
        console.log(err);
        alert("Something went wrong");
      }
    }
  };

  const handleEditSubmit = async () => {
    const token = sessionStorage.getItem("token");
    if (token && editId) {
      const reqHeader = { "Authorization": `Bearer ${token}` };
      try {
        const response = await updateTodoAPI(editId, editTodo, reqHeader);
        if (response.status === 200) {
          alert("Todo updated successfully");
          updateTodoList(editId, response.data);
          setShowEdit(false);
        }
      } catch (error) {
        console.error("Edit error:", error);
        alert("Error updating the todo. Please try again.");
      }
    } else {
      alert("Invalid Todo ID or token.");
    }
  };

  const updateTodoList = (todoId, updatedTodo) => {
    setProjects(prevProjects =>
      prevProjects.map(todo => todo._id === todoId ? updatedTodo : todo)
    );
  };

  const deleteTodo = async (todoId) => {
    const token = sessionStorage.getItem("token");
    if (token) {
      const reqHeader = { "Authorization": `Bearer ${token}` };
      try {
        const response = await DeleteTodoAPI(todoId, reqHeader);
        if (response.status === 200) {
          alert("Todo deleted successfully");
          setProjects((prevProjects) => prevProjects.filter(todo => todo._id !== todoId));
        }
      } catch (error) {
        console.error("Delete error:", error);
        alert("Error deleting the todo. Please try again.");
      }
    }
  };

  return (
    <div className="container my-5">
      <div className="text-center">
        <h1 className="mb-4">Todo App</h1>
      </div>
      
      <div className="d-flex justify-content-center mb-4">
        <Button variant="primary" onClick={handleShow}>
          <i className="fa-solid fa-plus me-2"></i>Add New Todo
        </Button>
      </div>

      <div className="d-grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))" }}>
        {Array.isArray(projects) && projects.length > 0 ? (
          projects.map((item) => (
            <Card
              key={item._id}
              bg={item.status === "completed" ? "lightgreen" : "warning"}
              text="dark"
              className="mb-2"
            >
              <Card.Body>
                <Card.Title>{item.title}</Card.Title>
                <Card.Text>{item.description}</Card.Text>
                <Card.Text>Status: {item.status}</Card.Text>
              </Card.Body>
              <Card.Footer className="d-flex justify-content-between">
                <Button variant="light" onClick={() => handleShowEdit(item)}>
                  <i className="fa-solid fa-pen-to-square"></i> Edit
                </Button>
                <Button variant="danger" onClick={() => deleteTodo(item._id)}>
                  <i className="fa-solid fa-trash"></i> Delete
                </Button>
              </Card.Footer>
            </Card>
          ))
        ) : (
          <p className="text-center w-100">Nothing to show</p>
        )}
      </div>

      {/* Add Todo Modal */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add Todo</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              value={data.title}
              onChange={(e) => setData({ ...data, title: e.target.value })}
              placeholder="Title"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              value={data.description}
              onChange={(e) => setData({ ...data, description: e.target.value })}
              placeholder="Description"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <div>
              <Form.Check
                inline
                label="pending"
                name="status"
                type="radio"
                value="pending"
                checked={data.status === "pending"}
                onChange={(e) => setData({ ...data, status: e.target.value })}
              />
              <Form.Check
                inline
                label="completed"
                name="status"
                type="radio"
                value="completed"
                checked={data.status === "completed"}
                onChange={(e) => setData({ ...data, status: e.target.value })}
              />
            </div>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Close</Button>
          <Button variant="primary" onClick={addTodo}>Save Todo</Button>
        </Modal.Footer>
      </Modal>

      {/* Edit Todo Modal */}
      <Modal show={showEdit} onHide={handleCloseEdit}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Todo</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              value={editTodo.title}
              onChange={(e) => setEditTodo({ ...editTodo, title: e.target.value })}
              placeholder="Title"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              value={editTodo.description}
              onChange={(e) => setEditTodo({ ...editTodo, description: e.target.value })}
              placeholder="Description"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <div>
              <Form.Check
                inline
                label="pending"
                name="status"
                type="radio"
                value="pending"
                checked={editTodo.status === "pending"}
                onChange={(e) => setEditTodo({ ...editTodo, status: e.target.value })}
              />
              <Form.Check
                inline
                label="completed"
                name="status"
                type="radio"
                value="completed"
                checked={editTodo.status === "completed"}
                onChange={(e) => setEditTodo({ ...editTodo, status: e.target.value })}
              />
            </div>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseEdit}>Close</Button>
          <Button variant="primary" onClick={handleEditSubmit}>Save changes</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Todo;