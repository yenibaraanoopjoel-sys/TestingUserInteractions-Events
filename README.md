# Testing User Interactions & Events

A comprehensive testing project demonstrating realistic user interaction tests using React Testing Library, userEvent, and Jest.

## Project Overview

This project showcases best practices for testing user interactions in React components, specifically focusing on a LoginForm component that demonstrates:

- **Real user behavior simulation** using `userEvent`
- **Mock function testing** with `jest.fn()`
- **Comprehensive assertions** with `toHaveBeenCalled()` and `toHaveBeenCalledWith()`
- **Validation testing** for form submissions
- **Error state handling** and display

## Key Concepts Covered

### userEvent vs fireEvent

The tests in this project use `userEvent` instead of `fireEvent` because:

1. **Event Simulation Completeness**: `userEvent` simulates the full browser event sequence that occurs when a user interacts with the page, including:
   - Focus/blur events
   - Keyboard events (keyDown, keyUp, input)
   - Mouse events
   - Selection of text

2. **Real-World Accuracy**: `fireEvent` only triggers specific events directly on elements, missing the natural event cascade that occurs in real user interactions.

3. **Bug Detection**: Tests using `userEvent` are more likely to catch bugs that would occur in production because they simulate actual user behavior more accurately.

### Example of a Bug fireEvent Would Miss

Consider an input with `onBlur` validation that clears error messages on focus. Using `fireEvent.change()` might not trigger the `focus` event needed to clear the error message before the input is validated. `userEvent.type()` would correctly simulate all the events in the proper sequence.

## Test Scenarios

### 1. Typing Test
Tests the ability to type valid email and password values and assert they appear in the input fields.

### 2. Happy Path Submission
Tests a complete successful form submission:
- Types valid email and password
- Clicks the submit button
- Asserts the handler was called with correct data

### 3. Validation Failure - Empty Fields
Tests form validation:
- Attempts submission without filling fields
- Asserts error message appears
- Asserts handler was NOT called

### 4. Invalid Email Format
Tests email validation:
- Types invalid email format
- Asserts appropriate error message
- Asserts handler was NOT called

### 5. Partial Form Completion
Tests that all fields are required:
- Email only filled
- Password only filled

### 6. Form Reset After Submission
Tests that form is cleared after successful submission.

### 7. Error Clears on Input
Tests that error messages disappear when user starts typing again.

## Installation

```bash
npm install
```

## Running Tests

Run tests in watch mode:
```bash
npm test
```

Run tests with coverage:
```bash
npm run test:coverage
```

## What Makes These Tests Effective

1. **User-Centric**: Tests simulate exactly what a user does (type, click, submit)
2. **Behavioral Assertions**: Tests assert what happens as a result (function called, error shown)
3. **No Implementation Details**: Tests don't check internal state or implementation
4. **Proper Async Handling**: All `userEvent` calls are properly awaited
5. **Clear Context**: Each test has descriptive names and comments explaining what is being tested

## Files Structure

```
src/
├── LoginForm.jsx           # The component being tested
└── LoginForm.test.jsx      # Comprehensive interaction tests
```

## Key Testing Patterns Used

### Setting up userEvent
```javascript
const user = userEvent.setup();
```

### Simulating User Input
```javascript
await user.type(emailInput, 'test@example.com');
await user.click(submitButton);
```

### Mocking Callbacks
```javascript
const mockSubmit = jest.fn();
// ...
expect(mockSubmit).toHaveBeenCalledWith({ email, password });
```

### Asserting UI Changes
```javascript
expect(screen.getByRole('alert')).toBeInTheDocument();
```

## Author Notes

This project demonstrates that effective testing isn't about testing implementation details—it's about ensuring the component behaves correctly from a user's perspective. Every test follows the three-step pattern:

1. Setup (render component, get elements)
2. Act (user performs actions)
3. Assert (verify expected behavior)

This is the gold standard for user interaction testing in React.
