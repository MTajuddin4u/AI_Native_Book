import { getBookContent } from '@/lib/content';
import { TOC } from '@/components/toc';
import { OverallProgressBar } from '@/components/progress-bar';
import { ChapterNavigation } from '@/components/chapter-navigation';

export default async function BookPage() {
  const bookContent = await getBookContent();

  return (
    <div className="container py-8">
      <OverallProgressBar />
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">{bookContent.title}</h1>
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-3/4">
            <div className="prose prose-gray dark:prose-invert max-w-none">
              <div className="space-y-12">
                {bookContent.chapters.map((chapter, index) => (
                  <section
                    key={chapter.id}
                    id={`chapter-${chapter.number}`}
                    className="scroll-mt-20"
                  >
                    <h2 className="text-2xl font-bold mb-4">{chapter.number}. {chapter.title}</h2>
                    <div className="space-y-6">
                      {chapter.topics.map((topic) => (
                        <div key={topic.id}>
                          <h3 className="text-xl font-semibold mb-2">{topic.title}</h3>
                          <p>{topic.content}</p>
                        </div>
                      ))}
                    </div>
                    <ChapterNavigation
                      currentChapterId={chapter.id}
                      chapters={bookContent.chapters}
                    />
                  </section>
                ))}
              </div>
            </div>
          </div>
          <div className="md:w-1/4">
            <TOC chapters={bookContent.chapters} />
          </div>
        </div>
      </div>
    </div>
  );
}