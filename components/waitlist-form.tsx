'use client';

import { useState } from 'react';
import { addEmail } from '@/lib/waitlist';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function WaitlistForm() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    const result = await addEmail(email);

    if (result.success) {
      setSuccess(true);
      setMessage(result.message);
      setEmail('');
    } else {
      setMessage(result.error || result.message);
    }

    setIsSubmitting(false);
  };

  return (
    <div className="glass-card rounded-lg border p-6 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Join the Waitlist</h2>
      {success ? (
        <div className="text-green-600 mb-4">
          {message}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
            />
          </div>
          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? 'Submitting...' : 'Join Waitlist'}
          </Button>
          {message && (
            <div className={`text-sm ${message.includes('Thank you') ? 'text-green-600' : 'text-red-600'}`}>
              {message}
            </div>
          )}
        </form>
      )}
    </div>
  );
}