import { Request, Response } from 'express';
import Todo, { ITodo } from '../models/todo';

interface Filter {
  status?: 'todo' | 'in-progress' | 'completed';
}

// Create Todo
export const createTodo = async (req: Request, res: Response) => {
  try {
     console.log("Received todo payload:", req.body);
    const { title, description, status } = req.body;
    const todo = new Todo({ title, description, status });
    const savedTodo = await todo.save();
    res.status(201).json(savedTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create todo' });
  }
};

// Get Todos with pagination & filtering
export const getTodos = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const statusFilter = req.query.status as string | undefined;
    const searchKey = (req.query.searchKey as string) || '';

    const filter: any = {}; // Use any or extend your Filter type to support regex

    if (statusFilter && ['todo', 'in-progress', 'completed'].includes(statusFilter)) {
      filter.status = statusFilter as ITodo['status'];
    }

    if (searchKey) {
      filter.title = { $regex: searchKey, $options: 'i' }; // Case-insensitive search
    }

    const skip = (page - 1) * limit;
    const total = await Todo.countDocuments(filter);
    const todos = await Todo.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      page,
      totalPages: Math.ceil(total / limit),
      total,
      todos,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
};


// Update Todo by ID
export const updateTodo = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const update = req.body;
    const updatedTodo = await Todo.findByIdAndUpdate(id, update, { new: true });
    if (!updatedTodo) return res.status(404).json({ error: 'Todo not found' });
    res.json(updatedTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
};

// Delete Todo by ID
export const deleteTodo = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const deleted = await Todo.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ error: 'Todo not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
};
