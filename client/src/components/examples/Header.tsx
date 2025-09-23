import Header from '../Header';

export default function HeaderExample() {
  return (
    <div className="w-full">
      <Header 
        isOnline={true}
        currentLanguage="English"
        userRole="farmer"
        userName="राज पटेल"
      />
    </div>
  );
}