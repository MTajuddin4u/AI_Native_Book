import { WaitlistForm } from '@/components/waitlist-form';

export default function ContactPage() {
  return (
    <div className="container py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">Get Notified</h1>
        <p className="text-center text-muted-foreground mb-8">
          Join our waitlist to be the first to know when the book is available.
        </p>

        <WaitlistForm />

        <div className="mt-12 text-center">
          <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
          <p className="text-muted-foreground">
            For inquiries about the book, please reach out through our social channels
            or join our waitlist to receive updates.
          </p>
        </div>
      </div>
    </div>
  );
}