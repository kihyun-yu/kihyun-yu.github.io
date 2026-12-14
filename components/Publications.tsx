import { publications, type Publication } from '@/data/publications';
import { personalInfo } from '@/data/website.config';
import { CustomMDX } from '@/components/mdx';

function authorProcess(authorsStr: string, personalInfoName: string, equalContribution?: string): string {
  const authors = authorsStr.split('and');
  const equalContributors = equalContribution?.split(',').map((position) => Number(position.trim())) || [];

  const boldedAuthors = authors.map((author, index) => {
    author = author.trim().split(', ').reverse().join(' ').trim();
    const marker = equalContributors.includes(index + 1) ? '<sup>\\*</sup>' : '';

    if (author === personalInfoName) {
      return `**${personalInfoName}**${marker}`;
    }

    return `${author}${marker}`;
  });

  return boldedAuthors.join(', ');
}

export function PublicationTitle({ paper }: { paper: Publication }) {
  const title = paper.title?.replace(/{|}/g, '');

  return paper.url ? (
    <a href={paper.url} target='_blank' rel='noopener noreferrer' className='underline'>
      {title}
    </a>
  ) : (
    title
  );
}

export default function Publications() {
  return (
    <div className='flex flex-col gap-3'>
      {publications.some((paper) => paper.equalcontribution) && (
        <p className='text-sm font-light text-neutral-600 dark:text-neutral-300'>
          * Equal contribution
        </p>
      )}
      <ol className='flex flex-col gap-4'>
        {publications.map((paper) => {
          const processedAuthors = authorProcess(
            paper.author || '',
            personalInfo.name,
            paper.equalcontribution
          );
          return (
            <li key={paper.title} className=' list-decimal'>
              <h2 className='text-base font-normal dark:text-neutral-50'>
                <PublicationTitle paper={paper} />
              </h2>

              <div className=' font-light text-neutral-600 dark:text-neutral-300'>
                {<CustomMDX source={processedAuthors} />}

                <span className=' mr-2 italic font-normal'>
                  {paper.journal?.replace(/{|}/g, '') ||
                    paper.booktitle?.replace(/{|}/g, '')}
                </span>
                <span className='mr-2'>{paper.year}</span>
                <span className='font-bold h-5'>{paper.award}</span>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
