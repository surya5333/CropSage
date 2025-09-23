import CommunityHub from '../CommunityHub';

export default function CommunityHubExample() {
  return (
    <div className="w-full p-4">
      <CommunityHub 
        onCreatePost={(data) => console.log("New post created:", data)}
        onLikePost={(id) => console.log("Liked post:", id)}
        onReplyToPost={(id, reply) => console.log("Reply to post:", id, reply)}
      />
    </div>
  );
}