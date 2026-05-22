/* ========================================
   AJ KICKS - Authentication Module
   ======================================== */

// ========== USER REGISTRATION ==========
function registerUser(fullName, email, password, confirmPassword) {
  const errors = {};

  // Validation
  if (!fullName || fullName.trim() === '') {
    errors.fullName = 'Full name is required';
  }

  if (!email || email.trim() === '') {
    errors.email = 'Email is required';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!password || password.trim() === '') {
    errors.password = 'Password is required';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  if (!confirmPassword || confirmPassword.trim() === '') {
    errors.confirmPassword = 'Please confirm your password';
  } else if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  // Check if email already exists
  const users = JSON.parse(localStorage.getItem('users')) || [];
  if (users.some(u => u.email === email)) {
    errors.email = 'This email is already registered';
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  // Register new user
  const newUser = {
    id: Date.now(),
    fullName,
    email,
    password // In production, this should be hashed!
  };

  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));

  return { success: true };
}

// ========== USER LOGIN ==========
function loginUser(email, password) {
  const errors = {};

  if (!email || email.trim() === '') {
    errors.email = 'Email is required';
  }

  if (!password || password.trim() === '') {
    errors.password = 'Password is required';
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  const users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return { success: false, errors: { credentials: 'Invalid email or password' } };
  }

  // Set logged in user (don't store password in session)
  const loggedInUser = {
    id: user.id,
    fullName: user.fullName,
    email: user.email
  };

  localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));

  return { success: true, user: loggedInUser };
}

// ========== CHECK IF USER IS LOGGED IN ==========
function isUserLoggedIn() {
  return localStorage.getItem('loggedInUser') !== null;
}

// ========== GET LOGGED IN USER ==========
function getLoggedInUser() {
  const user = localStorage.getItem('loggedInUser');
  return user ? JSON.parse(user) : null;
}

// ========== VALIDATE EMAIL ==========
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ========== VALIDATE PASSWORD ==========
function isValidPassword(password) {
  return password && password.length >= 6;
}

// ========== INITIALIZE USERS ARRAY IF NOT EXISTS ==========
document.addEventListener('DOMContentLoaded', () => {
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([]));
  }
  if (!localStorage.getItem('cart')) {
    localStorage.setItem('cart', JSON.stringify([]));
  }
});
