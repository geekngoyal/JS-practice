import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

// describe('App Component', () => {
//     beforeEach(() => {
//         // Reset any global state if needed
//     })

//     it('renders the input field and create task button', () => {
//         render(<App />)
        
//         expect(screen.getByRole('textbox')).toBeInTheDocument()
//         expect(screen.getByRole('button', { name: /create task/i })).toBeInTheDocument()
//     })

//     it('allows user to type in the input field', async () => {
//         const user = userEvent.setup()
//         render(<App />)
        
//         const input = screen.getByRole('textbox')
//         await user.type(input, 'Test task')
        
//         expect(input).toHaveValue('Test task')
//     })

//     it('creates a new task when button is clicked', async () => {
//         const user = userEvent.setup()
//         render(<App />)
        
//         const input = screen.getByRole('textbox')
//         const button = screen.getByRole('button', { name: /create task/i })
        
//         await user.type(input, 'New task')
//         await user.click(button)
        
//         expect(input).toHaveValue('')
//         // Note: Since we're not displaying tasks yet, we can't test for task creation visually
//         // This test ensures the input is cleared after task creation
//     })

//     it('clears input after creating a task', async () => {
//         const user = userEvent.setup()
//         render(<App />)
        
//         const input = screen.getByRole('textbox')
//         const button = screen.getByRole('button', { name: /create task/i })
        
//         await user.type(input, 'Test task')
//         await user.click(button)
        
//         expect(input).toHaveValue('')
//     })

//     it('handles empty input gracefully', async () => {
//         const user = userEvent.setup()
//         render(<App />)
        
//         const button = screen.getByRole('button', { name: /create task/i })
        
//         // Click button without typing anything
//         await user.click(button)
        
//         // Should not crash and input should remain empty
//         const input = screen.getByRole('textbox')
//         expect(input).toHaveValue('')
//     })

//     it('updates input value when typing', () => {
//         render(<App />)
        
//         const input = screen.getByRole('textbox')
//         fireEvent.change(input, { target: { value: 'Updated task' } })
        
//         expect(input).toHaveValue('Updated task')
//     })

//     it('maintains focus on input after task creation', async () => {
//         const user = userEvent.setup()
//         render(<App />)
        
//         const input = screen.getByRole('textbox')
//         const button = screen.getByRole('button', { name: /create task/i })
        
//         await user.type(input, 'Test task')
//         await user.click(button)
        
//         // Input should still be focusable
//         expect(input).toBeInTheDocument()
//     })
// })


describe('App Component', () => {
    it('renders componenets' , () => {
        render(<App />);
        expect(screen.getByRole('textbox')).toBeInTheDocument();
        expect(screen.getByRole('button', {name: /create task/i})).toBeInTheDocument();
    })
}) 