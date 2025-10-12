import { useEffect } from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';

const Header = () => {
  useEffect(() => {
    // Header currently only shows top bar; no runtime effect needed
  }, []);

  return (
    <>
      {/* Top Bar - cor marrom escuro para combinar com o design */}
      <div className="bg-[#7a3c22] text-white py-0.5 px-4 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone size={14} />
                <span>+244 930 025 350</span>
              </div>
              <div className="hidden lg:flex items-center space-x-2">
                <MapPin size={14} />
                <span>Condomínio Pitanga Casa A1 - Talatona Luanda</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Clock size={14} />
              <span>Seg-Sáb: 8h-18h</span>
            </div>
          </div>
        </div>
      </div>

    </>
  );
};

export default Header;
