import Login from '@/components/Login'; 


export default function HomePage() {
  return (
    
    <div className="min-h-screen flex flex-col items-center pt-12 relative">
      <header>
        <h1 className="text-6xl font-normal mb-24">Trinity</h1>
      </header>
      
      {/* Le composant de connexion centré */}
      <Login />
      
    </div>
  );
}