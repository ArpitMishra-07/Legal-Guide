import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { LEGAL_SECTIONS } from './data/legalData';
import HomeScreen from './screens/HomeScreen';
import SegmentScreen from './screens/SegmentScreen';
import QuizScreen from './screens/QuizScreen';
import { COLORS } from './theme';

export default function App() {
  // Navigation state: 'HOME' | 'SEGMENT' | 'QUIZ'
  const [currentScreen, setCurrentScreen] = useState('HOME');

  // Track active section and segment IDs
  const [selectedSectionId, setSelectedSectionId] = useState(null);
  const [selectedSegmentId, setSelectedSegmentId] = useState(null);

  // Store completed quiz scores by segment ID (e.g., { arrest: { score: 3, total: 3 } })
  const [quizScores, setQuizScores] = useState({});

  // Resolve full section and segment objects from IDs
  const activeSection = LEGAL_SECTIONS.find(
    (section) => section.id === selectedSectionId
  );
  const activeSegment = activeSection?.segments.find(
    (segment) => segment.id === selectedSegmentId
  );

  // Handlers for screen transitions
  const handleSelectSegment = (sectionId, segmentId) => {
    setSelectedSectionId(sectionId);
    setSelectedSegmentId(segmentId);
    setCurrentScreen('SEGMENT');
  };

  const handleStartQuiz = () => {
    if (activeSegment) {
      setCurrentScreen('QUIZ');
    }
  };

  const handleQuizComplete = (segmentId, score, total) => {
    setQuizScores((prev) => ({
      ...prev,
      [segmentId]: { score, total },
    }));
  };

  const handleBackToHome = () => {
    setCurrentScreen('HOME');
    setSelectedSectionId(null);
    setSelectedSegmentId(null);
  };

  const handleBackToPlacards = () => {
    setCurrentScreen('SEGMENT');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {currentScreen === 'HOME' && (
        <HomeScreen
          sections={LEGAL_SECTIONS}
          quizScores={quizScores}
          onSelectSegment={handleSelectSegment}
        />
      )}

      {currentScreen === 'SEGMENT' && activeSegment && (
        <SegmentScreen
          sectionTitle={activeSection.title}
          segment={activeSegment}
          onBack={handleBackToHome}
          onStartQuiz={handleStartQuiz}
        />
      )}

      {currentScreen === 'QUIZ' && activeSegment && (
        <QuizScreen
          segment={activeSegment}
          onBackToPlacards={handleBackToPlacards}
          onBackToHome={handleBackToHome}
          onQuizComplete={handleQuizComplete}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});