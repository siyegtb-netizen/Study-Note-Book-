import { useEffect, useMemo, useState } from 'react';
import { getGradeCurriculum, getSubjectById, getUnitByNumber, type GradeLevel } from './data/curriculum';
import {
  addNoteToStore,
  deleteNoteFromStore,
  loadPersistedState,
  makeUnitKey,
  savePersistedState,
  toggleBookmarkKey,
  toggleNoteCompletedInStore,
  updateNoteInStore,
  type PersistedStudyState,
  type UserProfile,
} from './utils/studyStore';
import { BottomNav, type NavTab } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { SubjectsView } from './components/SubjectsView';
import { UnitsView } from './components/UnitsView';
import { UnitNotesView } from './components/UnitNotesView';
import { AllNotesView } from './components/AllNotesView';
import { AiChatView } from './components/AiChatView';
import { ProfileView } from './components/ProfileView';
import { NotificationsModal } from './components/NotificationsModal';

export default function App() {
  const [studyState, setStudyState] = useState<PersistedStudyState>(() => loadPersistedState());
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [selectedUnitNumber, setSelectedUnitNumber] = useState<number | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  useEffect(() => {
    savePersistedState(studyState);
  }, [studyState]);

  const activeGrade = studyState.profile.activeGrade;
  const curriculum = useMemo(() => getGradeCurriculum(activeGrade), [activeGrade]);

  const selectedSubject = useMemo(
    () => (selectedSubjectId ? getSubjectById(activeGrade, selectedSubjectId) : undefined),
    [activeGrade, selectedSubjectId],
  );

  const selectedUnit = useMemo(
    () =>
      selectedSubjectId && selectedUnitNumber !== null
        ? getUnitByNumber(activeGrade, selectedSubjectId, selectedUnitNumber)
        : undefined,
    [activeGrade, selectedSubjectId, selectedUnitNumber],
  );

  const unreadNotifications = studyState.notifications.filter((n) => !n.read).length;

  const handleSelectTab = (tab: NavTab) => {
    setActiveTab(tab);
    if (tab === 'subjects') {
      setSelectedSubjectId(null);
      setSelectedUnitNumber(null);
    }
  };

  const handleOpenUnit = (subjectId: string, unitNumber: number) => {
    setActiveTab('subjects');
    setSelectedSubjectId(subjectId);
    setSelectedUnitNumber(unitNumber);
  };

  const handleChangeGrade = (grade: GradeLevel) => {
    setStudyState((prev) => ({
      ...prev,
      profile: { ...prev.profile, activeGrade: grade },
    }));
    setSelectedSubjectId(null);
    setSelectedUnitNumber(null);
  };

  const handleUpdateProfile = (updates: Partial<UserProfile>) => {
    setStudyState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...updates },
    }));
    if (updates.activeGrade && updates.activeGrade !== activeGrade) {
      setSelectedSubjectId(null);
      setSelectedUnitNumber(null);
    }
  };

  const handleAddNote = (
    subjectId: string,
    unitNumber: number,
    mainPoint: string,
    amharicExplanation: string,
  ) => {
    setStudyState((prev) => ({
      ...prev,
      notes: addNoteToStore(prev.notes, {
        grade: prev.profile.activeGrade,
        subjectId,
        unitNumber,
        mainPoint,
        amharicExplanation,
      }),
    }));
  };

  const handleUpdateNote = (
    noteId: string,
    mainPoint: string,
    amharicExplanation: string,
  ) => {
    setStudyState((prev) => ({
      ...prev,
      notes: updateNoteInStore(prev.notes, noteId, {
        mainPoint,
        amharicExplanation,
      }),
    }));
  };

  const handleDeleteNote = (noteId: string) => {
    setStudyState((prev) => ({
      ...prev,
      notes: deleteNoteFromStore(prev.notes, noteId),
    }));
  };

  const handleToggleNoteCompleted = (noteId: string) => {
    setStudyState((prev) => ({
      ...prev,
      notes: toggleNoteCompletedInStore(prev.notes, noteId),
    }));
  };

  const handleToggleBookmark = (unitKey: string) => {
    setStudyState((prev) => ({
      ...prev,
      bookmarks: toggleBookmarkKey(prev.bookmarks, unitKey),
    }));
  };

  const renderMainScreen = () => {
    if (activeTab === 'home') {
      return (
        <HomeView
          curriculum={curriculum}
          notes={studyState.notes}
          unreadCount={unreadNotifications}
          dashboardBgUrl={studyState.profile.dashboardBgUrl}
          onOpenNotifications={() => setNotificationsOpen(true)}
          onOpenSubjects={() => handleSelectTab('subjects')}
          onOpenAiTeacher={() => handleSelectTab('ai-chat')}
          onOpenUnit={handleOpenUnit}
        />
      );
    }

    if (activeTab === 'subjects') {
      if (selectedSubject && selectedUnit) {
        const unitKey = makeUnitKey(activeGrade, selectedSubject.id, selectedUnit.number);
        return (
          <UnitNotesView
            grade={activeGrade}
            subject={selectedSubject}
            unit={selectedUnit}
            notes={studyState.notes}
            isBookmarked={studyState.bookmarks.includes(unitKey)}
            onBack={() => setSelectedUnitNumber(null)}
            onToggleBookmark={handleToggleBookmark}
            onAddNote={(mainPoint, amharicExplanation) =>
              handleAddNote(selectedSubject.id, selectedUnit.number, mainPoint, amharicExplanation)
            }
            onUpdateNote={handleUpdateNote}
            onToggleNoteCompleted={handleToggleNoteCompleted}
            onDeleteNote={handleDeleteNote}
          />
        );
      }

      if (selectedSubject) {
        return (
          <UnitsView
            grade={activeGrade}
            subject={selectedSubject}
            notes={studyState.notes}
            bookmarks={studyState.bookmarks}
            onBack={() => setSelectedSubjectId(null)}
            onSelectUnit={(unitNum) => setSelectedUnitNumber(unitNum)}
          />
        );
      }

      return (
        <SubjectsView
          curriculum={curriculum}
          notes={studyState.notes}
          onBack={() => handleSelectTab('home')}
          onSelectSubject={(subjectId) => {
            setSelectedSubjectId(subjectId);
            setSelectedUnitNumber(null);
          }}
          onChangeGrade={handleChangeGrade}
        />
      );
    }

    if (activeTab === 'notes') {
      return (
        <AllNotesView
          curriculum={curriculum}
          notes={studyState.notes}
          onOpenUnit={handleOpenUnit}
          onToggleNoteCompleted={handleToggleNoteCompleted}
          onBrowseSubjects={() => handleSelectTab('subjects')}
        />
      );
    }

    if (activeTab === 'ai-chat') {
      return (
        <AiChatView
          curriculum={curriculum}
          defaultLanguage={studyState.profile.preferredLanguage}
          onSaveAsNote={handleAddNote}
        />
      );
    }

    return (
      <ProfileView
        profile={studyState.profile}
        notes={studyState.notes}
        bookmarksCount={studyState.bookmarks.length}
        onUpdateProfile={handleUpdateProfile}
        onClearAllNotes={() =>
          setStudyState((prev) => ({
            ...prev,
            notes: [],
          }))
        }
      />
    );
  };

  return (
    <div className="min-h-screen bg-[#12161F] text-slate-100 relative overflow-x-hidden">
      {/* Subtle top atmospheric depth matching dark slate aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(30,36,48,0.65)_0%,rgba(18,22,31,0)_60%)]"
      />

      <div className="relative">
        {renderMainScreen()}
      </div>

      <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />

      <NotificationsModal
        open={notificationsOpen}
        notifications={studyState.notifications}
        onClose={() => setNotificationsOpen(false)}
        onMarkAllRead={() =>
          setStudyState((prev) => ({
            ...prev,
            notifications: prev.notifications.map((n) => ({ ...n, read: true })),
          }))
        }
        onDismiss={(id) =>
          setStudyState((prev) => ({
            ...prev,
            notifications: prev.notifications.filter((n) => n.id !== id),
          }))
        }
      />
    </div>
  );
}
