import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Mail, User, Loader2 } from 'lucide-react';
import { QuizResults, QuizResponse } from '@/types/quiz';
import { generateCustomLoadoutImage } from '@/lib/custom-loadout-generator';

const emailSchema = z.object({
  name: z.string().min(1, 'Name is required').max(50, 'Name must be less than 50 characters'),
  email: z.string().email('Please enter a valid email address'),
  agreedToPrivacy: z.boolean().refine(val => val === true, 'You must agree to the privacy policy')
});

type EmailFormData = z.infer<typeof emailSchema>;

const EmailSignup = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get quiz results and responses from navigation state
  const { results, responses } = location.state as { 
    results: QuizResults; 
    responses: QuizResponse[] 
  } || {};

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema)
  });

  const agreedToPrivacy = watch('agreedToPrivacy');

  // Redirect if no quiz data
  if (!results || !responses) {
    navigate('/quiz');
    return null;
  }

  const onSubmit = async (data: EmailFormData) => {
    setIsSubmitting(true);

    try {
      // Generate the custom YOUR GIFT loadout image
      console.log('Generating custom loadout image...');
      const customLoadoutImage = await generateCustomLoadoutImage(data.name, results, responses);
      console.log('Custom loadout image generated successfully');

      // Send email with the custom loadout image
      const backendUrl = import.meta.env.VITE_BACKEND_URL || 'https://spir-web-backend.onrender.com';
      const response = await fetch(`${backendUrl}/api/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          results,
          responses,
          customLoadoutImage: customLoadoutImage  // YOUR GIFT loadout
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to send email');
      }

      // Navigate to success page
      navigate('/email-success', { 
        state: { name: data.name, email: data.email } 
      });
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Failed to send email. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getLeadLevelInfo = (level: number) => {
    switch (level) {
      case 5: return { label: 'Elite Performer', color: 'text-yellow-600' };
      case 4: return { label: 'Advanced Optimizer', color: 'text-purple-600' };
      case 3: return { label: 'Committed Improver', color: 'text-blue-600' };
      case 2: return { label: 'Developing Habits', color: 'text-green-600' };
      default: return { label: 'Getting Started', color: 'text-gray-600' };
    }
  };

  const leadInfo = getLeadLevelInfo(results.leadLevel);

  return (
    <div className="min-h-screen bg-background px-4 py-6">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Get Your Personalized SPiR Plan
          </h1>
          <p className="text-muted-foreground text-sm">
            Enter your details to receive your custom routine and welcome bundle via email
          </p>
        </div>

        {/* Results Preview */}
        <Card className="p-4 mb-6">
          <div className="text-center">
            <h3 className="font-semibold mb-2">Your Results Preview</h3>
            <div className={`font-bold ${leadInfo.color}`}>
              {leadInfo.label} (Level {results.leadLevel})
            </div>
            <div className="text-sm text-muted-foreground mt-2">
              Your custom loadout will be attached to your email
            </div>
          </div>
        </Card>

        {/* Email Form */}
        <Card className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Name Field */}
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Your Name
              </Label>
              <Input
                id="name"
                {...register('name')}
                placeholder="Enter your name"
                className={errors.name ? 'border-red-500' : ''}
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                placeholder="Enter your email"
                className={errors.email ? 'border-red-500' : ''}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            {/* Privacy Agreement */}
            <div className="flex items-start space-x-2">
              <Checkbox
                id="privacy"
                checked={agreedToPrivacy}
                onCheckedChange={(checked) => setValue('agreedToPrivacy', checked as boolean)}
                className={errors.agreedToPrivacy ? 'border-red-500' : ''}
              />
              <Label htmlFor="privacy" className="text-sm leading-relaxed">
                I agree to receive my personalized SPiR plan and updates via email
              </Label>
            </div>
            {errors.agreedToPrivacy && (
              <p className="text-red-500 text-sm">{errors.agreedToPrivacy.message}</p>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-12"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Sending Your Plan...
                </>
              ) : (
                'Send My Personalized Plan'
              )}
            </Button>
          </form>
        </Card>

        {/* Trust Indicators */}
        <div className="text-center mt-6 text-xs text-muted-foreground">
          <p>Join 2,000+ high performers already optimizing with SPiR</p>
        </div>
      </div>
    </div>
  );
};

export default EmailSignup;