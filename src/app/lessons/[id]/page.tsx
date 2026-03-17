import LessonDetail from '@/components/LessonDetail';

export function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }, { id: '4' }, { id: '5' }, { id: '6' }, { id: '7' }, { id: '8' }];
}

export default function LessonPage({ params }: { params: { id: string } }) {
  return <LessonDetail id={params.id} />;
}
