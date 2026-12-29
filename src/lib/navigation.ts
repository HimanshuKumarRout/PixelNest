import { BookOpen, FileText, FolderGit2, Mail, UserRound } from 'lucide-react';
import type { TabId } from './utils';

export const TAB_ITEMS: Array<{
  id: TabId;
  label: string;
  icon: typeof UserRound;
}> = [
  { id: 'about', label: 'About', icon: UserRound },
  { id: 'resume', label: 'Resume', icon: FileText },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'writing', label: 'Writing', icon: BookOpen },
  { id: 'contact', label: 'Contact', icon: Mail },
];
