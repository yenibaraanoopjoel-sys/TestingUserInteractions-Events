import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from './LoginForm';

describe('LoginForm Interaction Tests', () => {
  /**
   * Typing Test
   * Simulate typing a valid email into the email field
   * Simulate typing a valid password into the password field
   * Assert that both inputs contain the correct values
   */
  test('should type valid email and password into input fields', async () => {
    // Setup
    const user = userEvent.setup();
    const mockSubmit = jest.fn();
    render(<LoginForm onSubmit={mockSubmit} />);

    // Get input elements
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);

    // Act - Type valid email
    await user.type(emailInput, 'test@example.com');

    // Assert email value
    expect(emailInput).toHaveValue('test@example.com');

    // Act - Type valid password
    await user.type(passwordInput, 'securePassword123');

    // Assert password value
    expect(passwordInput).toHaveValue('securePassword123');
  });

  /**
   * Happy Path Submission
   * Type valid email and password
   * Click submit
   * Assert that the mock submission handler:
   * - Was called
   * - Was called exactly once
   * - Was called with the correct object shape { email, password }
   */
  test('should call onSubmit handler with correct data on valid form submission', async () => {
    // Setup
    const user = userEvent.setup();
    const mockSubmit = jest.fn();
    render(<LoginForm onSubmit={mockSubmit} />);

    // Get form elements
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole('button', { name: /login/i });

    // Act - Type valid email and password
    await user.type(emailInput, 'john.doe@example.com');
    await user.type(passwordInput, 'myPassword456');

    // Act - Click submit button
    await user.click(submitButton);

    // Assert the handler was called
    expect(mockSubmit).toHaveBeenCalled();

    // Assert the handler was called exactly once
    expect(mockSubmit).toHaveBeenCalledTimes(1);

    // Assert the handler was called with correct data shape
    expect(mockSubmit).toHaveBeenCalledWith({
      email: 'john.doe@example.com',
      password: 'myPassword456',
    });
  });

  /**
   * Validation Failure Path - Empty Fields
   * Click submit without filling fields
   * Assert:
   * - An error message appears (role="alert")
   * - The mock submission handler was not called
   */
  test('should display error and not call onSubmit when submitting empty form', async () => {
    // Setup
    const user = userEvent.setup();
    const mockSubmit = jest.fn();
    render(<LoginForm onSubmit={mockSubmit} />);

    // Get submit button
    const submitButton = screen.getByRole('button', { name: /login/i });

    // Act - Click submit without filling fields
    await user.click(submitButton);

    // Assert error message appears
    const errorAlert = screen.getByRole('alert');
    expect(errorAlert).toBeInTheDocument();
    expect(errorAlert).toHaveTextContent('Both email and password are required');

    // Assert the handler was NOT called
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  /**
   * Additional Test: Invalid Email Format
   * Tests validation with invalid email format
   * Ensures proper client-side validation
   */
  test('should display error for invalid email format', async () => {
    // Setup
    const user = userEvent.setup();
    const mockSubmit = jest.fn();
    render(<LoginForm onSubmit={mockSubmit} />);

    // Get form elements
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole('button', { name: /login/i });

    // Act - Type invalid email and valid password
    await user.type(emailInput, 'invalid-email');
    await user.type(passwordInput, 'validPassword123');
    await user.click(submitButton);

    // Assert error message appears
    const errorAlert = screen.getByRole('alert');
    expect(errorAlert).toBeInTheDocument();
    expect(errorAlert).toHaveTextContent(
      'Please enter a valid email address'
    );

    // Assert the handler was NOT called
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  /**
   * Additional Test: Only Email Filled
   * Validates that password is required
   */
  test('should display error when only email is filled', async () => {
    // Setup
    const user = userEvent.setup();
    const mockSubmit = jest.fn();
    render(<LoginForm onSubmit={mockSubmit} />);

    // Get form elements
    const emailInput = screen.getByLabelText(/email/i);
    const submitButton = screen.getByRole('button', { name: /login/i });

    // Act - Type only email
    await user.type(emailInput, 'test@example.com');
    await user.click(submitButton);

    // Assert error message appears
    const errorAlert = screen.getByRole('alert');
    expect(errorAlert).toBeInTheDocument();

    // Assert the handler was NOT called
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  /**
   * Additional Test: Only Password Filled
   * Validates that email is required
   */
  test('should display error when only password is filled', async () => {
    // Setup
    const user = userEvent.setup();
    const mockSubmit = jest.fn();
    render(<LoginForm onSubmit={mockSubmit} />);

    // Get form elements
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole('button', { name: /login/i });

    // Act - Type only password
    await user.type(passwordInput, 'myPassword456');
    await user.click(submitButton);

    // Assert error message appears
    const errorAlert = screen.getByRole('alert');
    expect(errorAlert).toBeInTheDocument();

    // Assert the handler was NOT called
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  /**
   * Additional Test: Form Reset After Successful Submission
   * Validates that form fields are cleared after successful submission
   */
  test('should clear form fields after successful submission', async () => {
    // Setup
    const user = userEvent.setup();
    const mockSubmit = jest.fn();
    render(<LoginForm onSubmit={mockSubmit} />);

    // Get form elements
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole('button', { name: /login/i });

    // Act - Fill and submit form
    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'password123');
    await user.click(submitButton);

    // Assert form fields are cleared
    expect(emailInput).toHaveValue('');
    expect(passwordInput).toHaveValue('');

    // Assert no error message
    const errorAlerts = screen.queryAllByRole('alert');
    expect(errorAlerts).toHaveLength(0);
  });

  /**
   * Additional Test: Error Clears on Input Change
   * Validates that error message disappears when user starts typing
   */
  test('should clear error message when user types in input field', async () => {
    // Setup
    const user = userEvent.setup();
    const mockSubmit = jest.fn();
    render(<LoginForm onSubmit={mockSubmit} />);

    // Get form elements
    const emailInput = screen.getByLabelText(/email/i);
    const submitButton = screen.getByRole('button', { name: /login/i });

    // Act - Click submit to show error
    await user.click(submitButton);

    // Assert error appears
    expect(screen.getByRole('alert')).toBeInTheDocument();

    // Act - Start typing in email field
    await user.type(emailInput, 'test@example.com');

    // Assert error disappears
    const errorAlerts = screen.queryAllByRole('alert');
    expect(errorAlerts).toHaveLength(0);
  });
});
