import { useState, useRef } from "react";
import { LogOutIcon, VolumeOffIcon, Volume2Icon, X, MoreVertical } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useContentStore } from "../store/useContentStore";

const mouseClickSound = new Audio("/sounds/mouse-click.mp3");

function ProfileHeader({ onClose }) {
  const { logout, authUser, updateProfile } = useAuthStore();
  const { isSoundEnabled, toggleSound } = useContentStore();
  const [selectedImg, setSelectedImg] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onloadend = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  return (
    <div className="p-3 md:p-6 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/40 to-transparent">
      <div className="flex items-center justify-between gap-3">
        {/* LEFT: AVATAR + NAME */}
        <div className="flex items-center gap-2 md:gap-3 min-w-0 flex-1">
          {/* AVATAR */}
          <div className="avatar online flex-shrink-0">
            <button
              className="size-10 md:size-14 rounded-full overflow-hidden relative group ring-2 ring-cyan-500/30 hover:ring-cyan-500/60 transition-all"
              onClick={() => fileInputRef.current.click()}
              aria-label="Change profile picture"
            >
              <img
                src={selectedImg || authUser.profilePic || "/avatar.png"}
                alt="User image"
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <span className="text-white text-xs font-medium">Change</span>
              </div>
            </button>

            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>

          {/* USERNAME & ONLINE TEXT */}
          <div className="min-w-0 flex-1">
            <h3 className="text-slate-200 font-semibold text-xs md:text-base truncate">
              {authUser.fullName}
            </h3>
            <p className="text-slate-400 text-xs">● Online</p>
          </div>
        </div>

        {/* RIGHT: ACTION BUTTONS */}
        <div className="flex items-center gap-1 md:gap-2 flex-shrink-0">
          {/* SOUND TOGGLE BTN */}
          <button
            className="p-2 md:p-2.5 text-slate-400 hover:text-cyan-400 hover:bg-slate-700/50 rounded-lg transition-all duration-200 hover:scale-110"
            onClick={() => {
              mouseClickSound.currentTime = 0;
              mouseClickSound.play().catch((error) => console.log("Audio play failed:", error));
              toggleSound();
            }}
            aria-label={isSoundEnabled ? "Mute sound" : "Unmute sound"}
            title={isSoundEnabled ? "Mute" : "Unmute"}
          >
            {isSoundEnabled ? (
              <Volume2Icon className="size-4 md:size-5" />
            ) : (
              <VolumeOffIcon className="size-4 md:size-5" />
            )}
          </button>

          {/* MORE ACTIONS MENU */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 md:p-2.5 text-slate-400 hover:text-slate-200 hover:bg-slate-700/50 rounded-lg transition-all duration-200"
              aria-label="More options"
              title="More options"
            >
              <MoreVertical className="size-4 md:size-5" />
            </button>

            {/* DROPDOWN MENU */}
            {showMenu && (
              <div className="absolute top-full right-0 mt-2 bg-slate-800/95 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl py-2 z-50 min-w-max">
                <button
                  onClick={() => {
                    logout();
                    setShowMenu(false);
                  }}
                  className="w-full px-4 py-2 text-left text-slate-300 hover:bg-slate-700/60 hover:text-red-400 transition-colors flex items-center gap-2 text-sm"
                >
                  <LogOutIcon className="size-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>

          {/* CLOSE BUTTON - MOBILE ONLY */}
          {onClose && (
            <button
              onClick={onClose}
              className="md:hidden p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-700/50 rounded-lg transition-all duration-200"
              aria-label="Close sidebar"
              title="Close"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
export default ProfileHeader;
