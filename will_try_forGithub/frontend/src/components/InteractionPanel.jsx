import { useState } from "react";
import { Heart, Share2, MessageCircle, Copy, Mail, Copy as CopyIcon } from "lucide-react";
import toast from "react-hot-toast";

function InteractionPanel() {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(234);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentCount, setCommentCount] = useState(12);
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState([
    { id: 1, author: "John Doe", text: "Great timeline!", time: "2h ago" },
    { id: 2, author: "Jane Smith", text: "Really informative content!", time: "1h ago" },
  ]);

  const handleLike = () => {
    if (!isLiked) {
      setLikeCount(likeCount + 1);
      toast.success("Added to your favorites!", { icon: "❤️" });
    } else {
      setLikeCount(likeCount - 1);
      toast.success("Removed from favorites!");
    }
    setIsLiked(!isLiked);
  };

  const handleShare = (platform) => {
    const url = window.location.href;
    let shareUrl = "";
    
    switch (platform) {
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=Check this timeline!`;
        break;
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
      case "copy":
        navigator.clipboard.writeText(url);
        toast.success("Link copied to clipboard!");
        setShowShareMenu(false);
        return;
      case "email":
        location.href = `mailto:?subject=Check this timeline&body=${url}`;
        setShowShareMenu(false);
        return;
    }
    
    if (shareUrl) {
      window.open(shareUrl, "_blank", "width=600,height=400");
      setShowShareMenu(false);
    }
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: comments.length + 1,
        author: "You",
        text: newComment,
        time: "now"
      };
      setComments([...comments, comment]);
      setCommentCount(commentCount + 1);
      setNewComment("");
      toast.success("Comment added!");
    }
  };

  return (
    <div className="space-y-4">
      {/* Interaction Buttons */}
      <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-slate-700/30 to-slate-800/30 backdrop-blur-sm rounded-lg md:rounded-xl p-3 md:p-4 border border-slate-600/30">
        
        {/* Like Button */}
        <button
          onClick={handleLike}
          className={`flex items-center gap-1.5 md:gap-2 px-2 md:px-4 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-110 text-xs md:text-sm flex-1 justify-center ${
            isLiked
              ? "bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg shadow-red-500/30"
              : "bg-slate-700/50 text-slate-300 hover:bg-slate-600/70 hover:text-red-400"
          }`}
        >
          <Heart
            className={`w-4 md:w-5 h-4 md:h-5 transition-transform ${isLiked ? "fill-current" : ""}`}
          />
          <span className="hidden sm:inline">{likeCount}</span>
        </button>

        {/* Share Button */}
        <div className="relative flex-1">
          <button
            onClick={() => setShowShareMenu(!showShareMenu)}
            className="w-full flex items-center justify-center gap-1.5 md:gap-2 px-2 md:px-4 py-2 rounded-lg font-medium bg-slate-700/50 text-slate-300 hover:bg-slate-600/70 transition-all duration-200 hover:text-cyan-400 text-xs md:text-sm"
          >
            <Share2 className="w-4 md:w-5 h-4 md:h-5" />
            <span className="hidden sm:inline">Share</span>
          </button>

          {/* Share Menu */}
          {showShareMenu && (
            <div className="absolute bottom-full right-0 mb-2 bg-slate-800 border border-slate-600/50 rounded-lg shadow-xl backdrop-blur-sm p-2 space-y-1 animate-in fade-in slide-in-from-bottom-2 z-50 w-32 md:w-40">
              <button
                onClick={() => handleShare("twitter")}
                className="w-full px-3 py-2 text-left text-slate-300 hover:bg-slate-700/60 rounded flex items-center gap-2 transition-colors text-xs md:text-sm"
              >
                <span>𝕏</span>
                <span>Twitter</span>
              </button>
              <button
                onClick={() => handleShare("facebook")}
                className="w-full px-3 py-2 text-left text-slate-300 hover:bg-slate-700/60 rounded flex items-center gap-2 transition-colors text-xs md:text-sm"
              >
                <span>f</span>
                <span>Facebook</span>
              </button>
              <button
                onClick={() => handleShare("linkedin")}
                className="w-full px-3 py-2 text-left text-slate-300 hover:bg-slate-700/60 rounded flex items-center gap-2 transition-colors text-xs md:text-sm"
              >
                <span>in</span>
                <span>LinkedIn</span>
              </button>
              <hr className="border-slate-600/30 my-1" />
              <button
                onClick={() => handleShare("copy")}
                className="w-full px-3 py-2 text-left text-slate-300 hover:bg-slate-700/60 rounded flex items-center gap-2 transition-colors text-xs md:text-sm"
              >
                <CopyIcon className="w-3 md:w-4 h-3 md:h-4" />
                <span>Copy</span>
              </button>
              <button
                onClick={() => handleShare("email")}
                className="w-full px-3 py-2 text-left text-slate-300 hover:bg-slate-700/60 rounded flex items-center gap-2 transition-colors text-xs md:text-sm"
              >
                <Mail className="w-3 md:w-4 h-3 md:h-4" />
                <span>Email</span>
              </button>
            </div>
          )}
        </div>

        {/* Comment Button */}
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center justify-center gap-1.5 md:gap-2 px-2 md:px-4 py-2 rounded-lg font-medium bg-slate-700/50 text-slate-300 hover:bg-slate-600/70 transition-all duration-200 hover:text-blue-400 text-xs md:text-sm flex-1"
        >
          <MessageCircle className="w-4 md:w-5 h-4 md:h-5" />
          <span className="hidden sm:inline">{commentCount}</span>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="bg-gradient-to-b from-slate-700/20 to-slate-800/20 backdrop-blur-sm rounded-lg md:rounded-xl border border-slate-600/30 p-3 md:p-4 space-y-3 md:space-y-4 animate-in fade-in slide-in-from-bottom-2">
          
          {/* Add Comment Input */}
          <div className="space-y-2">
            <label className="text-slate-300 text-xs md:text-sm font-semibold">Add a comment</label>
            <div className="flex flex-col md:flex-row gap-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddComment()}
                placeholder="Share your thoughts..."
                className="flex-1 bg-slate-800/50 border border-slate-600/50 rounded-lg px-2 md:px-3 py-2 text-slate-200 text-xs md:text-sm placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 transition-all"
              />
              <button
                onClick={handleAddComment}
                className="px-3 md:px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-200 text-xs md:text-sm w-full md:w-auto"
              >
                Post
              </button>
            </div>
          </div>

          {/* Comments List */}
          <div className="space-y-2 md:space-y-3 max-h-48 md:max-h-60 overflow-y-auto">
            {comments.length > 0 ? (
              comments.map((comment) => (
                <div
                  key={comment.id}
                  className="bg-slate-800/40 rounded-lg p-2.5 md:p-3 border border-slate-700/30 hover:border-slate-600/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-slate-200 font-semibold text-xs md:text-sm">
                      {comment.author}
                    </span>
                    <span className="text-slate-500 text-xs">{comment.time}</span>
                  </div>
                  <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
                    {comment.text}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-slate-400 text-xs md:text-sm text-center py-4">
                No comments yet. Be the first to comment!
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default InteractionPanel;
