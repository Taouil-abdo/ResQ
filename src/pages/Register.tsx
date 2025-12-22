import { useState} from 'react';
import type {FormEvent} from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { registerUser, clearError } from '../store/authSlice';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: '' as 'regulator' | 'parcChef' | '',
    });
    const [validationError, setValidationError] = useState('');
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { loading, error, isAuthenticated } = useAppSelector((state) => state.auth);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setValidationError('');

        // Validation
        if (!formData.name || !formData.email || !formData.password || !formData.role) {
            setValidationError('All fields are required');
            return;
        }

        if (formData.password.length < 6) {
            setValidationError('Password must be at least 6 characters');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setValidationError('Passwords do not match');
            return;
        }

        const result = await dispatch(registerUser({
            name: formData.name,
            email: formData.email,
            password: formData.password,
            role: formData.role as 'regulator' | 'parcChef',
        }));

        if (registerUser.fulfilled.match(result)) {
            navigate('/');
        }
    };

    // Redirect if already authenticated
    if (isAuthenticated) {
        navigate('/');
    }

    const displayError = validationError || error;

    return (
        <div className="bg-black flex items-center justify-center p-4">
            <Card className="bg-black w-full max-w-md shadow-2xl border-border/50 backdrop-blur-sm">
                <CardHeader className="space-y-2 text-center">
                    <div className="mx-auto w-16 h-16 bg-white rounded-full flex items-center justify-center mb-2">
                        <svg
                            className="w-8 h-8 text-black"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                            />
                        </svg>                    
                    </div>
                    
                    <CardDescription className="text-base">
                        Create an account to start managing your fleet
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {displayError && (
                            <div className="bg-destructive/10 border border-destructive/50 text-destructive px-4 py-3 rounded-md text-sm">
                                {displayError}
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="name" className='text-gray-300'>Full Name</Label>
                            <Input
                                id="name"
                                type="text"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={(e) => {
                                    setFormData({ ...formData, name: e.target.value });
                                    if (displayError) {
                                        setValidationError('');
                                        dispatch(clearError());
                                    }
                                }}
                                required
                                className="text-white transition-all focus:ring-2 focus:ring-primary/20"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email" className='text-gray-300'>Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={(e) => {
                                    setFormData({ ...formData, email: e.target.value });
                                    if (displayError) {
                                        setValidationError('');
                                        dispatch(clearError());
                                    }
                                }}
                                required
                                className="transition-all focus:ring-2 focus:ring-primary/20"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password" className='text-gray-300'>Password</Label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => {
                                    setFormData({ ...formData, password: e.target.value });
                                    if (displayError) {
                                        setValidationError('');
                                        dispatch(clearError());
                                    }
                                }}
                                required
                                className="transition-all focus:ring-2 focus:ring-primary/20"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword" className='text-gray-300'>Confirm Password</Label>
                            <Input
                                id="confirmPassword"
                                type="password"
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={(e) => {
                                    setFormData({ ...formData, confirmPassword: e.target.value });
                                    if (displayError) {
                                        setValidationError('');
                                        dispatch(clearError());
                                    }
                                }}
                                required
                                className="transition-all focus:ring-2 focus:ring-primary/20"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="role" className='text-gray-300'>Role</Label>
                            <Select
                                value={formData.role}
                                onValueChange={(value: 'regulator' | 'parcChef') => {
                                    setFormData({ ...formData, role: value });
                                    if (displayError) {
                                        setValidationError('');
                                        dispatch(clearError());
                                    }
                                }}
                            >
                                <SelectTrigger className="transition-all focus:ring-2 focus:ring-primary/20">
                                    <SelectValue placeholder="Select your role" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="regulator">Regulator</SelectItem>
                                    <SelectItem value="parcChef">Parc Chef</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-primary hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl"
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                        <circle
                                            className="opacity-25"
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                            fill="none"
                                        />
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                        />
                                    </svg>
                                    Creating account...
                                </span>
                            ) : (
                                'Create Account'
                            )}
                        </Button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-muted-foreground">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="text-primary hover:underline font-medium transition-colors"
                            >
                                Sign in here
                            </Link>
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Register;
