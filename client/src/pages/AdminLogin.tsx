import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { apiRequest } from '@/lib/queryClient';

export default function AdminLogin() {
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = async (provider: string) => {
    setIsLoading(provider);
    
    const currentDomain = window.location.origin;
    const redirectUri = `${currentDomain}/admin`; // Where to return after OAuth
    
    let oauthUrl = '';
    
    switch (provider) {
      case 'Teams':
        // Microsoft Teams OAuth 2.0 endpoint
        const teamsParams = new URLSearchParams({
          client_id: 'your-teams-client-id', // Would need to be configured
          response_type: 'code',
          redirect_uri: redirectUri,
          scope: 'https://graph.microsoft.com/User.Read',
          state: 'teams-login'
        });
        oauthUrl = `https://login.microsoftonline.com/common/oauth2/v2.0/authorize?${teamsParams}`;
        break;
        
      case 'Google':
        // Google OAuth 2.0 endpoint
        const googleParams = new URLSearchParams({
          client_id: 'your-google-client-id.apps.googleusercontent.com', // Would need to be configured
          redirect_uri: redirectUri,
          response_type: 'code',
          scope: 'openid email profile',
          state: 'google-login'
        });
        oauthUrl = `https://accounts.google.com/o/oauth2/v2/auth?${googleParams}`;
        break;
        
      case 'LinkedIn':
        // LinkedIn OAuth 2.0 endpoint
        const linkedinParams = new URLSearchParams({
          client_id: 'your-linkedin-client-id', // Would need to be configured
          redirect_uri: redirectUri,
          response_type: 'code',
          scope: 'r_liteprofile r_emailaddress',
          state: 'linkedin-login'
        });
        oauthUrl = `https://www.linkedin.com/oauth/v2/authorization?${linkedinParams}`;
        break;
        
      default:
        setIsLoading(null);
        return;
    }
    
    // Redirect to the OAuth provider
    window.location.href = oauthUrl;
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading('email');
    setError('');
    setSuccess('');

    try {
      const response = await apiRequest('POST', '/api/auth/login', {
        email,
        password
      });

      setSuccess('Login successful! Redirecting to admin dashboard...');
      
      // Redirect to admin page after successful login
      setTimeout(() => {
        window.location.href = '/admin';
      }, 1500);
      
    } catch (error: any) {
      setError(error.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="bg-white shadow-2xl rounded-lg p-8 border border-gray-200">
          <div className="text-center mb-8">
            <h1 className="font-newspaper font-black text-4xl mb-2" style={{ fontFamily: 'IBM Plex Sans' }}>
              SIGNAL
            </h1>
            <h2 className="font-newspaper font-bold text-xl mb-2">
              Editor Login
            </h2>
            <p className="text-gray-600 text-sm">
              Sign in to access the UrbanTech Insight Platform editorial dashboard
            </p>
          </div>

          {/* Email/Password Login Form */}
          <form onSubmit={handleEmailLogin} className="space-y-4 mb-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your email"
                data-testid="input-email"
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your password"
                data-testid="input-password"
              />
            </div>

            {error && (
              <div className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-md p-3" data-testid="text-error">
                {error}
              </div>
            )}

            {success && (
              <div className="text-green-600 text-sm bg-green-50 border border-green-200 rounded-md p-3" data-testid="text-success">
                {success}
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading === 'email'}
              className="w-full bg-black hover:bg-gray-800 text-white py-3"
              data-testid="button-login-email"
            >
              {isLoading === 'email' ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                'Sign In with Email'
              )}
            </Button>
          </form>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>

          <div className="space-y-4">
            {/* Microsoft Teams Login */}
            <Button
              onClick={() => handleLogin('Teams')}
              disabled={isLoading === 'Teams'}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center space-x-3 py-3"
              data-testid="button-login-teams"
            >
              {isLoading === 'Teams' ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.625 5.5c1.209 0 2.188.979 2.188 2.188v8.624c0 1.209-.979 2.188-2.188 2.188H12.75v-2.75h7.875V7.688H12.75V5.5h7.875zm-9.688 0v2.188H3.375c-1.209 0-2.188.979-2.188 2.188v8.624c0 1.209.979 2.188 2.188 2.188h7.562V18.5h2.188v-2.75H20.5V13h-7.375v2.188H10.937V5.5z"/>
                  </svg>
                  <span>Continue with Microsoft Teams</span>
                </>
              )}
            </Button>

            {/* Google Login */}
            <Button
              onClick={() => handleLogin('Google')}
              disabled={isLoading === 'Google'}
              className="w-full bg-white hover:bg-gray-50 text-gray-900 border border-gray-300 flex items-center justify-center space-x-3 py-3"
              data-testid="button-login-google"
            >
              {isLoading === 'Google' ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-900"></div>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span>Continue with Google</span>
                </>
              )}
            </Button>

            {/* LinkedIn Login */}
            <Button
              onClick={() => handleLogin('LinkedIn')}
              disabled={isLoading === 'LinkedIn'}
              className="w-full bg-blue-700 hover:bg-blue-800 text-white flex items-center justify-center space-x-3 py-3"
              data-testid="button-login-linkedin"
            >
              {isLoading === 'LinkedIn' ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  <span>Continue with LinkedIn</span>
                </>
              )}
            </Button>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-center text-xs text-gray-500">
              By signing in, you agree to access the editorial dashboard for UrbanTech Insight Platform
            </p>
          </div>

          <div className="mt-6 text-center">
            <a 
              href="/"
              className="text-sm text-gray-600 hover:text-gray-800 underline"
              data-testid="link-back-home"
            >
              ← Back to UrbanTech Insight Platform
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}