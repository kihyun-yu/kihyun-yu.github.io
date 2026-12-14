import AboutSection from '@/components/AboutSection';
import { PublicationTitle } from '@/components/Publications';
import SelectedPublicationsSection from '@/components/SelectedPublicationsSection';
import { academicServicesList } from '@/data/home/academic-services';
import { educationList } from '@/data/home/education';
import { experienceList } from '@/data/home/experience';
import { honorsList } from '@/data/home/honors';
import { presentations } from '@/data/home/presentations';
import { teachingExperienceList } from '@/data/home/teaching';
import type { DetailItem } from '@/data/home/types';
import { homepageSection } from '@/data/website.config';

function DetailRow({ detail }: { detail: DetailItem }) {
  const labelPrefix = detail.link
    ? detail.text.replace(detail.link.label, '')
    : detail.text;

  return (
    <div className='flex items-start justify-between gap-2'>
      <span>
        {detail.link ? (
          <>
            {labelPrefix}
            <a
              href={detail.link.url}
              target='_blank'
              rel='noopener noreferrer'
              className='underline'
            >
              {detail.link.label}
            </a>
          </>
        ) : (
          detail.text
        )}
      </span>
      {detail.date && (
        <span className='text-neutral-500 whitespace-nowrap'>{detail.date}</span>
      )}
    </div>
  );
}

function InlineMarkdownLink({ text }: { text: string }) {
  const match = text.match(/^(.*?)\[([^\]]+)\]\((https?:\/\/[^)]+)\)(.*)$/);

  if (!match) {
    return text;
  }

  const [, before, label, url, after] = match;

  return (
    <>
      {before}
      <a
        href={url}
        target='_blank'
        rel='noopener noreferrer'
        className='underline'
      >
        {label}
      </a>
      {after}
    </>
  );
}

export default function Page() {
  return (
    <main className='max-w-[52rem] m-auto px-8 mt-32 mb-20 flex flex-col divide-y divide-neutral-200 dark:divide-neutral-700 [&>*]:py-8 [&>*:first-child]:pt-0'>
      {homepageSection.AboutSection && <AboutSection />}
      {homepageSection.EducationSection && (
        <section className='flex flex-col gap-3'>
          <h1 className='text-xl font-semibold'>Education</h1>
          <div className='flex flex-col gap-4'>
            {educationList.map((item) => (
              <div key={item.title} className='flex flex-col gap-1'>
                <div className='flex items-start justify-between gap-2'>
                  <h2 className='text-base font-normal'>{item.title}</h2>
                  <span className='text-sm text-neutral-500'>{item.location}</span>
                </div>
                {item.duration && (
                  <p className='text-right text-sm text-neutral-500'>
                    {item.duration}
                  </p>
                )}
                {item.details.length > 0 && (
                  <ul className='list-disc pl-5 text-sm text-neutral-700 dark:text-neutral-300'>
                    {item.details.map((detail) => (
                      <li key={`${detail.text}-${detail.date || ''}`}>
                        <DetailRow detail={detail} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
      {homepageSection.SelectedPublicationsSection && (
        <SelectedPublicationsSection />
      )}
      {homepageSection.AcademicServicesSection && (
        <section className='flex flex-col gap-3'>
          <h1 className='text-xl font-semibold'>Academic Services</h1>
          <ul className='list-disc pl-5 text-sm text-neutral-700 dark:text-neutral-300'>
            {academicServicesList.map((item) => (
              <li key={item}>
                <InlineMarkdownLink text={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {homepageSection.PresentationSection && presentations.length > 0 && (
        <section id='presentation' className='flex flex-col gap-3 scroll-mt-24'>
          <h1 className='text-xl font-semibold'>Presentations</h1>
          <ul className='list-disc pl-5 space-y-1 text-sm text-neutral-700 dark:text-neutral-300'>
            {presentations.map(({ conference, format, paper }) => (
              <li key={paper.citationKey} className='text-pretty'>
                {conference} {paper.year} ({format}),{' '}
                <PublicationTitle paper={paper} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {homepageSection.TeachingExperienceSection && (
        <section className='flex flex-col gap-3'>
          <h1 className='text-xl font-semibold'>Teaching Experience</h1>
          <ul className='list-disc pl-5 text-sm text-neutral-700 dark:text-neutral-300'>
            {teachingExperienceList.map((item) => (
              <li key={item.text}>
                <DetailRow detail={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {homepageSection.HonorsSection && (
        <section className='flex flex-col gap-3'>
          <h1 className='text-xl font-semibold'>Honors</h1>
          <ul className='list-disc pl-5 text-sm text-neutral-700 dark:text-neutral-300'>
            {honorsList.map((item) => (
              <li key={item.title}>
                {item.title}
                <ul className='list-disc pl-5 mt-1'>
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      )}
      {homepageSection.ExperienceSection && (
        <section className='flex flex-col gap-3'>
          <h1 className='text-xl font-semibold'>Experience</h1>
          <div className='flex flex-col gap-4'>
            {experienceList.map((item) => (
              <div key={item.title} className='flex flex-col gap-1'>
                <div className='flex items-start justify-between gap-2'>
                  <h2 className='text-base font-medium'>{item.title}</h2>
                  <span className='text-sm text-neutral-500'>{item.location}</span>
                </div>
                <ul className='list-disc pl-5 text-sm text-neutral-700 dark:text-neutral-300'>
                  {item.details.map((detail) => (
                    <li key={`${detail.text}-${detail.date || ''}`}>
                      <DetailRow detail={detail} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
      {homepageSection.NotesSection && (
        <section id='notes' className='flex flex-col gap-3 scroll-mt-24'>
          <h1 className='text-xl font-semibold'>Notes</h1>
          <p className='text-sm text-neutral-700 dark:text-neutral-300'>T.B.A.</p>
        </section>
      )}
    </main>
  );
}
