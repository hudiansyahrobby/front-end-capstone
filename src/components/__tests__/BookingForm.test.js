import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingForm from '../components/BookingForm';

describe('BookingForm', () => {
  test('renders booking form', () => {
    render(<BookingForm />);
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByText('Make a Reservation')).toBeInTheDocument();
  });

  test('validates required fields', async () => {
    render(<BookingForm />);
    
    // Try to submit empty form
    fireEvent.click(screen.getByText('Make Reservation'));

    // Check for required field error messages
    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText('Email is required')).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText('Date is required')).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText('Time is required')).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText('Number of guests is required')).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText('Occasion is required')).toBeInTheDocument();
    });
  });

  test('submits form with valid data', async () => {
    render(<BookingForm />);
    
    // Fill in form fields
    userEvent.type(screen.getByLabelText('Your name'), 'John Doe');
    userEvent.type(screen.getByLabelText('Your email address'), 'john@example.com');
    
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateString = tomorrow.toISOString().split('T')[0];
    userEvent.type(screen.getByLabelText('Reservation date'), dateString);
    
    userEvent.selectOptions(screen.getByLabelText('Reservation time'), '18:00');
    userEvent.type(screen.getByLabelText('Number of guests'), '4');
    userEvent.selectOptions(screen.getByLabelText('Occasion'), 'birthday');
    
    // Submit form
    fireEvent.click(screen.getByText('Make Reservation'));

    // Verify form submission
    await waitFor(() => {
      expect(screen.queryByText('Name is required')).not.toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.queryByText('Email is required')).not.toBeInTheDocument();
    });
  });

  test('validates email format', async () => {
    render(<BookingForm />);
    
    const emailInput = screen.getByLabelText('Your email address');
    userEvent.type(emailInput, 'invalid-email');
    
    fireEvent.blur(emailInput);

    await waitFor(() => {
      expect(screen.getByText('Invalid email address')).toBeInTheDocument();
    });
  });

  test('validates number of guests', async () => {
    render(<BookingForm />);
    
    const guestsInput = screen.getByLabelText('Number of guests');
    userEvent.type(guestsInput, '11');
    
    fireEvent.blur(guestsInput);

    await waitFor(() => {
      expect(screen.getByText('Maximum 10 guests allowed')).toBeInTheDocument();
    });
  });
});