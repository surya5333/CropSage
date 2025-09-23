import AdminPanel from '../AdminPanel';

export default function AdminPanelExample() {
  return (
    <div className="w-full p-4">
      <AdminPanel 
        onViewFarmer={(id) => console.log("View farmer:", id)}
        onExportData={() => console.log("Export farmer data")}
      />
    </div>
  );
}