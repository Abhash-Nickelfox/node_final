interface SignupForm {
  username: string;
  email: string;
  password: string;
}

interface SignupError {
  username?: string;
  email?: string;
  password?: string;
}

interface SignupProps {
  onSubmit: (form: SignupForm) => void;
  error?: SignupError;
} 

export { SignupProps, SignupForm, SignupError };
