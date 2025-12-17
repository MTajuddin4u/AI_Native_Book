import { Author } from '@/types';
import { Button } from '@/components/ui/button';
import { Github, Twitter, Linkedin } from 'lucide-react';

interface AuthorBioProps {
  author: Author;
}

export function AuthorBio({ author }: AuthorBioProps) {
  return (
    <div className="glass-card rounded-lg border p-6">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-shrink-0">
          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-32 h-32" />
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-2">{author.name}</h2>
          <p className="text-muted-foreground mb-4">{author.bio}</p>
          <p className="mb-4">{author.vision}</p>
          <div className="flex space-x-4">
            {author.socialLinks.map((social) => {
              let IconComponent;
              switch(social.platform.toLowerCase()) {
                case 'github':
                  IconComponent = Github;
                  break;
                case 'twitter':
                  IconComponent = Twitter;
                  break;
                case 'linkedin':
                  IconComponent = Linkedin;
                  break;
                default:
                  IconComponent = Github; // fallback
              }
              return (
                <Button
                  key={social.id}
                  variant="outline"
                  size="icon"
                  asChild
                >
                  <a href={social.url} target="_blank" rel="noopener noreferrer">
                    <IconComponent className="h-4 w-4" />
                  </a>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}