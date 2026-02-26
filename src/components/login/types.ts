interface LoginCredentials {
  username: string;
  password: string;
}

interface LoginError {
  message: string;
}

interface LoginProps {
  onLogin: (credentials: LoginCredentials) => void;
  error?: LoginError;
}

export { LoginProps, LoginCredentials, LoginError };
