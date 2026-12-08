import { describe, expect, it } from 'vitest';
import { validateEvent } from './questValidators';
import { QUESTS, QUEST_CATEGORIES } from '@/types/quest';

describe('stage 2 file and folder quests', () => {
  it('requires a Shift range of three or more files', () => {
    expect(validateEvent('shift-select', { type: 'FILES_RANGE_SELECTED', count: 2 })).toBe('ignore');
    expect(validateEvent('shift-select', { type: 'FILES_RANGE_SELECTED', count: 3 })).toBe('pass');
    expect(validateEvent('shift-select', { type: 'FILES_MULTI_SELECTED', count: 5 })).toBe('ignore');
  });
  it('accepts permanent deletion only through Shift+Del', () => {
    expect(validateEvent('permanent-delete', { type: 'FILE_PERMANENTLY_DELETED', count: 1, viaShiftDelete: false })).toBe('ignore');
    expect(validateEvent('permanent-delete', { type: 'FILE_PERMANENTLY_DELETED', count: 1, viaShiftDelete: true })).toBe('pass');
    expect(validateEvent('permanent-delete', { type: 'FILE_DELETED' })).toBe('ignore');
  });
  it('checks the folder actually reached and the route taken to Documents', () => {
    expect(validateEvent('folder-user', { type: 'FOLDER_VISITED', location: 'c-users', from: 'c' })).toBe('ignore');
    expect(validateEvent('folder-user', { type: 'FOLDER_VISITED', location: 'c-userhome', from: 'c-users' })).toBe('pass');
    expect(validateEvent('folder-documents', { type: 'FOLDER_VISITED', location: 'documents', from: 'root' })).toBe('ignore');
    expect(validateEvent('folder-documents', { type: 'FOLDER_VISITED', location: 'documents', from: 'c-userhome' })).toBe('pass');
    expect(validateEvent('folder-programs', { type: 'FOLDER_VISITED', location: 'c-programs', from: 'c' })).toBe('pass');
  });
  it('keeps the new quests in stage 2 after multi-select', () => {
    const ids = QUESTS.filter(q => q.category === 'files').map(q => q.id);
    expect(ids).toEqual(['create-file', 'rename-folder', 'delete-file', 'multi-select', 'shift-select', 'permanent-delete', 'folder-user', 'folder-documents', 'folder-programs', 'zip-compress', 'zip-extract']);
    expect(QUEST_CATEGORIES.find(c => c.id === 'files')?.level).toBe(2);
  });
});
