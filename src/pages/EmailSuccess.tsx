import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle, Mail, Smartphone } from 'lucide-react';

const EmailSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { name, email } = location.state as { name: string; email: string } || {};

  // Redirect if no data
  if (!name || !email) {
    navigate('/');
    return null;
  }

  const handleDownloadApp = () => {
    // Track conversion and redirect to SPiR app
    console.log('Email success - redirect to SPiR app download');
    window.open('https://apps.apple.com/us/app/spir-health/id6744603816', '_blank');
  };

  return (
    <div className="min-h-screen bg-background px-4 py-6">
      <div className="max-w-md mx-auto">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Check Your Email!
          </h1>
          <p className="text-muted-foreground text-sm">
            We've sent your personalized SPiR plan to <strong>{email}</strong>
          </p>
        </div>

        {/* Email Details */}
        <Card className="p-6 mb-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-blue-600" />
              <div>
                <h3 className="font-semibold">What's in your email:</h3>
                <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                  <li>• Your personalized routine image</li>
                  <li>• Welcome message from SPiR</li>
                  <li>• Next steps to get started</li>
                </ul>
              </div>
            </div>
          </div>
        </Card>

        {/* Call to Action */}
        <div className="space-y-3">
          <Button 
            onClick={handleDownloadApp}
            className="w-full h-12 text-base font-medium"
          >
            <Smartphone className="w-4 h-4 mr-2" />
            Download SPiR App
          </Button>
          
          <Button 
            variant="outline"
            onClick={() => navigate('/')}
            className="w-full h-12 text-base"
          >
            Return to Home
          </Button>
        </div>

        {/* Additional Info */}
        <Card className="p-4 mt-6">
          <div className="text-center">
            <h3 className="font-semibold mb-2">Hi {name}! 👋</h3>
            <p className="text-sm text-muted-foreground">
              Your journey to optimized performance starts now. Check your email for your personalized plan and next steps.
            </p>
          </div>
        </Card>

        {/* Trust Indicators */}
        <div className="text-center mt-6 text-xs text-muted-foreground">
          <p>Join 2,000+ high performers already optimizing with SPiR</p>
        </div>
      </div>
    </div>
  );
};

export default EmailSuccess;