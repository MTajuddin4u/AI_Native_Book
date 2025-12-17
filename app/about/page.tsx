import { getBookContent } from '@/lib/content';
import { AuthorBio } from '@/components/author-bio';

export default async function AboutPage() {
  const bookContent = await getBookContent();

  return (
    <div className="container py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">About the Author</h1>
        <AuthorBio author={bookContent.author} />

        <div className="mt-12 glass-card rounded-lg border p-6">
          <h2 className="text-2xl font-bold mb-4">About This Book</h2>
          <p className="mb-4">
            {bookContent.description}
          </p>
          <p>
            This comprehensive guide explores the cutting-edge field of AI-native development,
            providing both theoretical foundations and practical implementation strategies.
            Whether you're a seasoned developer looking to integrate AI capabilities or a newcomer
            to the field, this book offers valuable insights into building the next generation
            of intelligent applications.
          </p>
        </div>
      </div>
    </div>
  );
}