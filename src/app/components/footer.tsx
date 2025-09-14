export default function Footer() {
    return (
      <footer className="relative top-48 bg-blue-950 text-white py-6">
        <div className="max-w-screen-md mx-auto px-4 text-center space-y-4">
          <h2 className="text-lg font-semibold">Epsilon House</h2>
          <div className="flex justify-center space-x-6">
            <a href="#" className="hover:text-gray-400">Accueil</a>
            <a href="#" className="hover:text-gray-400">Logements</a>
            <a href="#" className="hover:text-gray-400">À propos</a>
          </div>
          <div className="flex justify-center space-x-4">
            <a href="#" className="text-gray-400 hover:text-white">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg" alt="Facebook" width="24" height="24" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/twitter/twitter-original.svg" alt="Twitter" width="24" height="24" />
            </a>
          </div>
          <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} Epsilon House. Tous droits réservés.</p>
        </div>
      </footer>
    );
  };
  
 
  