import { topics, type Topic } from '../../site.config';
import { notesIn, topicOf, type Note } from './content';

export const previewSize = 3;
export type NoteTopic = Topic & { notes: Note[] };

export function noteTopics(notes: Note[]): NoteTopic[] {
  const groups: NoteTopic[] = topics.map((topic) => ({
    ...topic,
    notes: notesIn(topic.id, notes),
  }));
  const loose = notes.filter((note) => !topicOf(note));
  if (loose.length) groups.push({ id: 'other', title: 'Other notes', notes: loose });
  return groups.filter((group) => group.notes.length);
}
