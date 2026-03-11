import { useState } from 'react';
import { RoleSelectionScreen } from '@/app/components/RoleSelectionScreen';
import { AuthorityHomeScreen } from '@/app/components/AuthorityHomeScreen';
import { CitizenHomeScreen } from '@/app/components/CitizenHomeScreen';
import { SendAlertScreen } from '@/app/components/SendAlertScreen';
import { AlertsScreen } from '@/app/components/AlertsScreen';
import { ReliefCalculatorScreen } from '@/app/components/ReliefCalculatorScreen';
import { InventoryScreen } from '@/app/components/InventoryScreen';
import { DonateScreen } from '@/app/components/DonateScreen';
import { MapScreen } from '@/app/components/MapScreen';
import { ChatbotScreen } from '@/app/components/ChatbotScreen';
import { BottomNavigation } from '@/app/components/BottomNavigation';

export default function App() {
  const [userRole, setUserRole] = useState<'authority' | 'citizen' | null>(null);
  const [activeScreen, setActiveScreen] = useState('home');

  // If no role selected, show role selection screen
  if (!userRole) {
    return (
      <div className="h-screen w-full max-w-md mx-auto bg-white flex flex-col shadow-2xl">
        <RoleSelectionScreen onSelectRole={setUserRole} />
      </div>
    );
  }

  // Render screens based on role and active screen
  const renderScreen = () => {
    // Authority-only screens
    if (userRole === 'authority') {
      switch (activeScreen) {
        case 'home':
          return <AuthorityHomeScreen onNavigate={setActiveScreen} />;
        case 'send-alert':
          return <SendAlertScreen />;
        case 'inventory':
          return <InventoryScreen />;
        case 'calculator':
          return <ReliefCalculatorScreen />;
        case 'alerts':
          return <AlertsScreen />;
        case 'chatbot':
          return <ChatbotScreen />;
        case 'map':
          return <MapScreen />;
        default:
          return <AuthorityHomeScreen onNavigate={setActiveScreen} />;
      }
    }

    // Citizen screens
    if (userRole === 'citizen') {
      switch (activeScreen) {
        case 'home':
          return <CitizenHomeScreen onNavigate={setActiveScreen} />;
        case 'alerts':
          return <AlertsScreen />;
        case 'donate':
          return <DonateScreen />;
        case 'map':
          return <MapScreen />;
        case 'chatbot':
          return <ChatbotScreen />;
        default:
          return <CitizenHomeScreen onNavigate={setActiveScreen} />;
      }
    }

    return null;
  };

  return (
    <div className="h-screen w-full max-w-md mx-auto bg-white flex flex-col shadow-2xl">
      {renderScreen()}
      <BottomNavigation 
        activeScreen={activeScreen} 
        onNavigate={setActiveScreen}
        mode={userRole}
      />
    </div>
  );
}
