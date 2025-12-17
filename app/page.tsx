import { Button } from '@/components/ui/button';
import { ChapterCard } from '@/components/chapter-card';
import { getBookContent } from '@/lib/content';

export default async function Home() {
  const bookContent = await getBookContent();

  return (
    <div className="container py-8">
      <section className="mb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          AI-Native Driven Development
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          A comprehensive guide to building applications with AI-native principles
        </p>
        <div className="flex justify-center gap-4">
          <Button size="lg" asChild>
            <a href="/book">Start Reading</a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="/about">Learn More</a>
          </Button>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Book Preview</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {bookContent.chapters.map((chapter) => (
            <ChapterCard key={chapter.id} chapter={chapter} />
          ))}
        </div>
      </section>

      <section className="text-center">
        <h2 className="text-2xl font-bold mb-4">Ready to dive in?</h2>
        <p className="text-muted-foreground mb-6">
          Join thousands of developers mastering AI-native development
        </p>
        <Button size="lg" asChild>
          <a href="/book">Begin Your Journey</a>
        </Button>
      </section>
    </div>
  );
}