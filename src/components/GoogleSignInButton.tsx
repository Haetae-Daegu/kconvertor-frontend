import { useState } from 'react';
import { useRouter } from 'next/router';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { toast } from 'react-hot-toast';
import { useAuth } from '@/contexts/AuthContext';

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

type Props = {
  text?: 'signin_with' | 'signup_with' | 'continue_with';
  redirectTo?: string;
};

/**
 * "Continue with Google" button followed by an "or" divider.
 * Renders nothing when NEXT_PUBLIC_GOOGLE_CLIENT_ID is not set.
 */
const GoogleSignInButton = ({ text = 'continue_with', redirectTo = '/accommodations' }: Props) => {
  const router = useRouter();
  const { loginWithGoogle } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  if (!GOOGLE_CLIENT_ID) {
    return null;
  }

  const handleSuccess = async (credential?: string) => {
    if (!credential) {
      toast.error('Google sign-in failed');
      return;
    }
    setIsLoading(true);
    const loadingToast = toast.loading('Connection in progress...');
    try {
      await loginWithGoogle(credential);
      toast.dismiss(loadingToast);
      toast.success('Connection successful!');
      router.push(redirectTo);
    } catch (err: unknown) {
      toast.dismiss(loadingToast);
      toast.error((err as Error).message || 'Google sign-in failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div className={`flex justify-center ${isLoading ? 'pointer-events-none opacity-50' : ''}`}>
        <GoogleLogin
          onSuccess={(response) => handleSuccess(response.credential)}
          onError={() => toast.error('Google sign-in failed')}
          text={text}
          shape="rectangular"
          locale="en"
          width="300"
        />
      </div>
      <div className="flex items-center my-4">
        <div className="flex-grow border-t border-gray-300"></div>
        <span className="mx-3 text-sm text-gray-500">or</span>
        <div className="flex-grow border-t border-gray-300"></div>
      </div>
    </GoogleOAuthProvider>
  );
};

export default GoogleSignInButton;
