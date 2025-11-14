import { ReelsComments } from "./comments.types";

// Fake data for the comment modal
export const REELS_COMMENTS: ReelsComments[] = [
  {
    id: "1",
    userId: "u1",
    profilePicture:
      "https://randomuser.me/api/portraits/men/1.jpg",
    username: "Olawake",
    content: "Where’s ur location boss",
    createdAt: "5d",
    updatedAt: "5d",
    likes: ["u2"],
  },
  {
    id: "2",
    userId: "u2",
    profilePicture:
      "https://randomuser.me/api/portraits/men/2.jpg",
    username: "VIBE WITH FAYA",
    content: "🤔",
    createdAt: "5d",
    updatedAt: "5d",
    likes: [],
    isStreamer: true,
    replyId: "1",
  },
  {
    id: "3",
    userId: "u3",
    profilePicture:
      "https://randomuser.me/api/portraits/men/3.jpg",
    username: "This is babzy",
    content: "Boss I wan record music in your studio 🎶🎤",
    createdAt: "7-30",
    updatedAt: "7-30",
    likes: ["u1"],
  },
  {
    id: "4",
    userId: "u2",
    profilePicture:
      "https://randomuser.me/api/portraits/men/2.jpg",
    username: "VIBE WITH FAYA",
    content: "Ohh",
    createdAt: "8-7",
    updatedAt: "8-7",
    likes: [],
    isStreamer: true,
    replyId: "3",
  },
  {
    id: "5",
    userId: "u4",
    profilePicture:
      "https://randomuser.me/api/portraits/men/4.jpg",
    username: "Innocent Oke",
    content: "I for like work with you but nah Lagos I dey",
    createdAt: "8-7",
    updatedAt: "8-7",
    likes: ["u2"],
  },
  {
    id: "6",
    userId: "u5",
    profilePicture:
      "https://randomuser.me/api/portraits/men/5.jpg",
    username: "Esco Amazing",
    content: "Where are you",
    createdAt: "1d",
    updatedAt: "1d",
    likes: [],
  }
];
