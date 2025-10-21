import { describe, it, expect } from 'vitest'

// This is a simple test to verify our Task interface works as expected
// In a real application, you might want to test utility functions or data transformations

interface Task {
    taskName: string;
    isTaskCompleted: boolean;
    id: number;
}

describe('Task Interface', () => {
    it('should create a valid task object', () => {
        const task: Task = {
            taskName: 'Test task',
            isTaskCompleted: false,
            id: 1
        }

        expect(task.taskName).toBe('Test task')
        expect(task.isTaskCompleted).toBe(false)
        expect(task.id).toBe(1)
    })

    it('should allow task completion status to be updated', () => {
        const task: Task = {
            taskName: 'Test task',
            isTaskCompleted: false,
            id: 1
        }

        // Simulate marking task as completed
        const updatedTask = { ...task, isTaskCompleted: true }

        expect(updatedTask.isTaskCompleted).toBe(true)
        expect(updatedTask.taskName).toBe('Test task')
        expect(updatedTask.id).toBe(1)
    })
})
